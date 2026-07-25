import { useState } from "react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  BarChart, Bar, Cell, LineChart, Line
} from "recharts";
import { 
  ShieldCheck, BarChart2, CloudLightning, ThermometerSun, AlertTriangle, 
  Flag, FileText, Settings, CheckCircle2, ChevronDown, TreePine
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "../lib/utils";

// --- Static Data ---
const energyData = [
  { time: '04:00', actual: 400, baseline: 500, forecast: 450 },
  { time: '06:00', actual: 600, baseline: 700, forecast: 650 },
  { time: '08:00', actual: 800, baseline: 900, forecast: 850 },
  { time: '10:00', actual: 1100, baseline: 1250, forecast: 1180 },
  { time: '12:00', actual: 1200, baseline: 1300, forecast: 1150 },
  { time: '14:00', actual: 900, baseline: 1100, forecast: 950 },
  { time: '16:00', actual: 700, baseline: 800, forecast: 750 },
  { time: '18:00', actual: 500, baseline: 550, forecast: 500 },
];

const barData = [
  { month: 'Jan', value: 500 },
  { month: 'Feb', value: 700 },
  { month: 'Mar', value: 950 },
  { month: 'Apr', value: 1300 },
  { month: 'May', value: 1600 },
  { month: 'Jun', value: 950 },
];

const sparklineData = [
  { val: 10 }, { val: 12 }, { val: 11 }, { val: 14 }, { val: 18 }, { val: 15 }, { val: 17 }, { val: 19 }, { val: 21 }, { val: 20 }, { val: 24 }, { val: 22 }
];

// --- Custom Components ---

const CardContainer = ({ children, className }: any) => (
  <div className={cn("bg-[#181F2B] rounded-xl border border-white/[0.03] shadow-lg flex flex-col relative overflow-hidden", className)}>
    {children}
  </div>
);

const CardHeader = ({ title, icon: Icon, iconBg, iconColor }: any) => (
  <div className="flex items-center justify-between w-full px-4 pt-4 pb-2 z-10 relative">
    <div className="flex items-center gap-1.5">
      <h3 className="text-[13px] font-semibold text-white/90">{title}</h3>
      <div className="w-3 h-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] text-white/40 cursor-help">i</div>
    </div>
    <div className={cn("w-7 h-7 rounded flex items-center justify-center", iconBg)}>
      <Icon className={cn("w-3.5 h-3.5", iconColor)} />
    </div>
  </div>
);

const RadialGauge = ({ value, color, format = (v: number) => v.toString() }: any) => {
  const radius = 60;
  const stroke = 12;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const arcLength = circumference * 0.75; 
  const gap = circumference * 0.25;
  const strokeDashoffset = circumference - ((value / 100) * arcLength);

  return (
    <div className="relative flex flex-col items-center justify-center flex-1 w-full">
      <svg height={radius * 2} width={radius * 2} className="relative z-10 overflow-visible">
        <g transform={`rotate(135 ${radius} ${radius})`}>
          {/* Background Track */}
          <circle
            stroke="rgba(255,255,255,0.05)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${arcLength} ${gap}`}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            strokeLinecap="round"
          />
          {/* Active Track */}
          <motion.circle
            stroke={color}
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: strokeDashoffset + gap }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            r={normalizedRadius}
            cx={radius}
            cy={radius}
            strokeLinecap="round"
          />
        </g>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center mt-2">
        <span className="text-3xl font-bold font-sans tracking-tight text-white">{format(value)}</span>
      </div>
    </div>
  );
};

// --- Main Dashboard ---

