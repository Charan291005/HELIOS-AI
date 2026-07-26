import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer
} from "recharts";
import { 
  CheckCircle2, Brain, Activity, Target, Network, 
  Leaf, Zap, ShieldCheck, 
  ArrowDownRight, Users
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

// ============================================================================
// THEME & STYLES (Strict Honeywell Forge spec)
// ============================================================================
const theme = {
  bg: "bg-[#0B0F17]",
  card: "bg-[#141A26]",
  border: "border-[#242D3A]",
  accent: "text-[#F5A623]",
  accentBg: "bg-[#F5A623]",
  success: "text-[#37D67A]",
  successBg: "bg-[#37D67A]",
  info: "text-[#2EA8FF]",
  infoBg: "bg-[#2EA8FF]",
  warning: "text-[#FFC107]",
  danger: "text-[#FF5C5C]",
  textPrimary: "text-white",
  textSecondary: "text-gray-400"
};

// ============================================================================
// REUSABLE COMPONENTS
// ============================================================================

const Card = ({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay, ease: "easeOut" }}
    className={cn(
      theme.card, theme.border, 
      "border rounded-xl flex flex-col relative transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]", 
      className
    )}
  >
    {children}
  </motion.div>
);

const Indicator = ({ status = 'online' }: { status?: 'online'|'offline'|'warning' }) => (
  <div className={cn(
    "w-2 h-2 rounded-full",
    status === 'online' ? "bg-[#37D67A]" : status === 'warning' ? "bg-[#FFC107]" : "bg-[#FF5C5C]"
  )} />
);

// ============================================================================
// MAIN DASHBOARD PAGE
// ============================================================================

