import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Users, ThermometerSun, DollarSign, Brain, 
  Cpu, Zap, TerminalSquare, CheckCircle2,
  Activity
} from "lucide-react";
import { cn } from "../lib/utils";

// --- Demo State Machine ---
const DemoPhase = {
  IDLE: 0,
  MORNING: 1,
  OCCUPANCY_SPIKE: 2,
  HEAT_WAVE: 3,
  HIGH_PRICE: 4,
  AI_THINKING: 5,
  CANDIDATE_GEN: 6,
  PREDICTION: 7,
  SAFETY: 8,
  EXECUTION: 9,
  RESOLUTION_ENERGY: 10,
  RESOLUTION_COMFORT: 11,
  COMPLETE: 12
} as const;

type DemoPhase = typeof DemoPhase[keyof typeof DemoPhase];

const PHASE_TIMINGS: Record<DemoPhase, number> = {
  [DemoPhase.IDLE]: 0, 
  [DemoPhase.MORNING]: 3000,
  [DemoPhase.OCCUPANCY_SPIKE]: 3000,
  [DemoPhase.HEAT_WAVE]: 3000,
  [DemoPhase.HIGH_PRICE]: 3000,
  [DemoPhase.AI_THINKING]: 4000,
  [DemoPhase.CANDIDATE_GEN]: 3500,
  [DemoPhase.PREDICTION]: 4000,
  [DemoPhase.SAFETY]: 3500,
  [DemoPhase.EXECUTION]: 3000,
  [DemoPhase.RESOLUTION_ENERGY]: 4000,
  [DemoPhase.RESOLUTION_COMFORT]: 5000,
  [DemoPhase.COMPLETE]: 0
};

// Simulation State that mutates during the demo
type SimState = {
  time: string;
  temp: number;
  occupancy: number;
  price: number;
  power: number;
  pmv: number;
  systemState: string;
  color: string;
};

const INITIAL_SIM: SimState = {
  time: "06:00", temp: 20.0, occupancy: 0, price: 0.12, power: 120, pmv: 0.0, systemState: "IDLE", color: "text-white"
};

