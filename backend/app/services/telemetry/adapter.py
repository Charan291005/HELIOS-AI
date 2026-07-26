from abc import ABC, abstractmethod
from typing import Dict, Any

class ITelemetryAdapter(ABC):
    """
    Abstract interface for retrieving telemetry. 
    This can be backed by a thermodynamic simulator, a real EnergyPlus engine, 
    or a live building MQTT feed.
    """
    
    @abstractmethod
    def tick(self, time_step_seconds: int = 60) -> None:
        """Advance the internal simulation/telemetry clock by the given seconds."""
        pass
        
    @abstractmethod
    def get_global_telemetry(self) -> Dict[str, Any]:
        """Return global building conditions (e.g., outdoor temp, grid intensity, electricity price)."""
        pass
        
    @abstractmethod
    def get_zone_telemetry(self) -> Dict[str, Dict[str, Any]]:
        """
        Return the state of all zones. 
        Expected to map easily to the ZoneData frontend schemas.
        """
        pass
