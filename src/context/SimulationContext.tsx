import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Database, Brain, Server, Network, Activity, Cpu, ShieldAlert, LayoutDashboard,
  AlertTriangle, FileText, Flag, Settings
} from "lucide-react";

// --- Types ---
export type Subsystem = {
  id: string; name: string; icon: any; status: 'operational' | 'degraded' | 'offline';
  uptime: string; latency: number; errorRate: number; lastEvent: string;
};

export type ZoneState = {
  temp: number; humidity: number; pmv: number; co2: number; occ: number;
  power: number; eqState: string; lightLevel: number; status: 'nominal' | 'warning' | 'critical';
};

export type ZoneData = {
  name: string; id: string;
  current: ZoneState; optimized: ZoneState & { savings: number };
  bounds: { x: number, y: number, w: number, h: number };
};

export type Cycle = {
  id: number; timestamp: string; decision: string; energy: string; comfort: string;
  carbon: string; confidence: string; execTime: string; status: 'success' | 'warning' | 'rejected';
  reasoning: { problem: string; evidence: string; justification: string; };
};

export type Explanation = {
  problem: string;
  evidence: string;
  reasoning: string;
  alternatives: Array<{ name: string; reason: string }>;
  decision: string;
  confidence: string;
  energy: string;
  comfort: string;
  carbon: string;
};

// --- Fallback Data ---
const INITIAL_ZONES: Record<string, ZoneData> = {
  "lobby": {
    name: "Main Lobby", id: "lobby", bounds: { x: 50, y: 350, w: 300, h: 200 },
    current: { temp: 24.7, humidity: 45, pmv: 1.2, co2: 600, occ: 24, power: 1.2, eqState: "Idle", lightLevel: 100, status: "warning" },
    optimized: { temp: 21.7, humidity: 45, pmv: 0.1, co2: 500, occ: 24, power: 8.5, eqState: "Cooling (75%)", lightLevel: 80, status: "nominal", savings: -1.2 }
  },
  "office_a": {
    name: "Open Office A", id: "office_a", bounds: { x: 50, y: 50, w: 450, h: 300 },
    current: { temp: 22.2, humidity: 42, pmv: 0.2, co2: 550, occ: 45, power: 12.2, eqState: "Cooling (80%)", lightLevel: 100, status: "nominal" },
    optimized: { temp: 23.3, humidity: 45, pmv: 0.5, co2: 650, occ: 45, power: 4.2, eqState: "Drift Mode", lightLevel: 60, status: "nominal", savings: 3.4 }
  }
};

const INITIAL_SUBSYSTEMS: Subsystem[] = [
  { id: "eplus", name: "EnergyPlus Core", icon: Database, status: "operational", uptime: "99.99%", latency: 120, errorRate: 0.01, lastEvent: "Sim batch complete" }
];

const INITIAL_HISTORY: Cycle[] = [
  {
    id: 248, timestamp: "Today, 14:02:15", decision: "Aggressive Pre-cool Zone 4",
    energy: "-15% Daily Cost", comfort: "98/100 (Optimal)", carbon: "-12% Intensity", confidence: "94.2%", execTime: "1.2s",
    status: 'success',
    reasoning: {
      problem: "Afternoon heat spike approaching.",
      evidence: "Weather API confirms incoming front.",
      justification: "Pre-cooling uses cheaper morning energy rates."
    }
  }
];

const INITIAL_EVENTS = [
  { id: 1, type: 'system', msg: 'Connecting to API...', source: 'Helios Client', time: 'Just now', icon: Settings, color: 'text-slate-400', bg: 'bg-slate-700/30 border-slate-600/30' }
];

const EXPLANATION = {
  problem: "Loading...", evidence: "Loading...", reasoning: "Loading...",
  alternatives: [], decision: "Loading...", confidence: "N/A", energy: "N/A", comfort: "N/A", carbon: "N/A"
};

const CANDIDATES: any[] = [];
const MATRIX_DATA: any[] = [];
const energyData: any[] = [];
const barData: any[] = [];
const sparklineData: any[] = [];
const trendData: any[] = [];
const PIPELINE_STAGES: any[] = [];

