import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  History, Search, ChevronDown, Zap, Thermometer, Leaf, 
  ShieldCheck, AlertCircle, TerminalSquare, CheckCircle2, Filter
} from "lucide-react";
import { Card, CardContent } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Mock Data ---
type Cycle = {
  id: number;
  timestamp: string;
  decision: string;
  energy: string;
  comfort: string;
  carbon: string;
  confidence: string;
  execTime: string;
  status: 'success' | 'warning' | 'rejected';
  reasoning: {
    problem: string;
    evidence: string;
    justification: string;
  };
};

const HISTORY_DATA: Cycle[] = [
  {
    id: 248, timestamp: "Today, 14:02:15", decision: "Aggressive Pre-cool Zone 4",
    energy: "-15% Daily Cost", comfort: "98/100 (Optimal)", carbon: "-12% Intensity", confidence: "94.2%", execTime: "1.2s",
    status: 'success',
    reasoning: {
      problem: "Afternoon heat spike approaching (85°F at 2:00 PM).",
      evidence: "Weather API confirms incoming front. Zone 4 occupancy is currently high.",
      justification: "Pre-cooling uses cheaper morning energy rates and prevents the HVAC system from struggling during the peak heat later today."
    }
  },
  {
    id: 247, timestamp: "Today, 10:15:00", decision: "Baseline Drift",
    energy: "Neutral", comfort: "95/100 (Optimal)", carbon: "Neutral", confidence: "98.5%", execTime: "0.8s",
    status: 'success',
    reasoning: {
      problem: "Standard morning operational check.",
      evidence: "All zones within 1°F of setpoint. Grid pricing is stable.",
      justification: "No active intervention required. Drifting along the baseline curve is the most efficient action."
    }
  },
  {
    id: 246, timestamp: "Today, 08:30:22", decision: "Max Load Shedding",
    energy: "-35% Demand", comfort: "82/100 (Sub-optimal)", carbon: "-40% Intensity", confidence: "89.1%", execTime: "2.1s",
    status: 'warning',
    reasoning: {
      problem: "Critical grid pricing spike detected.",
      evidence: "Utility signal indicates $0.85/kWh peak pricing event for next 2 hours.",
      justification: "Sacrificing 2°F of comfort across non-essential zones prevents severe demand charges. Safety bounds check passed."
    }
  },
  {
    id: 245, timestamp: "Yesterday, 18:45:10", decision: "Ventilation Only (Zone 2)",
    energy: "-8% Daily Cost", comfort: "99/100 (Optimal)", carbon: "-5% Intensity", confidence: "96.4%", execTime: "1.0s",
    status: 'success',
    reasoning: {
      problem: "Elevated CO2 detected in Zone 2.",
      evidence: "Sensor reads 1100ppm (Threshold is 1000ppm). Zone temp is 72°F.",
      justification: "Opening outside air dampers increases ventilation to clear CO2 without requiring mechanical cooling, preserving energy."
    }
  },
  {
    id: 244, timestamp: "Yesterday, 14:20:05", decision: "Action Rejected by Guardian",
    energy: "N/A", comfort: "N/A", carbon: "N/A", confidence: "45.0%", execTime: "0.3s",
    status: 'rejected',
    reasoning: {
      problem: "AI generated an aggressive setpoint reduction to 62°F to combat severe heat.",
      evidence: "Predicted tenant comfort score dropped to 45/100.",
      justification: "Safety Validator blocked the action due to violation of the absolute hard-bound limit (Min Setpoint: 68°F). Defaulted to Baseline."
    }
  }
];

