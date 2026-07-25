import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Activity, Box, Settings, Users, Hexagon, Brain, Map, Server, TrendingUp, Lightbulb, History } from "lucide-react";
import { cn } from "../../lib/utils";

const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Decision Center", href: "/decision-center", icon: Brain },
  { name: "Explainability Engine", href: "/explainability", icon: Lightbulb },
  { name: "Optimization History", href: "/history", icon: History },
  { name: "Digital Twin", href: "/digital-twin", icon: Map },
  { name: "Architecture", href: "/architecture", icon: Server },
  { name: "Analytics", href: "/analytics", icon: TrendingUp },
  { name: "Subsystems", href: "#", icon: Box },
  { name: "Diagnostics", href: "/health", icon: Activity },
  { name: "Access Control", href: "#", icon: Users },
  { name: "Settings", href: "#", icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex h-full w-60 flex-col bg-surface border-r border-white/[0.06]">
      {/* Brand */}
      <div className="flex h-14 shrink-0 items-center px-5 border-b border-white/[0.06]">
        <Hexagon className="h-7 w-7 text-accent" strokeWidth={1.5} />
        <span className="ml-2.5 text-sm font-semibold tracking-widest text-white uppercase">
          Helios <span className="text-accent font-normal">AI</span>
        </span>
      </div>

      {/* Navigation */}
      <div className="flex flex-1 flex-col overflow-y-auto pt-4 px-3 custom-scrollbar">
        <p className="text-2xs font-semibold uppercase tracking-widest text-text-muted/60 px-3 mb-2">Navigation</p>
        <nav className="flex-1 space-y-0.5">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "group flex items-center rounded-lg px-3 py-2 text-[13px] font-medium transition-all duration-150",
                  isActive
                    ? "bg-accent/10 text-accent"
                    : "text-text-muted hover:bg-white/[0.04] hover:text-white"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-2.5 h-4 w-4 flex-shrink-0 transition-colors duration-150",
                    isActive ? "text-accent" : "text-text-muted group-hover:text-white"
                  )}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* User Profile */}
      <div className="p-3 border-t border-white/[0.06]">
        <div className="flex items-center gap-2.5 px-2 py-1.5">
          <div className="h-8 w-8 rounded-lg bg-accent/15 flex items-center justify-center">
            <span className="text-accent text-2xs font-bold">OP</span>
          </div>
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-white truncate">Operator 01</p>
            <p className="text-2xs text-text-muted">Global Admin</p>
          </div>
        </div>
      </div>

      {/* Demo Mode Button */}
      <div className="p-4 border-t border-white/[0.06] bg-surface/30">
        <Link 
          to="/demo" 
          className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-accent/10 hover:bg-accent/20 border border-accent/30 rounded-lg text-accent text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          <Activity className="w-4 h-4" />
          Launch Demo
        </Link>
      </div>
    </div>
  );
}
