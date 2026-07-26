import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Lightbulb, AlertCircle, FileSearch, HelpCircle, XCircle, CheckCircle2,
  ShieldCheck, Zap, Leaf, Thermometer
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

const fadeUp = { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const } };

export function Explainability() {
  const { explanation } = useSimulation();
  const [treeState, setTreeState] = useState(0);

  // Animate the tree progression
  useEffect(() => {
    const timer = setInterval(() => {
      setTreeState(prev => (prev >= 4 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1600px] mx-auto pb-16 selection:bg-sky-500/30">
      
      {/* Page Header */}
      <motion.div {...fadeUp} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Explainability Engine</h1>
          <p className="text-sm text-white/50">Transparent, human-readable reasoning for every autonomous decision.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#181F2B] px-3.5 py-2 rounded-full border border-white/5 shadow-sm">
            <Lightbulb className="h-4 w-4 text-amber-400" strokeWidth={2} />
            <span className="text-[11px] uppercase font-bold tracking-wider text-amber-400">Reasoning Explained</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* Left Column: The Narrative (5 columns) */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          
          <motion.div {...fadeUp} transition={{ delay: 0.1 }} className="h-full">
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden border-l-4 border-l-sky-500/80 relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-5 border-b border-white/[0.04]">
                <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                  <AlertCircle className="w-5 h-5 mr-2.5 text-sky-400" />
                  1. Problem Detected
                </h2>
              </div>
              <div className="p-5 relative z-10">
                <p className="text-sm font-medium text-white/90 leading-relaxed">{explanation.problem}</p>
                <div className="bg-black/20 p-4 rounded-xl border border-white/[0.04] shadow-inner">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-1.5 flex items-center"><FileSearch className="w-3.5 h-3.5 mr-1.5"/> Evidence</p>
                  <p className="text-sm font-medium text-white/90 leading-relaxed">{explanation.evidence}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }} className="h-full">
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden border-l-4 border-l-purple-500/80 relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="p-5 border-b border-white/[0.04]">
                <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                  <HelpCircle className="w-5 h-5 mr-2.5 text-purple-400" />
                  2. Alternatives Rejected
                </h2>
              </div>
              <div className="p-5 space-y-4 relative z-10">
                {explanation.alternatives.map((alt: { name: string; reason: string }, idx: number) => (
                  <div key={idx} className="flex items-start group/item">
                    <XCircle className="w-4.5 h-4.5 text-rose-500 mr-3 mt-0.5 shrink-0 group-hover/item:scale-110 transition-transform" strokeWidth={2.5} />
                    <div>
                      <p className="text-[13px] font-bold text-white mb-1">{alt.name}</p>
                      <p className="text-[12px] text-white/60 leading-relaxed font-medium">{alt.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.3 }} className="h-full">
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden border-l-4 border-l-emerald-400/80 relative group h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent opacity-100 group-hover:from-emerald-400/10 transition-colors" />
              <div className="absolute -top-4 -right-4 p-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                <CheckCircle2 className="w-32 h-32 text-emerald-400" />
              </div>
              <div className="p-5 border-b border-white/[0.04] relative z-10">
                <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                  <CheckCircle2 className="w-5 h-5 mr-2.5 text-emerald-400" />
                  3. Final Decision
                </h2>
              </div>
              <div className="p-5 relative z-10">
                <h3 className="text-xl font-bold text-white tracking-tight mb-2 leading-tight">
                {explanation.decision}
              </h3>  <div className="bg-emerald-400/10 p-4 rounded-xl border border-emerald-400/20 shadow-inner">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1.5 flex items-center"><Lightbulb className="w-3.5 h-3.5 mr-1.5"/> Why?</p>
                  <p className="text-sm font-medium text-white/90 leading-relaxed">{explanation.reasoning}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Expected Outcome Metrics */}
          <motion.div {...fadeUp} transition={{ delay: 0.4 }}>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-[#181F2B] p-4 rounded-xl border border-white/[0.05] shadow-[0_4px_20px_rgb(0,0,0,0.2)] flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-sky-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1.5 relative z-10"><ShieldCheck className="w-3.5 h-3.5 mr-1.5 text-sky-400" /> Confidence</div>
                  <div className="font-mono text-lg font-bold text-sky-400 relative z-10 tracking-tight">{explanation.confidence}</div>
                </div>
                <div className="bg-[#181F2B] p-4 rounded-xl border border-white/[0.05] shadow-[0_4px_20px_rgb(0,0,0,0.2)] flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1.5 relative z-10"><Zap className="w-3.5 h-3.5 mr-1.5 text-amber-400" /> Energy</div>
                  <div className="font-mono text-lg font-bold text-amber-400 relative z-10 tracking-tight">{explanation.energy.split(' ')[0]}</div>
                </div>
                <div className="bg-[#181F2B] p-4 rounded-xl border border-white/[0.05] shadow-[0_4px_20px_rgb(0,0,0,0.2)] flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-purple-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1.5 relative z-10"><Thermometer className="w-3.5 h-3.5 mr-1.5 text-purple-400" /> Comfort</div>
                  <div className="font-mono text-lg font-bold text-white relative z-10 tracking-tight">{explanation.comfort.split(' ')[0]}</div>
                </div>
                <div className="bg-[#181F2B] p-4 rounded-xl border border-white/[0.05] shadow-[0_4px_20px_rgb(0,0,0,0.2)] flex flex-col justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-b from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"/>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/50 flex items-center mb-1.5 relative z-10"><Leaf className="w-3.5 h-3.5 mr-1.5 text-emerald-400" /> Carbon</div>
                  <div className="font-mono text-lg font-bold text-emerald-400 relative z-10 tracking-tight">{explanation.carbon.split(' ')[0]}</div>
                </div>
             </div>
          </motion.div>

        </div>

        {/* Right Column: Visual Decision Tree (7 columns) */}
        <div className="xl:col-span-7 h-[700px] xl:h-auto">
          <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] relative h-full flex flex-col overflow-hidden">
            <div className="p-5 border-b border-white/[0.04] bg-[#1A2235] z-20 relative shrink-0">
              <h2 className="text-base font-bold text-white flex items-center tracking-tight">
                <FileSearch className="w-5 h-5 mr-2.5 text-amber-400" />
                Autonomous Decision Path
              </h2>
              <p className="text-xs text-white/50 mt-1">Visual map of the system's internal logic for this cycle.</p>
            </div>
            <div className="relative flex-1 min-h-[550px] overflow-hidden p-0 bg-[#0A0F17]">
               
               {/* Animated Tree Container */}
               <div className="absolute inset-0 flex flex-col items-center py-10">
                  
                  {/* Root Node */}
                  <motion.div 
                    className="z-10 bg-[#181F2B] border border-white/[0.1] rounded-2xl p-4 w-64 text-center shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-1.5 flex justify-center items-center"><AlertCircle className="w-3.5 h-3.5 mr-1.5"/> State Detected</p>
                    <p className="text-sm font-semibold text-white">Heat Spike @ 2:00 PM</p>
                  </motion.div>

                  {/* Connecting Line from Root to Branch */}
                  <div className="h-10 w-[2px] bg-white/[0.05] relative">
                    <motion.div className="absolute top-0 w-full bg-amber-400 shadow-[0_0_8px_#FBBF24]"
                      initial={{ height: 0 }}
                      animate={{ height: treeState >= 1 ? "100%" : "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Horizontal Branching Line */}
                  <div className="w-[520px] h-[2px] bg-white/[0.05] relative">
                    <motion.div className="absolute left-0 h-full bg-amber-400 shadow-[0_0_8px_#FBBF24] origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: treeState >= 1 ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Vertical Lines down to Options */}
                  <div className="flex w-[520px] justify-between relative">
                    <div className="h-10 w-[2px] bg-white/[0.05] relative">
                       <motion.div className="absolute top-0 w-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.2 }} />
                    </div>
                    <div className="h-10 w-[2px] bg-white/[0.05] relative">
                       <motion.div className="absolute top-0 w-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.3 }} />
                    </div>
                    <div className="h-10 w-[2px] bg-white/[0.05] relative">
                       <motion.div className="absolute top-0 w-full bg-amber-400 shadow-[0_0_8px_#FBBF24]" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.4 }} />
                    </div>
                  </div>

                  {/* Options Row */}
                  <div className="flex w-[620px] justify-between z-10 px-4">
                    {/* Rejected 1 */}
                    <motion.div 
                      className="bg-[#181F2B] border border-white/[0.05] rounded-2xl p-4 w-44 text-center relative overflow-hidden"
                      animate={{ opacity: treeState >= 2 ? 0.3 : (treeState >= 1 ? 1 : 0) }}
                    >
                      {treeState >= 2 && <div className="absolute inset-0 bg-rose-500/10" />}
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1.5">Option A</p>
                      <p className="text-[13px] font-semibold text-white">Load Shedding</p>
                      {treeState >= 2 && <p className="text-[10px] font-bold text-rose-500 mt-2 flex items-center justify-center bg-rose-500/10 py-1 rounded"><XCircle className="w-3 h-3 mr-1"/> Comfort Fail</p>}
                    </motion.div>

                    {/* Rejected 2 */}
                    <motion.div 
                      className="bg-[#181F2B] border border-white/[0.05] rounded-2xl p-4 w-44 text-center relative overflow-hidden"
                      animate={{ opacity: treeState >= 2 ? 0.3 : (treeState >= 1 ? 1 : 0) }}
                    >
                      {treeState >= 2 && <div className="absolute inset-0 bg-rose-500/10" />}
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1.5">Option B</p>
                      <p className="text-[13px] font-semibold text-white">Baseline Drift</p>
                      {treeState >= 2 && <p className="text-[10px] font-bold text-rose-500 mt-2 flex items-center justify-center bg-rose-500/10 py-1 rounded"><XCircle className="w-3 h-3 mr-1"/> Cost Too High</p>}
                    </motion.div>

                    {/* Selected Option */}
                    <motion.div 
                      className={cn(
                        "rounded-2xl p-4 w-48 text-center relative shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-500",
                        treeState >= 2 ? "bg-[#181F2B] border-2 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.15)]" : "bg-[#181F2B] border-2 border-white/[0.05]"
                      )}
                      animate={{ opacity: treeState >= 1 ? 1 : 0 }}
                    >
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1.5">Option C</p>
                      <p className="text-[13px] font-semibold text-white">Pre-cool Zone 4</p>
                      {treeState >= 2 && <p className="text-[10px] font-bold text-amber-400 mt-2 flex items-center justify-center bg-amber-400/10 py-1 rounded"><CheckCircle2 className="w-3.5 h-3.5 mr-1.5"/> Selected</p>}
                    </motion.div>
                  </div>

                  {/* Path continuing from Selected Option */}
                  <div className="flex w-[520px] justify-end relative pointer-events-none">
                     <div className="w-48 flex justify-center">
                        <div className="h-12 w-[2px] bg-white/[0.05] relative mt-1">
                          <motion.div className="absolute top-0 w-full bg-amber-400 shadow-[0_0_8px_#FBBF24]"
                            initial={{ height: 0 }}
                            animate={{ height: treeState >= 3 ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                     </div>
                  </div>

                  {/* Safety Check Node */}
                  <div className="flex w-[520px] justify-end relative z-10 pointer-events-none mt-[-4px]">
                     <div className="w-48 flex justify-center pointer-events-auto">
                        <motion.div 
                          className="bg-[#181F2B] border border-white/[0.05] rounded-2xl p-4 w-44 text-center shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: treeState >= 3 ? 1 : 0.9, opacity: treeState >= 3 ? 1 : 0 }}
                        >
                          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">Safety Bounds</p>
                          <div className="flex items-center justify-center text-[12px] font-medium text-white gap-2 bg-emerald-400/10 py-1.5 rounded-lg border border-emerald-400/20">
                            <ShieldCheck className="w-4 h-4 text-emerald-400" />
                            Hardware Checked
                          </div>
                        </motion.div>
                     </div>
                  </div>

                  {/* Final Execution Path */}
                  <div className="flex w-[520px] justify-end relative pointer-events-none mt-1">
                     <div className="w-48 flex justify-center">
                        <div className="h-12 w-[2px] bg-white/[0.05] relative">
                          <motion.div className="absolute top-0 w-full bg-emerald-400 shadow-[0_0_8px_#34D399]"
                            initial={{ height: 0 }}
                            animate={{ height: treeState >= 4 ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                     </div>
                  </div>

                  {/* Execution Node */}
                  <div className="flex w-[520px] justify-end relative z-10 pointer-events-none mt-[-4px]">
                     <div className="w-48 flex justify-center pointer-events-auto">
                        <motion.div 
                          className={cn(
                            "rounded-2xl p-4 w-52 text-center transition-all duration-500 shadow-[0_8px_30px_rgb(0,0,0,0.4)]",
                            treeState >= 4 ? "bg-emerald-400/10 border-2 border-emerald-400/40 shadow-[0_0_30px_rgba(52,211,153,0.15)]" : "bg-[#181F2B] border-2 border-white/[0.05]"
                          )}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: treeState >= 4 ? 1 : 0.9, opacity: treeState >= 4 ? 1 : 0 }}
                        >
                          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1.5 flex justify-center items-center"><Zap className="w-3.5 h-3.5 mr-1.5"/> Execution</p>
                          <p className="text-[13px] font-semibold text-white">Commands Dispatched to BMS</p>
                        </motion.div>
                     </div>
                  </div>

               </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
