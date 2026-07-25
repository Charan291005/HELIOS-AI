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

  return (
    <div className="p-5 lg:p-6 space-y-5 max-w-[1200px] mx-auto pb-16">
      <div className="page-header shrink-0">
        <div>
          <h1>Engineering Architecture</h1>
          <p>End-to-end autonomous data pipeline and control topology.</p>
        </div>
      </div>

      <div className="relative pt-4 pb-12">
        {/* The Central Animated Pipeline Line */}
        <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-px bg-white/[0.08] -translate-x-1/2">
          {/* Animated Packets */}
          <motion.div 
            className="absolute top-0 w-[3px] h-[30px] rounded-full bg-accent -ml-[1px] shadow-[0_0_10px_rgba(245,166,35,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute top-0 w-[3px] h-[30px] rounded-full bg-blue-400 -ml-[1px] shadow-[0_0_10px_rgba(96,165,250,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear", delay: 1.2 }}
          />
          <motion.div 
            className="absolute top-0 w-[3px] h-[30px] rounded-full bg-success -ml-[1px] shadow-[0_0_10px_rgba(76,175,80,0.8)]"
            animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear", delay: 2.5 }}
          />
        </div>

        <div className="space-y-6 relative z-10">
          {pipelineNodes.map((node, index) => {
            const isActive = activeNode === node.id;
            const isLeft = index % 2 === 0;

            return (
              <div key={node.id} className={cn("relative flex items-start w-full group", isLeft ? "justify-end lg:justify-start" : "justify-end")}>
                
                {/* Node Connector Dot */}
                <div className="absolute left-8 lg:left-1/2 top-6 w-4 h-4 rounded-full bg-[#080A0F] border-[3px] border-white/[0.12] -translate-x-1/2 z-20 group-hover:border-accent/60 transition-colors duration-300 flex items-center justify-center">
                  {isActive && <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />}
                </div>

                {/* The Module Card */}
                <div className={cn(
                  "w-[calc(100%-64px)] lg:w-[calc(50%-48px)] transition-all duration-300",
                  isLeft ? "lg:mr-12" : "lg:ml-12"
                )}>
                  <div 
                    className={cn(
                      "bg-surface border rounded-xl overflow-hidden shadow-sm transition-all duration-300",
                      isActive ? "border-accent/40 shadow-[0_0_20px_rgba(245,166,35,0.05)]" : "border-white/[0.08] hover:border-white/[0.15]"
                    )}
                  >
                    {/* Header (Clickable) */}
                    <div 
                      className="p-4 flex items-center justify-between cursor-pointer select-none"
                      onClick={() => toggleNode(node.id)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn("p-2 rounded-lg", isActive ? "bg-accent/10" : "bg-white/[0.04]")}>
                          <node.icon className={cn("w-5 h-5", isActive ? "text-accent" : "text-white/60")} strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className={cn("text-[15px] font-semibold tracking-tight transition-colors", isActive ? "text-white" : "text-white/80")}>
                            {node.title}
                          </h3>
                          <p className="text-2xs text-text-muted uppercase tracking-widest font-medium mt-0.5">{node.category}</p>
                        </div>
                      </div>
                      <ChevronDown className={cn("w-5 h-5 text-text-muted transition-transform duration-300", isActive && "rotate-180")} />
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
                          <div className="p-5 pt-1 border-t border-white/[0.04] bg-[#080A0F]/30 space-y-5">
                            
                            {/* Purpose */}
                            <div>
                              <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1.5">Purpose</p>
                              <p className="text-sm text-white/80 leading-relaxed">{node.purpose}</p>
                            </div>

                            {/* Tech Details Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                                <div className="label"><Code className="w-3 h-3 mr-1.5" /> Technology</div>
                                <div className="value font-mono text-xs">{node.tech}</div>
                              </div>
                              <div className="metric-cell bg-surface/50 border border-white/[0.04]">
                                <div className="label"><Clock className="w-3 h-3 mr-1.5" /> Latency</div>
                                <div className="value font-mono text-xs">{node.latency}</div>
                              </div>
                              <div className="metric-cell bg-surface/50 border border-white/[0.04] sm:col-span-2">
                                <div className="label"><LinkIcon className="w-3 h-3 mr-1.5" /> Connections</div>
                                <div className="value font-mono text-xs">{node.connections}</div>
                              </div>
                            </div>

                            {/* I/O Specifications */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.04]">
                              <div>
                                <p className="text-2xs font-semibold uppercase tracking-widest text-blue-400 mb-2">Input Specification</p>
                                <ul className="space-y-1.5">
                                  {node.inputs.map((input, idx) => (
                                    <li key={idx} className="flex items-start text-xs text-white/70">
                                      <ArrowRight className="h-3 w-3 mr-1.5 mt-0.5 text-blue-400 shrink-0" strokeWidth={2} />
                                      {input}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-2xs font-semibold uppercase tracking-widest text-accent mb-2">Output Specification</p>
                                <ul className="space-y-1.5">
                                  {node.outputs.map((output, idx) => (
                                    <li key={idx} className="flex items-start text-xs text-white/70">
                                      <ArrowRight className="h-3 w-3 mr-1.5 mt-0.5 text-accent shrink-0" strokeWidth={2} />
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
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
