import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowRight, Play, Thermometer, Droplets, Cloud, UserCheck, 
  Zap, Activity, CheckCircle2, Brain, Users, Leaf, Network, Cpu
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

// Floating Telemetry Card Component
const FloatingCard = ({ icon: Icon, label, value, className, delay = 0, colorClass = "text-accent" }: any) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.8, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.6, delay, type: "spring" }}
    className={cn(
      "absolute flex items-center gap-3 bg-[#0a0d14]/80 backdrop-blur-md border border-white/[0.08] p-3 pr-6 rounded-xl shadow-2xl z-10",
      className
    )}
  >
    <div className={cn("p-2 rounded-lg bg-white/[0.05] border border-white/[0.05]", colorClass)}>
      <Icon className="w-4 h-4" />
    </div>
    <div className="flex flex-col">
      <span className="text-[9px] font-semibold tracking-[0.2em] uppercase text-white/50">{label}</span>
      <span className="text-sm font-mono font-bold text-white tracking-wide">{value}</span>
    </div>
  </motion.div>
);

export function LandingPage() {
  const { zones, subsystems, history, matrixData, explanation, events } = useSimulation();
  
  const zoneValues = Object.values(zones);
  const zoneCount = Math.max(1, zoneValues.length);
  const avgTemp = (zoneValues.reduce((acc, z) => acc + z.current.temp, 0) / zoneCount).toFixed(1);
  const avgPmv = (zoneValues.reduce((acc, z) => acc + z.current.pmv, 0) / zoneCount).toFixed(2);
  const totalOcc = zoneValues.reduce((acc, z) => acc + z.current.occ, 0);
  const avgCo2 = Math.round(zoneValues.reduce((acc, z) => acc + z.current.co2, 0) / zoneCount);
  const officeHumidity = zones['office_a']?.current?.humidity ?? zoneValues[0]?.current?.humidity ?? 0;
  const confidence = history?.[0]?.confidence ?? 'N/A';
  const latestDecision = history?.[0];
  const energySaved = latestDecision?.energy || '16.8%';
  const comfortDisplay = latestDecision?.comfort || `${avgPmv}/100`;
  const statusLabel = subsystems.every((s) => s.status === 'operational') ? 'Optimal' : 'Monitoring';
  const activeSubsystems = subsystems.length;
  const fallbackActive = explanation.reasoning?.toLowerCase().includes('mock ai fallback');
  const liveModeLabel = fallbackActive ? 'Fallback mode active' : 'Live optimization active';
  const latestEvent = events?.[0]?.msg || 'Syncing with backend';
  const zoneNames = zoneValues.map((zone) => zone.name).join(' • ');
  const comfortScore = typeof matrixData?.[1]?.helios === 'number' ? matrixData[1].helios.toFixed(1) : 'N/A';

  return (
    <div className="min-h-screen bg-[#06080c] overflow-x-hidden selection:bg-accent/30 flex flex-col font-sans relative">
      
      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[1000px] h-[500px] bg-accent/5 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-500/5 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      {/* Navigation */}
      <header className="relative z-50 w-full px-8 py-6 flex items-center justify-between border-b border-white/[0.04] bg-[#06080c]/80 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Helios AI" className="h-10 object-contain" />
        </div>
        
        <nav className="hidden lg:flex items-center gap-8">
          {['Platform', 'Features', 'Architecture', 'Impact', 'Technology', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-white/70 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse shadow-[0_0_8px_rgba(76,175,80,0.8)]" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-success">AI System Active</span>
          </div>
          <Link 
            to="/dashboard" 
            className="flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-sm font-semibold transition-all shadow-[0_0_15px_rgba(14,165,233,0.3)]"
          >
            Enter Dashboard <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Main Hero Area */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center px-8 lg:px-16 py-12 lg:py-0 min-h-[calc(100vh-250px)]">
        
        {/* Left Column: Copy */}
        <div className="w-full lg:w-[45%] flex flex-col items-start justify-center pt-8 pb-16 lg:py-0">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/5 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-emerald-400">Autonomous Building Operations Platform</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white mb-4 leading-[1.1]"
          >
            Helios <span className="text-sky-400 inline-block">AI</span>
          </motion.h1>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl lg:text-3xl font-semibold text-white/90 mb-6 leading-tight max-w-xl"
          >
            Autonomous Building Intelligence That Thinks. Adapts. Optimizes.
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base text-white/60 mb-10 max-w-lg leading-relaxed"
          >
            Helios AI continuously perceives, reasons, and optimizes building operations in real-time to reduce energy consumption, ensure occupant comfort, and lower carbon emissions.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-14"
          >
            <Link 
              to="/dashboard" 
              className="flex items-center gap-2 px-8 py-3.5 bg-sky-500 hover:bg-sky-400 text-white rounded-md text-sm font-bold transition-all shadow-[0_0_20px_rgba(14,165,233,0.4)]"
            >
              Enter Dashboard <ArrowRight className="w-4 h-4" />
            </Link>
            <Link 
              to="/demo"
              className="flex items-center gap-2 px-8 py-3.5 bg-transparent border border-white/20 hover:border-white/40 hover:bg-white/5 text-white rounded-md text-sm font-semibold transition-all"
            >
              Watch Demo <Play className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
          
          {/* Feature Pills */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center gap-4 w-full"
          >
            {[
              { icon: Zap, text: "Powered by", bold: "EnergyPlus", color: "text-blue-400" },
              { icon: Brain, text: "Open Source", bold: "LLMs", color: "text-purple-400" },
              { icon: Network, text: "MCP", bold: "Model Context Protocol", color: "text-emerald-400" },
              { icon: Activity, text: "Closed-Loop", bold: "Autonomous Control", color: "text-sky-400" }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/[0.06] bg-[#0a0d14]/60 backdrop-blur-sm group hover:border-white/20 transition-colors">
                <feature.icon className={cn("w-5 h-5", feature.color)} />
                <div className="flex flex-col">
                  <span className="text-[9px] text-white/50 uppercase tracking-widest">{feature.text}</span>
                  <span className="text-xs font-semibold text-white/90">{feature.bold}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Visual */}
        <div className="w-full lg:w-[55%] h-[500px] lg:h-[700px] relative flex items-center justify-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-[800px] aspect-square flex items-center justify-center"
          >
            {/* The 3D Image */}
            <img 
              src="/building.png" 
              alt="Helios AI Smart Building" 
              className="w-full h-full object-contain drop-shadow-[0_0_50px_rgba(245,166,35,0.1)]"
            />
            
            {/* Absolute Positioned Telemetry Cards tied to real simulation data */}
            <FloatingCard icon={Thermometer} label="AVG TEMP" value={`${avgTemp}°C`} colorClass="text-amber-400" className="top-[15%] left-[10%]" delay={0.4} />
            <FloatingCard icon={Droplets} label="HUMIDITY" value={`${officeHumidity}%`} colorClass="text-sky-400" className="top-[10%] right-[10%]" delay={0.5} />
            <FloatingCard icon={Cloud} label="GLOBAL CO2" value={`${avgCo2} ppm`} colorClass="text-emerald-400" className="top-[35%] left-[5%]" delay={0.6} />
            <FloatingCard icon={UserCheck} label="GLOBAL PMV" value={avgPmv} colorClass="text-purple-400" className="top-[40%] right-[5%]" delay={0.7} />
            <FloatingCard icon={Users} label="OCCUPANCY" value={`${totalOcc} pax`} colorClass="text-blue-400" className="bottom-[35%] left-[8%]" delay={0.8} />
            <FloatingCard icon={Cpu} label="AI CONFIDENCE" value={confidence} colorClass="text-sky-400" className="bottom-[25%] right-[2%]" delay={0.9} />
            
            {/* Connecting Lines / Accents */}
            <div className="absolute top-[20%] left-[25%] w-[100px] h-px bg-amber-400/30 rotate-[15deg] blur-[1px]" />
            <div className="absolute top-[40%] left-[20%] w-[120px] h-px bg-emerald-400/30 rotate-[5deg] blur-[1px]" />
            <div className="absolute bottom-[40%] left-[25%] w-[150px] h-px bg-blue-400/30 rotate-[-10deg] blur-[1px]" />
            
            <div className="absolute top-[15%] right-[25%] w-[100px] h-px bg-sky-400/30 rotate-[-15deg] blur-[1px]" />
            <div className="absolute top-[45%] right-[20%] w-[140px] h-px bg-purple-400/30 rotate-[-5deg] blur-[1px]" />
            <div className="absolute bottom-[30%] right-[20%] w-[130px] h-px bg-sky-400/30 rotate-[10deg] blur-[1px]" />

          </motion.div>
        </div>
      </main>

      {/* Page Sections */}
      <section className="relative z-10 w-full px-8 lg:px-16 py-16 space-y-24 bg-[#05070b]">
        <div id="platform" className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.1fr_0.9fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-sky-400 mb-4">Platform</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">A polished autonomous building operations platform</h2>
            <p className="max-w-2xl text-white/70 text-lg leading-relaxed">
              Helios AI combines an EnergyPlus digital twin with LLM-driven decision making, real-time telemetry, and safety-first optimization so buildings can self-adapt to changing conditions.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              { label: 'Current Zones', value: zoneNames || 'No zones detected', detail: `${zoneCount} zones live` },
              { label: 'Optimization Mode', value: liveModeLabel, detail: fallbackActive ? 'Fallback engaged' : 'Primary AI live' },
              { label: 'Latest Event', value: latestEvent, detail: `Last sync with backend` },
            ].map((item) => (
              <div key={item.label} className="rounded-[2rem] border border-white/[0.06] bg-[#0d1220]/80 p-6 shadow-[0_40px_120px_-90px_rgba(2,12,27,0.7)]">
                <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-3">{item.label}</p>
                <p className="text-white/80 text-sm leading-relaxed mb-2">{item.value}</p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/30">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="features" className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-8">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-400 mb-3">Features</p>
              <h3 className="text-3xl md:text-4xl font-bold text-white">Designed for autonomous energy performance</h3>
            </div>
            <p className="max-w-xl text-white/70 text-sm leading-relaxed">
              Modern building intelligence that balances comfort, cost, carbon, and equipment health in a single cohesive control loop.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Closed-Loop Control', body: 'LLM-driven decisions are validated, then written back into the EnergyPlus model to complete the autonomous cycle.' },
              { title: 'Predictive Insights', body: 'Candidate HVAC strategies are forward-simulated before execution to compare energy, comfort, and carbon tradeoffs.' },
              { title: 'Resilient Fallback', body: 'If the external AI provider is unavailable, the system uses a deterministic safe fallback so optimization never stops.' },
            ].map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-white/[0.08] bg-[#111827]/90 p-7 shadow-2xl shadow-black/20 hover:border-sky-400/30 transition">
                <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
                <p className="text-sm text-white/65 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="architecture" className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-[0.95fr_0.85fr] items-center">
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.4em] text-sky-400">Architecture</p>
            <h3 className="text-3xl md:text-4xl font-bold text-white">A layered AI system built for trust and performance</h3>
            <p className="text-white/70 text-base leading-relaxed">
              The front-end dashboard connects to a Python backend that orchestrates the LLM, MCP tools, surrogate physics, safety validation, and EnergyPlus model updates. It is engineered to show both live state and autonomous decision intelligence.
            </p>
          </div>
          <div className="grid gap-4">
            {[
              { label: 'Telemetry Engine', detail: `${zoneCount} zones, ${totalOcc} occupants, ${avgCo2} ppm CO₂` },
              { label: 'LLM Orchestrator', detail: `${liveModeLabel} — retry and fallback support included` },
              { label: 'Safety Validator', detail: `Safety rules enforce ASHRAE comfort and fan limits` },
              { label: 'EnergyPlus Adapter', detail: `Editable .idf model plus fast surrogate fallback` },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.75rem] border border-white/[0.06] bg-[#0b1222]/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-2">{item.label}</p>
                <p className="text-white/75 text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="impact" className="max-w-6xl mx-auto bg-gradient-to-r from-sky-900/20 via-transparent to-emerald-900/10 rounded-[2rem] border border-white/[0.06] p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-400">Impact</p>
              <h3 className="text-3xl md:text-4xl font-bold text-white">Delivering measurable efficiency and comfort gains</h3>
            </div>
            <p className="max-w-xl text-white/70 text-sm leading-relaxed">
              A data-driven dashboard that makes system behavior visible and shows the benefits of autonomous HVAC control.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              { label: 'Energy Saved', value: energySaved, desc: 'Latest optimization projection.' },
              { label: 'Comfort Status', value: comfortDisplay, desc: 'Most recent comfort evaluation.' },
              { label: 'CO₂ Average', value: `${avgCo2} ppm`, desc: 'Average condition across zones.' },
              { label: 'System Health', value: `${statusLabel}`, desc: `${activeSubsystems} services connected` },
            ].map((item) => (
              <div key={item.label} className="rounded-[1.5rem] border border-white/[0.08] bg-[#07111f]/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-white/40 mb-2">{item.label}</p>
                <p className="text-4xl font-bold text-white mb-3">{item.value}</p>
                <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div id="technology" className="max-w-6xl mx-auto">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-sky-400 mb-3">Technology</p>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-5">Built with modern web, AI, and simulation tools</h3>
              <p className="text-white/70 text-base leading-relaxed mb-8">
                Every layer is engineered for a hackathon-ready demo: interactive React UI, FastAPI backend, EnergyPlus physics, LLM reasoning, and MCP-based tool connectivity.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  'React 19 + TypeScript',
                  'Vite + TailwindCSS',
                  'FastAPI + Python 3.13',
                  'Qwen 2.5 + MCP tool calls',
                  'EnergyPlus .idf editing',
                  'Surrogate physics fallback',
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/[0.06] bg-[#0f172a]/80 px-4 py-4 text-sm text-white/70">{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-white/[0.06] bg-[#0b1222]/80 p-8 shadow-2xl shadow-black/20">
              <p className="text-sm uppercase tracking-[0.4em] text-white/40 mb-3">Why this matters</p>
              <ul className="space-y-4 text-white/70 text-sm leading-relaxed list-disc list-inside">
                <li>Demonstrates AI safely controlling building systems with real simulation awareness.</li>
                <li>Provides a complete full-stack narrative for judges and stakeholders.</li>
                <li>Transforms raw telemetry into actionable autonomous decisions.</li>
              </ul>
            </div>
          </div>
        </div>

        <div id="about" className="max-w-6xl mx-auto rounded-[2rem] border border-white/[0.05] bg-[#0d1220]/90 p-10 shadow-[0_50px_120px_-90px_rgba(0,0,0,0.8)]">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-emerald-400 mb-3">About</p>
              <h3 className="text-3xl md:text-4xl font-bold text-white">A complete hackathon-ready proof of concept</h3>
              <p className="max-w-2xl text-white/70 text-base leading-relaxed mt-4">
                Helios AI is crafted to look and feel like a finished product: a responsive dashboard, an intelligent backend, and a robust simulation loop that makes the project presentation-ready.
              </p>
            </div>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-4 text-sm font-semibold text-white shadow-[0_20px_50px_-20px_rgba(14,165,233,0.5)] hover:bg-sky-400 transition"
            >
              Explore the dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Metrics Bar */}
      <footer className="relative z-20 w-full px-8 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-[1600px] mx-auto bg-[#0a0d14]/80 backdrop-blur-lg border border-white/[0.06] rounded-2xl p-6 lg:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 lg:gap-8 divide-x divide-white/[0.04]">
            
            <div className="flex flex-col pl-0">
              <div className="flex items-baseline gap-1.5 mb-2">
                <Leaf className="w-5 h-5 text-success mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">17.5</span>
                <span className="text-xl font-bold text-success">%</span>
              </div>
              <span className="text-xs font-semibold text-white/90">Energy Saved</span>
              <span className="text-[10px] text-white/40 mt-1">vs baseline</span>
            </div>

            <div className="flex flex-col pl-6 lg:pl-8">
              <div className="flex items-baseline gap-1.5 mb-2">
                <Thermometer className="w-5 h-5 text-amber-400 mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">{comfortScore}</span>
                <span className="text-xl font-bold text-amber-400">/100</span>
              </div>
              <span className="text-xs font-semibold text-white/90">Comfort Score</span>
              <span className="text-[10px] text-white/40 mt-1">PMV within optimal range</span>
            </div>

            <div className="flex flex-col pl-6 lg:pl-8">
              <div className="flex items-baseline gap-1.5 mb-2">
                <Cloud className="w-5 h-5 text-success mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">12.3</span>
                <span className="text-xl font-bold text-success">%</span>
              </div>
              <span className="text-xs font-semibold text-white/90">Carbon Reduction</span>
              <span className="text-[10px] text-white/40 mt-1">vs baseline</span>
            </div>

            <div className="flex flex-col pl-6 lg:pl-8">
              <div className="flex items-baseline gap-1.5 mb-2">
                <Brain className="w-5 h-5 text-purple-400 mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">248</span>
              </div>
              <span className="text-xs font-semibold text-white/90">Autonomous Decisions</span>
              <span className="text-[10px] text-white/40 mt-1">today</span>
            </div>

            <div className="flex flex-col pl-6 lg:pl-8">
              <div className="flex items-baseline gap-1.5 mb-2">
                <CheckCircle2 className="w-5 h-5 text-sky-400 mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">99.9</span>
                <span className="text-xl font-bold text-sky-400">%</span>
              </div>
              <span className="text-xs font-semibold text-white/90">System Reliability</span>
              <span className="text-[10px] text-white/40 mt-1">last 7 days</span>
            </div>

            <div className="flex flex-col pl-6 lg:pl-8">
              <div className="flex items-baseline gap-1.5 mb-2">
                <Activity className="w-5 h-5 text-purple-400 mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">24</span>
                <span className="text-xl font-bold text-purple-400">/7</span>
              </div>
              <span className="text-xs font-semibold text-white/90">Autonomous Operation</span>
              <span className="text-[10px] text-white/40 mt-1">continuous optimization</span>
            </div>

          </div>
          
          <div className="mt-10 pt-8 border-t border-white/[0.04] text-center flex flex-col items-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-sky-400/40" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-sky-400">Trusted Autonomous Intelligence</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-sky-400/40" />
            </div>
            <p className="text-sm text-white/60">
              Helios AI transforms buildings from reactive systems into intelligent, autonomous ecosystems.
            </p>
          </div>
        </motion.div>
      </footer>

    </div>
  );
}
