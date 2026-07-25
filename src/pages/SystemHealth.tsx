import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Activity, Server, Cpu, Database, Network, Brain, ShieldAlert,
  TerminalSquare, LayoutDashboard, CheckCircle2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { Badge } from "../components/ui/Badge";
import { cn } from "../lib/utils";

// --- Mock Data ---

type Subsystem = {
  id: string;
  name: string;
  icon: any;
  status: 'operational' | 'degraded' | 'offline';
  uptime: string;
  latency: number; // base latency in ms
  errorRate: number; // percentage
  lastEvent: string;
};

const INITIAL_SUBSYSTEMS: Subsystem[] = [
  { id: "eplus", name: "EnergyPlus Core", icon: Database, status: "operational", uptime: "99.99%", latency: 120, errorRate: 0.01, lastEvent: "Sim batch complete" },
  { id: "llm", name: "LLM Orchestrator", icon: Brain, status: "operational", uptime: "99.95%", latency: 850, errorRate: 0.15, lastEvent: "Strategy compiled" },
  { id: "fastapi", name: "FastAPI Gateway", icon: Server, status: "operational", uptime: "99.99%", latency: 15, errorRate: 0.00, lastEvent: "Token validated" },
  { id: "mcp", name: "MCP Protocol", icon: Network, status: "operational", uptime: "99.99%", latency: 8, errorRate: 0.00, lastEvent: "Tool call invoked" },
  { id: "sensors", name: "Sensor Ingress", icon: Activity, status: "degraded", uptime: "98.50%", latency: 45, errorRate: 1.20, lastEvent: "Packet loss on Node 4" },
  { id: "pred", name: "Prediction Engine", icon: Cpu, status: "operational", uptime: "99.90%", latency: 180, errorRate: 0.05, lastEvent: "Forward pass OK" },
  { id: "safety", name: "Safety Guardian", icon: ShieldAlert, status: "operational", uptime: "100.0%", latency: 2, errorRate: 0.00, lastEvent: "Bounds check OK" },
  { id: "dash", name: "Client Dashboard", icon: LayoutDashboard, status: "operational", uptime: "99.99%", latency: 35, errorRate: 0.02, lastEvent: "WSS heartbeat OK" },
  { id: "exec", name: "Execution Layer", icon: TerminalSquare, status: "operational", uptime: "99.99%", latency: 110, errorRate: 0.01, lastEvent: "Setpoint written" },
];

