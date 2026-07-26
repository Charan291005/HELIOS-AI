import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Server, Cpu, Database, Network, Brain, Cog, ShieldAlert,
  TerminalSquare, LayoutDashboard, ArrowRight, Zap, Share2, 
  ChevronDown, Code, Clock, Link as LinkIcon
} from "lucide-react";
import { cn } from "../lib/utils";

const pipelineNodes = [
  { 
    id: "energyplus", title: "EnergyPlus", icon: Database, category: "Simulation", 
    tech: "C++, Python API", latency: "120ms", connections: "Sensors, Collector",
    purpose: "Whole-building energy simulation program mapping complex thermodynamic loads and weather physics. Used to establish the baseline and simulate candidate bounds.",
    inputs: ["Weather Data", "Building Geometry", "Material Specs"], 
    outputs: ["Thermal Loads", "Baseline Energy Use"] 
  },
  { 
    id: "sensor_stream", title: "Sensor Collector", icon: Network, category: "Ingestion", 
    tech: "MQTT, Apache Kafka", latency: "15ms", connections: "EnergyPlus, Feature Eng",
    purpose: "High-throughput messaging bus aggregating live IoT telemetry from thousands of endpoints across the building network.",
    inputs: ["IoT Sensors", "BMS BACnet", "EnergyPlus Output"], 
    outputs: ["Unified Event Stream"] 
  },
  { 
    id: "feature_eng", title: "Feature Engineering", icon: Cog, category: "Processing", 
    tech: "Apache Flink, Pandas", latency: "45ms", connections: "Collector, MCP",
    purpose: "Cleanses, normalizes, and generates rolling window statistics and time-series embeddings for downstream reasoning.",
    inputs: ["Raw Telemetry Stream"], 
    outputs: ["Feature Vectors", "State Tensors"] 
  },
  { 
    id: "mcp_server", title: "MCP Server", icon: Server, category: "Integration", 
    tech: "Model Context Protocol", latency: "10ms", connections: "Feature Eng, LLM",
    purpose: "Provides a standardized context layer, exposing the real-time building state and historical data as tool-calls for the LLM.",
    inputs: ["Feature Vectors", "Historical Logs"], 
    outputs: ["Context Prompts", "Available Tools"] 
  },
  { 
    id: "llm_planner", title: "LLM Planner", icon: Brain, category: "Reasoning", 
    tech: "Gemini 1.5 Pro", latency: "1200ms", connections: "MCP, Candidate Gen",
    purpose: "High-level semantic reasoning. Interprets human goals (e.g. 'Reduce peak load') and orchestrates strategy using MCP tools.",
    inputs: ["Context Prompts", "Operator Goals"], 
    outputs: ["Strategic Directives", "Tool Invocations"] 
  },
  { 
    id: "candidate_gen", title: "Candidate Generator", icon: Cpu, category: "Heuristics", 
    tech: "Python, Ray", latency: "35ms", connections: "LLM, Predictor",
    purpose: "Translates high-level directives into concrete, permutation-based control matrices for optimization.",
    inputs: ["Strategic Directives"], 
    outputs: ["N Control Candidates"] 
  },
  { 
    id: "prediction_engine", title: "Prediction Engine", icon: Zap, category: "Simulation", 
    tech: "PyTorch, LSTMs", latency: "180ms", connections: "Candidate Gen, Safety",
    purpose: "Fast forward-pass surrogate model predicting the 4-hour outcome (temp, energy, PMV) of every generated candidate.",
    inputs: ["N Control Candidates", "State Tensors"], 
    outputs: ["Predicted Trajectories"] 
  },
  { 
    id: "safety_engine", title: "Safety Validator", icon: ShieldAlert, category: "Validation", 
    tech: "Rules Engine (Rust)", latency: "5ms", connections: "Predictor, Decision",
    purpose: "Deterministic hard-bounds checking to prevent equipment damage or severe tenant discomfort (e.g. Temp > 80F).",
    inputs: ["Predicted Trajectories"], 
    outputs: ["Filtered Candidates", "Violation Logs"] 
  },
  { 
    id: "decision_engine", title: "Decision Engine", icon: Share2, category: "Optimization", 
    tech: "Multi-Objective Optimizer", latency: "25ms", connections: "Safety, Execution",
    purpose: "Evaluates the Pareto frontier to select the optimal candidate balancing cost, carbon, and comfort.",
    inputs: ["Filtered Candidates"], 
    outputs: ["Selected Action Set"] 
  },
  { 
    id: "execution_layer", title: "Execution Layer", icon: TerminalSquare, category: "Control", 
    tech: "gRPC, BACnet/IP", latency: "100ms", connections: "Decision, Dashboard",
    purpose: "Translates the selected action into native hardware protocols and dispatches commands to PLCs.",
    inputs: ["Selected Action Set"], 
    outputs: ["Actuator Signals", "Setpoint Updates"] 
  },
  { 
    id: "dashboard", title: "Dashboard", icon: LayoutDashboard, category: "Interface", 
    tech: "React, WebSockets", latency: "30ms", connections: "Execution",
    purpose: "Real-time human-in-the-loop oversight, displaying system state and reasoning logs to facility managers.",
    inputs: ["Telemetry", "Action Logs"], 
    outputs: ["UI Visualizations"] 
  }
];

