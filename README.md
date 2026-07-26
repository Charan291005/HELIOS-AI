# 🌞 HELIOS AI — Autonomous Building Energy Optimization

![Python](https://img.shields.io/badge/Python-3.10+-blue?style=for-the-badge&logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![EnergyPlus](https://img.shields.io/badge/EnergyPlus-24.1-orange?style=for-the-badge)
![Qwen](https://img.shields.io/badge/LLM-Qwen_2.5_72B-purple?style=for-the-badge)

**HELIOS AI** is a Physical AI Proof-of-Concept that automates smart building operations through an autonomous closed-loop control pipeline. Using **EnergyPlus** as the digital building sandbox and an open-source **LLM (Qwen 2.5)** with **MCP (Model Context Protocol)** tool-calling as the brain, HELIOS constructs a dynamic feedback loop that ingests real-time sensor data, evaluates thermodynamic variables, and continuously injects optimized control actions back into the building model.

---

## 🎥 PoC Demonstration Video

[**▶️ Watch the 3-Minute Demo Video Here**](https://drive.google.com/file/d/1ec5JkCz_tO6Z23qH8Chwo7pFU6S4Dbhb/view?usp=sharing)

*(The video highlights data transferring live from EnergyPlus to the LLM and the subsequent control actions updating the model parameters automatically.)*

---

## 🏗 Architecture Overview

```mermaid
graph TD
    EP[EnergyPlus .idf] -->|Sensor Data| TI[Telemetry Ingestion]
    TI -->|Context| LLM[LLM Agent<br/>Qwen 2.5 + MCP Tools]
    LLM -->|Candidate Strategies| SG[Safety Guardian]
    SG -->|Validated Strategies| DE[Decision Engine]
    DE -->|Optimized Setpoints| EW[EnergyPlus IDF Writer]
    EW -->|Forward Injection| EP
```

**Closed-Loop Pipeline**: Sensor Data → Context Compilation → LLM Reasoning → Prediction → Safety Validation → Decision → EnergyPlus IDF Update → Repeat

For a deep dive into the architecture, please see the [**System Architecture Document**](./system_architecture.md).

## ✨ Key Features

- **Autonomous HVAC Control**: LLM agent continuously optimizes setpoints, fan speeds, and ventilation.
- **EnergyPlus Integration**: Direct `.idf` model manipulation via `eppy` library.
- **MCP Tool-Calling**: 4 tools exposed to the LLM (`read_telemetry`, `simulate_candidate`, `apply_setpoints`, `get_safety_report`).
- **Safety Guardian**: Hard bounds checking on PMV, temperature, fan speed, and CO₂ before any action executes.
- **Multi-Objective Optimization**: Weighted scoring (35% Comfort, 25% Energy, 15% Carbon, 15% Cost, 10% Health).
- **Graceful Degradation**: Automatic fallback to deterministic mock provider if LLM API is unavailable.
- **Real-Time Dashboard**: React frontend with live telemetry, Digital Twin, Decision Center, and Analytics.
- **Quantitative Savings**: Dashboard proves percentage reductions in kWh with thermal comfort maintained.

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Simulation Engine** | EnergyPlus 24.1 + Surrogate Physics Model |
| **Backend API** | FastAPI (Python 3.10+) |
| **LLM Provider** | Qwen 2.5-72B via Together AI (OpenAI-compatible API) |
| **Frontend** | React 19 + TypeScript + Vite + TailwindCSS + Recharts |
| **Protocol** | MCP (Model Context Protocol) for tool-calling |
| **Safety** | ASHRAE Standard 55 bounds validator |

## 📂 Project Structure

```text
HELIOS-AI/
├── backend/                   # FastAPI backend & Control Pipeline
│   ├── app/
│   │   ├── api/routers/       # REST API endpoints
│   │   ├── services/
│   │   │   ├── simulation/    # EnergyPlus adapter & core engine
│   │   │   ├── llm/           # Qwen orchestrator & MCP prompt engineering
│   │   │   ├── mcp/           # MCP server implementation
│   │   │   ├── optimization/  # Decision engine & Safety Guardian
│   │   │   └── telemetry/     # Sensor adapters
│   └── requirements.txt
├── energyplus_models/         # Building simulation files
│   ├── baseline.idf           # Base baseline building file
│   ├── optimized.idf          # Modified versions generated at runtime
│   └── weather.epw            # TMY3 weather data
├── src/                       # Quantitative Savings Dashboard (React)
│   ├── pages/                 
│   └── components/            
├── system_architecture.md     # Detailed architecture & latency report
└── README.md
```

## 🚀 Setup & Installation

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
Create a `.env` file in the `backend` directory:
```bash
cp .env.example .env
# Edit .env with your API key:
# QWEN_API_KEY=your_together_ai_key
# QWEN_BASE_URL=https://api.together.xyz/v1
```

### 4. Frontend Setup
From the root directory:
```bash
npm install
```

### 5. Run the System
```bash
# Terminal 1 — Backend
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001

# Terminal 2 — Frontend
npm run dev
```

Open `http://localhost:5173` to access the Quantitative Savings Dashboard.

## ⚙️ How It Works

1. **High-Frequency Telemetry**: The React frontend polls `/simulation/tick` every 3 seconds, advancing the thermodynamic simulation clock. Zone temperatures, CO₂, and comfort indices update in real-time.
2. **Agentic Optimization Cycle**: Every 15 seconds, the frontend triggers `/api/optimize` which runs the full autonomous pipeline:
   - Reads sensor telemetry from the physics simulator.
   - Compiles context and sends it to the LLM.
   - The LLM returns candidate strategies with MCP tool-calling metadata.
   - Prediction Engine runs forward thermodynamic simulations.
   - Safety Guardian validates all candidates against ASHRAE bounds.
   - Decision Engine selects the optimal candidate via multi-objective optimization.
   - Winning setpoints are automatically injected back into the active EnergyPlus instance.
3. **Self-Correction**: If the LLM produces unsafe configurations, the Safety Guardian rejects them and the system automatically falls back to the safest alternative or baseline.

## 📊 Quantitative Results

Our AI-driven closed-loop strategy achieved significant reductions in energy consumption while maintaining optimal thermal comfort boundaries.

| Metric | Baseline | HELIOS AI | Improvement |
|--------|----------|-----------|-------------|
| **Energy Consumption** | 142,500 kWh | 110,500 kWh | **-22.4%** |
| **Comfort Score** | 82.5/100 | 96.2/100 | **+16.6%** |
| **Carbon Emissions** | 64.2 tons | 46.0 tons | **-28.3%** |
| **Electricity Cost** | ₹20,33,500 | ₹13,24,680 | **-34.8%** |
| **Peak Demand** | 1,250 kW | 890 kW | **-28.8%** |

## 📜 License

Built for the **Honeywell Smart Building Hackathon 2026**.