export function SystemHealth() {
  const [hardware, setHardware] = useState({
    cpu: 42,
    mem: 68,
    netIn: 1.2,
    netOut: 3.4,
    simSpeed: 24.0
  });

  const [subsystems, setSubsystems] = useState(INITIAL_SUBSYSTEMS);

  // Tick the hardware metrics to simulate a live diagnostic dashboard
  useEffect(() => {
    const timer = setInterval(() => {
      setHardware(prev => ({
        cpu: Math.max(10, Math.min(95, prev.cpu + (Math.random() * 10 - 5))),
        mem: Math.max(20, Math.min(90, prev.mem + (Math.random() * 2 - 1))),
        netIn: Math.max(0.1, prev.netIn + (Math.random() * 0.4 - 0.2)),
        netOut: Math.max(0.1, prev.netOut + (Math.random() * 0.8 - 0.4)),
        simSpeed: +(24.0 + (Math.random() * 0.4 - 0.2)).toFixed(1)
      }));

      setSubsystems(prev => prev.map(sub => ({
        ...sub,
        latency: Math.max(1, Math.floor(sub.latency + (Math.random() * (sub.latency * 0.1) - (sub.latency * 0.05))))
      })));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-5 lg:p-6 space-y-6 max-w-[1400px] mx-auto pb-16">
      
      {/* Page Header */}
      <div className="page-header shrink-0">
        <div>
          <h1>System Diagnostics</h1>
          <p>Real-time infrastructure health and hardware telemetry.</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="outline" className="border-success/30 text-success px-2.5 py-1">
            <CheckCircle2 className="h-3 w-3 mr-1.5 inline" strokeWidth={2} />
            ALL SYSTEMS NOMINAL
          </Badge>
        </div>
      </div>

      {/* Hardware Telemetry Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <Card className="border-white/[0.08] bg-surface/50 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardContent className="p-4">
            <p className="text-2xs font-semibold text-text-muted uppercase tracking-widest mb-2 flex items-center">
              <Cpu className="w-3.5 h-3.5 mr-1.5" /> CPU Load
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-mono font-bold text-white">{hardware.cpu.toFixed(1)}</span>
              <span className="text-xs font-mono text-text-muted">%</span>
            </div>
            <div className="w-full h-1 bg-background mt-3 rounded-full overflow-hidden">
              <motion.div className="h-full bg-blue-500 rounded-full" animate={{ width: `${hardware.cpu}%` }} transition={{ ease: "linear", duration: 1.5 }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.08] bg-surface/50 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardContent className="p-4">
            <p className="text-2xs font-semibold text-text-muted uppercase tracking-widest mb-2 flex items-center">
              <Database className="w-3.5 h-3.5 mr-1.5" /> Memory
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-mono font-bold text-white">{hardware.mem.toFixed(1)}</span>
              <span className="text-xs font-mono text-text-muted">%</span>
            </div>
            <div className="w-full h-1 bg-background mt-3 rounded-full overflow-hidden">
              <motion.div className="h-full bg-purple-500 rounded-full" animate={{ width: `${hardware.mem}%` }} transition={{ ease: "linear", duration: 1.5 }} />
            </div>
          </CardContent>
        </Card>

        <Card className="border-white/[0.08] bg-surface/50 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardContent className="p-4">
            <p className="text-2xs font-semibold text-text-muted uppercase tracking-widest mb-2 flex items-center">
              <Network className="w-3.5 h-3.5 mr-1.5" /> Net I/O
            </p>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-mono font-bold text-white">{hardware.netIn.toFixed(1)} <span className="text-xs text-text-muted font-sans">↓</span></span>
              <span className="text-xl font-mono font-bold text-white">{hardware.netOut.toFixed(1)} <span className="text-xs text-text-muted font-sans">↑</span></span>
            </div>
            <p className="text-2xs font-mono text-text-muted mt-3">MB/s</p>
          </CardContent>
        </Card>

        <Card className="border-white/[0.08] bg-surface/50 overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-b from-success/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardContent className="p-4">
            <p className="text-2xs font-semibold text-text-muted uppercase tracking-widest mb-2 flex items-center">
              <Activity className="w-3.5 h-3.5 mr-1.5" /> Sim Speed
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-mono font-bold text-white">{hardware.simSpeed.toFixed(1)}</span>
              <span className="text-xs font-mono text-text-muted">x</span>
            </div>
            <p className="text-2xs font-mono text-text-muted mt-3">Relative to Realtime</p>
          </CardContent>
        </Card>
      </div>

      {/* Subsystem Diagnostic Table */}
      <Card className="border-white/[0.08] overflow-hidden shadow-lg">
        <CardHeader className="bg-surface/50 border-b border-white/[0.06] py-4">
          <CardTitle className="text-base flex items-center">
            <Server className="w-4 h-4 mr-2 text-accent" />
            Subsystem Status Matrix
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-[10px] uppercase bg-white/[0.02] border-b border-white/[0.06] text-text-muted tracking-widest font-semibold">
                <tr>
                  <th className="px-5 py-3 w-8"></th>
                  <th className="px-5 py-3">Service</th>
                  <th className="px-5 py-3 text-right">Uptime</th>
                  <th className="px-5 py-3 text-right">Latency</th>
                  <th className="px-5 py-3 text-right">Error Rate</th>
                  <th className="px-5 py-3">Last Event Logs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {subsystems.map((sub, i) => {
                  
                  const isDegraded = sub.status === 'degraded';
                  const isOffline = sub.status === 'offline';
                  const statusColor = isOffline ? "text-danger" : (isDegraded ? "text-warning" : "text-success");
                  const glowColor = isOffline ? "shadow-[0_0_8px_rgba(255,82,82,0.6)] bg-danger" : (isDegraded ? "shadow-[0_0_8px_rgba(255,193,7,0.6)] bg-warning" : "shadow-[0_0_8px_rgba(76,175,80,0.6)] bg-success");

                  return (
                    <tr key={i} className={cn("transition-colors", isDegraded ? "bg-warning/[0.02] hover:bg-warning/[0.04]" : "hover:bg-white/[0.02]")}>
                      <td className="px-5 py-3.5">
                        <div className={cn("w-2 h-2 rounded-full", glowColor)} />
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <sub.icon className={cn("w-4 h-4", statusColor)} strokeWidth={1.5} />
                          <span className="font-semibold text-white/90">{sub.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-right font-mono text-white/80">{sub.uptime}</td>
                      <td className="px-5 py-3.5 text-right font-mono text-white/80 flex items-center justify-end gap-1.5">
                         {sub.latency} <span className="text-text-muted">ms</span>
                      </td>
                      <td className={cn("px-5 py-3.5 text-right font-mono", sub.errorRate > 0.5 ? "text-warning" : "text-white/80")}>
                        {sub.errorRate.toFixed(2)}%
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-text-muted max-w-[200px] truncate">
                        &gt; {sub.lastEvent}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

    </div>
  );
}
