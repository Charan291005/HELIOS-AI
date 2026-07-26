import logging
from typing import Dict, Any
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type, TryAgain
from app.services.llm.provider import ILLMProvider
from app.services.llm.models import LLMDecisionOutput
from app.services.llm.qwen import QwenProvider
from app.services.llm.mock import MockProvider

logger = logging.getLogger(__name__)

class LLMOrchestrator:
    """
    Manages the lifecycle of LLM requests.
    Implements retries, timeouts (handled by HTTP client internally but caught here),
    and graceful fallback to a Mock AI if the primary provider fails.
    """
    def __init__(self, primary_provider: ILLMProvider = None):
        self.primary = primary_provider or QwenProvider()
        self.fallback = MockProvider()

    # Retry up to 3 times, waiting 2s, then 4s, then 8s between attempts
    # Catch any Exception. In production, you'd catch httpx.TimeoutException or openai.APIConnectionError
    @retry(
        stop=stop_after_attempt(3),
        wait=wait_exponential(multiplier=2, min=2, max=10),
        retry=retry_if_exception_type(Exception),
        reraise=True
    )
    async def _attempt_primary(self, context: Dict[str, Any]) -> LLMDecisionOutput:
        logger.info("Attempting primary LLM generation...")
        return await self.primary.generate_strategy(context)

    async def get_optimization_strategy(self, context: Dict[str, Any]) -> LLMDecisionOutput:
        """
        Public endpoint for the backend to request a strategy.
        Attempts primary provider. On complete failure, uses MockProvider.
        """
        try:
            return await self._attempt_primary(context)
        except Exception as e:
            logger.warning(f"Primary LLM failed after retries: {e}. Falling back to MockProvider.")
            # Graceful Fallback guarantees the building never loses control logic
            return await self.fallback.generate_strategy(context)

# Singleton instance for easy injection
orchestrator = LLMOrchestrator()

def get_llm_orchestrator() -> LLMOrchestrator:
    return orchestrator