export function OptimizationHistory() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleExpand = (id: number) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const filteredHistory = useMemo(() => {
    if (!searchQuery.trim()) return HISTORY_DATA;
    const query = searchQuery.toLowerCase();
    return HISTORY_DATA.filter(c => 
      c.decision.toLowerCase().includes(query) || 
      c.id.toString().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="p-5 lg:p-6 space-y-5 max-w-[1400px] mx-auto pb-16">
      
      {/* Page Header */}
      <div className="page-header shrink-0">
        <div>
          <h1>Optimization History</h1>
          <p>Complete audit log of autonomous decisions, execution metrics, and AI reasoning.</p>
        </div>
      </div>

      {/* Control Bar */}
      <Card className="border-white/[0.08] bg-surface/50">
        <CardContent className="p-3 flex items-center justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search by decision or cycle ID..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-white/[0.06] rounded-md pl-9 pr-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/70 bg-white/[0.04] border border-white/[0.06] rounded-md hover:bg-white/[0.08] hover:text-white transition-colors">
              <Filter className="w-3.5 h-3.5" /> Filter
            </button>
          </div>
        </CardContent>
      </Card>

      {/* History List */}
      <div className="space-y-3">
        {filteredHistory.map((cycle) => {
          const isExpanded = expandedId === cycle.id;

          return (
            <Card 
              key={cycle.id} 
              className={cn(
                "border overflow-hidden transition-colors duration-300",
                isExpanded ? "border-accent/40 bg-surface shadow-glow-accent" : "border-white/[0.08] bg-surface/40 hover:border-white/[0.15]"
              )}
            >
              {/* Collapsed Row (Header) */}
              <div 
                className="p-4 cursor-pointer select-none flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6"
                onClick={() => toggleExpand(cycle.id)}
              >
                {/* ID & Time */}
                <div className="flex items-center gap-4 min-w-[200px] shrink-0">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">Cycle {cycle.id}</span>
                      {cycle.status === 'success' && <div className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(76,175,80,0.8)]" />}
                      {cycle.status === 'warning' && <div className="w-2 h-2 rounded-full bg-warning shadow-[0_0_8px_rgba(255,193,7,0.8)]" />}
                      {cycle.status === 'rejected' && <div className="w-2 h-2 rounded-full bg-danger shadow-[0_0_8px_rgba(255,82,82,0.8)]" />}
                    </div>
                    <span className="text-2xs text-text-muted mt-0.5">{cycle.timestamp}</span>
                  </div>
                </div>

                {/* Decision Name */}
                <div className="flex-1 min-w-[200px]">
                  <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-0.5">Decision Executed</p>
                  <p className={cn("text-sm font-medium", cycle.status === 'rejected' ? "text-danger" : "text-white")}>
                    {cycle.decision}
                  </p>
                </div>

                {/* KPI Bar */}
                <div className="hidden xl:flex items-center gap-3">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
                    <Zap className="w-3.5 h-3.5 text-accent" />
                    <span className="text-xs font-mono text-white/90">{cycle.energy}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
                    <Thermometer className="w-3.5 h-3.5 text-white/60" />
                    <span className="text-xs font-mono text-white/90">{cycle.comfort}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
                    <Leaf className="w-3.5 h-3.5 text-success" />
                    <span className="text-xs font-mono text-white/90">{cycle.carbon}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.04]">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-xs font-mono text-white/90">{cycle.confidence}</span>
                  </div>
                </div>

                {/* Expand Chevron */}
                <div className="ml-auto pl-4">
                  <ChevronDown className={cn("w-5 h-5 text-text-muted transition-transform duration-300", isExpanded && "rotate-180")} />
                </div>
              </div>

              {/* Expanded Reasoning Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-5 pt-0 border-t border-white/[0.04] bg-[#080A0F]/20">
                      
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-5">
                        
                        {/* Narrative Logic */}
                        <div className="lg:col-span-8 space-y-4">
                          <div className="flex items-start gap-3">
                            <AlertCircle className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Problem Detected</p>
                              <p className="text-sm text-white/90 leading-relaxed">{cycle.reasoning.problem}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <Search className="w-4 h-4 text-purple-400 mt-0.5 shrink-0" />
                            <div>
                              <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Telemetry Evidence</p>
                              <p className="text-sm text-white/90 leading-relaxed">{cycle.reasoning.evidence}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 shrink-0" />
                            <div>
                              <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">AI Justification</p>
                              <div className="bg-white/[0.03] p-3 rounded-lg border border-white/[0.06] mt-1">
                                <p className="text-sm text-white/80 leading-relaxed italic">{cycle.reasoning.justification}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Right Details Column */}
                        <div className="lg:col-span-4 space-y-4">
                          
                          {/* Execution Specs */}
                          <div className="bg-surface/50 border border-white/[0.06] rounded-lg p-4">
                            <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-3 flex items-center">
                              <TerminalSquare className="w-3.5 h-3.5 mr-1.5" /> Execution Metrics
                            </p>
                            <div className="space-y-2.5">
                              <div className="flex justify-between items-center text-xs">
                                <span className="text-white/60">Execution Latency</span>
                                <span className="font-mono text-white">{cycle.execTime}</span>
                              </div>
                              <div className="flex justify-between items-center text-xs border-t border-white/[0.04] pt-2.5">
                                <span className="text-white/60">Optimization Status</span>
                                <Badge variant={cycle.status === 'rejected' ? 'danger' : 'outline'} className={cycle.status === 'success' ? 'border-success/30 text-success' : ''}>
                                  {cycle.status.toUpperCase()}
                                </Badge>
                              </div>
                            </div>
                          </div>

                          {/* Mobile KPI Fallback */}
                          <div className="xl:hidden grid grid-cols-2 gap-2">
                             <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                               <div className="label"><Zap className="w-3 h-3 mr-1" /> Energy</div>
                               <div className="value font-mono text-xs text-accent">{cycle.energy}</div>
                             </div>
                             <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                               <div className="label"><Thermometer className="w-3 h-3 mr-1" /> Comfort</div>
                               <div className="value font-mono text-xs">{cycle.comfort}</div>
                             </div>
                             <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                               <div className="label"><Leaf className="w-3 h-3 mr-1" /> Carbon</div>
                               <div className="value font-mono text-xs text-success">{cycle.carbon}</div>
                             </div>
                             <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                               <div className="label"><ShieldCheck className="w-3 h-3 mr-1" /> Confidence</div>
                               <div className="value font-mono text-xs text-blue-400">{cycle.confidence}</div>
                             </div>
                          </div>

                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
        
        {filteredHistory.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <History className="w-12 h-12 text-white/[0.06] mb-4" strokeWidth={1.5} />
            <p className="text-sm font-medium text-white/80">No optimization cycles found</p>
            <p className="text-xs text-text-muted mt-1">Try adjusting your search query.</p>
          </div>
        )}
      </div>

    </div>
  );
}
