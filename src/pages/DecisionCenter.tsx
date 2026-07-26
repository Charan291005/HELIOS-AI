import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Thermometer, Droplets, Wind, Users, CloudFog, DollarSign, Leaf,
  Terminal, Share2, Server, TerminalSquare
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

export function DecisionCenter() {
  const { candidates, pipelineStages } = useSimulation();
  
  const [stageIdx, setStageIdx] = useState(0);
  const [telemetry, setTelemetry] = useState({
    temp: 22.4,
    humidity: 45.2,
    pmv: 0.12,
    co2: 410,
    occ: 124,
    price: 0.12,
    carbon: 185
  });

  const [logs, setLogs] = useState<{id: string, text: string, conf: string}[]>([]);
  const logIdRef = useRef(0);

  // Cycle pipeline stages
  useEffect(() => {
    const timer = setInterval(() => {
      setStageIdx(s => (s + 1) % pipelineStages.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [pipelineStages.length]);

  // Tick telemetry
  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetry(prev => ({
        temp: prev.temp + (Math.random() * 0.2 - 0.1),
        humidity: prev.humidity + (Math.random() * 1 - 0.5),
        pmv: prev.pmv + (Math.random() * 0.04 - 0.02),
        co2: Math.max(400, prev.co2 + (Math.random() * 10 - 5)),
        occ: Math.max(0, Math.floor(prev.occ + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        price: prev.price + (Math.random() * 0.002 - 0.001),
        carbon: prev.carbon + (Math.random() * 2 - 1)
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  // Dispatch execution logs when stage == execution
  useEffect(() => {
    if (pipelineStages[stageIdx].id === 'execution') {
      const newLogs = [
        { id: `log-${logIdRef.current++}`, text: "SETPOINT.ZONE_2_COOLING = 22.5°C", conf: "96.4%" },
        { id: `log-${logIdRef.current++}`, text: "ACTUATOR.ZONE_2_FAN_SPEED = 55.0%", conf: "98.1%" },
        { id: `log-${logIdRef.current++}`, text: "DAMPER.FRESH_AIR = 15.0%", conf: "95.5%" },
        { id: `log-${logIdRef.current++}`, text: "Awaiting hardware telemetry ACK...", conf: "100%" }
      ];
      setLogs(newLogs);
    } else if (pipelineStages[stageIdx].id === 'sensors') {
       // clear logs when starting a new cycle
       setLogs([]);
    }
  }, [stageIdx, pipelineStages]);

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1600px] mx-auto pb-16 selection:bg-sky-500/30">
      
      {/* Page Header */}
      <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">AI Decision Center</h1>
          <p className="text-sm text-white/50">Live autonomous reasoning pipeline and control execution.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#181F2B] px-3.5 py-2 rounded-full border border-white/5 shadow-sm">
            <Activity className="h-4 w-4 text-emerald-400 animate-pulse" strokeWidth={2} />
            <span className="text-[11px] uppercase font-bold tracking-wider text-emerald-400">Autonomy Active</span>
          </div>
        </div>
      </motion.div>

      {/* 1. Reasoning Timeline */}
      <motion.div initial={{opacity: 0, scale: 0.98}} animate={{opacity: 1, scale: 1}} transition={{delay: 0.1}}>
        <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden">
          <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/[0.04]">
            {pipelineStages.map((stage, idx) => {
              const isActive = idx === stageIdx;
              const isPast = idx < stageIdx;
              
              return (
                <div key={stage.id} className="flex-1 relative h-12 flex items-center justify-center group overflow-hidden">
                  {/* Progress background */}
                  {isActive && (
                    <motion.div 
                      className="absolute inset-0 bg-sky-500/20"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4, ease: "linear" }}
                    />
                  )}
                  {isPast && <div className="absolute inset-0 bg-sky-500/5" />}
                  {isActive && <div className="absolute bottom-0 left-0 h-[2px] bg-sky-400 shadow-[0_0_8px_#38BDF8] w-full" />}
                  
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-300 relative z-10",
                    isActive ? "text-sky-400" : (isPast ? "text-white/60" : "text-white/30 group-hover:text-white/50")
                  )}>
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Top Grid: State & Context */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* 2. Current Building State */}
        <motion.div initial={{opacity: 0, x: -20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.2}} className="h-full">
          <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] h-full overflow-hidden">
            <div className="p-5 border-b border-white/[0.04] bg-[#1A2235]">
              <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                <Activity className="w-5 h-5 mr-2.5 text-blue-400" />
                1. Current Building State
              </h2>
            </div>
            <div className="p-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><Thermometer className="w-3 h-3 mr-1" /> Temp</div>
                  <div className="font-mono text-white font-bold">{telemetry.temp.toFixed(1)}<span className="text-white/40 font-sans text-xs ml-1">°C</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><Droplets className="w-3 h-3 mr-1" /> Humidity</div>
                  <div className="font-mono text-white font-bold">{telemetry.humidity.toFixed(1)}<span className="text-white/40 font-sans text-xs ml-1">%</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><Wind className="w-3 h-3 mr-1" /> PMV</div>
                  <div className="font-mono text-white font-bold">{telemetry.pmv.toFixed(2)}</div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><CloudFog className="w-3 h-3 mr-1" /> CO₂</div>
                  <div className="font-mono text-white font-bold">{Math.round(telemetry.co2)}<span className="text-white/40 font-sans text-xs ml-1">ppm</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><Users className="w-3 h-3 mr-1" /> Occupancy</div>
                  <div className="font-mono text-white font-bold">{telemetry.occ}<span className="text-white/40 font-sans text-xs ml-1">pax</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><CloudFog className="w-3 h-3 mr-1" /> Weather</div>
                  <div className="font-mono text-white font-bold">23.3<span className="text-white/40 font-sans text-xs ml-1">°C, Clear</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><DollarSign className="w-3 h-3 mr-1" /> Grid Price</div>
                  <div className="font-mono text-white font-bold">${telemetry.price.toFixed(3)}<span className="text-white/40 font-sans text-xs ml-1">/kWh</span></div>
                </div>
                <div className="bg-[#0A0F17] p-3 rounded-xl border border-white/5 shadow-inner">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1"><Leaf className="w-3 h-3 mr-1" /> Carbon Int.</div>
                  <div className="font-mono text-white font-bold">{Math.round(telemetry.carbon)}<span className="text-white/40 font-sans text-xs ml-1">g/kWh</span></div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3. AI Context Window */}
        <motion.div initial={{opacity: 0, x: 20}} animate={{opacity: 1, x: 0}} transition={{delay: 0.3}} className="h-full">
          <div className="bg-[#0A0F17] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] h-full overflow-hidden flex flex-col relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent pointer-events-none" />
            <div className="p-5 border-b border-white/[0.04] bg-[#181F2B] flex justify-between items-center relative z-10">
              <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                <Terminal className="w-5 h-5 mr-2.5 text-purple-400" />
                2. AI Context Payload
              </h2>
              <div className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded border border-white/10 tracking-widest uppercase">POST /v1/chat/completions</div>
            </div>
            <div className="p-5 flex-1 overflow-auto custom-scrollbar relative z-10">
               <div className="absolute top-5 right-5 text-[10px] font-bold text-white/20 font-mono tracking-widest">YAML</div>
               <pre className="text-[13px] font-mono leading-relaxed bg-black/40 p-4 rounded-xl border border-white/[0.02]">
                 <span className="text-purple-400 font-bold">system:</span><br/>
                 <span className="text-white/70">  role: "HVAC Optimization Agent"</span><br/>
                 <span className="text-white/70">  objective: "Minimize Energy && PMV &lt; 0.5"</span><br/>
                 <span className="text-white/70">  constraints:</span><br/>
                 <span className="text-white/70">    - "Zone 2 Temp &gt; 20.0"</span><br/>
                 <span className="text-white/70">    - "Ventilation &gt; 10%"</span><br/>
                 <br/>
                 <span className="text-sky-400 font-bold">state:</span><br/>
                 <span className="text-white/70">  telemetry:</span><br/>
                 <span className="text-white/70">    temp: {telemetry.temp.toFixed(1)}</span><br/>
                 <span className="text-white/70">    occ: {telemetry.occ}</span><br/>
                 <span className="text-white/70">    price: {telemetry.price.toFixed(3)}</span><br/>
                 <br/>
                 <span className="text-emerald-400 font-bold">tools:</span><br/>
                 <span className="text-white/70">  - name: "simulate_candidate"</span><br/>
                 <span className="text-white/70">  - name: "execute_setpoints"</span>
               </pre>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. Candidate Strategy Comparison */}
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.4}}>
        <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden">
          <div className="p-5 border-b border-white/[0.04] bg-[#1A2235]">
            <h2 className="text-base font-bold text-white flex items-center tracking-tight">
              <Share2 className="w-5 h-5 mr-2.5 text-amber-400" />
              3. Candidate Strategy Comparison
            </h2>
            <p className="text-xs text-white/50 mt-1">Generated multi-objective optimization candidates evaluated via forward-pass simulation.</p>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {candidates.map(c => (
                <div 
                  key={c.id} 
                  className={cn(
                    "rounded-2xl border p-5 relative transition-all duration-500 overflow-hidden group",
                    (c.selected && stageIdx >= 4) ? "border-amber-400/50 shadow-[0_0_30px_rgba(251,191,36,0.15)] bg-[#181F2B]" : "border-white/[0.04] bg-black/20 hover:border-white/10"
                  )}
                >
                  {(c.selected && stageIdx >= 4) && <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent pointer-events-none" />}
                  
                  {c.selected && stageIdx >= 4 && (
                    <div className="absolute -top-0 right-4 bg-amber-400 text-black text-[10px] font-bold px-3 py-1 rounded-b-md uppercase tracking-widest shadow-md">
                      Selected
                    </div>
                  )}
                  
                  <h4 className="text-[13px] font-bold text-white mb-4 text-center uppercase tracking-widest relative z-10">{c.name}</h4>
                  
                  <div className="grid grid-cols-2 gap-2 mb-5 relative z-10">
                    <div className="bg-[#0A0F17] p-2.5 rounded-lg border border-white/5 shadow-inner">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Setpoint</div>
                      <div className="font-mono text-sm text-white font-semibold">{c.setpoint}</div>
                    </div>
                    <div className="bg-[#0A0F17] p-2.5 rounded-lg border border-white/5 shadow-inner">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Fan</div>
                      <div className="font-mono text-sm text-white font-semibold">{c.fanSpeed}</div>
                    </div>
                    <div className="bg-[#0A0F17] p-2.5 rounded-lg border border-white/5 shadow-inner col-span-2">
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Ventilation</div>
                      <div className="font-mono text-sm text-white font-semibold">{c.vent}</div>
                    </div>
                  </div>

                  <div className="space-y-2 border-t border-white/[0.04] pt-4 relative z-10">
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-white/60">Energy Impact</span>
                      <span className={cn("font-mono font-bold", c.energy.startsWith('-') ? "text-emerald-400" : "text-rose-500")}>{c.energy}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-white/60">Expected Comfort</span>
                      <span className="font-mono font-bold text-white">{c.comfort}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-medium">
                      <span className="text-white/60">Carbon Delta</span>
                      <span className={cn("font-mono font-bold", c.carbon.startsWith('-') ? "text-emerald-400" : "text-rose-500")}>{c.carbon}</span>
                    </div>
                  </div>

                  <div className="flex gap-3 mt-5 relative z-10">
                    <div className="flex-1 bg-white/[0.02] border border-white/[0.05] rounded-lg py-1.5 flex items-center justify-center text-[11px] font-mono text-white/70">
                      Conf: {c.confidence}
                    </div>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium",
                      c.safety.status === 'Approved' ? 'bg-emerald-400/10 text-emerald-400 border border-emerald-400/20' : 
                      c.safety.status === 'Warning' ? 'bg-amber-400/10 text-amber-400 border border-amber-400/20' : 'bg-rose-400/10 text-rose-400 border border-rose-400/20'
                    )}>
                      {c.safety.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 5. Control Commands */}
      <motion.div initial={{opacity: 0, y: 20}} animate={{opacity: 1, y: 0}} transition={{delay: 0.5}}>
        <div className="bg-[#0A0F17] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative">
          <div className="p-5 border-b border-white/[0.04] bg-[#181F2B]">
            <h2 className="text-base font-bold text-white flex items-center tracking-tight">
              <TerminalSquare className="w-5 h-5 mr-2.5 text-emerald-400" />
              4. Control Commands Log
            </h2>
            <p className="text-xs text-white/50 mt-1">BMS injections and hardware actuator commands.</p>
          </div>
          <div className="p-5 h-56 overflow-hidden relative">
             <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-400/0 via-emerald-400/40 to-emerald-400/0 shadow-[0_0_10px_#34D399]" />
             
             {stageIdx < 5 ? (
               <div className="h-full flex flex-col items-center justify-center text-white/30">
                 <Server className="w-10 h-10 mb-3 opacity-20" />
                 <span className="text-[13px] font-medium tracking-wide">Awaiting execution phase...</span>
               </div>
             ) : (
               <div className="space-y-2.5 font-mono text-[13px]">
                  <p className="text-white/20 mb-4 text-xs tracking-widest"># DISPATCHED AT {new Date().toLocaleTimeString()}</p>
                  
                  <AnimatePresence>
                    {logs.map((log, i) => (
                      <motion.div
                        key={log.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.4 }}
                        className="flex items-center justify-between group"
                      >
                        <div className="flex items-center">
                          <span className="text-white/30 mr-3">HELIOS_CORE &gt;</span>
                          <span className={cn("font-medium", log.text.includes('Awaiting') ? "text-white/50" : "text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]")}>{log.text}</span>
                        </div>
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/5 text-[10px] text-white/50 px-2 py-0.5 rounded border border-white/10 tracking-widest">
                          CONF: {log.conf}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
               </div>
             )}
          </div>
        </div>
      </motion.div>

    </div>
  );
}
