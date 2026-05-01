"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, TrendingUp, BarChart3, Shield, Settings, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { icon: LayoutGrid, path: "/map",       label: "Energy Map",  id: "map" },
  { icon: TrendingUp, path: "/simulator", label: "Trade Simulator", id: "simulator" },
  { icon: BarChart3,  path: "/analytics", label: "Analytics",   id: "analytics" },
  { icon: Shield,     path: "/alerts",    label: "Alerts",      id: "alerts" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-[60px] flex-shrink-0 flex flex-col items-center bg-bg-surface border-r border-[rgba(255,255,255,0.06)] py-3 z-20">
      {/* Logo */}
      <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center mb-6 flex-shrink-0">
        <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
      </div>

      {/* Nav */}
      <nav className="flex flex-col items-center gap-1 flex-1">
        {NAV_ITEMS.map(({ icon: Icon, path, label, id }) => {
          const active = pathname.startsWith(path);
          return (
            <Link
              key={id}
              href={path}
              title={label}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-150 group relative",
                active
                  ? "bg-accent text-white shadow-glow-blue"
                  : "text-[#64748B] hover:text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)]"
              )}
            >
              <Icon className="w-4.5 h-4.5" strokeWidth={active ? 2.5 : 2} />
              {/* Tooltip */}
              <span className="absolute left-full ml-2 px-2 py-1 text-xs font-medium bg-bg-elevated border border-[rgba(255,255,255,0.08)] rounded-md text-[#F9FAFB] whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="flex flex-col items-center gap-2">
        <Link
          href="/settings"
          title="Settings"
          className="w-10 h-10 rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] transition-all"
        >
          <Settings className="w-4 h-4" strokeWidth={2} />
        </Link>
        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-xs font-bold text-white">
          AO
        </div>
      </div>
    </aside>
  );
}
