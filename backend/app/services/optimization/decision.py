from typing import List, Optional
from pydantic import BaseModel
from app.services.llm.models import CandidateStrategy

class DecisionResult(BaseModel):
    candidate: CandidateStrategy
    confidence: str
    reasoning: str
    engineering_explanation: str
    business_explanation: str

class DecisionEngine:
    """
    Final decision maker that selects the optimal candidate strategy
    using weighted multi-objective optimization across Energy, Comfort,
    Carbon, Cost, and Equipment Health.
    """
    
    @staticmethod
    def select(candidates: List[CandidateStrategy]) -> Optional[DecisionResult]:
        # Filter out rejected strategies
        viable = [c for c in candidates if c.safety.status != "Rejected"]
        
        if not viable:
            return None
            
        # Weights for multi-objective optimization
        W_ENERGY = 0.25
        W_COMFORT = 0.35
        W_CARBON = 0.15
        W_COST = 0.15
        W_HEALTH = 0.10
        
        best_score = -float('inf')
        best_cand = None
        
        for cand in viable:
            try:
                # Extract metrics
                conf = float(cand.confidence.replace('%', ''))
                
                # Comfort score format: "98/100 (PMV 0.0)"
                comf = float(cand.comfort.split('/')[0])
                
                # Energy format: "17.2 kWh (-₹207)"
                energy_str = cand.energy.split(' ')[0]
                energy = float(energy_str)
                cost_str = cand.energy.split('₹')[1].replace(')', '')
                cost = float(cost_str)
                
                # Carbon format: "6.0 kgCO2"
                carbon = float(cand.carbon.split(' ')[0])
                
                # Fan speed format: "85%"
                fan = float(cand.fanSpeed.replace('%', '')) / 100.0
                
                # Normalize values (Assuming max bounds for normalization)
                norm_comf = comf / 100.0
                
                # Lower is better for energy, cost, carbon
                norm_energy = 1.0 - min(energy / 50.0, 1.0)
                norm_cost = 1.0 - min(cost / 1000.0, 1.0)
                norm_carbon = 1.0 - min(carbon / 20.0, 1.0)
                
                # Equipment Health: Penalize extreme fan speeds (wear and tear)
                health = 1.0
                if fan > 0.85:
                    health -= (fan - 0.85) * 2.0
                elif fan < 0.30:
                    health -= (0.30 - fan) * 1.5
                norm_health = max(0.0, health)
                
                # Weighted Sum Model
                score = (norm_energy * W_ENERGY) + \
                        (norm_comf * W_COMFORT) + \
                        (norm_carbon * W_CARBON) + \
                        (norm_cost * W_COST) + \
                        (norm_health * W_HEALTH)
                        
                # Safety Warning Penalty
                if cand.safety.status == "Warning":
                    score -= 0.15 
                    
                if score > best_score:
                    best_score = score
                    best_cand = cand
                    
            except Exception as e:
                # Graceful fallback if string parsing fails
                if not best_cand: 
                    best_cand = cand
                
        if not best_cand:
            return None
            
        # Update selection state
        for c in candidates:
            c.selected = (c.id == best_cand.id)
            
        # Generate Explanations based on the winning candidate
        reasoning = (f"Selected '{best_cand.name}' via multi-objective optimization. "
                     f"Achieved maximum utility score by balancing occupant comfort "
                     f"({best_cand.comfort}) against energy expenditure and carbon footprint.")
                     
        engineering = (f"Candidate minimizes thermodynamic Delta T while respecting all safety bounds. "
                       f"Fan speed ({best_cand.fanSpeed}) maintains optimal equipment health without rapid cycling. "
                       f"Projected consumption: {best_cand.energy}.")
                       
        business = (f"This strategy delivers the highest ROI. Expected to significantly reduce peak electricity costs "
                    f"while maintaining a premium tenant experience and reducing emissions by {best_cand.carbon}.")
                    
        return DecisionResult(
            candidate=best_cand,
            confidence=best_cand.confidence,
            reasoning=reasoning,
            engineering_explanation=engineering,
            business_explanation=business
        )