export function DemoMode() {
  const [phase, setPhase] = useState<DemoPhase>(DemoPhase.IDLE);
  const [simState, setSimState] = useState<SimState>(INITIAL_SIM);
  const [logs, setLogs] = useState<{id: number, text: string, type: 'info'|'warn'|'critical'|'success', time: string}[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (phase === DemoPhase.IDLE || phase === DemoPhase.COMPLETE) return;

    const timer = setTimeout(() => {
      setPhase(prev => (prev + 1) as DemoPhase);
    }, PHASE_TIMINGS[phase]);

    return () => clearTimeout(timer);
  }, [phase]);

  const addLog = (text: string, type: 'info'|'warn'|'critical'|'success' = 'info') => {
    setLogs(prev => [...prev, { id: Date.now() + Math.random(), text, type, time: new Date().toISOString().substring(11,19) }]);
  };

  // Side-effects based on phase
  useEffect(() => {
    switch (phase) {
      case DemoPhase.MORNING:
        setSimState({ time: "07:00", temp: 22.2, occupancy: 50, price: 0.12, power: 250, pmv: 0.1, systemState: "BASELINE", color: "text-emerald-400" });
        addLog("07:00 AM - System initialization complete. HVAC standard baseline engaged.", 'info');
        break;
      case DemoPhase.OCCUPANCY_SPIKE:
        setSimState(prev => ({ ...prev, time: "08:30", occupancy: 1250, power: 450, pmv: 0.8, color: "text-amber-400" }));
        addLog("WARNING: Massive occupancy spike detected (+1200 PAX). Internal heat load compounding rapidly.", 'warn');
        break;
      case DemoPhase.HEAT_WAVE:
        setSimState(prev => ({ ...prev, time: "11:45", temp: 35.0, pmv: 1.4, power: 850, color: "text-rose-500" }));
        addLog("CRITICAL: External heat wave detected. Ambient temp spike to 35°C. Solar irradiance peaking.", 'critical');
        break;
      case DemoPhase.HIGH_PRICE:
        setSimState(prev => ({ ...prev, time: "12:00", price: 0.85 }));
        addLog("CRITICAL: Grid peak demand signal received. Electricity cost surging by 400%.", 'critical');
        break;
      case DemoPhase.AI_THINKING:
        setSimState(prev => ({ ...prev, systemState: "AI_OVERRIDE", color: "text-sky-400" }));
        addLog("HELIOS AI: Intercepting control. LLM mapping context and grid pricing bounds.", 'info');
        break;
      case DemoPhase.CANDIDATE_GEN:
        addLog("HELIOS AI: 3 Candidate strategies generated [Aggressive Shed, Comfort Priority, Balanced Pre-Cool].", 'info');
        break;
      case DemoPhase.PREDICTION:
        addLog("HELIOS AI: Forward pass simulation complete (15ms). Forecasting thermal drift for all candidates.", 'info');
        break;
      case DemoPhase.SAFETY:
        addLog("SAFETY GUARDIAN: 'Aggressive Shed' blocked. Violates 25.6°C maximum tenant comfort threshold.", 'warn');
        addLog("SAFETY GUARDIAN: 'Balanced Pre-Cool' verified. High ROI. Within absolute limits.", 'success');
        break;
      case DemoPhase.EXECUTION:
        setSimState(prev => ({ ...prev, time: "12:05", power: 950, pmv: -0.5 })); // pre-cooling
        addLog("EXECUTION: Strategy 'Balanced Pre-Cool' locked. Dispatching BACnet/IP overrides to 42 AHUs.", 'success');
        break;
      case DemoPhase.RESOLUTION_ENERGY:
        setSimState(prev => ({ ...prev, time: "14:00", power: 150, price: 0.85, temp: 36.7, pmv: 0.2, color: "text-emerald-400" }));
        addLog("RESULT: Coasting through heat wave. Mechanical cooling minimized during peak price. Energy demand reduced by 35%.", 'success');
        break;
      case DemoPhase.RESOLUTION_COMFORT:
        setSimState(prev => ({ ...prev, time: "16:00" }));
        addLog("RESULT: PMV comfort maintained. Zero occupant complaints. AI simulation cycle completed successfully.", 'success');
        break;
      case DemoPhase.IDLE:
        setSimState(INITIAL_SIM);
        setLogs([]);
        break;
    }
  }, [phase]);

  // Auto-scroll logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const startDemo = () => setPhase(DemoPhase.MORNING);
  const resetDemo = () => setPhase(DemoPhase.IDLE);

  return (
    <div className="relative w-full h-[calc(100vh-64px)] bg-[#0A0F17] overflow-hidden flex font-sans selection:bg-sky-500/30">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      {phase === DemoPhase.IDLE ? (
        <div className="relative z-10 w-full flex items-center justify-center">
           <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center space-y-8 bg-[#181F2B]/90 backdrop-blur-md p-12 rounded-3xl border border-white/[0.05] shadow-[0_20px_60px_rgba(0,0,0,0.6)]"
            >
              <div className="w-24 h-24 rounded-full border border-sky-500/30 flex items-center justify-center bg-sky-500/10 shadow-[0_0_30px_rgba(14,165,233,0.3)]">
                <Brain className="w-10 h-10 text-sky-400" />
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-white mb-3">Helios AI Crisis Simulation</h1>
                <p className="text-lg text-white/60 max-w-lg mx-auto">Experience a fully automated, high-stakes building optimization scenario simulating a summer grid peak event.</p>
              </div>
              <button 
                onClick={startDemo}
                className="group flex items-center gap-3 px-8 py-4 bg-sky-500 border border-sky-400 rounded-xl hover:bg-sky-400 transition-all duration-300 shadow-[0_0_20px_rgba(14,165,233,0.4)]"
              >
                <span className="text-lg font-bold tracking-widest text-white group-hover:text-white transition-colors">INITIATE SIMULATION</span>
                <Play className="w-5 h-5 text-white" fill="currentColor" />
              </button>
            </motion.div>
        </div>
      ) : (
        <div className="relative z-10 w-full flex flex-col lg:flex-row gap-6 p-6">
          
          {/* LEFT: CRISIS COMMAND TERMINAL */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <div className="bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl flex flex-col flex-1 overflow-hidden relative">
              <div className="p-4 border-b border-white/[0.05] bg-[#1A2235] flex justify-between items-center z-10">
                <h2 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <TerminalSquare className="w-4 h-4 text-sky-400" /> Mission Event Feed
                </h2>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  <span className="text-xs font-mono text-white/50">LIVE</span>
                </div>
              </div>
              
              <div className="flex-1 p-5 overflow-y-auto custom-scrollbar flex flex-col gap-4 font-mono text-sm" ref={scrollRef}>
                <AnimatePresence initial={false}>
                  {logs.map(log => (
                    <motion.div 
                      key={log.id} 
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                      className="flex gap-4 group"
                    >
                      <span className="text-white/40 shrink-0 select-none">[{log.time}]</span>
                      <span className={cn(
                        "leading-relaxed",
                        log.type === 'info' ? "text-sky-400" :
                        log.type === 'warn' ? "text-amber-400 font-semibold" :
                        log.type === 'critical' ? "text-rose-500 font-bold" :
                        "text-emerald-400 font-semibold"
                      )}>
                        {log.type === 'critical' ? '>> ' : '> '}{log.text}
                      </span>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {phase !== DemoPhase.COMPLETE && (
                  <div className="flex gap-4 text-white/30 animate-pulse">
                    <span>[{new Date().toISOString().substring(11,19)}]</span>
                    <span>_</span>
                  </div>
                )}
              </div>
            </div>

            {/* AI DECISION VISUALIZER */}
            <div className="bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl h-64 relative overflow-hidden flex flex-col p-5">
               <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5" /> Logical Pipeline
               </h2>
               <div className="flex-1 flex items-center justify-center relative">
                 {/* Connecting line */}
                 <div className="absolute top-1/2 left-[10%] right-[10%] h-px bg-white/10 -translate-y-1/2" />
                 
                 <div className="w-full flex justify-between z-10">
                   {[
                     { label: "Analyze", active: phase >= DemoPhase.AI_THINKING, phaseNum: DemoPhase.AI_THINKING },
                     { label: "Generate", active: phase >= DemoPhase.CANDIDATE_GEN, phaseNum: DemoPhase.CANDIDATE_GEN },
                     { label: "Predict", active: phase >= DemoPhase.PREDICTION, phaseNum: DemoPhase.PREDICTION },
                     { label: "Verify", active: phase >= DemoPhase.SAFETY, phaseNum: DemoPhase.SAFETY },
                     { label: "Execute", active: phase >= DemoPhase.EXECUTION, phaseNum: DemoPhase.EXECUTION }
                   ].map((step, i) => (
                     <div key={i} className="flex flex-col items-center gap-3">
                       <motion.div 
                         className={cn(
                           "w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 border",
                           phase === step.phaseNum ? "bg-sky-500/20 border-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.4)] scale-110" : 
                           step.active ? "bg-emerald-400/20 border-emerald-400/50" : "bg-[#1A2235] border-white/5"
                         )}
                       >
                         {step.active && phase !== step.phaseNum ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : 
                          phase === step.phaseNum ? <Activity className="w-5 h-5 text-sky-400 animate-pulse" /> : 
                          <span className="text-white/20 font-bold">{i+1}</span>}
                       </motion.div>
                       <span className={cn(
                         "text-[10px] font-bold uppercase tracking-widest transition-colors",
                         phase === step.phaseNum ? "text-sky-400" : step.active ? "text-emerald-400" : "text-white/30"
                       )}>{step.label}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </div>

          {/* RIGHT: LIVE TELEMETRY */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            
            {/* Context Header */}
            <div className="flex gap-4 h-24">
              <div className="bg-[#181F2B] border border-white/[0.05] rounded-2xl flex-1 flex items-center px-6 gap-6 shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
                 <div className="flex flex-col">
                   <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">Sim Time</span>
                   <motion.span key={simState.time} initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} className="text-3xl font-mono font-bold text-white tracking-tight">{simState.time}</motion.span>
                 </div>
                 <div className="w-px h-10 bg-white/10" />
                 <div className="flex flex-col">
                   <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mb-1">System State</span>
                   <motion.span key={simState.systemState} initial={{opacity:0}} animate={{opacity:1}} className={cn("text-xl font-bold tracking-tight uppercase", simState.color)}>{simState.systemState}</motion.span>
                 </div>
              </div>
              <button onClick={resetDemo} className="bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-2xl px-6 font-bold tracking-widest uppercase hover:bg-rose-500/20 transition-colors text-[11px]">
                Abort
              </button>
            </div>

            {/* Main Telemetry Grid */}
            <div className="grid grid-cols-2 gap-6 flex-1">
              
              <div className={cn("bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl p-6 relative overflow-hidden transition-colors duration-1000", phase >= DemoPhase.HEAT_WAVE && phase < DemoPhase.EXECUTION && "border-rose-500/30 bg-rose-500/5")}>
                <div className="flex items-center gap-2 mb-4"><ThermometerSun className="w-5 h-5 text-amber-400" /><span className="text-sm font-bold text-white uppercase tracking-widest">Ext. Temp</span></div>
                <motion.div key={simState.temp} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="text-6xl font-mono font-bold text-white tracking-tighter mt-auto">
                  {simState.temp.toFixed(1)}<span className="text-3xl text-white/40">°C</span>
                </motion.div>
                <div className="w-full h-1.5 bg-black/40 mt-6 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-amber-400" animate={{ width: `${(simState.temp - 15.6)/22.2 * 100}%` }} transition={{ duration: 1 }} />
                </div>
              </div>

              <div className={cn("bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl p-6 relative overflow-hidden transition-colors duration-1000", phase >= DemoPhase.OCCUPANCY_SPIKE && phase < DemoPhase.RESOLUTION_COMFORT && "border-amber-400/30 bg-amber-400/5")}>
                <div className="flex items-center gap-2 mb-4"><Users className="w-5 h-5 text-sky-400" /><span className="text-sm font-bold text-white uppercase tracking-widest">Occupancy</span></div>
                <motion.div key={simState.occupancy} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="text-6xl font-mono font-bold text-white tracking-tighter mt-auto">
                  {simState.occupancy}<span className="text-3xl text-white/40">p</span>
                </motion.div>
                <div className="w-full h-1.5 bg-black/40 mt-6 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-sky-400" animate={{ width: `${simState.occupancy / 1500 * 100}%` }} transition={{ duration: 1 }} />
                </div>
              </div>

              <div className={cn("bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl p-6 relative overflow-hidden transition-colors duration-1000", phase >= DemoPhase.HIGH_PRICE && phase < DemoPhase.RESOLUTION_ENERGY && "border-rose-500/30 bg-rose-500/5")}>
                <div className="flex items-center gap-2 mb-4"><DollarSign className="w-5 h-5 text-emerald-400" /><span className="text-sm font-bold text-white uppercase tracking-widest">Grid Price</span></div>
                <motion.div key={simState.price} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="text-6xl font-mono font-bold text-white tracking-tighter mt-auto">
                  ${simState.price.toFixed(2)}<span className="text-3xl text-white/40">/k</span>
                </motion.div>
                <div className="w-full h-1.5 bg-black/40 mt-6 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-emerald-400" animate={{ width: `${simState.price / 1.0 * 100}%` }} transition={{ duration: 1 }} />
                </div>
              </div>

              <div className={cn("bg-[#181F2B] border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] rounded-2xl p-6 relative overflow-hidden transition-colors duration-1000", phase === DemoPhase.EXECUTION && "border-sky-500/50 bg-sky-500/10")}>
                <div className="flex items-center gap-2 mb-4"><Zap className="w-5 h-5 text-purple-400" /><span className="text-sm font-bold text-white uppercase tracking-widest">HVAC Power</span></div>
                <motion.div key={simState.power} initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} className="text-6xl font-mono font-bold text-white tracking-tighter mt-auto">
                  {simState.power}<span className="text-3xl text-white/40">kW</span>
                </motion.div>
                <div className="w-full h-1.5 bg-black/40 mt-6 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-purple-400" animate={{ width: `${simState.power / 1200 * 100}%` }} transition={{ duration: 1 }} />
                </div>
              </div>

            </div>

            {/* Impact Banner */}
            <AnimatePresence>
               {phase >= DemoPhase.RESOLUTION_ENERGY && (
                 <motion.div 
                   initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                   className="bg-emerald-400/10 border border-emerald-400/30 rounded-2xl p-6 shadow-[0_0_40px_rgba(52,211,153,0.15)] flex justify-between items-center"
                 >
                   <div>
                     <h3 className="text-emerald-400 font-bold uppercase tracking-widest mb-1 text-sm flex items-center gap-2"><CheckCircle2 className="w-4 h-4"/> Success</h3>
                     <p className="text-white/90 text-lg font-medium">Crisis mitigated automatically. High ROI achieved.</p>
                   </div>
                   <div className="text-right">
                     <span className="block text-[10px] text-emerald-400/70 uppercase tracking-widest font-bold">Total Savings</span>
                     <span className="text-3xl font-mono font-bold text-emerald-400">₹2,83,860</span>
                   </div>
                 </motion.div>
               )}
            </AnimatePresence>

          </div>
        </div>
      )}
    </div>
  );
}
