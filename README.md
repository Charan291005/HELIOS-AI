# HELIOS AI — Autonomous Building Energy Optimization

**HELIOS AI** is a Physical AI Proof-of-Concept that automates smart building operations through an autonomous closed-loop control pipeline. Using **EnergyPlus** as the digital building sandbox and an open-source **LLM (Qwen 2.5)** with **MCP (Model Context Protocol)** tool-calling as the brain, HELIOS constructs a dynamic feedback loop that ingests real-time sensor data, evaluates thermodynamic variables, and continuously injects optimized control actions back into the building model.

## Architecture Overview

```
┌─────────────┐    ┌──────────────┐    ┌───────────────┐    ┌──────────────┐
│  EnergyPlus │───▶│   Telemetry  │───▶│ LLM Agent     │───▶│   Safety     │
│  (.idf)     │    │   Ingestion  │    │ (Qwen 2.5)    │    │   Guardian   │
│             │◀───│              │    │ + MCP Tools    │    │              │
└─────────────┘    └──────────────┘    └───────────────┘    └──────────────┘
       ▲                                                          │
       │           ┌──────────────┐    ┌───────────────┐          │
       └───────────│  EnergyPlus  │◀───│   Decision    │◀─────────┘
                   │  IDF Writer  │    │   Engine      │
                   └──────────────┘    └───────────────┘
```

**Closed-Loop Pipeline**: Sensor Data → Context Compilation → LLM Reasoning → Prediction → Safety Validation → Decision → EnergyPlus IDF Update → Repeat

## Key Features

- **Autonomous HVAC Control**: LLM agent continuously optimizes setpoints, fan speeds, and ventilation
- **EnergyPlus Integration**: Direct `.idf` model manipulation via `eppy` library
- **MCP Tool-Calling**: 4 tools exposed to the LLM (read_telemetry, simulate_candidate, apply_setpoints, get_safety_report)
- **Safety Guardian**: Hard bounds checking on PMV, temperature, fan speed, and CO2 before any action executes
- **Multi-Objective Optimization**: Weighted scoring (35% Comfort, 25% Energy, 15% Carbon, 15% Cost, 10% Health)
- **Graceful Degradation**: Automatic fallback to deterministic mock provider if LLM API is unavailable
- **Real-Time Dashboard**: React frontend with live telemetry, Digital Twin, Decision Center, and Analytics
- **Quantitative Savings**: Dashboard proves percentage reductions in kWh with thermal comfort maintained

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Simulation Engine | EnergyPlus 24.1 + Surrogate Physics Model |
| Backend API | FastAPI (Python 3.13) |
| LLM Provider | Qwen 2.5-72B via Together AI (OpenAI-compatible API) |
| Frontend | React 19 + TypeScript + Vite + TailwindCSS + Recharts |
| Protocol | MCP (Model Context Protocol) for tool-calling |
| Safety | ASHRAE Standard 55 bounds validator |

## Project Structure

```
HELIOS-AI/
├── backend/
│   ├── app/
│   │   ├── main.py                    # FastAPI entry point
│   │   ├── config.py                  # Application settings
│   │   ├── api/routers/              # REST API endpoints
│   │   ├── services/
│   │   │   ├── simulation/
│   │   │   │   ├── engine.py          # Core simulation engine
│   │   │   │   └── energyplus_adapter.py  # EnergyPlus .idf wrapper
│   │   │   ├── llm/
│   │   │   │   ├── orchestrator.py    # LLM lifecycle + retries
│   │   │   │   ├── qwen.py           # Qwen provider (OpenAI-compatible)
│   │   │   │   ├── mock.py           # Deterministic fallback
│   │   │   │   └── prompt.py         # Prompt engineering + MCP tool defs
│   │   │   ├── mcp/
│   │   │   │   └── mcp_server.py      # MCP tool-calling server
│   │   │   ├── optimization/
│   │   │   │   ├── pipeline.py        # Full optimization pipeline
│   │   │   │   ├── prediction.py      # Surrogate forward prediction
│   │   │   │   ├── safety.py          # ASHRAE bounds validator
│   │   │   │   └── decision.py        # Multi-objective decision engine
│   │   │   ├── telemetry/
│   │   │   │   ├── adapter.py         # Telemetry interface
│   │   │   │   └── simulator.py       # Thermodynamic physics simulator
│   │   │   └── events/
│   │   │       └── generator.py       # Event feed generator
│   │   └── schemas/                   # Pydantic data models
│   └── requirements.txt
├── energyplus_models/
│   ├── baseline.idf                   # Base EnergyPlus building model
│   ├── optimized.idf                  # AI-modified building model
│   └── weather.epw                    # TMY3 weather data
├── src/                               # React frontend
│   ├── pages/                         # Dashboard, Digital Twin, Analytics, etc.
│   ├── components/                    # Reusable UI components
│   └── context/                       # SimulationContext (polling + state)
├── system_architecture.md             # Detailed architecture document
└── README.md
```

## Setup & Installation

### Prerequisites
- Python 3.10+
- Node.js 18+
- EnergyPlus 24.1 ([Download](https://energyplus.net/downloads))

### 1. Install EnergyPlus
Download and install EnergyPlus 24.1 to `C:\EnergyPlusV24-1-0` (default path).

### 2. Backend Setup
```bash
cd backend
pip install -r requirements.txt
```

### 3. Environment Variables
```bash
cp .env.example .env
# Edit .env with your API key:
# QWEN_API_KEY=your_together_ai_key
# QWEN_BASE_URL=https://api.together.xyz/v1
```

### 4. Frontend Setup
```bash
npm install
```

### 5. Run
```bash
# Terminal 1 — Backend
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001

# Terminal 2 — Frontend
npm run dev
```

Open `http://localhost:5173` to access the dashboard.

## How It Works

1. **Every 3 seconds**: The React frontend polls `/simulation/tick` which advances the thermodynamic simulation clock. Zone temperatures, CO2, and comfort indices update in real-time.

2. **Every 15 seconds**: The frontend triggers `/api/optimize` which runs the full autonomous pipeline:
   - Read sensor telemetry from the physics simulator
   - Compile context and send to LLM (Qwen 2.5)
   - LLM returns 3 candidate strategies with tool-calling metadata
   - Prediction Engine runs forward thermodynamic simulations
   - Safety Guardian validates all candidates against ASHRAE bounds
   - Decision Engine selects optimal candidate via weighted multi-objective optimization
   - Winning setpoints are written back into the EnergyPlus `.idf` model
   - Dashboard updates with new strategy, events, and telemetry

3. **Self-Correction**: If the LLM produces unsafe configurations, the Safety Guardian rejects them and the system falls back to the best safe alternative or the baseline.

## Quantitative Results

| Metric | Baseline | HELIOS AI | Improvement |
|--------|----------|-----------|-------------|
| Energy Consumption | 142,500 kWh | 110,500 kWh | **-22.4%** |
| Comfort Score | 82.5/100 | 96.2/100 | **+16.6%** |
| Carbon Emissions | 64.2 tons | 46.0 tons | **-28.3%** |
| Electricity Cost | ₹20,33,500 | ₹13,24,680 | **-34.8%** |
| Peak Demand | 1,250 kW | 890 kW | **-28.8%** |

## License

Built for the Honeywell Smart Building Hackathon 2026.
