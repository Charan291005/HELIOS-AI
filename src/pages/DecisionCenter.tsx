import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Thermometer, Droplets, Wind, Users, CloudFog, DollarSign, Leaf,
  Terminal, Share2, Server, TerminalSquare
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Configuration ---

const PIPELINE_STAGES = [
  { id: 'sensors', label: 'Read Sensors' },
  { id: 'context', label: 'Generate Context' },
  { id: 'planning', label: 'LLM Planning' },
  { id: 'prediction', label: 'Prediction' },
  { id: 'safety', label: 'Safety' },
  { id: 'execution', label: 'Execution' },
  { id: 'feedback', label: 'Feedback' }
];

// Candidates for Section 3
const candidates = [
  {
    id: "A",
    name: "Aggressive Pre-cooling",
    setpoint: "20.5°C", fanSpeed: "85%", vent: "20%",
    energy: "+15%", comfort: "98/100", carbon: "+5%",
    confidence: "94%", safety: "Pass",
    selected: false
  },
  {
    id: "B",
    name: "Dynamic Load Shedding",
    setpoint: "24.0°C", fanSpeed: "40%", vent: "10%",
    energy: "-20%", comfort: "82/100", carbon: "-25%",
    confidence: "98%", safety: "Warning",
    selected: false
  },
  {
    id: "C",
    name: "Optimized Baseline Drift",
    setpoint: "22.5°C", fanSpeed: "55%", vent: "15%",
    energy: "-8%", comfort: "94/100", carbon: "-12%",
    confidence: "96%", safety: "Pass",
    selected: true
  }
];

