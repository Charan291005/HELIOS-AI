import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  History, Search, ChevronDown, Zap, Thermometer, Leaf, 
  ShieldCheck, AlertCircle, TerminalSquare, CheckCircle2, Filter
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

export function OptimizationHistory() {
  const { history } = useSimulation();

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleExpand = (id: number) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const filteredHistory = useMemo(() => {
    if (!searchQuery.trim()) return history;
    const query = searchQuery.toLowerCase();
    return history.filter(item => 
      item.decision.toLowerCase().includes(query) ||
      item.reasoning.problem.toLowerCase().includes(query)
    );
  }, [searchQuery, history]);

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1400px] mx-auto pb-16 selection:bg-sky-500/30">
      
      {/* Page Header */}
      <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Optimization History</h1>
          <p className="text-sm text-white/50">Complete audit log of autonomous decisions, execution metrics, and AI reasoning.</p>
        </div>
      </motion.div>

      {/* Control Bar */}
      <motion.div initial={{opacity: 0, scale: 0.98}} animate={{opacity: 1, scale: 1}} transition={{delay: 0.1}}>
        <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
          <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-white/40" />
              <input 
                type="text" 
                placeholder="Search by decision or cycle ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/20 border border-white/[0.05] rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-white placeholder:text-white/30 focus:outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/50 transition-all shadow-inner"
              />
            </div>
            <div className="flex gap-3 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white/70 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white transition-colors shadow-sm">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* History List */}
      <div className="space-y-4">
        {filteredHistory.map((cycle, index) => {
          const isExpanded = expandedId === cycle.id;

          return (
            <motion.div 
              key={cycle.id}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.15 + index * 0.05}}
            >
              <div 
                className={cn(
                  "rounded-2xl border overflow-hidden transition-all duration-500",
                  isExpanded ? "border-sky-500/50 bg-[#181F2B] shadow-[0_0_30px_rgba(56,189,248,0.15)]" : "border-white/[0.05] bg-[#181F2B]/80 hover:bg-[#181F2B] hover:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.4)]"
                )}
              >
                {/* Collapsed Row (Header) */}
                <div 
                  className="p-5 cursor-pointer select-none flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6 relative"
                  onClick={() => toggleExpand(cycle.id)}
                >
                  {isExpanded && <div className="absolute inset-0 bg-gradient-to-r from-sky-500/5 to-transparent pointer-events-none" />}

                  {/* ID & Time */}
                  <div className="flex items-center gap-4 min-w-[200px] shrink-0 relative z-10">
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[11px] font-mono font-bold text-white tracking-widest uppercase bg-white/5 px-2 py-0.5 rounded border border-white/10">Cycle {cycle.id}</span>
                        {cycle.status === 'success' && <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />}
                        {cycle.status === 'warning' && <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_#FBBF24]" />}
                        {cycle.status === 'rejected' && <div className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_#F43F5E]" />}
                      </div>
                      <span className="text-xs text-white/50 mt-1.5 font-medium">{cycle.timestamp}</span>
                    </div>
                  </div>

                  {/* Decision Name */}
                  <div className="flex-1 min-w-[200px] relative z-10">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">Decision Executed</p>
                    <p className={cn("text-base font-bold tracking-tight", cycle.status === 'rejected' ? "text-rose-500" : "text-white")}>
                      {cycle.decision}
                    </p>
                  </div>

                  {/* KPI Bar */}
                  <div className="hidden xl:flex items-center gap-4 relative z-10">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/20 border border-white/[0.05] shadow-inner">
                      <Zap className="w-4 h-4 text-amber-400" />
                      <span className="text-[13px] font-mono font-bold text-white/90">{cycle.energy.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/20 border border-white/[0.05] shadow-inner">
                      <Thermometer className="w-4 h-4 text-white/60" />
                      <span className="text-[13px] font-mono font-bold text-white/90">{cycle.comfort.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/20 border border-white/[0.05] shadow-inner">
                      <Leaf className="w-4 h-4 text-emerald-400" />
                      <span className="text-[13px] font-mono font-bold text-white/90">{cycle.carbon.split(' ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/20 border border-white/[0.05] shadow-inner">
                      <ShieldCheck className="w-4 h-4 text-sky-400" />
                      <span className="text-[13px] font-mono font-bold text-white/90">{cycle.confidence}</span>
                    </div>
                  </div>

                  {/* Expand Chevron */}
                  <div className="ml-auto pl-4 relative z-10">
                    <div className={cn("p-1.5 rounded-full transition-colors", isExpanded ? "bg-sky-500/10 text-sky-400" : "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white")}>
                      <ChevronDown className={cn("w-5 h-5 transition-transform duration-300", isExpanded && "rotate-180")} />
                    </div>
                  </div>
                </div>

                {/* Expanded Reasoning Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <div className="p-6 pt-0 border-t border-white/[0.04] bg-[#0A0F17]/50 relative z-10">
                        
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
                          
                          {/* Narrative Logic */}
                          <div className="lg:col-span-8 space-y-6">
                            <div className="flex items-start gap-3.5 group">
                              <div className="bg-sky-500/10 p-2 rounded-lg border border-sky-500/20 group-hover:scale-110 transition-transform">
                                <AlertCircle className="w-4.5 h-4.5 text-sky-400 shrink-0" />
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400/70 mb-1.5">Problem Detected</p>
                                <p className="text-[14px] font-medium text-white/90 leading-relaxed">{cycle.reasoning.problem}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-start gap-3.5 group">
                              <div className="bg-purple-500/10 p-2 rounded-lg border border-purple-500/20 group-hover:scale-110 transition-transform">
                                <Search className="w-4.5 h-4.5 text-purple-400 shrink-0" />
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400/70 mb-1.5">Telemetry Evidence</p>
                                <p className="text-[14px] font-medium text-white/90 leading-relaxed">{cycle.reasoning.evidence}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-start gap-3.5 group">
                              <div className="bg-emerald-400/10 p-2 rounded-lg border border-emerald-400/20 group-hover:scale-110 transition-transform">
                                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-400/70 mb-1.5">AI Justification</p>
                                <div className="bg-emerald-400/5 p-4 rounded-xl border border-emerald-400/10 mt-1 shadow-inner">
                                  <p className="text-[14px] font-medium text-white/80 leading-relaxed italic">"{cycle.reasoning.justification}"</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Right Details Column */}
                          <div className="lg:col-span-4 space-y-5">
                            
                            {/* Execution Specs */}
                            <div className="bg-black/20 border border-white/[0.05] rounded-xl p-5 shadow-inner">
                              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4 flex items-center">
                                <TerminalSquare className="w-4 h-4 mr-2" /> Execution Metrics
                              </p>
                              <div className="space-y-3.5">
                                <div className="flex justify-between items-center text-[13px] font-medium">
                                  <span className="text-white/60">Execution Latency</span>
                                  <span className="font-mono text-white font-bold">{cycle.execTime}</span>
                                </div>
                                <div className="flex justify-between items-center text-[13px] font-medium border-t border-white/[0.04] pt-3.5">
                                  <span className="text-white/60">Optimization Status</span>
                                  <div className={cn("px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-widest border", 
                                    cycle.status === 'success' ? 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20' : 
                                    cycle.status === 'warning' ? 'bg-amber-400/10 text-amber-400 border-amber-400/20' : 
                                    'bg-rose-500/10 text-rose-500 border-rose-500/20')}>
                                    {cycle.status}
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Mobile KPI Fallback */}
                            <div className="xl:hidden grid grid-cols-2 gap-3">
                               <div className="bg-black/20 p-3 rounded-xl border border-white/5 shadow-inner">
                                 <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><Zap className="w-3.5 h-3.5 mr-1" /> Energy</div>
                                 <div className="font-mono text-[13px] font-bold text-amber-400">{cycle.energy}</div>
                               </div>
                               <div className="bg-black/20 p-3 rounded-xl border border-white/5 shadow-inner">
                                 <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><Thermometer className="w-3.5 h-3.5 mr-1" /> Comfort</div>
                                 <div className="font-mono text-[13px] font-bold text-white">{cycle.comfort}</div>
                               </div>
                               <div className="bg-black/20 p-3 rounded-xl border border-white/5 shadow-inner">
                                 <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><Leaf className="w-3.5 h-3.5 mr-1" /> Carbon</div>
                                 <div className="font-mono text-[13px] font-bold text-emerald-400">{cycle.carbon}</div>
                               </div>
                               <div className="bg-black/20 p-3 rounded-xl border border-white/5 shadow-inner">
                                 <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><ShieldCheck className="w-3.5 h-3.5 mr-1" /> Confidence</div>
                                 <div className="font-mono text-[13px] font-bold text-sky-400">{cycle.confidence}</div>
                               </div>
                            </div>

                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
        
        {filteredHistory.length === 0 && (
          <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="flex flex-col items-center justify-center py-24 text-center">
            <History className="w-14 h-14 text-white/[0.05] mb-5" strokeWidth={1.5} />
            <p className="text-base font-bold text-white/80 tracking-tight">No optimization cycles found</p>
            <p className="text-sm text-white/40 mt-1.5 font-medium">Try adjusting your search query.</p>
          </motion.div>
        )}
      </div>

    </div>
  );
}
