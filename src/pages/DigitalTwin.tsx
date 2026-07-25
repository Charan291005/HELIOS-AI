import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Thermometer, Wind, Users, CloudFog, Map, Settings, Zap, DollarSign, Lightbulb
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Mock Data structure for zones ---
type ZoneState = {
  temp: number;
  humidity: number;
  pmv: number;
  co2: number;
  occ: number;
  power: number;
  eqState: string;
  lightLevel: number;
  status: 'nominal' | 'warning' | 'critical';
};

type ZoneData = {
  name: string;
  id: string;
  current: ZoneState;
  optimized: ZoneState & { savings: number };
  bounds: { x: number, y: number, w: number, h: number };
};

const ZONES: Record<string, ZoneData> = {
  "lobby": {
    name: "Main Lobby", id: "lobby", bounds: { x: 50, y: 350, w: 300, h: 200 },
    current: { temp: 76.5, humidity: 45, pmv: 1.2, co2: 600, occ: 24, power: 1.2, eqState: "Idle", lightLevel: 100, status: "warning" },
    optimized: { temp: 71.0, humidity: 45, pmv: 0.1, co2: 500, occ: 24, power: 8.5, eqState: "Cooling (75%)", lightLevel: 80, status: "nominal", savings: -1.2 } // spends power to cool
  },
  "office_a": {
    name: "Open Office A", id: "office_a", bounds: { x: 50, y: 50, w: 450, h: 300 },
    current: { temp: 72.0, humidity: 42, pmv: 0.2, co2: 550, occ: 45, power: 12.2, eqState: "Cooling (80%)", lightLevel: 100, status: "nominal" },
    optimized: { temp: 74.0, humidity: 45, pmv: 0.5, co2: 650, occ: 45, power: 4.2, eqState: "Drift Mode", lightLevel: 60, status: "nominal", savings: 3.4 } // saves power by drifting
  },
  "conf_1": {
    name: "Conference Rm 1", id: "conf_1", bounds: { x: 500, y: 50, w: 250, h: 150 },
    current: { temp: 68.0, humidity: 35, pmv: -1.2, co2: 400, occ: 0, power: 5.5, eqState: "Cooling (60%)", lightLevel: 100, status: "warning" },
    optimized: { temp: 75.0, humidity: 40, pmv: 0.0, co2: 400, occ: 0, power: 0.5, eqState: "Ventilation Only", lightLevel: 0, status: "nominal", savings: 2.1 } // turns off cooling and lights for empty room
  },
  "server_rm": {
    name: "Server Core", id: "server_rm", bounds: { x: 500, y: 200, w: 250, h: 150 },
    current: { temp: 75.5, humidity: 40, pmv: 1.5, co2: 400, occ: 0, power: 8.0, eqState: "Cooling (40%)", lightLevel: 100, status: "critical" },
    optimized: { temp: 64.0, humidity: 30, pmv: -1.5, co2: 400, occ: 0, power: 28.5, eqState: "Max Cooling (100%)", lightLevel: 0, status: "nominal", savings: -8.5 } // critical cool down
  },
  "cafe": {
    name: "Cafeteria", id: "cafe", bounds: { x: 350, y: 350, w: 400, h: 200 },
    current: { temp: 73.0, humidity: 55, pmv: 0.5, co2: 850, occ: 55, power: 4.8, eqState: "Ventilation (40%)", lightLevel: 100, status: "nominal" },
    optimized: { temp: 72.5, humidity: 48, pmv: 0.2, co2: 550, occ: 55, power: 6.2, eqState: "Ventilation (100%)", lightLevel: 80, status: "nominal", savings: -0.4 } // pushes fresh air
  }
};

// Map temperature (64 - 78) to an HSL color for the gradient. 
// Cool = Blue (220), Hot = Orange/Red (15)
const getTempColor = (temp: number) => {
  const t = Math.max(0, Math.min(1, (temp - 64) / 14)); // 0 = 64 (cool), 1 = 78 (hot)
  const hue = (1 - t) * 220 + t * 15;
  return `hsla(${hue}, 80%, 50%, 0.15)`;
};