export function DecisionCenter() {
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
      setStageIdx(prev => (prev + 1) % PIPELINE_STAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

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
    if (PIPELINE_STAGES[stageIdx].id === 'execution') {
      const newLogs = [
        { id: `log-${logIdRef.current++}`, text: "SETPOINT.ZONE_2_COOLING = 22.5°C", conf: "96.4%" },
        { id: `log-${logIdRef.current++}`, text: "ACTUATOR.ZONE_2_FAN_SPEED = 55.0%", conf: "98.1%" },
        { id: `log-${logIdRef.current++}`, text: "DAMPER.FRESH_AIR = 15.0%", conf: "95.5%" },
        { id: `log-${logIdRef.current++}`, text: "Awaiting hardware telemetry ACK...", conf: "100%" }
      ];
      setLogs(newLogs);
    } else if (PIPELINE_STAGES[stageIdx].id === 'sensors') {
       // clear logs when starting a new cycle
       setLogs([]);
    }
  }, [stageIdx]);

  return (
    <div className="p-5 lg:p-6 space-y-5 max-w-[1600px] mx-auto pb-16">
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>AI Decision Center</h1>
          <p>Live autonomous reasoning pipeline and control execution.</p>
        </div>
        <Badge variant="outline" className="border-accent/30 text-accent px-2.5 py-1">
          <Activity className="h-3 w-3 mr-1.5 inline animate-pulse" strokeWidth={2} />
          Autonomy Active
        </Badge>
      </div>

      {/* 1. Reasoning Timeline */}
      <Card className="overflow-hidden border-white/[0.08]">
        <CardContent className="p-0">
          <div className="flex flex-col sm:flex-row divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] bg-surface/30">
            {PIPELINE_STAGES.map((stage, idx) => {
              const isActive = idx === stageIdx;
              const isPast = idx < stageIdx;
              
              return (
                <div key={stage.id} className="flex-1 relative">
                  {/* Progress background */}
                  {isActive && (
                    <motion.div 
                      className="absolute inset-0 bg-accent/10"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 4, ease: "linear" }}
                    />
                  )}
                  {isPast && <div className="absolute inset-0 bg-white/[0.02]" />}
                  
                  <div className="px-3 py-3 flex items-center justify-center relative z-10">
                    <span className={cn(
                      "text-2xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors duration-300",
                      isActive ? "text-accent" : (isPast ? "text-white/60" : "text-white/30")
                    )}>
                      {stage.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Grid: State & Context */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        
        {/* 2. Current Building State */}
        <Card className="h-full border-white/[0.08]">
          <CardHeader className="pb-3 border-b border-white/[0.06]">
            <CardTitle className="text-base flex items-center">
              <Activity className="w-4 h-4 mr-2 text-blue-400" />
              1. Current Building State
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="metric-cell">
                <div className="label"><Thermometer className="w-3 h-3 mr-1" /> Temp</div>
                <div className="value">{telemetry.temp.toFixed(1)}<span className="unit">°C</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><Droplets className="w-3 h-3 mr-1" /> Humidity</div>
                <div className="value">{telemetry.humidity.toFixed(1)}<span className="unit">%</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><Wind className="w-3 h-3 mr-1" /> PMV</div>
                <div className="value">{telemetry.pmv.toFixed(2)}</div>
              </div>
              <div className="metric-cell">
                <div className="label"><CloudFog className="w-3 h-3 mr-1" /> CO₂</div>
                <div className="value">{Math.round(telemetry.co2)}<span className="unit">ppm</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><Users className="w-3 h-3 mr-1" /> Occupancy</div>
                <div className="value">{telemetry.occ}<span className="unit">pax</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><CloudFog className="w-3 h-3 mr-1" /> Weather</div>
                <div className="value">74<span className="unit">°F, Clear</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><DollarSign className="w-3 h-3 mr-1" /> Grid Price</div>
                <div className="value">${telemetry.price.toFixed(3)}<span className="unit">/kWh</span></div>
              </div>
              <div className="metric-cell">
                <div className="label"><Leaf className="w-3 h-3 mr-1" /> Carbon Int.</div>
                <div className="value">{Math.round(telemetry.carbon)}<span className="unit">g/kWh</span></div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3. AI Context Window */}
        <Card className="h-full border-white/[0.08] bg-[#0A0D14] flex flex-col">
          <CardHeader className="pb-3 border-b border-white/[0.06] bg-surface/50">
            <div className="flex justify-between items-center">
              <CardTitle className="text-base flex items-center">
                <Terminal className="w-4 h-4 mr-2 text-purple-400" />
                2. AI Context Payload
              </CardTitle>
              <Badge variant="outline" className="font-mono bg-white/[0.02]">POST /v1/chat/completions</Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-4 flex-1 overflow-auto custom-scrollbar relative">
             <div className="absolute top-0 right-4 text-2xs text-text-muted/40 font-mono mt-4">YAML</div>
             <pre className="text-xs font-mono leading-relaxed">
               <span className="text-purple-400">system:</span><br/>
               <span className="text-white/70">  role: "HVAC Optimization Agent"</span><br/>
               <span className="text-white/70">  objective: "Minimize Energy && PMV &lt; 0.5"</span><br/>
               <span className="text-white/70">  constraints:</span><br/>
               <span className="text-white/70">    - "Zone 2 Temp &gt; 20.0"</span><br/>
               <span className="text-white/70">    - "Ventilation &gt; 10%"</span><br/>
               <br/>
               <span className="text-blue-400">state:</span><br/>
               <span className="text-white/70">  telemetry:</span><br/>
               <span className="text-white/70">    temp: {telemetry.temp.toFixed(1)}</span><br/>
               <span className="text-white/70">    occ: {telemetry.occ}</span><br/>
               <span className="text-white/70">    price: {telemetry.price.toFixed(3)}</span><br/>
               <br/>
               <span className="text-success">tools:</span><br/>
               <span className="text-white/70">  - name: "simulate_candidate"</span><br/>
               <span className="text-white/70">  - name: "execute_setpoints"</span>
             </pre>
          </CardContent>
        </Card>
      </div>

      {/* 4. Candidate Strategy Comparison */}
      <Card className="border-white/[0.08]">
        <CardHeader className="pb-3 border-b border-white/[0.06]">
          <CardTitle className="text-base flex items-center">
            <Share2 className="w-4 h-4 mr-2 text-teal-400" />
            3. Candidate Strategy Comparison
          </CardTitle>
          <CardDescription>Generated multi-objective optimization candidates evaluated via forward-pass simulation.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {candidates.map(c => (
              <div 
                key={c.id} 
                className={cn(
                  "rounded-xl border p-4 relative transition-all duration-300",
                  (c.selected && stageIdx >= 4) ? "border-accent/40 shadow-glow-accent bg-surface" : "border-white/[0.06] bg-surface/30"
                )}
              >
                {c.selected && stageIdx >= 4 && (
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-background text-2xs font-bold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                    Selected
                  </div>
                )}
                
                <h4 className="text-xs font-semibold text-white mb-3 text-center uppercase tracking-wider">{c.name}</h4>
                
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="metric-cell bg-background/50">
                    <div className="label">Setpoint</div>
                    <div className="value font-mono text-xs">{c.setpoint}</div>
                  </div>
                  <div className="metric-cell bg-background/50">
                    <div className="label">Fan</div>
                    <div className="value font-mono text-xs">{c.fanSpeed}</div>
                  </div>
                  <div className="metric-cell bg-background/50 col-span-2">
                    <div className="label">Ventilation</div>
                    <div className="value font-mono text-xs">{c.vent}</div>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-white/[0.04] pt-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-text-muted">Energy Impact</span>
                    <span className={cn("font-mono font-medium", c.energy.startsWith('-') ? "text-success" : "text-danger")}>{c.energy}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-text-muted">Expected Comfort</span>
                    <span className="font-mono font-medium text-white">{c.comfort}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-text-muted">Carbon Delta</span>
                    <span className={cn("font-mono font-medium", c.carbon.startsWith('-') ? "text-success" : "text-danger")}>{c.carbon}</span>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-3 border-t border-white/[0.04]">
                  <Badge variant="outline" className="flex-1 justify-center bg-white/[0.02]">
                    Conf: {c.confidence}
                  </Badge>
                  <Badge variant={c.safety === 'Pass' ? 'success' : 'warning'} className="flex-1 justify-center">
                    {c.safety}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 5. Control Commands */}
      <Card className="border-white/[0.08] bg-[#0A0D14]">
        <CardHeader className="pb-3 border-b border-white/[0.06]">
          <CardTitle className="text-base flex items-center">
            <TerminalSquare className="w-4 h-4 mr-2 text-success" />
            4. Control Commands Log
          </CardTitle>
          <CardDescription>BMS injections and hardware actuator commands.</CardDescription>
        </CardHeader>
        <CardContent className="pt-4 h-48 overflow-hidden relative">
           <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-success/0 via-success/40 to-success/0"></div>
           
           {stageIdx < 5 ? (
             <div className="h-full flex flex-col items-center justify-center text-text-muted">
               <Server className="w-8 h-8 mb-3 opacity-20" />
               <span className="text-xs">Awaiting execution phase...</span>
             </div>
           ) : (
             <div className="space-y-2 font-mono text-xs">
                <p className="text-white/30"># Dispatched at {new Date().toLocaleTimeString()}</p>
                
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
                        <span className="text-white/40 mr-2">HELIOS_CORE &gt;</span>
                        <span className={log.text.includes('Awaiting') ? "text-white/50" : "text-success"}>{log.text}</span>
                      </div>
                      <Badge variant="outline" className="opacity-0 group-hover:opacity-100 transition-opacity bg-background">
                        Conf: {log.conf}
                      </Badge>
                    </motion.div>
                  ))}
                </AnimatePresence>
             </div>
           )}
        </CardContent>
      </Card>

    </div>
  );
}
