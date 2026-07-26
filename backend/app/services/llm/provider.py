from abc import ABC, abstractmethod
from typing import Dict, Any
from app.services.llm.models import LLMDecisionOutput

class ILLMProvider(ABC):
    """
    Abstract interface for LLM Providers.
    """
    
    @abstractmethod
    async def generate_strategy(self, context: Dict[str, Any]) -> LLMDecisionOutput:
        """
        Ingest the building thermodynamic context and return a structured JSON response.
        """
        pass
