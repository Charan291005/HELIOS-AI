import { motion } from "framer-motion";
import { 
  AreaChart, Area, Tooltip, ResponsiveContainer
} from "recharts";
import { 
  TrendingDown, TrendingUp, Zap, Leaf, DollarSign, Calendar, FileText, CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Mock Data ---

const MATRIX_DATA = [
  { metric: "Energy Consumption (kWh)", baseline: 142500, helios: 110500, diff: -32000, pct: -22.4, goodIsNegative: true },
  { metric: "Comfort Score (0-100)", baseline: 82.5, helios: 96.2, diff: 13.7, pct: 16.6, goodIsNegative: false },
  { metric: "Carbon Emissions (Tons)", baseline: 64.2, helios: 46.0, diff: -18.2, pct: -28.3, goodIsNegative: true },
  { metric: "Electricity Cost ($)", baseline: 24500, helios: 15960, diff: -8540, pct: -34.8, goodIsNegative: true },
  { metric: "HVAC Runtime (Hours)", baseline: 720, helios: 580, diff: -140, pct: -19.4, goodIsNegative: true },
  { metric: "Peak Demand (kW)", baseline: 1250, helios: 890, diff: -360, pct: -28.8, goodIsNegative: true },
  { metric: "PMV (Average)", baseline: 1.4, helios: 0.2, diff: -1.2, pct: -85.7, goodIsNegative: true }, // Closer to 0 is better, but magnitude reduction is good
  { metric: "Occupancy (Pax-Hours)", baseline: 45000, helios: 45000, diff: 0, pct: 0.0, goodIsNegative: false },
  { metric: "Prediction Accuracy (%)", baseline: 65.0, helios: 94.5, diff: 29.5, pct: 45.3, goodIsNegative: false },
];

const trendData = [
  { day: '1', savings: 120 }, { day: '2', savings: 135 }, { day: '3', savings: 110 },
  { day: '4', savings: 180 }, { day: '5', savings: 210 }, { day: '6', savings: 190 },
  { day: '7', savings: 240 }, { day: '8', savings: 230 }, { day: '9', savings: 280 },
  { day: '10', savings: 310 }, { day: '11', savings: 290 }, { day: '12', savings: 350 },
  { day: '13', savings: 380 }, { day: '14', savings: 340 }, { day: '15', savings: 410 },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.4, ease: "easeOut" as const }
});

const formatNumber = (num: number) => {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(num);
};