export function Dashboard() {
  const navigate = useNavigate();
  const { 
    history, energyData, pipelineStages 
  } = useSimulation();
  const [stageIdx, setStageIdx] = useState(0);

  // Cycle pipeline stages for Mission Control
  useEffect(() => {
    const timer = setInterval(() => {
      setStageIdx(s => (s + 1) % pipelineStages.length);
    }, 1200);
    return () => clearInterval(timer);
  }, [pipelineStages.length]);

  const latestDecision = history[0];

  return (
    <div className={cn("min-h-screen p-5 lg:p-8 font-sans pb-24", theme.bg)}>
      
      {/* ========================================================= */}
      {/* SECTION 1: MISSION CONTROL HEADER                         */}
      {/* ========================================================= */}
      <Card delay={0} className="p-6 mb-6">
        <div className="flex flex-col xl:flex-row justify-between gap-8">
          
          {/* Left: Branding & Objectives */}
          <div className="flex-1">
            <h1 className="text-2xl font-bold tracking-tight text-white mb-1 flex items-center gap-3">
              HELIOS AI 
              <span className="text-[10px] font-bold text-[#F5A623] bg-[#F5A623]/10 px-2 py-0.5 rounded border border-[#F5A623]/20 uppercase tracking-widest">
                Autonomous Building Intelligence
              </span>
            </h1>
            
            <div className="mt-6 flex flex-col md:flex-row gap-8">
              <div>
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-2 block">Current Objective</span>
                <div className="flex flex-col gap-2 text-sm text-gray-300">
                  <span className="flex items-center gap-2"><Indicator status="online"/> Reduce Energy Consumption</span>
                  <span className="flex items-center gap-2"><Indicator status="online"/> Maintain Thermal Comfort</span>
                  <span className="flex items-center gap-2"><Indicator status="online"/> Minimize Carbon Emissions</span>
                </div>
              </div>

              <div className="hidden md:block w-px bg-[#242D3A]" />

              {/* Service Status */}
              <div>
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-2 block">Service Status</span>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 text-sm">
                  {[
                    { name: "EnergyPlus", uptime: "99.99%" },
                    { name: "LLM Orchestrator", uptime: "99.95%" },
                    { name: "FastAPI", uptime: "99.99%" },
                    { name: "MCP Server", uptime: "99.90%" },
                    { name: "Prediction Engine", uptime: "99.98%" },
                    { name: "Decision Engine", uptime: "100%" }
                  ].map(srv => (
                    <div key={srv.name} className="flex items-center justify-between gap-4 group relative cursor-default">
                      <span className="flex items-center gap-2 text-gray-300"><Indicator status="online"/> {srv.name}</span>
                      {/* Tooltip */}
                      <div className="absolute bottom-full left-0 mb-1 hidden group-hover:block bg-[#1A2235] border border-[#242D3A] text-xs px-2 py-1 rounded shadow-lg z-50">
                        Uptime: {srv.uptime}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: AI Pipeline */}
          <div className="w-full xl:w-[45%] bg-[#0B0F17] rounded-lg p-5 border border-[#242D3A] flex flex-col justify-center">
            <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4 block">Current AI Stage</span>
            <div className="flex justify-between items-center relative">
              <div className="absolute top-1/2 left-[5%] right-[5%] h-px bg-[#242D3A] -translate-y-1/2 z-0" />
              
              {[
                { label: "Sensors", time: "12ms" },
                { label: "Context", time: "45ms" },
                { label: "Planning", time: "280ms" },
                { label: "Prediction", time: "160ms" },
                { label: "Safety", time: "70ms" },
                { label: "Execution", time: "15ms" },
                { label: "Feedback", time: "18ms" }
              ].map((stage, idx) => {
                const isActive = idx === stageIdx;
                const isPast = idx < stageIdx;
                return (
                  <div key={stage.label} className="relative z-10 flex flex-col items-center group">
                    <motion.div 
                      layout
                      className={cn(
                        "w-3 h-3 rounded-full flex items-center justify-center transition-colors duration-200 border-2",
                        isActive ? "bg-[#2EA8FF] border-[#2EA8FF]" : (isPast ? "bg-[#37D67A] border-[#37D67A]" : "bg-[#0B0F17] border-[#242D3A]")
                      )}
                    />
                    <span className={cn(
                      "text-[10px] font-semibold mt-2 absolute top-4 whitespace-nowrap transition-colors",
                      isActive ? "text-[#2EA8FF]" : (isPast ? "text-gray-400" : "text-gray-600")
                    )}>
                      {stage.label}
                    </span>
                    {isActive && (
                      <span className="text-[9px] font-mono text-gray-400 absolute top-8 whitespace-nowrap">{stage.time}</span>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="mt-8 text-right">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Loop Time: <span className="text-[#37D67A] font-bold">1.2 sec</span></span>
            </div>
          </div>

        </div>
      </Card>

      {/* ========================================================= */}
      {/* SECTION 2: EXECUTIVE KPI CARDS                            */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6">
        
        {/* Energy Saved */}
        <Card delay={0.1} className="p-5 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Energy Saved</span>
            <span className="text-xs font-medium text-[#37D67A] flex items-center"><ArrowDownRight className="w-3 h-3 mr-1"/> 14.8%</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white tracking-tight">126.8</span>
            <span className="text-sm text-gray-500 font-medium">kWh</span>
          </div>
          <div className="mt-auto space-y-1.5 border-t border-[#242D3A] pt-3">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Estimated Cost Saved</span>
              <span className="text-white font-mono font-medium">₹15,106 Today</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Confidence</span>
              <span className="text-[#37D67A] font-mono font-medium">98%</span>
            </div>
          </div>
        </Card>

        {/* Comfort Score */}
        <Card delay={0.2} className="p-5 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Comfort Score</span>
            <span className="text-[10px] bg-[#37D67A]/10 text-[#37D67A] px-1.5 py-0.5 rounded border border-[#37D67A]/20 uppercase">Optimal</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white tracking-tight">94</span>
            <span className="text-sm text-gray-500 font-medium">/ 100</span>
          </div>
          <div className="mt-auto space-y-1.5 border-t border-[#242D3A] pt-3">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">PMV</span>
              <span className="text-white font-mono font-medium">0.2</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Target</span>
              <span className="text-[#37D67A] font-mono font-medium">0.0</span>
            </div>
          </div>
        </Card>

        {/* Carbon Reduction */}
        <Card delay={0.3} className="p-5 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Carbon Reduction</span>
            <span className="text-xs font-medium text-[#37D67A] flex items-center"><ArrowDownRight className="w-3 h-3 mr-1"/> 28%</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-white tracking-tight">28</span>
            <span className="text-sm text-gray-500 font-medium">%</span>
          </div>
          <div className="mt-auto space-y-1.5 border-t border-[#242D3A] pt-3">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Equivalent to</span>
              <span className="text-white font-mono font-medium">83 Trees</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Grid Carbon Factor</span>
              <span className="text-[#FFC107] font-mono font-medium">High</span>
            </div>
          </div>
        </Card>

        {/* System Health */}
        <Card delay={0.4} className="p-5 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">System Health</span>
          </div>
          <div className="flex flex-col gap-1.5 mt-1">
             <div className="flex justify-between text-[11px]">
               <span className="flex items-center gap-1.5 text-gray-300"><Indicator status="online"/> EnergyPlus</span>
               <span className="flex items-center gap-1.5 text-gray-300"><Indicator status="online"/> LLM Core</span>
             </div>
             <div className="flex justify-between text-[11px]">
               <span className="flex items-center gap-1.5 text-gray-300"><Indicator status="online"/> MCP API</span>
             </div>
          </div>
          <div className="mt-auto space-y-1.5 border-t border-[#242D3A] pt-3">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">CPU / Mem</span>
              <span className="text-white font-mono font-medium">24% / 4.2GB</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">Last Sync</span>
              <span className="text-gray-300 font-mono font-medium">Just now</span>
            </div>
          </div>
        </Card>
      </div>

      {/* ========================================================= */}
      {/* SECTION 3 & 4: MAIN GRID (Chart & Decision)               */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-6">
        
        {/* CHART */}
        <Card delay={0.5} className="xl:col-span-2 p-6 flex flex-col h-[500px]">
          {/* Executive Summary above chart */}
          <div className="flex flex-wrap items-center justify-between bg-[#0B0F17] rounded-lg border border-[#242D3A] p-3 mb-6 gap-4">
             <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest pl-2">Today's Performance</span>
             <div className="flex gap-6 pr-2">
               <div className="flex flex-col"><span className="text-[10px] text-gray-500 uppercase">Energy Saved</span><span className="text-sm font-bold text-[#37D67A]">14.8%</span></div>
               <div className="flex flex-col"><span className="text-[10px] text-gray-500 uppercase">Comfort Maintained</span><span className="text-sm font-bold text-[#2EA8FF]">95%</span></div>
               <div className="flex flex-col"><span className="text-[10px] text-gray-500 uppercase">Carbon Reduced</span><span className="text-sm font-bold text-white">22%</span></div>
               <div className="flex flex-col"><span className="text-[10px] text-gray-500 uppercase">Est. Savings</span><span className="text-sm font-bold text-[#F5A623]">₹15,106</span></div>
             </div>
          </div>

          <div className="flex-1 relative w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={energyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2EA8FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2EA8FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#242D3A" vertical={false} />
                <XAxis dataKey="time" stroke="#4B5563" tick={{fill: '#9CA3AF', fontSize: 11}} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#4B5563" tick={{fill: '#9CA3AF', fontSize: 11}} tickLine={false} axisLine={false} dx={-15} />
                <RechartsTooltip 
                  cursor={{ stroke: '#4B5563', strokeWidth: 1, strokeDasharray: '4 4' }}
                  contentStyle={{ backgroundColor: '#141A26', border: '1px solid #242D3A', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ fontSize: '12px', padding: '2px 0' }}
                  labelStyle={{ color: '#9CA3AF', fontSize: '11px', marginBottom: '4px' }}
                />
                
                {/* Visualizing Future vs Past */}
                <Area type="stepAfter" dataKey="forecast" stroke="none" fill="#0B0F17" fillOpacity={0.5} />
                
                <Area type="monotone" dataKey="baseline" stroke="#6B7280" strokeWidth={1} strokeDasharray="4 4" fill="transparent" />
                <Area type="monotone" dataKey="actual" stroke="#2EA8FF" strokeWidth={2} fillOpacity={1} fill="url(#colorActual)" activeDot={{ r: 4, fill: '#2EA8FF', stroke: '#141A26', strokeWidth: 2 }} />
                <Area type="monotone" dataKey="forecast" stroke="#F5A623" strokeWidth={2} strokeDasharray="3 3" fillOpacity={0} activeDot={{ r: 4, fill: '#F5A623', stroke: '#141A26', strokeWidth: 2 }} />
              </AreaChart>
            </ResponsiveContainer>

            {/* Time Marker Overlays */}
            <div className="absolute top-0 bottom-[30px] left-[60%] border-l border-dashed border-[#F5A623] pointer-events-none z-10 flex flex-col justify-between py-2">
               <span className="text-[9px] bg-[#F5A623] text-[#141A26] font-bold px-1.5 py-0.5 rounded-r absolute top-0 -left-px whitespace-nowrap">NOW</span>
            </div>
            <div className="absolute top-2 right-4 text-[10px] text-gray-500 uppercase tracking-widest font-semibold text-right pointer-events-none">
              Future Prediction Zone
            </div>
            <div className="absolute top-2 left-16 text-[10px] text-gray-500 uppercase tracking-widest font-semibold pointer-events-none">
              Past Region
            </div>
          </div>
        </Card>

        {/* LATEST DECISION */}
        <Card delay={0.6} className="xl:col-span-1 p-6 h-[500px] flex flex-col">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Brain className="w-4 h-4 text-[#F5A623]" /> Latest Autonomous Decision
          </h2>
          
          <div className="flex-1 flex flex-col gap-4 text-sm overflow-y-auto custom-scrollbar pr-2">
            <div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Problem Detected</span>
              <p className="text-gray-200 font-medium">{latestDecision.reasoning.problem}</p>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Reasoning</span>
              <p className="text-gray-300">{latestDecision.reasoning.justification}</p>
            </div>
            
            <div className="bg-[#0B0F17] border border-[#242D3A] rounded-lg p-4 mt-2">
              <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Chosen Strategy</span>
              <p className="text-[#37D67A] font-bold text-base">{latestDecision.decision}</p>
              
              <div className="grid grid-cols-2 gap-y-3 mt-4 text-[11px]">
                <div><span className="text-gray-500 block">Candidate Count</span><span className="text-gray-200 font-mono">3 Generated</span></div>
                <div><span className="text-gray-500 block">Confidence</span><span className="text-gray-200 font-mono">{latestDecision.confidence}</span></div>
                <div><span className="text-gray-500 block">Expected Savings</span><span className="text-gray-200 font-mono">{latestDecision.energy}</span></div>
                <div><span className="text-gray-500 block">Comfort Impact</span><span className="text-gray-200 font-mono">{latestDecision.comfort}</span></div>
                <div><span className="text-gray-500 block">Carbon Impact</span><span className="text-[#37D67A] font-mono">{latestDecision.carbon}</span></div>
                <div><span className="text-gray-500 block">Execution Status</span><span className="text-[#2EA8FF] font-mono">Dispatched</span></div>
                <div><span className="text-gray-500 block">Loop Number</span><span className="text-gray-200 font-mono">#254</span></div>
                <div><span className="text-gray-500 block">Time Taken</span><span className="text-gray-200 font-mono">1.2s</span></div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-[#242D3A]">
            <button 
              onClick={() => navigate('/decision-center')}
              className="w-full py-2 bg-[#242D3A] hover:bg-[#2A364F] text-white text-xs font-semibold rounded transition-colors"
            >
              View All Candidate Strategies
            </button>
          </div>
        </Card>

      </div>

      {/* ========================================================= */}
      {/* SECTION 5, 6, 7: FEED, TWIN, SCORECARD                    */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* FEED */}
        <Card delay={0.7} className="xl:col-span-5 p-6 h-[350px] flex flex-col">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Activity className="w-4 h-4 text-[#2EA8FF]" /> AI Intelligence Feed
          </h2>
          <div className="flex-1 overflow-hidden relative">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-[#242D3A] z-0" />
            <div className="space-y-4 relative z-10 pl-8 h-full overflow-y-auto custom-scrollbar py-2">
              
              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="relative group cursor-default">
                <div className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-[#141A26] border border-[#242D3A] flex items-center justify-center"><Leaf className="w-3 h-3 text-[#37D67A]"/></div>
                <span className="text-[10px] font-mono text-gray-500 block mb-0.5">09:15</span>
                <p className="text-xs text-gray-300">Energy reduced 11%. Comfort maintained at PMV ±0.3.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{delay: 0.1}} className="relative group cursor-default">
                <div className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-[#141A26] border border-[#242D3A] flex items-center justify-center"><Zap className="w-3 h-3 text-[#2EA8FF]"/></div>
                <span className="text-[10px] font-mono text-gray-500 block mb-0.5">09:14</span>
                <p className="text-xs text-gray-300">EnergyPlus translated strategy into physical HVAC setpoints.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{delay: 0.2}} className="relative group cursor-default">
                <div className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-[#141A26] border border-[#242D3A] flex items-center justify-center"><ShieldCheck className="w-3 h-3 text-[#37D67A]"/></div>
                <span className="text-[10px] font-mono text-gray-500 block mb-0.5">09:14</span>
                <p className="text-xs text-gray-300">Safety Validator approved Candidate B. Verified against limits.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{delay: 0.3}} className="relative group cursor-default">
                <div className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-[#141A26] border border-[#242D3A] flex items-center justify-center"><Brain className="w-3 h-3 text-[#F5A623]"/></div>
                <span className="text-[10px] font-mono text-gray-500 block mb-0.5">09:13</span>
                <p className="text-xs text-gray-300">Prediction Engine evaluated outcomes. LLM generated 3 strategies.</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{delay: 0.4}} className="relative group cursor-default">
                <div className="absolute -left-[38px] top-0 w-6 h-6 rounded-full bg-[#141A26] border border-[#242D3A] flex items-center justify-center"><Users className="w-3 h-3 text-[#FF5C5C]"/></div>
                <span className="text-[10px] font-mono text-gray-500 block mb-0.5">09:12</span>
                <p className="text-xs text-gray-300">Occupancy increased 21%. Heat load rapidly compounding.</p>
              </motion.div>

            </div>
          </div>
        </Card>

        {/* DIGITAL TWIN MINI FLOOR PLAN */}
        <Card delay={0.8} className="xl:col-span-4 p-6 h-[350px] flex flex-col relative overflow-hidden">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest flex items-center gap-2">
               <Network className="w-4 h-4 text-white" /> Digital Twin Preview
            </h2>
          </div>
          
          <div className="flex-1 bg-[#0B0F17] rounded-lg border border-[#242D3A] relative p-4 flex gap-2 justify-center items-center">
             {/* Mini Floor Plan SVG Layout */}
             <div className="grid grid-cols-2 grid-rows-2 gap-2 w-full h-full max-w-[300px]">
                
                {/* Zone A (Healthy) */}
                <div className="border border-[#37D67A]/30 bg-[#37D67A]/5 rounded flex flex-col p-2 justify-between group transition-colors hover:bg-[#37D67A]/10">
                  <span className="text-[9px] font-bold text-[#37D67A] uppercase tracking-wider">Zone A</span>
                  <div className="text-[10px] text-gray-400 font-mono">
                    22.3°C<br/>45% RH<br/>400 ppm
                  </div>
                </div>

                {/* Zone B (Healthy) */}
                <div className="border border-[#37D67A]/30 bg-[#37D67A]/5 rounded flex flex-col p-2 justify-between group transition-colors hover:bg-[#37D67A]/10">
                  <span className="text-[9px] font-bold text-[#37D67A] uppercase tracking-wider">Zone B</span>
                  <div className="text-[10px] text-gray-400 font-mono">
                    22.4°C<br/>46% RH<br/>410 ppm
                  </div>
                </div>

                {/* Zone C (Attention) */}
                <div className="border border-[#FFC107]/50 bg-[#FFC107]/10 rounded flex flex-col p-2 justify-between group transition-colors hover:bg-[#FFC107]/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[#FFC107]/5 animate-pulse pointer-events-none" />
                  <span className="text-[9px] font-bold text-[#FFC107] uppercase tracking-wider">Zone C</span>
                  <div className="text-[10px] text-gray-400 font-mono">
                    23.6°C<br/>52% RH<br/>650 ppm
                  </div>
                </div>

                {/* Zone D (Healthy) */}
                <div className="border border-[#37D67A]/30 bg-[#37D67A]/5 rounded flex flex-col p-2 justify-between group transition-colors hover:bg-[#37D67A]/10">
                  <span className="text-[9px] font-bold text-[#37D67A] uppercase tracking-wider">Zone D</span>
                  <div className="text-[10px] text-gray-400 font-mono">
                    22.1°C<br/>44% RH<br/>390 ppm
                  </div>
                </div>

             </div>
          </div>
        </Card>

        {/* OPTIMIZATION SCORECARD */}
        <Card delay={0.9} className="xl:col-span-3 p-6 h-[350px] flex flex-col bg-[#0B0F17] border-[#242D3A]">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
             <Target className="w-4 h-4 text-[#F5A623]" /> Executive Scorecard
          </h2>
          
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-[#242D3A] pb-3">
              <span className="text-sm text-gray-400">Optimization Cycle</span>
              <span className="text-sm font-mono text-white">#254</span>
            </div>
            <div className="flex justify-between items-center border-b border-[#242D3A] pb-3">
              <span className="text-sm text-gray-400">Energy Reduction</span>
              <span className="text-sm font-mono text-[#37D67A]">14.8%</span>
            </div>
            <div className="flex justify-between items-center border-b border-[#242D3A] pb-3">
              <span className="text-sm text-gray-400">Comfort</span>
              <span className="text-sm font-mono text-white">95%</span>
            </div>
            <div className="flex justify-between items-center border-b border-[#242D3A] pb-3">
              <span className="text-sm text-gray-400">Carbon</span>
              <span className="text-sm font-mono text-white">22%</span>
            </div>
            <div className="flex justify-between items-center border-b border-[#242D3A] pb-3">
              <span className="text-sm text-gray-400">Cost Saved</span>
              <span className="text-sm font-mono text-[#F5A623]">₹15,106</span>
            </div>
            <div className="flex justify-between items-center mt-auto bg-[#141A26] p-3 rounded-lg border border-[#242D3A]">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Loop Status</span>
              <span className="text-xs font-bold text-[#37D67A] uppercase tracking-widest flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4"/> SUCCESS</span>
            </div>
          </div>
        </Card>

      </div>

    </div>
  );
}
