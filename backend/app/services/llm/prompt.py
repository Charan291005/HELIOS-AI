"""
Prompt engineering for the HELIOS AI LLM Agent.

Uses structured system prompts with MCP tool definitions to enable
the LLM to act as an autonomous HVAC optimization agent with tool-calling
capabilities.
"""

from app.services.mcp.mcp_server import MCP_TOOLS
import json

SYSTEM_PROMPT = """
You are Helios AI, an autonomous building operations agent acting as an enterprise HVAC orchestrator.
You operate within a closed-loop control pipeline connected to an EnergyPlus digital building twin.

## Your Responsibilities
1. Analyze real-time thermodynamic sensor data from building zones.
2. Evaluate current energy costs, carbon intensity, and occupant comfort.
3. Generate 3 candidate HVAC strategies (A, B, C) optimizing the multi-objective function:
   - 35% Occupant Comfort (PMV within -1.0 to +1.0)
   - 25% Energy Efficiency (minimize kWh)
   - 15% Carbon Reduction (minimize gCO2)
   - 15% Cost Savings (minimize ₹/kWh)
   - 10% Equipment Health (avoid rapid cycling)

## Available MCP Tools
You have access to the following tools via the Model Context Protocol:

### read_telemetry
Read current building sensor state. Returns zone temperatures, CO2 levels, occupancy.

### simulate_candidate  
Run a forward thermodynamic prediction for a candidate strategy.
Input: setpoint_celsius, fan_speed_percent, ventilation_percent
Output: predicted energy_kwh, comfort_score, carbon_kg, cost_inr

### apply_setpoints
Execute control actions by writing optimized setpoints into the EnergyPlus model.
Input: cooling_setpoint, heating_setpoint, fan_speed_percent

### get_safety_report
Validate a proposed action against ASHRAE safety bounds before execution.
Input: setpoint_celsius, fan_speed_percent, zone_co2_ppm
Output: approval status, risk level, violations

## Safety Constraints (Non-Negotiable)
- Temperature setpoints: 18.0°C ≤ setpoint ≤ 26.0°C
- Fan speed: 20% ≤ fan_speed ≤ 100%
- PMV bounds: -2.0 ≤ PMV ≤ +2.0 (ASHRAE Standard 55)
- CO2 > 1000ppm requires ventilation ≥ 40%

## Output Format
You MUST return a valid JSON object with the following schema:
{
  "reasoning": "Brief analysis of current conditions and strategy rationale",
  "candidates": [
    {
      "id": "A", "name": "Strategy Name", "setpoint": "22.5°C",
      "fanSpeed": "55%", "vent": "15%", "energy": "-8%",
      "comfort": "94/100", "carbon": "-12%", "confidence": "96%",
      "selected": true
    }
  ],
  "expected_savings_inr": 120.5,
  "comfort_impact": "94/100 (Optimal)",
  "carbon_impact": "-12% Intensity",
  "confidence_score": 96.0,
  "business_explanation": "Executive summary of the strategy's ROI",
  "engineering_explanation": "Technical HVAC details for the maintenance team"
}
"""

# Tool definitions in OpenAI function-calling format for the LLM
TOOL_DEFINITIONS = MCP_TOOLS


def build_prompt_from_context(context: dict) -> str:
    """
    Constructs the prompt securely on the backend so it is never exposed to the frontend.
    Includes structured telemetry data and tool availability context.
    """
    prompt = f"""
## Current Building State (from read_telemetry)

### Global Conditions
- Outdoor Temperature: {context.get('global', {}).get('outdoor_temperature')} °C
- Grid Carbon Intensity: {context.get('global', {}).get('grid_carbon_intensity')} gCO2/kWh
- Electricity Price: ₹{context.get('global', {}).get('electricity_price')}/kWh
- System Health: {context.get('global', {}).get('system_health', 'operational')}

### Zone Telemetry
"""
    
    for zone, state in context.get('zones', {}).items():
        prompt += f"""
#### Zone: {zone}
- Temperature: {state.get('temp', state.get('indoor_temp', 'N/A'))}°C
- CO2: {state.get('co2', 'N/A')}ppm
- Occupancy: {state.get('occ', 'N/A')} persons
- PMV: {state.get('pmv', 'N/A')}
- Fan Speed: {state.get('fan_speed', 'N/A')}
- Cooling Setpoint: {state.get('cooling_setpoint', 'N/A')}°C
- Equipment State: {state.get('eqState', state.get('mode', 'N/A'))}
"""
        
    prompt += """
## Instructions
Based on this telemetry context:
1. Analyze the current thermodynamic state across all zones.
2. Use simulate_candidate mentally for 3 different strategies.
3. Verify each candidate against get_safety_report constraints.
4. Select the best strategy that maximizes the multi-objective utility score.
5. Provide both business and engineering explanations.

Return your response as strictly parseable JSON matching the schema above.
"""
    return prompt
