import { motion } from "framer-motion";
import { 
  AreaChart, Area, Tooltip, ResponsiveContainer
} from "recharts";
import { 
  TrendingDown, TrendingUp, Zap, Leaf, DollarSign, Calendar, FileText, CheckCircle2
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4, ease: "easeOut" as const }
});

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(num);
};

export function Analytics() {
  const { matrixData, trendData } = useSimulation();

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1600px] mx-auto pb-16 selection:bg-sky-500/30">
      
      {/* Page Header */}
      <motion.div {...fadeUp(0)} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Executive Report</h1>
          <p className="text-sm text-white/50">Comprehensive ROI and performance benchmarking (Baseline vs Helios AI).</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center text-xs font-semibold rounded-md border border-sky-400/30 text-sky-400 px-3 py-1.5 bg-sky-400/5 shadow-sm">
            <FileText className="h-3.5 w-3.5 mr-1.5 inline" strokeWidth={2} />
            Generated Today
          </div>
          <div className="flex items-center gap-1.5 bg-[#181F2B] px-3.5 py-1.5 rounded-full border border-white/5 shadow-sm">
            <Calendar className="h-4 w-4 text-white/40" strokeWidth={1.8} />
            <span className="text-xs font-semibold text-white/70">Trailing 30 Days</span>
          </div>
        </div>
      </motion.div>

      {/* Measurable Savings Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: "Total Energy Saved", value: "32,000", unit: "kWh", sub: "22.4% reduction", icon: Zap, color: "text-amber-400", bgGlow: "from-amber-400/5", shadowGlow: "shadow-[0_0_15px_#FCD34D]" },
          { title: "Total Cost Avoided", value: "₹7,08,820", unit: ".00", sub: "Month-to-date", icon: DollarSign, color: "text-emerald-400", bgGlow: "from-emerald-400/5", shadowGlow: "shadow-[0_0_15px_#34D399]" },
          { title: "Carbon Reduced", value: "18.2", unit: "Tons", sub: "Scope 2 Emissions", icon: Leaf, color: "text-emerald-400", bgGlow: "from-emerald-400/5", shadowGlow: "shadow-[0_0_15px_#34D399]" }
        ].map((metric, idx) => (
          <motion.div key={idx} {...fadeUp(0.1 + (idx * 0.1))} className="h-full">
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative group hover:border-white/10 transition-all duration-300 h-full">
              <div className={cn("absolute inset-0 bg-gradient-to-br to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500", metric.bgGlow)} />
              <div className="absolute -right-4 -top-4 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                <metric.icon className={cn("w-32 h-32", metric.color)} />
              </div>
              
              <div className="p-6 relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={cn("p-2.5 rounded-xl bg-black/20 border border-white/5 shadow-inner", metric.color)}>
                      <metric.icon className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">{metric.title}</p>
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <h3 className="text-4xl font-bold text-white tracking-tighter">{metric.value}</h3>
                    <span className="text-sm font-medium text-white/50">{metric.unit}</span>
                  </div>
                </div>
                
                <div className="flex items-center text-[11px] mt-6 font-bold bg-white/5 w-fit px-2.5 py-1 rounded-md border border-white/5 shadow-sm">
                  <TrendingDown className={cn("w-3.5 h-3.5 mr-1.5", metric.color)} strokeWidth={2.5} />
                  <span className={metric.color}>{metric.sub}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Main: Comparison Matrix */}
        <div className="lg:col-span-2">
          <motion.div {...fadeUp(0.4)} className="h-full">
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden h-full">
              <div className="bg-[#1A2235] border-b border-white/[0.04] p-5">
                <h2 className="text-base font-bold text-white tracking-tight">Performance Matrix</h2>
                <p className="text-xs text-white/50 mt-1">Direct comparison of unoptimized state vs AI autonomous control.</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-[11px] uppercase bg-black/20 border-b border-white/[0.04] text-white/50 tracking-widest font-semibold">
                    <tr>
                      <th className="px-6 py-4">Metric</th>
                      <th className="px-6 py-4 text-right">Baseline</th>
                      <th className="px-6 py-4 text-right text-white">Helios AI</th>
                      <th className="px-6 py-4 text-right">Difference</th>
                      <th className="px-6 py-4 text-right">Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.02]">
                    {matrixData.map((item, i) => {
                      let isPositiveImpact = false;
                      if (item.goodIsNegative && item.pct < 0) isPositiveImpact = true;
                      if (!item.goodIsNegative && item.pct > 0) isPositiveImpact = true;
                      const isNeutral = item.pct === 0;

                      const impactColor = isNeutral ? "text-white/40" : (isPositiveImpact ? "text-emerald-400" : "text-rose-500");
                      const ImpactIcon = isNeutral ? null : (item.pct > 0 ? TrendingUp : TrendingDown);

                      return (
                        <tr key={i} className="hover:bg-white/[0.02] transition-colors group">
                          <td className="px-6 py-4 font-medium text-white/80 group-hover:text-white transition-colors">{item.metric}</td>
                          <td className="px-6 py-4 text-right font-mono text-white/40">{formatNumber(item.baseline)}</td>
                          <td className="px-6 py-4 text-right font-mono text-amber-400 font-bold bg-amber-400/[0.02] group-hover:bg-amber-400/[0.05] transition-colors">{formatNumber(item.helios)}</td>
                          <td className="px-6 py-4 text-right font-mono text-white/70">
                            {item.diff > 0 ? '+' : ''}{formatNumber(item.diff)}
                          </td>
                          <td className={cn("px-6 py-4 text-right font-mono font-bold flex items-center justify-end gap-1.5", impactColor)}>
                            {ImpactIcon && <ImpactIcon className="w-4 h-4" strokeWidth={2.5} />}
                            {item.pct > 0 ? '+' : ''}{item.pct.toFixed(1)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Projections & Trends */}
        <div className="space-y-6">
          
          {/* Projected Savings */}
          <motion.div {...fadeUp(0.5)}>
            <div className="bg-[#181F2B] rounded-2xl border border-amber-400/20 shadow-[0_0_30px_rgba(251,191,36,0.05)] overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/10 to-transparent pointer-events-none" />
              <div className="p-6 relative z-10">
                <h2 className="text-[13px] font-bold text-amber-400 flex items-center tracking-wide uppercase mb-4">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Projected Monthly Savings
                </h2>
                
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-[40px] font-bold font-mono text-white tracking-tighter leading-none">₹8,50,584</span>
                  <span className="text-sm font-medium text-white/50">.00</span>
                </div>
                <p className="text-[11px] text-white/50 mb-6 leading-relaxed font-medium pr-4">
                  Based on trailing 15-day autonomous optimization rates and predictive forward weather modeling.
                </p>
                
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-[11px] mb-2 font-bold tracking-wide">
                      <span className="text-white/50 uppercase">Confidence Score</span>
                      <span className="font-mono text-emerald-400">92%</span>
                    </div>
                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-emerald-400 rounded-full shadow-[0_0_8px_#34D399]" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-2 font-bold tracking-wide">
                      <span className="text-white/50 uppercase">Energy Reduction</span>
                      <span className="font-mono text-amber-400">~24%</span>
                    </div>
                    <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden shadow-inner">
                      <div className="h-full bg-amber-400 rounded-full shadow-[0_0_8px_#FCD34D]" style={{ width: '24%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Savings Trend Sparkline */}
          <motion.div {...fadeUp(0.6)}>
            <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden">
              <div className="p-5 pb-0">
                <h2 className="text-[11px] font-bold text-white/50 uppercase tracking-widest">Cumulative Savings Trend</h2>
              </div>
              <div className="h-[150px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="trendColor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#FBBF24" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#FBBF24" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }}
                      contentStyle={{ backgroundColor: '#1A2235', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', padding: '8px 12px' }}
                      itemStyle={{ color: '#FBBF24', fontSize: '13px', fontWeight: 600, padding: 0 }}
                      labelStyle={{ display: 'none' }}
                      formatter={(value: any) => [`₹${value}`, 'Savings']}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="savings" 
                      stroke="#FBBF24" 
                      strokeWidth={3} 
                      fill="url(#trendColor)" 
                      activeDot={{ r: 5, fill: '#FBBF24', stroke: '#181F2B', strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
