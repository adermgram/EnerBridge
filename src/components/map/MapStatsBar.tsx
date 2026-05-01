import { COUNTRIES } from "@/data/mock/countries";
import { TRADE_ROUTES } from "@/data/mock/trade-routes";

export function MapStatsBar() {
  const surplusCount = COUNTRIES.filter((c) => c.status === "surplus").length;
  const deficitCount = COUNTRIES.filter((c) => c.status === "deficit").length;
  const activeTrades = TRADE_ROUTES.filter((r) => r.status === "active").length;

  const stats = [
    { value: surplusCount,  label: "Surplus Nations", color: "text-surplus" },
    { value: deficitCount,  label: "Deficit Nations", color: "text-deficit" },
    { value: activeTrades,  label: "Active Trades",   color: "text-[#F9FAFB]" },
    { value: "$2.4B",       label: "24H Volume",      color: "text-accent" },
  ];

  return (
    <div className="flex items-center gap-2">
      {stats.map(({ value, label, color }) => (
        <div
          key={label}
          className="glass-card px-4 py-2 flex flex-col items-center min-w-[100px]"
        >
          <span className={`text-xl font-bold tabular-nums ${color}`}>{value}</span>
          <span className="section-label mt-0.5">{label}</span>
        </div>
      ))}
    </div>
  );
}