export function Analytics() {
  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1600px] mx-auto pb-16">
      
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1>Executive Report</h1>
          <p>Comprehensive ROI and performance benchmarking (Baseline vs Helios AI).</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-accent/30 text-accent px-2.5 py-1">
            <FileText className="h-3 w-3 mr-1.5 inline" strokeWidth={2} />
            Generated Today
          </Badge>
          <div className="flex items-center gap-1.5 bg-surface px-3 py-1.5 rounded-lg border border-white/[0.06]">
            <Calendar className="h-3.5 w-3.5 text-text-muted" strokeWidth={1.8} />
            <span className="text-xs font-medium text-white">Trailing 30 Days</span>
          </div>
        </div>
      </div>

      {/* Measurable Savings Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { title: "Total Energy Saved", value: "32,000 kWh", sub: "22.4% reduction", icon: Zap, color: "text-accent" },
          { title: "Total Cost Avoided", value: "$8,540.00", sub: "Month-to-date", icon: DollarSign, color: "text-success" },
          { title: "Carbon Reduced", value: "18.2 Tons", sub: "Scope 2 Emissions", icon: Leaf, color: "text-success" }
        ].map((metric, idx) => (
          <motion.div key={idx} {...fadeUp(idx * 0.08)}>
            <Card className="relative overflow-hidden border-white/[0.08]">
              <div className="absolute -right-4 -top-4 opacity-[0.02]">
                <metric.icon className="w-32 h-32" />
              </div>
              <CardContent className="p-5">
                <div className="flex items-center gap-3.5 mb-4">
                  <div className={cn("p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.06] shadow-inner", metric.color)}>
                    <metric.icon className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-text-muted uppercase tracking-widest">{metric.title}</p>
                    <h3 className="text-3xl font-bold text-white tracking-tight font-mono mt-0.5">{metric.value}</h3>
                  </div>
                </div>
                <div className="flex items-center text-xs">
                  <TrendingDown className={cn("w-3.5 h-3.5 mr-1.5", metric.color)} strokeWidth={2} />
                  <span className={cn("font-medium", metric.color)}>{metric.sub}</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Main: Comparison Matrix */}
        <div className="lg:col-span-2">
          <motion.div {...fadeUp(0.25)} className="h-full">
            <Card className="h-full border-white/[0.08] shadow-lg">
              <CardHeader className="border-b border-white/[0.06] bg-surface/50 pb-4">
                <CardTitle className="text-lg">Performance Matrix</CardTitle>
                <CardDescription>Direct comparison of unoptimized state vs AI autonomous control.</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="text-xs uppercase bg-white/[0.02] border-b border-white/[0.06] text-text-muted tracking-wider font-semibold">
                      <tr>
                        <th className="px-5 py-3.5">Metric</th>
                        <th className="px-5 py-3.5 text-right">Baseline</th>
                        <th className="px-5 py-3.5 text-right text-white">Helios AI</th>
                        <th className="px-5 py-3.5 text-right">Difference</th>
                        <th className="px-5 py-3.5 text-right">Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.04]">
                      {MATRIX_DATA.map((row, i) => {
                        // Determine if the pct change is "good" or "bad"
                        let isPositiveImpact = false;
                        if (row.goodIsNegative && row.pct < 0) isPositiveImpact = true;
                        if (!row.goodIsNegative && row.pct > 0) isPositiveImpact = true;
                        const isNeutral = row.pct === 0;

                        const impactColor = isNeutral ? "text-text-muted" : (isPositiveImpact ? "text-success" : "text-danger");
                        const ImpactIcon = isNeutral ? null : (row.pct > 0 ? TrendingUp : TrendingDown);

                        return (
                          <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                            <td className="px-5 py-3.5 font-medium text-white/90">{row.metric}</td>
                            <td className="px-5 py-3.5 text-right font-mono text-text-muted">{formatNumber(row.baseline)}</td>
                            <td className="px-5 py-3.5 text-right font-mono text-accent font-medium bg-accent/[0.02]">{formatNumber(row.helios)}</td>
                            <td className="px-5 py-3.5 text-right font-mono text-white/80">
                              {row.diff > 0 ? '+' : ''}{formatNumber(row.diff)}
                            </td>
                            <td className={cn("px-5 py-3.5 text-right font-mono font-bold flex items-center justify-end gap-1.5", impactColor)}>
                              {ImpactIcon && <ImpactIcon className="w-3.5 h-3.5" />}
                              {row.pct > 0 ? '+' : ''}{row.pct.toFixed(1)}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right Column: Projections & Trends */}
        <div className="space-y-6">
          
          {/* Projected Savings */}
          <motion.div {...fadeUp(0.35)}>
            <Card className="border-accent/20 bg-accent/[0.02] shadow-[0_0_30px_rgba(245,166,35,0.05)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-accent flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Projected Monthly Savings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-4xl font-bold font-mono text-white">$10,248</span>
                  <span className="text-sm font-medium text-text-muted">.00</span>
                </div>
                <p className="text-xs text-white/60 mb-5 leading-relaxed">
                  Based on trailing 15-day autonomous optimization rates and predictive forward weather modeling.
                </p>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-text-muted">Confidence Score</span>
                      <span className="font-mono text-success font-medium">92%</span>
                    </div>
                    <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-success rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-text-muted">Energy Reduction</span>
                      <span className="font-mono text-accent font-medium">~24%</span>
                    </div>
                    <div className="h-1.5 w-full bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-accent rounded-full" style={{ width: '24%' }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Savings Trend Sparkline */}
          <motion.div {...fadeUp(0.45)}>
            <Card className="border-white/[0.08]">
              <CardHeader className="pb-0 border-none">
                <CardTitle className="text-sm text-text-muted uppercase tracking-widest">Cumulative Savings Trend</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-4">
                <div className="h-[140px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="trendColor" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F5A623" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#F5A623" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#141A26', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '8px' }}
                        itemStyle={{ color: '#F5A623' }}
                        labelStyle={{ display: 'none' }}
                        formatter={(value: any) => [`$${value}`, 'Savings']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="savings" 
                        stroke="#F5A623" 
                        strokeWidth={2} 
                        fill="url(#trendColor)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