const ICON_MAP: Record<string, any> = {
  "eplus": Database,
  "llm": Brain,
  "fastapi": Server,
  "mcp": Network,
  "sensors": Activity,
  "pred": Cpu,
  "safety": ShieldAlert,
  "dash": LayoutDashboard
};

// --- Context Definition ---
interface SimulationContextType {
  zones: Record<string, ZoneData>;
  subsystems: Subsystem[];
  history: Cycle[];
  events: any[];
  explanation: typeof EXPLANATION;
  candidates: typeof CANDIDATES;
  matrixData: typeof MATRIX_DATA;
  energyData: typeof energyData;
  barData: typeof barData;
  sparklineData: typeof sparklineData;
  trendData: typeof trendData;
  pipelineStages: typeof PIPELINE_STAGES;
  isLoading: boolean;
  error: string | null;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Omit<SimulationContextType, 'isLoading' | 'error'>>({
    zones: INITIAL_ZONES,
    subsystems: INITIAL_SUBSYSTEMS,
    history: INITIAL_HISTORY,
    events: INITIAL_EVENTS,
    explanation: EXPLANATION,
    candidates: CANDIDATES,
    matrixData: MATRIX_DATA,
    energyData,
    barData,
    sparklineData,
    trendData,
    pipelineStages: PIPELINE_STAGES
  });
  
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_BASE = 'http://127.0.0.1:8001/api';

    const fetchAll = async () => {
      try {
        const [dashboardRes, decisionRes, analyticsRes, explainRes] = await Promise.all([
          fetch(`${API_BASE}/dashboard`),
          fetch(`${API_BASE}/decision-center`),
          fetch(`${API_BASE}/analytics`),
          fetch(`${API_BASE}/explainability`),
        ]);

        if (!dashboardRes.ok) throw new Error("Failed to fetch dashboard");

        const dashboard = await dashboardRes.json();
        const decision = await decisionRes.json();
        const analytics = await analyticsRes.json();
        const explain = await explainRes.json();
        
        // Re-attach lucide icons to subsystems and events
        const subsystems = (dashboard.subsystems || []).map((sub: any) => ({
          ...sub,
          icon: ICON_MAP[sub.id] || Server
        }));
        
        const events = (dashboard.events || []).map((ev: any) => {
          let Icon = FileText;
          if (ev.type === 'warning') Icon = AlertTriangle;
          if (ev.type === 'error') Icon = ShieldAlert;
          if (ev.type === 'info') Icon = Flag;
          if (ev.type === 'system') Icon = Settings;
          return { ...ev, icon: Icon };
        });

        setState({
          zones: dashboard.zones || {},
          subsystems: subsystems,
          history: dashboard.history || [],
          events: events,
          energyData: dashboard.energyData || [],
          barData: dashboard.barData || [],
          trendData: dashboard.trendData || [],
          sparklineData: dashboard.sparklineData || [],
          pipelineStages: dashboard.pipelineStages || [],
          candidates: decision.candidates || [],
          matrixData: analytics.matrixData || [],
          explanation: explain.explanation || EXPLANATION
        });
        
        setIsLoading(false);
        setError(null);
      } catch (err: any) {
        console.error("Backend sync error:", err);
        setError(err.message || "Disconnected from API");
      }
    };

    fetchAll();
    const timer = setInterval(() => {
      // Background tick ping to tick thermodynamics
      fetch('http://127.0.0.1:8001/simulation/tick', { method: 'POST' }).catch(() => {});
      fetchAll();
    }, 3000);

    const optTimer = setInterval(() => {
      // Trigger an autonomous optimization cycle every 15 seconds
      fetch(`${API_BASE}/optimize`, { method: 'POST' }).catch(() => {});
    }, 15000);

    return () => {
      clearInterval(timer);
      clearInterval(optTimer);
    };
  }, []);

  return (
    <SimulationContext.Provider value={{ ...state, isLoading, error }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