export function Dashboard() {
  const [events] = useState([
    { id: 1, type: 'warning', msg: 'Find predicted Demand Charge at 8:14 am 33 hour wish in ago', source: 'Priority Level · Optimate · Links', time: '10h ago', icon: AlertTriangle, color: 'text-success', bg: 'bg-success/10 border-success/20' },
    { id: 2, type: 'error', msg: 'Find Demand Charge avoiding: - 1 stierity 3 kincs', source: 'Optimate · Links', time: '10h ago', icon: FileText, color: 'text-danger', bg: 'bg-danger/10 border-danger/20' },
    { id: 3, type: 'info', msg: 'Predicted Demand Charge larier than 12 min -22m time', source: 'Optimate · Links', time: '11h ago', icon: Flag, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
    { id: 4, type: 'info', msg: 'Predicted Demand Charge Avoidance 136 min', source: 'Optimate · Links', time: '12min', icon: Flag, color: 'text-blue-400', bg: 'bg-blue-400/10 border-blue-400/20' },
    { id: 5, type: 'system', msg: 'Data autonomous energy nectivity balarized at 16 hr ago', source: 'Optimate · Links', time: '16 hr ago', icon: Settings, color: 'text-text-muted', bg: 'bg-white/5 border-white/10' },
  ]);

  return (
    <div className="min-h-screen bg-[#0F151E] text-white p-5 lg:p-8 font-sans pb-24">
      
      {/* Top Header matching reference */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight mb-1">Overview Dashboard</h1>
          <p className="text-xs text-white/50">Autonemizaing recoseiting and autonomous ovesisles.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-[#181F2B] px-3 py-1.5 rounded-full border border-white/5 shadow-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-success shadow-[0_0_6px_#34D399] animate-pulse" />
            <span className="text-[10px] uppercase font-bold tracking-wider text-success">Running Prediction</span>
          </div>
          <span className="text-[10px] text-white/40">Dgiie 8tn § 23% | Ktur am</span>
        </div>
      </div>

      {/* Row 1: 4 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
        
        {/* System Health */}
        <CardContainer className="min-h-[240px]">
          <CardHeader title="System Health" icon={ShieldCheck} iconBg="bg-success/10 border border-success/20" iconColor="text-success" />
          <div className="flex-1 flex flex-col relative pb-4">
            <RadialGauge value={99.9} format={(v: number) => `${v}%`} color="#34D399" />
            <div className="absolute bottom-0 left-0 w-full h-[50px] opacity-40">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparklineData}>
                  <Line type="monotone" dataKey="val" stroke="#34D399" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContainer>

        {/* Energy Saved */}
        <CardContainer className="min-h-[240px]">
          <CardHeader title="Energy Saved" icon={BarChart2} iconBg="bg-success/10 border border-success/20" iconColor="text-success" />
          <div className="flex-1 flex flex-col px-5 pb-5">
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} width={35} />
                  <Bar dataKey="value" radius={[2, 2, 0, 0]} barSize={14}>
                    {barData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={index > 3 ? "#FCD34D" : "#34D399"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between items-end mt-4">
              <div>
                <div className="text-2xl font-bold text-white tracking-tight">126.8 <span className="text-sm font-normal text-white/70">kWh</span></div>
                <div className="text-[10px] text-white/50 flex items-center gap-1 mt-0.5">Energy Saved <div className="w-3 h-3 rounded-full border border-white/20 flex items-center justify-center text-[8px] text-white/40 cursor-help">i</div></div>
              </div>
              <span className="text-xs font-bold text-[#34D399]">+ 18.5% YoY</span>
            </div>
          </div>
        </CardContainer>

        {/* CO2 Reduction */}
        <CardContainer className="min-h-[240px]">
          <CardHeader title="CO₂ Reduction" icon={CloudLightning} iconBg="bg-[#FCD34D]/10 border border-[#FCD34D]/20" iconColor="text-[#FCD34D]" />
          <div className="flex-1 flex flex-col items-center justify-between px-5 pb-5">
            <div className="flex-1 w-full flex items-center justify-center pt-2">
              <div className="relative w-32 h-24 flex items-end justify-center">
                <div className="w-5 h-16 bg-[#FCD34D]/10 rounded-sm" />
                <div className="absolute w-24 h-24 bg-[#34D399]/10 rounded-full blur-xl top-0" />
                <TreePine className="absolute top-0 text-[#34D399] w-24 h-24 opacity-90 drop-shadow-lg" strokeWidth={1.5} />
              </div>
            </div>
            <div className="w-full mt-2">
              <div className="text-2xl font-bold text-white tracking-tight">2.06 <span className="text-sm font-normal text-white/70">g/CO2/sqft</span></div>
              <div className="text-[10px] text-white/50 mt-0.5">Carbon Tree</div>
            </div>
          </div>
        </CardContainer>

        {/* Comfort Score */}
        <CardContainer className="min-h-[240px]">
          <CardHeader title="Comfort Score" icon={ThermometerSun} iconBg="bg-[#FCD34D]/10 border border-[#FCD34D]/20" iconColor="text-[#FCD34D]" />
          <div className="flex-1 flex flex-col relative px-4 pb-4">
            <RadialGauge value={94} format={(v: number) => `${v}/100`} color="#FCD34D" />
            
            <div className="absolute bottom-5 left-6 right-6 flex flex-col gap-1.5">
               <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#34D399] to-[#EF4444] relative shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]">
                 <div className="absolute top-1/2 -translate-y-1/2 right-[6%] w-3 h-3 rounded-full bg-white shadow-md border border-black/10" />
                 <div className="absolute -top-3 right-[6%] w-0 h-0 border-l-[4px] border-r-[4px] border-t-[5px] border-transparent border-t-white" />
               </div>
               <div className="flex justify-between text-[8px] text-white/40 px-1 font-mono tracking-tighter">
                 <span>-15</span>
                 <span>75</span>
                 <span>80</span>
                 <span>85</span>
                 <span>90</span>
                 <span>94</span>
                 <span>100</span>
               </div>
               <div className="text-center text-[10px] text-white/50 mt-0.5">Thermal Comfort</div>
            </div>
          </div>
        </CardContainer>

      </div>

      {/* Row 2: Main Chart + Feed + Row 3 Mini Cards aligned perfectly */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mb-5">
        
        {/* Left Column (Chart + Mini Cards) */}
        <div className="xl:col-span-2 flex flex-col gap-5">
          {/* Large Chart */}
          <CardContainer className="p-6 h-[500px]">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-[15px] font-bold text-white mb-1 tracking-tight">Autonomous Energy Optimization</h2>
                <p className="text-[11px] text-white/40">Compreteosative counten-serve analytics and analyzing.</p>
              </div>
              <div className="flex items-center gap-1 bg-[#1A2235] rounded-lg p-1 border border-white/5">
                {['6h', '12h', '24h', '1W'].map((t, i) => (
                  <button key={t} className={cn("px-3 py-1 rounded text-[11px] font-semibold transition-colors", i === 0 ? "bg-[#253041] text-white shadow-sm" : "text-white/40 hover:text-white/80")}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex items-center gap-5 text-[11px] font-medium justify-center mb-6">
              <span className="flex items-center gap-2 text-white/60"><div className="w-2 h-2 rounded-full bg-[#0EA5E9]"/> Actual Load</span>
              <span className="flex items-center gap-2 text-white/60"><div className="w-2 h-2 rounded-full bg-white/30"/> Baseline</span>
              <span className="flex items-center gap-2 text-[#FCD34D]"><div className="w-2 h-2 rounded-full bg-[#FCD34D]"/> AI Forecast</span>
            </div>
            
            <div className="flex-1 w-full relative min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={energyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FCD34D" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FCD34D" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.15)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 10}} tickLine={false} axisLine={false} dy={15} />
                  <YAxis stroke="rgba(255,255,255,0.15)" tick={{fill: 'rgba(255,255,255,0.3)', fontSize: 10}} tickLine={false} axisLine={false} dx={-15} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#1A2235', borderColor: 'rgba(255,255,255,0.05)', color: '#fff', borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)' }}
                    itemStyle={{ fontSize: '12px', fontWeight: 600 }}
                    labelStyle={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', marginBottom: '4px' }}
                  />
                  
                  {/* Reference Area representing the "Forecast Window" overlay */}
                  <Area type="monotone" dataKey="forecast" stroke="none" fill="#FCD34D" fillOpacity={0.03} />
                  
                  <Area type="monotone" dataKey="baseline" stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />
                  <Area type="monotone" dataKey="actual" stroke="#0EA5E9" strokeWidth={2.5} fillOpacity={1} fill="url(#colorActual)" />
                  <Area type="monotone" dataKey="forecast" stroke="#FCD34D" strokeWidth={2.5} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorForecast)" />
                </AreaChart>
              </ResponsiveContainer>

              {/* Fake Tooltip Overlays matching image (hidden on small screens to prevent messy overlap) */}
              <div className="hidden md:flex absolute top-[30%] left-[25%] bg-[#1A2235]/90 backdrop-blur-sm border border-white/10 rounded-lg p-2.5 shadow-xl z-10 flex-col min-w-[120px]">
                <span className="text-[9px] text-white/40 mb-1 font-mono tracking-tighter">11:48 AM - 12:00 PM</span>
                <span className="text-[11px] font-semibold text-white">Actual Data Baseline</span>
              </div>
              
              <div className="hidden md:flex absolute top-[55%] left-[45%] bg-[#1A2235]/90 backdrop-blur-sm border border-white/10 rounded-lg p-3 shadow-xl z-10 flex-col w-[170px]">
                <span className="text-[9px] text-white/40 mb-1 font-mono tracking-tighter">19:22 - 05:40</span>
                <span className="text-[11px] font-semibold text-[#34D399] leading-snug">Predicted Demand Charge Avoidance</span>
              </div>
              
              <div className="hidden md:flex absolute top-[25%] right-[20%] bg-[#253041]/90 backdrop-blur-sm border border-[#FCD34D]/30 rounded-lg p-2.5 shadow-xl z-10 flex-col text-center min-w-[100px]">
                <span className="text-[9px] text-white/40 mb-1 font-mono tracking-tighter">20:38 - 11:47</span>
                <span className="text-[10px] font-bold text-[#FCD34D] uppercase tracking-wider">AI Forecast</span>
              </div>
              
              {/* Forecast Shaded Region visual (right half) */}
              <div className="absolute top-[5%] bottom-[12%] right-[10%] w-[30%] bg-gradient-to-r from-[#FCD34D]/0 to-[#FCD34D]/10 pointer-events-none rounded-r-3xl" />
            </div>
          </CardContainer>

          {/* Mini Cards (Row 3 Equivalent) explicitly grouped under the chart */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <CardContainer className="p-5 flex flex-row items-center justify-between h-[90px]">
              <div>
                <h4 className="text-xs font-semibold text-white/40 mb-1">Users Active</h4>
                <span className="text-[22px] font-bold text-white tracking-tight">20</span>
              </div>
              <div className="flex items-center mr-2">
                <div className="flex -space-x-3">
                  <div className="w-9 h-9 rounded-full bg-[#0EA5E9] border-2 border-[#181F2B] z-30 flex items-center justify-center text-xs font-bold shadow-sm" />
                  <div className="w-9 h-9 rounded-full bg-[#34D399] border-2 border-[#181F2B] z-20 flex items-center justify-center text-xs font-bold shadow-sm" />
                  <div className="w-9 h-9 rounded-full bg-[#F59E0B] border-2 border-[#181F2B] z-10 flex items-center justify-center text-xs font-bold shadow-sm" />
                  <div className="w-9 h-9 rounded-full bg-[#253041] border-2 border-[#181F2B] z-0 flex items-center justify-center text-[10px] font-bold text-white/60 shadow-sm">+4</div>
                </div>
              </div>
            </CardContainer>

            <CardContainer className="p-5 flex flex-row items-center justify-between relative h-[90px]">
              <div className="relative z-10">
                <h4 className="text-xs font-semibold text-white/40 mb-1">Electricity Price</h4>
                <span className="text-[22px] font-bold text-white tracking-tight">126.8 <span className="text-xs font-medium text-white/40 ml-0.5">kWh</span></span>
              </div>
              <div className="absolute right-0 bottom-0 top-0 w-[55%] opacity-60">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={sparklineData}>
                    <Line type="monotone" dataKey="val" stroke="#34D399" strokeWidth={2} dot={false} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContainer>
          </div>
        </div>

        {/* Right Column (Live Event Feed) */}
        <div className="xl:col-span-1">
          <CardContainer className="h-full min-h-[610px] flex flex-col">
            <div className="p-6 pb-4 flex justify-between items-center relative z-20 bg-[#181F2B]">
              <h2 className="text-[15px] font-bold text-white">Live Event Feed</h2>
              <div className="flex gap-1.5">
                <div className="w-1 h-3.5 bg-[#0EA5E9] rounded-sm opacity-80" />
                <div className="w-1 h-3.5 bg-white/20 rounded-sm" />
                <div className="w-1 h-3.5 bg-[#34D399] rounded-sm opacity-80" />
                <div className="w-1 h-3.5 bg-[#EF4444] rounded-sm opacity-80" />
              </div>
            </div>
            
            {/* The list of events */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 pt-2 pb-6 relative">
              {/* Timeline Line perfectly centered on the 24px wide icons (left pad 24px + half icon 12px = 36px) */}
              <div className="absolute left-[35.5px] top-4 bottom-8 w-px bg-white/[0.06] z-0" />
              
              <div className="space-y-7 relative z-10">
                {events.map((evt) => (
                  <div key={evt.id} className="relative flex gap-5">
                    {/* Event Icon */}
                    <div className={cn("w-6 h-6 rounded-[5px] flex-shrink-0 flex items-center justify-center border relative z-10 mt-0.5 shadow-sm", evt.bg)}>
                      <evt.icon className={cn("w-3.5 h-3.5", evt.color)} strokeWidth={2.5} />
                    </div>
                    {/* Event Content */}
                    <div className="flex flex-col gap-1.5 pb-2">
                      <p className="text-[13px] font-medium text-white/90 leading-[1.4]">
                        {evt.msg}
                      </p>
                      {evt.time && <span className={cn("text-[11px] font-semibold mt-1", evt.color === 'text-text-muted' ? 'text-white/40' : evt.color)}>{evt.time}</span>}
                      <span className="text-[10px] text-white/30 font-medium tracking-wide">{evt.source}</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="relative mt-8 flex justify-center z-10">
                <div className="w-8 h-8 rounded-full bg-[#1A2235] border border-white/5 flex items-center justify-center shadow-md cursor-pointer hover:bg-white/5 transition-colors">
                  <ChevronDown className="w-4 h-4 text-white/40" />
                </div>
              </div>
            </div>
            
            {/* Bottom Status Pills */}
            <div className="p-5 border-t border-white/[0.04] flex flex-col sm:flex-row gap-3 bg-[#1A2235]/30">
              <div className="flex-1 bg-[#1A2235] border border-white/5 rounded-[10px] py-3 px-4 flex justify-between items-center cursor-pointer hover:bg-[#202940] transition-colors shadow-sm">
                <span className="text-xs font-semibold text-white/70">Running Prediction</span>
                <span className="text-[10px] bg-[#34D399]/10 text-[#34D399] px-2 py-0.5 rounded-[4px] font-bold border border-[#34D399]/20">9%</span>
              </div>
              <div className="flex-1 bg-[#1A2235] border border-white/5 rounded-[10px] py-3 px-4 flex justify-between items-center cursor-pointer hover:bg-[#202940] transition-colors shadow-sm">
                <span className="text-xs font-semibold text-white/70">Optimization Status</span>
                <div className="w-[18px] h-[18px] rounded-full bg-[#FCD34D]/20 flex items-center justify-center border border-[#FCD34D]/30">
                  <CheckCircle2 className="w-3 h-3 text-[#FCD34D]" strokeWidth={3} />
                </div>
              </div>
            </div>
          </CardContainer>
        </div>
      </div>

    </div>
  );
}
