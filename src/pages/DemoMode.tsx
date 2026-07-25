import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Play, Sunrise, Users, ThermometerSun, DollarSign, Brain, 
  Cpu, Zap, ShieldAlert, TerminalSquare, Leaf, HeartPulse, CheckCircle2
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
  [DemoPhase.IDLE]: 0, // Wait for user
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

export function DemoMode() {
  const [phase, setPhase] = useState<DemoPhase>(DemoPhase.IDLE);

  useEffect(() => {
    if (phase === DemoPhase.IDLE || phase === DemoPhase.COMPLETE) return;

    const timer = setTimeout(() => {
      setPhase(prev => (prev + 1) as DemoPhase);
    }, PHASE_TIMINGS[phase]);

    return () => clearTimeout(timer);
  }, [phase]);

  const startDemo = () => setPhase(DemoPhase.MORNING);
  const resetDemo = () => setPhase(DemoPhase.IDLE);

  return (
    <div className="relative w-full h-[calc(100vh-64px)] bg-[#080A0F] overflow-hidden flex items-center justify-center p-6">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.02] via-[#080A0F] to-[#080A0F]" />
      
      {/* HUD Progress Bar */}
      {phase !== DemoPhase.IDLE && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-50">
          <div className="flex justify-between text-2xs uppercase tracking-widest text-text-muted mb-3 font-mono">
            <span>Env Shifts</span>
            <span className="text-accent">AI Auto-Pilot</span>
            <span className="text-success">Impact</span>
          </div>
          <div className="w-full h-1 bg-white/[0.05] rounded-full overflow-hidden flex">
            {/* Environment Segment */}
            <div className="h-full bg-white/20 transition-all duration-1000" style={{ width: phase >= DemoPhase.MORNING && phase <= DemoPhase.HIGH_PRICE ? `${((phase - 1) / 3) * 30}%` : phase > DemoPhase.HIGH_PRICE ? '30%' : '0%' }} />
            {/* AI Segment */}
            <div className="h-full bg-accent transition-all duration-1000" style={{ width: phase >= DemoPhase.AI_THINKING && phase <= DemoPhase.EXECUTION ? `${((phase - 5) / 4) * 45}%` : phase > DemoPhase.EXECUTION ? '45%' : '0%' }} />
            {/* Resolution Segment */}
            <div className="h-full bg-success transition-all duration-1000" style={{ width: phase >= DemoPhase.RESOLUTION_ENERGY ? `${((phase - 10) / 1) * 25}%` : '0%' }} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl aspect-video flex items-center justify-center">
        <AnimatePresence mode="wait">
          
          {/* Phase: IDLE */}
          {phase === DemoPhase.IDLE && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center space-y-8"
            >
              <div className="w-24 h-24 rounded-full border border-white/[0.08] flex items-center justify-center bg-surface/50 shadow-2xl">
                <Brain className="w-10 h-10 text-white/50" />
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-white mb-3">Helios AI Auto-Pilot</h1>
                <p className="text-lg text-text-muted max-w-lg mx-auto">Experience a fully automated, high-stakes building optimization scenario in under 3 minutes.</p>
              </div>
              <button 
                onClick={startDemo}
                className="group flex items-center gap-3 px-8 py-4 bg-accent/10 border border-accent/40 rounded-xl hover:bg-accent/20 transition-all duration-300"
              >
                <span className="text-lg font-semibold uppercase tracking-widest text-accent group-hover:text-white transition-colors">Start Simulation</span>
                <Play className="w-5 h-5 text-accent group-hover:text-white transition-colors" fill="currentColor" />
              </button>
            </motion.div>
          )}

          {/* Phase: MORNING */}
          {phase === DemoPhase.MORNING && (
            <DemoCard 
              key="morning" icon={Sunrise} color="text-blue-400" glow="shadow-blue-500/20"
              title="07:00 AM" subtitle="System Initialization"
              content="The building boots up. HVAC schedules kick in to establish the daily baseline. The grid is stable."
            />
          )}

          {/* Phase: OCCUPANCY */}
          {phase === DemoPhase.OCCUPANCY_SPIKE && (
            <DemoCard 
              key="occupancy" icon={Users} color="text-white" glow="shadow-white/10"
              title="08:30 AM" subtitle="Massive Occupancy Spike"
              content="Sensors detect a sudden influx of 1,200 tenants entering the southern zones. Internal heat load begins to compound rapidly."
              metric="+1,200 PAX"
            />
          )}

          {/* Phase: HEAT WAVE */}
          {phase === DemoPhase.HEAT_WAVE && (
            <DemoCard 
              key="heatwave" icon={ThermometerSun} color="text-danger" glow="shadow-danger/20"
              title="11:45 AM" subtitle="External Heat Wave"
              content="Outside ambient temperature spikes unexpectedly. Solar irradiance on the glass facade peaks."
              metric="95°F / 35°C"
            />
          )}

          {/* Phase: GRID PRICE */}
          {phase === DemoPhase.HIGH_PRICE && (
            <DemoCard 
              key="price" icon={DollarSign} color="text-warning" glow="shadow-warning/20"
              title="12:00 PM" subtitle="Critical Grid Event"
              content="Utility provider broadcasts a peak demand pricing signal. Keeping the building cool will now cost 400% more than the morning rate."
              metric="$0.85 / kWh"
            />
          )}

          {/* Phase: AI THINKING */}
          {phase === DemoPhase.AI_THINKING && (
            <motion.div 
              key="ai-thinking"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-0 border-4 border-accent/20 rounded-full animate-ping" style={{ animationDuration: '2s' }} />
                <div className="w-32 h-32 rounded-full border border-accent flex items-center justify-center bg-accent/5 relative z-10 shadow-[0_0_50px_rgba(245,166,35,0.2)]">
                  <Brain className="w-14 h-14 text-accent animate-pulse" />
                </div>
              </div>
              <div>
                <p className="text-sm font-mono font-bold uppercase tracking-[0.3em] text-accent mb-2 animate-pulse">Auto-Pilot Engaged</p>
                <h2 className="text-4xl font-bold tracking-tight text-white">LLM Context Mapping</h2>
              </div>
              <p className="text-lg text-text-muted max-w-xl mx-auto">
                Helios AI intercepts the grid signal, maps the occupancy density, and ingests the thermal physics model in real-time.
              </p>
            </motion.div>
          )}

          {/* Phase: CANDIDATE GEN */}
          {phase === DemoPhase.CANDIDATE_GEN && (
            <motion.div 
              key="candidate"
              initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center justify-center w-full"
            >
              <h2 className="text-3xl font-bold tracking-tight text-white mb-8">Generating Candidate Strategies</h2>
              <div className="grid grid-cols-3 gap-6 w-full max-w-4xl">
                {['Aggressive Shed', 'Comfort Priority', 'Balanced Pre-Cool'].map((strat, i) => (
                  <motion.div 
                    key={strat}
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.4 }}
                    className="bg-surface/50 border border-white/[0.08] p-5 rounded-xl text-center"
                  >
                    <Cpu className="w-8 h-8 text-white/50 mx-auto mb-4" />
                    <h3 className="text-sm font-semibold text-white mb-2">{strat}</h3>
                    <div className="h-1.5 w-full bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div className="h-full bg-white/30" animate={{ width: '100%' }} transition={{ duration: 2, delay: i * 0.4 }} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Phase: PREDICTION */}
          {phase === DemoPhase.PREDICTION && (
            <DemoCard 
              key="predict" icon={Zap} color="text-accent" glow="shadow-accent/20"
              title="Surrogate Model" subtitle="Forward Pass Simulation"
              content="The Prediction Engine instantly simulates the next 4 hours for all generated candidates using deep LSTM networks, forecasting thermal drift."
              metric="15ms Execution"
            />
          )}

          {/* Phase: SAFETY */}
          {phase === DemoPhase.SAFETY && (
            <DemoCard 
              key="safety" icon={ShieldAlert} color="text-blue-400" glow="shadow-blue-400/20"
              title="Safety Guardian" subtitle="Bounds Validation"
              content="The deterministic Rust engine hard-blocks the 'Aggressive Shed' candidate for violating the 78°F maximum tenant comfort threshold."
              metric="1 Blocked, 2 Passed"
            />
          )}

          {/* Phase: EXECUTION */}
          {phase === DemoPhase.EXECUTION && (
            <motion.div 
              key="exec"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: 40 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center text-center space-y-6"
            >
              <div className="w-28 h-28 rounded-2xl bg-white/[0.03] border border-white/[0.1] flex items-center justify-center relative overflow-hidden">
                <motion.div className="absolute inset-0 bg-accent/20" animate={{ y: ['100%', '0%'] }} transition={{ duration: 2, ease: 'easeOut' }} />
                <TerminalSquare className="w-12 h-12 text-white relative z-10" />
              </div>
              <div>
                <p className="text-sm font-mono font-bold uppercase tracking-[0.3em] text-white/50 mb-2">Decision Selected</p>
                <h2 className="text-4xl font-bold tracking-tight text-white text-glow-white">Executing: Balanced Pre-Cool</h2>
              </div>
              <p className="text-lg text-text-muted">BACnet/IP commands dispatched to 42 AHUs and 120 VAVs simultaneously.</p>
            </motion.div>
          )}

          {/* Phase: RESOLUTION ENERGY */}
          {phase === DemoPhase.RESOLUTION_ENERGY && (
            <motion.div 
              key="res-energy"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="flex flex-col items-center justify-center text-center space-y-4"
            >
              <Leaf className="w-16 h-16 text-success mb-2 drop-shadow-[0_0_15px_rgba(76,175,80,0.5)]" />
              <h2 className="text-[120px] leading-none font-bold tracking-tighter text-white font-mono">
                35<span className="text-6xl text-success">%</span>
              </h2>
              <p className="text-xl font-medium tracking-widest uppercase text-success">Peak Demand Reduced</p>
              <p className="text-text-muted max-w-md mt-4">By intelligently pre-cooling before the price spike, the building coasted through the heat wave without triggering demand penalties.</p>
            </motion.div>
          )}

          {/* Phase: RESOLUTION COMFORT */}
          {phase === DemoPhase.RESOLUTION_COMFORT && (
            <motion.div 
              key="res-comfort"
              initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="flex flex-col items-center justify-center text-center space-y-4"
            >
              <HeartPulse className="w-16 h-16 text-blue-400 mb-2 drop-shadow-[0_0_15px_rgba(96,165,250,0.5)]" />
              <h2 className="text-[120px] leading-none font-bold tracking-tighter text-white font-mono">
                98<span className="text-6xl text-white/30">/100</span>
              </h2>
              <p className="text-xl font-medium tracking-widest uppercase text-blue-400">PMV Comfort Score Maintained</p>
              <p className="text-text-muted max-w-md mt-4">All 1,200 tenants remained entirely comfortable. The safety boundaries held firm.</p>
            </motion.div>
          )}

          {/* Phase: COMPLETE */}
          {phase === DemoPhase.COMPLETE && (
            <motion.div 
              key="complete"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="flex flex-col items-center justify-center text-center space-y-8"
            >
              <CheckCircle2 className="w-20 h-20 text-success drop-shadow-[0_0_20px_rgba(76,175,80,0.5)]" />
              <div>
                <h2 className="text-4xl font-bold tracking-tight text-white mb-3">Simulation Complete</h2>
                <p className="text-lg text-text-muted">The Helios AI autonomous engine successfully navigated the crisis.</p>
              </div>
              <button 
                onClick={resetDemo}
                className="px-6 py-2.5 border border-white/[0.1] rounded-lg text-white/70 hover:bg-white/[0.05] hover:text-white transition-colors text-sm font-semibold uppercase tracking-wider"
              >
                Reset Demo
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}

// Helper Component for the environment / engine cards
function DemoCard({ icon: Icon, color, title, subtitle, content, metric, glow }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, filter: 'blur(5px)' }} 
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} 
      exit={{ opacity: 0, y: -30, filter: 'blur(5px)' }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="flex flex-col items-center justify-center text-center max-w-2xl"
    >
      <div className={cn("w-20 h-20 rounded-full border flex items-center justify-center mb-8 border-white/[0.08] bg-surface/50 shadow-2xl relative", glow)}>
        <Icon className={cn("w-8 h-8", color)} />
      </div>
      <p className="text-sm font-mono font-bold uppercase tracking-[0.3em] text-text-muted mb-3">{title}</p>
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6 leading-tight">{subtitle}</h2>
      <p className="text-xl text-white/60 leading-relaxed mb-8">{content}</p>
      
      {metric && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5, type: 'spring' }}
          className="inline-block bg-white/[0.03] border border-white/[0.08] px-6 py-3 rounded-lg"
        >
          <span className={cn("text-2xl font-mono font-bold tracking-tight drop-shadow-md", color)}>{metric}</span>
        </motion.div>
      )}
    </motion.div>
  );
}
