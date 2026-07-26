import json
import os
from typing import Dict, Any
from openai import AsyncOpenAI
from app.services.llm.provider import ILLMProvider
from app.services.llm.models import LLMDecisionOutput
from app.services.llm.prompt import SYSTEM_PROMPT, build_prompt_from_context

class QwenProvider(ILLMProvider):
    def __init__(self):
        # We will attempt to get a base URL and key from environment variables.
        # This allows seamless switching to Together AI, HuggingFace, or generic vLLM servers.
        api_key = os.environ.get("QWEN_API_KEY", "mock_key")
        base_url = os.environ.get("QWEN_BASE_URL", "https://api.together.xyz/v1") 
        self.client = AsyncOpenAI(api_key=api_key, base_url=base_url)
        self.model = os.environ.get("QWEN_MODEL_NAME", "Qwen/Qwen2.5-72B-Instruct-Turbo")
        
    async def generate_strategy(self, context: Dict[str, Any]) -> LLMDecisionOutput:
        user_prompt = build_prompt_from_context(context)
        
        response = await self.client.chat.completions.create(
            model=self.model,
            messages=[
                {"role": "system", "content": SYSTEM_PROMPT},
                {"role": "user", "content": user_prompt}
            ],
            response_format={"type": "json_object"},
            temperature=0.2,
            max_tokens=1024
        )
        
        raw_json = response.choices[0].message.content
        data = json.loads(raw_json)
        return LLMDecisionOutput(**data)
