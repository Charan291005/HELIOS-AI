import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Lightbulb, AlertCircle, FileSearch, HelpCircle, XCircle, CheckCircle2,
  ShieldCheck, Zap, Leaf, Thermometer
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Mock Narrative Data ---
const EXPLANATION = {
  problem: "Afternoon heat spike approaching",
  evidence: "Weather forecast indicates 85°F at 2:00 PM. Zone 4 occupancy is currently high.",
  reasoning: "Pre-cooling the building now uses cheaper morning energy rates and prevents the HVAC system from struggling during the peak heat later today.",
  alternatives: [
    { name: "Max Load Shedding", reason: "Rejected because it would violate comfort limits (tenant temperature would exceed 76°F)." },
    { name: "Do Nothing (Baseline)", reason: "Rejected because it would incur $128 in peak demand charges." }
  ],
  decision: "Aggressively pre-cool Zone 4 to 68°F until 1:00 PM, then float the temperature.",
  confidence: "94.2%",
  energy: "-15% Daily Cost",
  comfort: "98/100 (Optimal)",
  carbon: "-12% Intensity"
};

const fadeUp = { initial: { opacity: 0, y: 15 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: "easeOut" } };

export function Explainability() {
  const [treeState, setTreeState] = useState(0);

  // Animate the tree progression
  useEffect(() => {
    const timer = setInterval(() => {
      setTreeState(prev => (prev >= 4 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-5 lg:p-6 space-y-5 max-w-[1600px] mx-auto pb-16">
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Explainability Engine</h1>
          <p>Transparent, human-readable reasoning for every autonomous decision.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-accent/30 text-accent px-2.5 py-1">
            <Lightbulb className="h-3 w-3 mr-1.5 inline" strokeWidth={2} />
            Reasoning Explained
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        
        {/* Left Column: The Narrative (5 columns) */}
        <div className="xl:col-span-5 flex flex-col gap-4">
          
          <motion.div {...fadeUp} transition={{ delay: 0.1 }}>
            <Card className="border-l-2 border-l-blue-500/50 h-full">
              <CardHeader className="pb-3 border-b border-white/[0.04]">
                <CardTitle className="text-base flex items-center">
                  <AlertCircle className="w-4 h-4 mr-2 text-blue-400" />
                  1. Problem Detected
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="text-sm text-white font-medium mb-2">{EXPLANATION.problem}</p>
                <div className="bg-white/[0.03] p-3 rounded-lg border border-white/[0.04]">
                  <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Evidence</p>
                  <p className="text-xs text-white/70 leading-relaxed">{EXPLANATION.evidence}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
            <Card className="border-l-2 border-l-purple-500/50 h-full">
              <CardHeader className="pb-3 border-b border-white/[0.04]">
                <CardTitle className="text-base flex items-center">
                  <HelpCircle className="w-4 h-4 mr-2 text-purple-400" />
                  2. Alternatives Rejected
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 space-y-3">
                {EXPLANATION.alternatives.map((alt, i) => (
                  <div key={i} className="flex items-start">
                    <XCircle className="w-4 h-4 text-danger mr-2 mt-0.5 shrink-0" strokeWidth={2} />
                    <div>
                      <p className="text-xs font-medium text-white mb-0.5">{alt.name}</p>
                      <p className="text-xs text-white/60 leading-relaxed">{alt.reason}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <Card className="border-l-2 border-l-success/50 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <CheckCircle2 className="w-24 h-24 text-success" />
              </div>
              <CardHeader className="pb-3 border-b border-white/[0.04]">
                <CardTitle className="text-base flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-2 text-success" />
                  3. Final Decision
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-4 relative z-10">
                <p className="text-sm text-white font-medium mb-3">{EXPLANATION.decision}</p>
                <div className="bg-success/5 p-3 rounded-lg border border-success/10">
                  <p className="text-2xs font-semibold uppercase tracking-widest text-success mb-1">Why?</p>
                  <p className="text-xs text-white/80 leading-relaxed">{EXPLANATION.reasoning}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Expected Outcome Metrics */}
          <motion.div {...fadeUp} transition={{ delay: 0.4 }}>
             <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="metric-cell bg-surface border border-white/[0.06]">
                  <div className="label"><ShieldCheck className="w-3 h-3 mr-1" /> Confidence</div>
                  <div className="value font-mono text-accent">{EXPLANATION.confidence}</div>
                </div>
                <div className="metric-cell bg-surface border border-white/[0.06]">
                  <div className="label"><Zap className="w-3 h-3 mr-1" /> Energy</div>
                  <div className="value font-mono text-success">{EXPLANATION.energy}</div>
                </div>
                <div className="metric-cell bg-surface border border-white/[0.06]">
                  <div className="label"><Thermometer className="w-3 h-3 mr-1" /> Comfort</div>
                  <div className="value font-mono text-white">{EXPLANATION.comfort}</div>
                </div>
                <div className="metric-cell bg-surface border border-white/[0.06]">
                  <div className="label"><Leaf className="w-3 h-3 mr-1" /> Carbon</div>
                  <div className="value font-mono text-success">{EXPLANATION.carbon}</div>
                </div>
             </div>
          </motion.div>

        </div>

        {/* Right Column: Visual Decision Tree (7 columns) */}
        <div className="xl:col-span-7 h-[650px] xl:h-auto">
          <Card className="h-full border-white/[0.08] relative bg-[#080A0F]">
            <CardHeader className="pb-3 border-b border-white/[0.06] bg-surface/50 z-20 relative">
              <CardTitle className="text-base flex items-center">
                <FileSearch className="w-4 h-4 mr-2 text-accent" />
                Autonomous Decision Path
              </CardTitle>
              <CardDescription>Visual map of the system's internal logic for this cycle.</CardDescription>
            </CardHeader>
            <CardContent className="relative h-full min-h-[500px] overflow-hidden p-0">
               
               {/* Animated Tree Container */}
               <div className="absolute inset-0 flex flex-col items-center py-8">
                  
                  {/* Root Node */}
                  <motion.div 
                    className="z-10 bg-surface border border-white/[0.12] rounded-xl p-3 w-56 text-center shadow-card"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                  >
                    <p className="text-2xs font-semibold uppercase tracking-widest text-blue-400 mb-1">State Detected</p>
                    <p className="text-xs text-white">Heat Spike @ 2:00 PM</p>
                  </motion.div>

                  {/* Connecting Line from Root to Branch */}
                  <div className="h-8 w-px bg-white/[0.12] relative">
                    <motion.div className="absolute top-0 w-full bg-accent"
                      initial={{ height: 0 }}
                      animate={{ height: treeState >= 1 ? "100%" : "0%" }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Horizontal Branching Line */}
                  <div className="w-[480px] h-px bg-white/[0.12] relative">
                    <motion.div className="absolute left-0 h-full bg-accent origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: treeState >= 1 ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>

                  {/* Vertical Lines down to Options */}
                  <div className="flex w-[480px] justify-between relative">
                    <div className="h-8 w-px bg-white/[0.12] relative">
                       <motion.div className="absolute top-0 w-full bg-danger" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.2 }} />
                    </div>
                    <div className="h-8 w-px bg-white/[0.12] relative">
                       <motion.div className="absolute top-0 w-full bg-danger" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.3 }} />
                    </div>
                    <div className="h-8 w-px bg-white/[0.12] relative">
                       <motion.div className="absolute top-0 w-full bg-accent" initial={{ height: 0 }} animate={{ height: treeState >= 1 ? "100%" : 0 }} transition={{ delay: 0.4 }} />
                    </div>
                  </div>

                  {/* Options Row */}
                  <div className="flex w-[580px] justify-between z-10 px-6">
                    {/* Rejected 1 */}
                    <motion.div 
                      className="bg-surface/50 border border-white/[0.06] rounded-xl p-3 w-40 text-center relative overflow-hidden"
                      animate={{ opacity: treeState >= 2 ? 0.4 : (treeState >= 1 ? 1 : 0) }}
                    >
                      {treeState >= 2 && <div className="absolute inset-0 bg-danger/10" />}
                      <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Option A</p>
                      <p className="text-xs text-white">Load Shedding</p>
                      {treeState >= 2 && <p className="text-2xs text-danger mt-1">Comfort Fail</p>}
                    </motion.div>

                    {/* Rejected 2 */}
                    <motion.div 
                      className="bg-surface/50 border border-white/[0.06] rounded-xl p-3 w-40 text-center relative overflow-hidden"
                      animate={{ opacity: treeState >= 2 ? 0.4 : (treeState >= 1 ? 1 : 0) }}
                    >
                      {treeState >= 2 && <div className="absolute inset-0 bg-danger/10" />}
                      <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Option B</p>
                      <p className="text-xs text-white">Baseline Drift</p>
                      {treeState >= 2 && <p className="text-2xs text-danger mt-1">Cost Too High</p>}
                    </motion.div>

                    {/* Selected Option */}
                    <motion.div 
                      className={cn(
                        "rounded-xl p-3 w-40 text-center relative shadow-card transition-colors duration-500",
                        treeState >= 2 ? "bg-surface border border-accent/40 shadow-glow-accent" : "bg-surface border border-white/[0.12]"
                      )}
                      animate={{ opacity: treeState >= 1 ? 1 : 0 }}
                    >
                      <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted mb-1">Option C</p>
                      <p className="text-xs text-white">Pre-cool Zone 4</p>
                      {treeState >= 2 && <p className="text-2xs text-accent mt-1 flex items-center justify-center"><CheckCircle2 className="w-3 h-3 mr-1"/> Selected</p>}
                    </motion.div>
                  </div>

                  {/* Path continuing from Selected Option */}
                  <div className="flex w-[480px] justify-end relative pointer-events-none">
                     <div className="w-40 flex justify-center">
                        <div className="h-10 w-px bg-white/[0.12] relative mt-1">
                          <motion.div className="absolute top-0 w-full bg-accent"
                            initial={{ height: 0 }}
                            animate={{ height: treeState >= 3 ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                     </div>
                  </div>

                  {/* Safety Check Node */}
                  <div className="flex w-[480px] justify-end relative z-10 pointer-events-none mt-[-4px]">
                     <div className="w-40 flex justify-center pointer-events-auto">
                        <motion.div 
                          className="bg-surface border border-white/[0.12] rounded-xl p-3 w-48 text-center"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: treeState >= 3 ? 1 : 0.9, opacity: treeState >= 3 ? 1 : 0 }}
                        >
                          <p className="text-2xs font-semibold uppercase tracking-widest text-warning mb-1">Safety Bounds</p>
                          <div className="flex items-center justify-center text-xs text-white gap-2">
                            <ShieldCheck className="w-3.5 h-3.5 text-success" />
                            Hardware Checked
                          </div>
                        </motion.div>
                     </div>
                  </div>

                  {/* Final Execution Path */}
                  <div className="flex w-[480px] justify-end relative pointer-events-none mt-1">
                     <div className="w-40 flex justify-center">
                        <div className="h-10 w-px bg-white/[0.12] relative">
                          <motion.div className="absolute top-0 w-full bg-success"
                            initial={{ height: 0 }}
                            animate={{ height: treeState >= 4 ? "100%" : "0%" }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                     </div>
                  </div>

                  {/* Execution Node */}
                  <div className="flex w-[480px] justify-end relative z-10 pointer-events-none mt-[-4px]">
                     <div className="w-40 flex justify-center pointer-events-auto">
                        <motion.div 
                          className={cn(
                            "rounded-xl p-3 w-56 text-center transition-colors duration-500",
                            treeState >= 4 ? "bg-success/10 border border-success/30" : "bg-surface border border-white/[0.12]"
                          )}
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: treeState >= 4 ? 1 : 0.9, opacity: treeState >= 4 ? 1 : 0 }}
                        >
                          <p className="text-2xs font-semibold uppercase tracking-widest text-success mb-1">Execution</p>
                          <p className="text-xs text-white">Commands Dispatched to BMS</p>
                        </motion.div>
                     </div>
                  </div>

               </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
