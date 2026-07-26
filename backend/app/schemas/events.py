from pydantic import BaseModel
from typing import Any

class Event(BaseModel):
    id: int
    type: str
    msg: str
    source: str
    time: str
    icon: Any # Omitted from final payload or represented as string
    color: str
    bg: str