export function DigitalTwin() {
  const [activeZone, setActiveZone] = useState<string | null>("office_a");
  const [isOptimized, setIsOptimized] = useState(false);
  
  // Ticking state for "current" unoptimized view to simulate live telemetry
  const [liveZones, setLiveZones] = useState(ZONES);

  useEffect(() => {
    if (isOptimized) return;
    
    const timer = setInterval(() => {
      setLiveZones(prev => {
        const next = { ...prev };
        Object.keys(next).forEach(key => {
          const z = { ...next[key] };
          z.current = { ...z.current };
          z.current.temp += (Math.random() * 0.2 - 0.1);
          z.current.co2 = Math.max(400, Math.floor(z.current.co2 + (Math.random() * 10 - 5)));
          next[key] = z;
        });
        return next;
      });
    }, 2500);
    return () => clearInterval(timer);
  }, [isOptimized]);

  const selectedData = activeZone ? liveZones[activeZone] : null;
  const activeState = selectedData ? (isOptimized ? selectedData.optimized : selectedData.current) : null;

  return (
    <div className="p-5 lg:p-6 space-y-4 max-w-[1600px] mx-auto h-[calc(100vh-48px)] flex flex-col">
      <div className="page-header shrink-0">
        <div>
          <h1>Interactive Digital Twin</h1>
          <p>Spatial visualization of AI optimizations and thermodynamic impact.</p>
        </div>
        
        {/* State Toggle */}
        <div className="flex bg-surface border border-white/[0.08] p-1 rounded-lg">
          <button 
            onClick={() => setIsOptimized(false)}
            className={cn(
              "px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-300",
              !isOptimized ? "bg-white/[0.08] text-white shadow-sm" : "text-text-muted hover:text-white"
            )}
          >
            Current State
          </button>
          <button 
            onClick={() => setIsOptimized(true)}
            className={cn(
              "px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-300",
              isOptimized ? "bg-accent/20 text-accent shadow-sm" : "text-text-muted hover:text-white"
            )}
          >
            AI Optimized
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
        
        {/* Left: SVG Floor Plan */}
        <Card className="flex-1 flex flex-col relative overflow-hidden">
          <CardHeader className="absolute top-0 left-0 z-20 bg-gradient-to-b from-[#080A0F] via-[#080A0F]/80 to-transparent w-full pb-8 pointer-events-none">
            <CardTitle className="flex items-center">
              <Map className="mr-2 h-4 w-4 text-accent" strokeWidth={2} />
              Floor 4 — Thermodynamic Model
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 p-0 flex items-center justify-center relative bg-[#080A0F] overflow-hidden">
            <div className="w-full max-w-4xl aspect-[4/3] p-8">
              <svg viewBox="0 0 800 600" className="w-full h-full">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1"/>
                  </pattern>

                  {/* Generate radial gradients for each zone based on its active temperature */}
                  {Object.values(liveZones).map(z => {
                    const state = isOptimized ? z.optimized : z.current;
                    return (
                      <radialGradient key={`grad-${z.id}`} id={`grad-${z.id}`} cx="50%" cy="50%" r="70%">
                        <stop offset="0%" stopColor={getTempColor(state.temp)} />
                        <stop offset="100%" stopColor="transparent" />
                      </radialGradient>
                    );
                  })}
                </defs>
                <rect width="800" height="600" fill="url(#grid)" />
                
                {/* Building Outline */}
                <rect x="50" y="50" width="700" height="500" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" rx="6" />

                {Object.values(liveZones).map(z => {
                  const isActive = activeZone === z.id;
                  const state = isOptimized ? z.optimized : z.current;
                  
                  return (
                    <g key={z.id} onClick={() => setActiveZone(z.id)} className="cursor-pointer group">
                      
                      {/* Base Room Box */}
                      <rect 
                        x={z.bounds.x} y={z.bounds.y} width={z.bounds.w} height={z.bounds.h} 
                        className={cn(
                          "transition-all duration-300", 
                          isActive ? "stroke-accent" : "stroke-white/[0.12] group-hover:stroke-white/[0.3]"
                        )}
                        fill="rgba(255,255,255,0.01)"
                        strokeWidth={isActive ? 2 : 1} rx="6" 
                      />

                      {/* Animated Temperature Gradient */}
                      <motion.rect 
                        x={z.bounds.x} y={z.bounds.y} width={z.bounds.w} height={z.bounds.h}
                        fill={`url(#grad-${z.id})`}
                        rx="6"
                        animate={{ opacity: 1 }}
                        initial={false}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />

                      {/* Lighting Overlay (Darkens room based on light level) */}
                      <motion.rect
                        x={z.bounds.x} y={z.bounds.y} width={z.bounds.w} height={z.bounds.h}
                        fill="black"
                        rx="6"
                        className="pointer-events-none"
                        animate={{ opacity: (100 - state.lightLevel) / 100 * 0.6 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />

                      {/* Airflow Animation Lines (Only visible when optimized and actively cooling/venting) */}
                      <AnimatePresence>
                        {isOptimized && state.power > 1 && (
                          <motion.g
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="pointer-events-none"
                          >
                            <motion.line 
                              x1={z.bounds.x + 20} y1={z.bounds.y + 20} 
                              x2={z.bounds.x + z.bounds.w / 2} y2={z.bounds.y + z.bounds.h / 2}
                              stroke="rgba(0,255,255,0.3)" strokeWidth="2" strokeDasharray="5 5"
                              animate={{ strokeDashoffset: -20 }}
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                            />
                            <motion.line 
                              x1={z.bounds.x + z.bounds.w - 20} y1={z.bounds.y + 20} 
                              x2={z.bounds.x + z.bounds.w / 2} y2={z.bounds.y + z.bounds.h / 2}
                              stroke="rgba(0,255,255,0.3)" strokeWidth="2" strokeDasharray="5 5"
                              animate={{ strokeDashoffset: -20 }}
                              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                            />
                          </motion.g>
                        )}
                      </AnimatePresence>

                      {/* Room Label */}
                      <text x={z.bounds.x + z.bounds.w/2} y={z.bounds.y + z.bounds.h/2 - 5} fill="rgba(255,255,255,0.6)" fontSize="14" textAnchor="middle" fontWeight="500" fontFamily="Inter" className="pointer-events-none drop-shadow-md">
                        {z.name}
                      </text>
                      
                      {/* Temperature Readout */}
                      <motion.text 
                        x={z.bounds.x + z.bounds.w/2} y={z.bounds.y + z.bounds.h/2 + 18} 
                        fill="white" fontSize="13" textAnchor="middle" className="pointer-events-none drop-shadow-md" fontFamily="JetBrains Mono"
                        key={state.temp}
                        initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                      >
                        {state.temp.toFixed(1)}°F
                      </motion.text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            <div className="absolute bottom-4 left-4 flex gap-4 bg-surface/80 backdrop-blur-md px-4 py-2 rounded-lg border border-white/[0.08] text-2xs text-white/70 shadow-card">
              <div className="flex items-center gap-1.5 font-medium uppercase tracking-widest text-text-muted mr-2">Legend</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[hsla(220,80%,50%,0.4)]"></div> Cool</div>
              <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[hsla(15,80%,50%,0.4)]"></div> Warm</div>
              <div className="flex items-center gap-2"><div className="w-6 h-px border-t-2 border-dashed border-cyan-400/50"></div> Airflow</div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Metrics Side-panel */}
        <div className="w-full lg:w-[360px] flex flex-col shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone || "global"}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <Card className="h-full border-white/[0.08] flex flex-col">
                <CardHeader className="border-b border-white/[0.06] pb-3 shrink-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-base text-white">
                        {selectedData ? selectedData.name : "Select a Zone"}
                      </CardTitle>
                      <CardDescription>
                        {isOptimized ? "Predicted AI Outcome" : "Live Telemetry"}
                      </CardDescription>
                    </div>
                    {activeState && (
                      <Badge variant={activeState.status === 'nominal' ? 'success' : activeState.status === 'warning' ? 'warning' : 'danger'}>
                        {activeState.status}
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent className="pt-4 flex-1 overflow-y-auto custom-scrollbar">
                  {selectedData && activeState ? (
                    <div className="space-y-4">
                      
                      {/* Equipment State Banner */}
                      <motion.div 
                        className={cn(
                          "p-3 rounded-lg border flex items-center justify-between",
                          isOptimized ? "bg-accent/[0.06] border-accent/20" : "bg-white/[0.03] border-white/[0.06]"
                        )}
                        key={isOptimized ? 'opt' : 'cur'}
                        initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center gap-2">
                          <Settings className={cn("w-4 h-4", isOptimized ? "text-accent" : "text-text-muted")} />
                          <span className="text-xs font-semibold text-white tracking-wide uppercase">Hardware State</span>
                        </div>
                        <span className="text-xs font-mono text-white/80">{activeState.eqState}</span>
                      </motion.div>

                      {/* Primary Metrics */}
                      <div className="grid grid-cols-2 gap-3">
                        <motion.div className="metric-cell" layoutId={`metric-temp-${activeZone}`}>
                          <div className="label"><Thermometer className="w-3 h-3 mr-1" strokeWidth={2} /> Temp</div>
                          <div className="value font-mono">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.temp} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.temp.toFixed(1)}</motion.span></AnimatePresence>
                             <span className="unit">°F</span>
                          </div>
                        </motion.div>
                        <motion.div className="metric-cell" layoutId={`metric-hum-${activeZone}`}>
                          <div className="label"><CloudFog className="w-3 h-3 mr-1" strokeWidth={2} /> Humidity</div>
                          <div className="value font-mono">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.humidity} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.humidity}</motion.span></AnimatePresence>
                             <span className="unit">%</span>
                          </div>
                        </motion.div>
                        <motion.div className="metric-cell" layoutId={`metric-co2-${activeZone}`}>
                          <div className="label"><Wind className="w-3 h-3 mr-1" strokeWidth={2} /> CO₂</div>
                          <div className="value font-mono">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.co2} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.co2}</motion.span></AnimatePresence>
                             <span className="unit">ppm</span>
                          </div>
                        </motion.div>
                        <motion.div className="metric-cell" layoutId={`metric-occ-${activeZone}`}>
                          <div className="label"><Users className="w-3 h-3 mr-1" strokeWidth={2} /> Occupancy</div>
                          <div className="value font-mono">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.occ} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.occ}</motion.span></AnimatePresence>
                             <span className="unit">pax</span>
                          </div>
                        </motion.div>
                      </div>

                      <div className="space-y-4 pt-3 border-t border-white/[0.06]">
                        {/* Power Draw */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-text-muted flex items-center"><Zap className="w-3 h-3 mr-1" /> Power Draw</span>
                            <span className="font-mono text-white text-xs">{activeState.power.toFixed(1)} kW</span>
                          </div>
                          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                            <motion.div 
                              className={cn("h-full rounded-full", isOptimized ? "bg-accent" : "bg-text-muted")}
                              initial={false}
                              animate={{ width: `${Math.min(100, (activeState.power / 30) * 100)}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                        
                        {/* Comfort */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-text-muted flex items-center"><Thermometer className="w-3 h-3 mr-1" /> Comfort (PMV)</span>
                            <span className="font-mono text-white text-xs">{activeState.pmv.toFixed(2)}</span>
                          </div>
                          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-green-500/30 to-red-500/30" />
                            <motion.div 
                              className="absolute top-0 h-full w-0.5 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                              initial={false}
                              animate={{ left: `${((activeState.pmv + 3) / 6) * 100}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>

                        {/* Lighting */}
                        <div>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="text-text-muted flex items-center"><Lightbulb className="w-3 h-3 mr-1" /> Lighting Level</span>
                            <span className="font-mono text-white text-xs">{activeState.lightLevel}%</span>
                          </div>
                          <div className="h-1.5 w-full bg-background rounded-full overflow-hidden relative">
                            <motion.div 
                              className={cn("absolute top-0 left-0 h-full rounded-full", isOptimized ? "bg-accent" : "bg-white/60")}
                              initial={false}
                              animate={{ width: `${activeState.lightLevel}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>

                        {/* Expected Savings (Only visible when optimized) */}
                        <AnimatePresence>
                          {isOptimized && selectedData.optimized.savings !== undefined && (
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }} 
                              animate={{ opacity: 1, height: 'auto' }} 
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <div className="bg-success/[0.08] border border-success/20 rounded-lg p-3 mt-4 flex items-center justify-between">
                                <div className="flex items-center text-success">
                                  <DollarSign className="w-4 h-4 mr-1" />
                                  <span className="text-xs font-semibold uppercase tracking-widest">Savings / Hr</span>
                                </div>
                                <span className={cn("font-mono text-sm font-bold", selectedData.optimized.savings > 0 ? "text-success" : "text-danger")}>
                                  {selectedData.optimized.savings > 0 ? '+' : ''}${selectedData.optimized.savings.toFixed(2)}
                                </span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-40 text-center px-4">
                      <Map className="h-10 w-10 text-white/[0.06] mb-3" strokeWidth={1.5} />
                      <p className="text-xs text-text-muted">Click a zone on the floor plan to inspect its state.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
