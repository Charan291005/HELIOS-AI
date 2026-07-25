import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ArrowRight, Play, Thermometer, Droplets, Cloud, UserCheck, 
  Zap, Activity, CheckCircle2, Hexagon, Brain, Users, Leaf
} from "lucide-react";
import { cn } from "../lib/utils";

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
            className="flex items-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent/90 text-background rounded-md text-sm font-semibold transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)]"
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
            className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/5 mb-8"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent">Autonomous Building Operations Platform</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white mb-4 leading-[1.1]"
          >
            Helios <span className="text-accent inline-block">AI</span>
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
              className="flex items-center gap-2 px-8 py-3.5 bg-accent hover:bg-accent/90 text-background rounded-md text-sm font-bold transition-all shadow-[0_0_20px_rgba(245,166,35,0.4)]"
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
              { icon: Hexagon, text: "MCP", bold: "Model Context Protocol", color: "text-success" },
              { icon: Activity, text: "Closed-Loop", bold: "Autonomous Control", color: "text-blue-500" }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 px-4 py-2.5 rounded-lg border border-white/[0.06] bg-[#0a0d14]/60 backdrop-blur-sm">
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
            
            {/* Absolute Positioned Telemetry Cards */}
            <FloatingCard icon={Thermometer} label="TEMP" value="23.6°C" colorClass="text-accent" className="top-[15%] left-[10%]" delay={0.4} />
            <FloatingCard icon={Droplets} label="HUMIDITY" value="45%" colorClass="text-blue-400" className="top-[10%] right-[10%]" delay={0.5} />
            <FloatingCard icon={Cloud} label="CO2" value="412 ppm" colorClass="text-success" className="top-[35%] left-[5%]" delay={0.6} />
            <FloatingCard icon={UserCheck} label="PMV" value="0.32" colorClass="text-accent" className="top-[40%] right-[5%]" delay={0.7} />
            <FloatingCard icon={Users} label="OCCUPANCY" value="76%" colorClass="text-blue-400" className="bottom-[35%] left-[8%]" delay={0.8} />
            <FloatingCard icon={Zap} label="ENERGY" value="1,245 kWh" colorClass="text-success" className="bottom-[25%] right-[2%]" delay={0.9} />
            
            {/* Connecting Lines / Accents (Simulated with simple absolute divs for structural aesthetic) */}
            <div className="absolute top-[20%] left-[25%] w-[100px] h-px bg-accent/30 rotate-[15deg] blur-[1px]" />
            <div className="absolute top-[40%] left-[20%] w-[120px] h-px bg-success/30 rotate-[5deg] blur-[1px]" />
            <div className="absolute bottom-[40%] left-[25%] w-[150px] h-px bg-blue-400/30 rotate-[-10deg] blur-[1px]" />
            
            <div className="absolute top-[15%] right-[25%] w-[100px] h-px bg-blue-400/30 rotate-[-15deg] blur-[1px]" />
            <div className="absolute top-[45%] right-[20%] w-[140px] h-px bg-accent/30 rotate-[-5deg] blur-[1px]" />
            <div className="absolute bottom-[30%] right-[20%] w-[130px] h-px bg-success/30 rotate-[10deg] blur-[1px]" />

          </motion.div>
        </div>
      </main>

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
                <Thermometer className="w-5 h-5 text-accent mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">94</span>
                <span className="text-xl font-bold text-accent">/100</span>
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
                <CheckCircle2 className="w-5 h-5 text-accent mr-1" />
                <span className="text-3xl font-bold font-mono text-white tracking-tight">99.8</span>
                <span className="text-xl font-bold text-accent">%</span>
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
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-accent/40" />
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-accent">Trusted Autonomous Intelligence</span>
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-accent/40" />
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