export function Architecture() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const toggleNode = (id: string) => {
    setActiveNode(prev => prev === id ? null : id);
  };

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
  };

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1200px] mx-auto pb-16 selection:bg-sky-500/30">
      
      <motion.div {...fadeUp} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Engineering Architecture</h1>
          <p className="text-sm text-white/50">End-to-end autonomous data pipeline and control topology.</p>
        </div>
      </motion.div>

      <div className="relative pt-4 pb-12">
        {/* The Central Animated Pipeline Line */}
        <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-[2px] bg-white/[0.04] -translate-x-1/2 rounded-full">
          {/* Animated Packets */}
          <motion.div 
            className="absolute top-0 w-[4px] h-[40px] rounded-full bg-amber-400 -ml-[1px] shadow-[0_0_15px_rgba(251,191,36,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute top-0 w-[4px] h-[30px] rounded-full bg-sky-400 -ml-[1px] shadow-[0_0_15px_rgba(56,189,248,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 1.2 }}
          />
          <motion.div 
            className="absolute top-0 w-[4px] h-[35px] rounded-full bg-emerald-400 -ml-[1px] shadow-[0_0_15px_rgba(52,211,153,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2.5 }}
          />
        </div>

        <div className="space-y-8 relative z-10">
          {pipelineNodes.map((node, index) => {
            const isActive = activeNode === node.id;
            const isLeft = index % 2 === 0;

            return (
              <motion.div 
                key={node.id} 
                initial={{ opacity: 0, x: isLeft ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                className={cn("relative flex items-start w-full group", isLeft ? "justify-end lg:justify-start" : "justify-end")}
              >
                
                {/* Node Connector Dot */}
                <div className="absolute left-8 lg:left-1/2 top-6 w-5 h-5 rounded-full bg-[#0A0F17] border-[4px] border-white/[0.1] -translate-x-1/2 z-20 group-hover:border-sky-400/50 transition-colors duration-300 flex items-center justify-center shadow-lg">
                  {isActive && <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse shadow-[0_0_8px_#38BDF8]" />}
                </div>

                {/* The Module Card */}
                <div className={cn(
                  "w-[calc(100%-64px)] lg:w-[calc(50%-48px)] transition-all duration-300",
                  isLeft ? "lg:mr-12" : "lg:ml-12"
                )}>
                  <div 
                    className={cn(
                      "bg-[#181F2B] border rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.3)] transition-all duration-300 relative group/card",
                      isActive ? "border-sky-400/30 shadow-[0_0_20px_rgba(56,189,248,0.1)]" : "border-white/[0.05] hover:border-white/[0.15]"
                    )}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity pointer-events-none" />

                    {/* Header (Clickable) */}
                    <div 
                      className="p-5 flex items-center justify-between cursor-pointer select-none relative z-10"
                      onClick={() => toggleNode(node.id)}
                    >
                      <div className="flex items-center gap-4">
                        <div className={cn("p-2.5 rounded-xl transition-colors", isActive ? "bg-sky-400/10 shadow-inner" : "bg-black/20 border border-white/5")}>
                          <node.icon className={cn("w-5 h-5", isActive ? "text-sky-400" : "text-white/50")} strokeWidth={isActive ? 2 : 1.5} />
                        </div>
                        <div>
                          <h3 className={cn("text-[15px] font-bold tracking-tight transition-colors", isActive ? "text-white" : "text-white/80")}>
                            {node.title}
                          </h3>
                          <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1">{node.category}</p>
                        </div>
                      </div>
                      <ChevronDown className={cn("w-5 h-5 text-white/30 transition-transform duration-300", isActive && "rotate-180 text-sky-400")} />
                    </div>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                        >
                          <div className="p-6 pt-2 border-t border-white/[0.04] bg-black/20 space-y-6 relative z-10">
                            
                            {/* Purpose */}
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Purpose</p>
                              <p className="text-[13px] text-white/70 leading-relaxed font-medium">{node.purpose}</p>
                            </div>

                            {/* Tech Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="bg-[#1A2235] p-3 rounded-xl border border-white/5 shadow-inner flex flex-col justify-center">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><Code className="w-3.5 h-3.5 mr-1.5" /> Technology</div>
                                <div className="font-mono text-xs text-sky-400 font-semibold">{node.tech}</div>
                              </div>
                              <div className="bg-[#1A2235] p-3 rounded-xl border border-white/5 shadow-inner flex flex-col justify-center">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><Clock className="w-3.5 h-3.5 mr-1.5" /> Latency</div>
                                <div className="font-mono text-xs text-emerald-400 font-semibold">{node.latency}</div>
                              </div>
                              <div className="bg-[#1A2235] p-3 rounded-xl border border-white/5 shadow-inner flex flex-col justify-center sm:col-span-2">
                                <div className="text-[10px] font-bold uppercase tracking-widest text-white/40 flex items-center mb-1"><LinkIcon className="w-3.5 h-3.5 mr-1.5" /> Connections</div>
                                <div className="font-mono text-xs text-white/70 font-semibold">{node.connections}</div>
                              </div>
                            </div>

                            {/* I/O Specifications */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-white/[0.04]">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-amber-400 mb-3">Input Specification</p>
                                <ul className="space-y-2">
                                  {node.inputs.map((input, idx) => (
                                    <li key={idx} className="flex items-start text-[12px] font-medium text-white/70">
                                      <ArrowRight className="h-3.5 w-3.5 mr-2 mt-0.5 text-amber-400 shrink-0" strokeWidth={2.5} />
                                      {input}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-sky-400 mb-3">Output Specification</p>
                                <ul className="space-y-2">
                                  {node.outputs.map((output, idx) => (
                                    <li key={idx} className="flex items-start text-[12px] font-medium text-white/70">
                                      <ArrowRight className="h-3.5 w-3.5 mr-2 mt-0.5 text-sky-400 shrink-0" strokeWidth={2.5} />
                                      {output}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
