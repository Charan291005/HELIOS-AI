import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Thermometer, Wind, Users, CloudFog, Map, Settings, Zap, DollarSign, Lightbulb
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

// Map temperature (64 - 78) to an HSL color for the gradient. 
// Cool = Blue (220), Hot = Orange/Red (15)
const getTempColor = (temp: number) => {
  const t = Math.max(0, Math.min(1, (temp - 17.8) / 7.8)); // 0 = 64 (cool), 1 = 78 (hot)
  const hue = (1 - t) * 220 + t * 15;
  return `hsla(${hue}, 80%, 50%, 0.15)`;
};

export function DigitalTwin() {
  const { zones: liveZones } = useSimulation();
  const [activeZone, setActiveZone] = useState<string | null>("office_a");
  const [isOptimized, setIsOptimized] = useState(false);

  const selectedData = activeZone ? liveZones[activeZone] : null;
  const activeState = selectedData ? (isOptimized ? selectedData.optimized : selectedData.current) : null;

  return (
    <div className="p-5 lg:p-6 space-y-4 max-w-[1600px] mx-auto h-[calc(100vh-48px)] flex flex-col selection:bg-sky-500/30">
      <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Interactive Digital Twin</h1>
          <p className="text-sm text-white/50">Spatial visualization of AI optimizations and thermodynamic impact.</p>
        </div>
        
        {/* State Toggle */}
        <div className="flex bg-[#181F2B] border border-white/[0.05] p-1.5 rounded-xl shadow-inner">
          <button 
            onClick={() => setIsOptimized(false)}
            className={cn(
              "px-5 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300",
              !isOptimized ? "bg-white/10 text-white shadow-sm" : "text-white/40 hover:text-white/80"
            )}
          >
            Current State
          </button>
          <button 
            onClick={() => setIsOptimized(true)}
            className={cn(
              "px-5 py-2 text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300",
              isOptimized ? "bg-sky-500/20 text-sky-400 shadow-sm" : "text-white/40 hover:text-white/80"
            )}
          >
            AI Optimized
          </button>
        </div>
      </motion.div>

      <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
        
        {/* Left: SVG Floor Plan */}
        <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.1}} className="flex-1 flex flex-col relative overflow-hidden bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
          <div className="absolute top-0 left-0 z-20 bg-gradient-to-b from-[#181F2B] via-[#181F2B]/80 to-transparent w-full p-5 pointer-events-none">
            <h2 className="text-base font-bold text-white flex items-center tracking-tight">
              <Map className="mr-2.5 h-5 w-5 text-sky-400" strokeWidth={2} />
              Floor 4 — Thermodynamic Model
            </h2>
          </div>
          <div className="flex-1 p-0 flex items-center justify-center relative bg-[#0A0F17] overflow-hidden">
            <div className="w-full max-w-4xl aspect-[4/3] p-8">
              <svg viewBox="0 0 800 600" className="w-full h-full">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1"/>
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
                <rect x="50" y="50" width="700" height="500" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" rx="12" />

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
                          isActive ? "stroke-sky-400 shadow-[0_0_15px_#38BDF8]" : "stroke-white/[0.08] group-hover:stroke-white/[0.2]"
                        )}
                        fill="rgba(255,255,255,0.02)"
                        strokeWidth={isActive ? 3 : 1} rx="8" 
                      />

                      {/* Animated Temperature Gradient */}
                      <motion.rect 
                        x={z.bounds.x} y={z.bounds.y} width={z.bounds.w} height={z.bounds.h}
                        fill={`url(#grad-${z.id})`}
                        rx="8"
                        animate={{ opacity: 1 }}
                        initial={false}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />

                      {/* Lighting Overlay (Darkens room based on light level) */}
                      <motion.rect
                        x={z.bounds.x} y={z.bounds.y} width={z.bounds.w} height={z.bounds.h}
                        fill="#000000"
                        rx="8"
                        className="pointer-events-none"
                        animate={{ opacity: (100 - state.lightLevel) / 100 * 0.7 }}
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
                              stroke="rgba(56,189,248,0.4)" strokeWidth="2.5" strokeDasharray="6 6"
                              animate={{ strokeDashoffset: -24 }}
                              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                            />
                            <motion.line 
                              x1={z.bounds.x + z.bounds.w - 20} y1={z.bounds.y + 20} 
                              x2={z.bounds.x + z.bounds.w / 2} y2={z.bounds.y + z.bounds.h / 2}
                              stroke="rgba(56,189,248,0.4)" strokeWidth="2.5" strokeDasharray="6 6"
                              animate={{ strokeDashoffset: -24 }}
                              transition={{ repeat: Infinity, duration: 1.4, ease: "linear" }}
                            />
                          </motion.g>
                        )}
                      </AnimatePresence>

                      {/* Room Label */}
                      <text x={z.bounds.x + z.bounds.w/2} y={z.bounds.y + z.bounds.h/2 - 5} fill="rgba(255,255,255,0.7)" fontSize="15" textAnchor="middle" fontWeight="600" fontFamily="Inter, sans-serif" className="pointer-events-none drop-shadow-md">
                        {z.name}
                      </text>
                      
                      {/* Temperature Readout */}
                      <motion.text 
                        x={z.bounds.x + z.bounds.w/2} y={z.bounds.y + z.bounds.h/2 + 20} 
                        fill="white" fontSize="14" textAnchor="middle" className="pointer-events-none drop-shadow-md font-bold" fontFamily="JetBrains Mono, monospace"
                        key={state.temp}
                        initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
                      >
                        {state.temp.toFixed(1)}°C
                      </motion.text>
                    </g>
                  );
                })}
              </svg>
            </div>
            
            <div className="absolute bottom-5 left-5 flex gap-4 bg-[#181F2B]/90 backdrop-blur-md px-5 py-3 rounded-xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 mr-2">Legend</div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/70"><div className="w-3.5 h-3.5 rounded-full bg-[hsla(220,80%,50%,0.5)] shadow-[0_0_8px_hsla(220,80%,50%,0.5)]"></div> Cool</div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/70"><div className="w-3.5 h-3.5 rounded-full bg-[hsla(15,80%,50%,0.5)] shadow-[0_0_8px_hsla(15,80%,50%,0.5)]"></div> Warm</div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/70"><div className="w-8 h-[2px] border-t-2 border-dashed border-sky-400/60"></div> Airflow</div>
            </div>
          </div>
        </motion.div>

        {/* Right: Metrics Side-panel */}
        <div className="w-full lg:w-[400px] flex flex-col shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeZone || "global"}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="h-full"
            >
              <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] h-full flex flex-col overflow-hidden">
                <div className="p-5 border-b border-white/[0.04] bg-[#1A2235] shrink-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight mb-1">
                        {selectedData ? selectedData.name : "Select a Zone"}
                      </h2>
                      <p className="text-sm text-white/50">
                        {isOptimized ? "Predicted AI Outcome" : "Live Telemetry"}
                      </p>
                    </div>
                    {activeState && (
                      <div className={cn("px-3 py-1 rounded text-[11px] font-bold uppercase tracking-widest", 
                        activeState.status === 'nominal' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' : 
                        activeState.status === 'warning' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 
                        'bg-rose-500/10 text-rose-500 border border-rose-500/20')}>
                        {activeState.status}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
                  {selectedData && activeState ? (
                    <div className="space-y-5">
                      
                      {/* Equipment State Banner */}
                      <motion.div 
                        className={cn(
                          "p-4 rounded-xl border flex items-center justify-between shadow-inner",
                          isOptimized ? "bg-sky-500/5 border-sky-500/20" : "bg-black/20 border-white/[0.05]"
                        )}
                        key={isOptimized ? 'opt' : 'cur'}
                        initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
                      >
                        <div className="flex items-center gap-2">
                          <Settings className={cn("w-4.5 h-4.5", isOptimized ? "text-sky-400" : "text-white/40")} strokeWidth={2} />
                          <span className="text-[11px] font-bold text-white/70 tracking-widest uppercase">Hardware State</span>
                        </div>
                        <span className="text-sm font-mono font-bold text-white drop-shadow-sm">{activeState.eqState}</span>
                      </motion.div>

                      {/* Primary Metrics */}
                      <div className="grid grid-cols-2 gap-4">
                        <motion.div className="bg-[#0A0F17] p-4 rounded-xl border border-white/5 shadow-inner" layoutId={`metric-temp-${activeZone}`}>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1.5"><Thermometer className="w-3.5 h-3.5 mr-1.5" strokeWidth={2.5} /> Temp</div>
                          <div className="font-mono text-xl text-white font-bold">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.temp} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.temp.toFixed(1)}</motion.span></AnimatePresence>
                             <span className="text-white/30 font-sans text-sm ml-1">°C</span>
                          </div>
                        </motion.div>
                        <motion.div className="bg-[#0A0F17] p-4 rounded-xl border border-white/5 shadow-inner" layoutId={`metric-hum-${activeZone}`}>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1.5"><CloudFog className="w-3.5 h-3.5 mr-1.5" strokeWidth={2.5} /> Humidity</div>
                          <div className="font-mono text-xl text-white font-bold">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.humidity} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.humidity}</motion.span></AnimatePresence>
                             <span className="text-white/30 font-sans text-sm ml-1">%</span>
                          </div>
                        </motion.div>
                        <motion.div className="bg-[#0A0F17] p-4 rounded-xl border border-white/5 shadow-inner" layoutId={`metric-co2-${activeZone}`}>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1.5"><Wind className="w-3.5 h-3.5 mr-1.5" strokeWidth={2.5} /> CO₂</div>
                          <div className="font-mono text-xl text-white font-bold">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.co2} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.co2}</motion.span></AnimatePresence>
                             <span className="text-white/30 font-sans text-sm ml-1">ppm</span>
                          </div>
                        </motion.div>
                        <motion.div className="bg-[#0A0F17] p-4 rounded-xl border border-white/5 shadow-inner" layoutId={`metric-occ-${activeZone}`}>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1.5"><Users className="w-3.5 h-3.5 mr-1.5" strokeWidth={2.5} /> Occupancy</div>
                          <div className="font-mono text-xl text-white font-bold">
                             <AnimatePresence mode="popLayout"><motion.span key={activeState.occ} initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>{activeState.occ}</motion.span></AnimatePresence>
                             <span className="text-white/30 font-sans text-sm ml-1">pax</span>
                          </div>
                        </motion.div>
                      </div>

                      <div className="space-y-5 pt-4 border-t border-white/[0.04]">
                        {/* Power Draw */}
                        <div>
                          <div className="flex justify-between text-[13px] font-bold mb-2.5">
                            <span className="text-white/60 flex items-center"><Zap className="w-4 h-4 mr-2" /> Power Draw</span>
                            <span className="font-mono text-white text-[13px]">{activeState.power.toFixed(1)} kW</span>
                          </div>
                          <div className="h-2.5 w-full bg-[#0A0F17] rounded-full overflow-hidden border border-white/5 shadow-inner">
                            <motion.div 
                              className={cn("h-full rounded-full shadow-[0_0_8px_currentColor]", isOptimized ? "bg-sky-400" : "bg-white/40")}
                              initial={false}
                              animate={{ width: `${Math.min(100, (activeState.power / 30) * 100)}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                        
                        {/* Comfort */}
                        <div>
                          <div className="flex justify-between text-[13px] font-bold mb-2.5">
                            <span className="text-white/60 flex items-center"><Thermometer className="w-4 h-4 mr-2" /> Comfort (PMV)</span>
                            <span className="font-mono text-white text-[13px]">{activeState.pmv.toFixed(2)}</span>
                          </div>
                          <div className="h-2.5 w-full bg-[#0A0F17] rounded-full overflow-hidden relative border border-white/5 shadow-inner">
                            <div className="absolute inset-0 bg-gradient-to-r from-sky-500/50 via-emerald-500/50 to-rose-500/50" />
                            <motion.div 
                              className="absolute top-0 h-full w-[3px] bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,1)] z-10"
                              initial={false}
                              animate={{ left: `${((activeState.pmv + 3) / 6) * 100}%` }}
                              transition={{ duration: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>

                        {/* Lighting */}
                        <div>
                          <div className="flex justify-between text-[13px] font-bold mb-2.5">
                            <span className="text-white/60 flex items-center"><Lightbulb className="w-4 h-4 mr-2" /> Lighting Level</span>
                            <span className="font-mono text-white text-[13px]">{activeState.lightLevel}%</span>
                          </div>
                          <div className="h-2.5 w-full bg-[#0A0F17] rounded-full overflow-hidden relative border border-white/5 shadow-inner">
                            <motion.div 
                              className={cn("absolute top-0 left-0 h-full rounded-full shadow-[0_0_8px_currentColor]", isOptimized ? "bg-sky-400" : "bg-white/60")}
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
                              <div className="bg-emerald-400/10 border border-emerald-400/30 rounded-xl p-4 mt-5 flex items-center justify-between shadow-inner">
                                <div className="flex items-center text-emerald-400">
                                  <DollarSign className="w-5 h-5 mr-1.5" />
                                  <span className="text-[11px] font-bold uppercase tracking-widest">Savings / Hr</span>
                                </div>
                                <span className={cn("font-mono text-lg font-bold", selectedData.optimized.savings > 0 ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]" : "text-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.4)]")}>
                                  {selectedData.optimized.savings > 0 ? '+' : ''}${selectedData.optimized.savings.toFixed(2)}
                                </span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-48 text-center px-4">
                      <Map className="h-12 w-12 text-white/[0.05] mb-4" strokeWidth={1.5} />
                      <p className="text-[13px] font-medium text-white/40">Click a zone on the floor plan to inspect its state.</p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
