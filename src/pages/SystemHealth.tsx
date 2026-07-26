import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Activity, Server, Cpu, Database, Network,
  CheckCircle2
} from "lucide-react";
import { cn } from "../lib/utils";
import { useSimulation } from "../context/SimulationContext";

export function SystemHealth() {
  const { subsystems } = useSimulation();
  
  const [hardware, setHardware] = useState({
    cpu: 42,
    mem: 68,
    netIn: 1.2,
    netOut: 3.4,
    simSpeed: 24.0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setHardware(prev => ({
        cpu: Math.max(10, Math.min(100, prev.cpu + (Math.random() * 10 - 5))),
        mem: Math.max(20, Math.min(90, prev.mem + (Math.random() * 2 - 1))),
        netIn: Math.max(0.1, prev.netIn + (Math.random() * 0.4 - 0.2)),
        netOut: Math.max(0.1, prev.netOut + (Math.random() * 0.8 - 0.4)),
        simSpeed: +(24.0 + (Math.random() * 0.4 - 0.2)).toFixed(1)
      }));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }
  });

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1400px] mx-auto pb-16 selection:bg-sky-500/30">
      
      {/* Page Header */}
      <motion.div {...fadeUp(0)} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight mb-1">System Diagnostics</h1>
          <p className="text-sm text-white/50">Real-time infrastructure health and hardware telemetry.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#181F2B] px-3.5 py-2 rounded-full border border-white/5 shadow-sm">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" strokeWidth={2} />
            <span className="text-[11px] uppercase font-bold tracking-wider text-emerald-400">All Systems Nominal</span>
          </div>
        </div>
      </motion.div>

      {/* Hardware Telemetry Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        <motion.div {...fadeUp(0.1)} className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative group hover:border-white/10 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-b from-sky-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="p-5">
            <p className="text-[11px] font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center">
              <Cpu className="w-4 h-4 mr-2 text-sky-400" /> CPU Load
            </p>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-mono font-bold text-white tracking-tighter">{hardware.cpu.toFixed(1)}</span>
              <span className="text-sm font-mono text-white/40">%</span>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden shadow-inner">
              <motion.div className="h-full bg-sky-500 rounded-full shadow-[0_0_8px_#0EA5E9]" animate={{ width: `${hardware.cpu}%` }} transition={{ ease: "linear", duration: 1.5 }} />
            </div>
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.2)} className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative group hover:border-white/10 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="p-5">
            <p className="text-[11px] font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center">
              <Database className="w-4 h-4 mr-2 text-purple-400" /> Memory
            </p>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-mono font-bold text-white tracking-tighter">{hardware.mem.toFixed(1)}</span>
              <span className="text-sm font-mono text-white/40">%</span>
            </div>
            <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden shadow-inner">
              <motion.div className="h-full bg-purple-500 rounded-full shadow-[0_0_8px_#A855F7]" animate={{ width: `${hardware.mem}%` }} transition={{ ease: "linear", duration: 1.5 }} />
            </div>
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.3)} className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative group hover:border-white/10 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="p-5">
            <p className="text-[11px] font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center">
              <Network className="w-4 h-4 mr-2 text-amber-400" /> Net I/O
            </p>
            <div className="flex items-baseline justify-between mb-2">
              <span className="text-2xl font-mono font-bold text-white tracking-tighter">{hardware.netIn.toFixed(1)} <span className="text-xs text-white/40 font-sans">↓</span></span>
              <span className="text-2xl font-mono font-bold text-white tracking-tighter">{hardware.netOut.toFixed(1)} <span className="text-xs text-white/40 font-sans">↑</span></span>
            </div>
            <p className="text-xs font-mono text-white/40 mt-1">MB/s</p>
          </div>
        </motion.div>

        <motion.div {...fadeUp(0.4)} className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden relative group hover:border-white/10 transition-all duration-300">
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="p-5">
            <p className="text-[11px] font-semibold text-white/50 uppercase tracking-widest mb-3 flex items-center">
              <Activity className="w-4 h-4 mr-2 text-emerald-400" /> Sim Speed
            </p>
            <div className="flex items-baseline gap-1 mb-2">
              <span className="text-3xl font-mono font-bold text-white tracking-tighter">{hardware.simSpeed.toFixed(1)}</span>
              <span className="text-sm font-mono text-white/40">x</span>
            </div>
            <p className="text-xs font-medium text-white/40 mt-1">Relative to Realtime</p>
          </div>
        </motion.div>
      </div>

      {/* Subsystem Diagnostic Table */}
      <motion.div {...fadeUp(0.5)}>
        <div className="bg-[#181F2B] rounded-2xl border border-white/[0.05] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden">
          <div className="bg-[#1A2235] border-b border-white/[0.04] p-5">
            <h2 className="text-base font-bold text-white flex items-center tracking-tight">
              <Server className="w-5 h-5 mr-2.5 text-sky-400" />
              Subsystem Status Matrix
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[11px] uppercase bg-black/20 border-b border-white/[0.04] text-white/50 tracking-widest font-semibold">
                <tr>
                  <th className="px-6 py-4 w-8"></th>
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4 text-right">Uptime</th>
                  <th className="px-6 py-4 text-right">Latency</th>
                  <th className="px-6 py-4 text-right">Error Rate</th>
                  <th className="px-6 py-4">Last Event Logs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.02]">
                {subsystems.map((sub, i) => {
                  
                  const isDegraded = sub.status === 'degraded';
                  const isOffline = sub.status === 'offline';
                  const statusColor = isOffline ? "text-rose-500" : (isDegraded ? "text-amber-400" : "text-emerald-400");
                  const glowColor = isOffline ? "shadow-[0_0_8px_#F43F5E] bg-rose-500" : (isDegraded ? "shadow-[0_0_8px_#FCD34D] bg-amber-400" : "shadow-[0_0_8px_#34D399] bg-emerald-400");

                  return (
                    <tr key={i} className={cn("transition-colors group", isDegraded ? "bg-amber-400/[0.02] hover:bg-amber-400/[0.05]" : "hover:bg-white/[0.02]")}>
                      <td className="px-6 py-4">
                        <div className={cn("w-2.5 h-2.5 rounded-full", glowColor)} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <sub.icon className={cn("w-4.5 h-4.5", statusColor)} strokeWidth={2} />
                          <span className="font-semibold text-white/90 group-hover:text-white transition-colors">{sub.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-white/70">{sub.uptime}</td>
                      <td className="px-6 py-4 text-right font-mono text-white/70 flex items-center justify-end gap-1.5">
                         {sub.latency} <span className="text-white/30 font-sans font-medium">ms</span>
                      </td>
                      <td className={cn("px-6 py-4 text-right font-mono", sub.errorRate > 0.5 ? "text-amber-400 font-bold" : "text-white/70")}>
                        {sub.errorRate.toFixed(2)}%
                      </td>
                      <td className="px-6 py-4 font-mono text-[11px] text-white/40 max-w-[250px] truncate">
                        <span className="text-white/20 mr-1">&gt;</span> {sub.lastEvent}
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
  );
}
