export function MapLegend() {
  return (
    <div className="glass-card p-3 space-y-1.5">
      <p className="section-label mb-1.5">Energy Status</p>
      {[
        { color: "bg-surplus", label: "Energy Surplus" },
        { color: "bg-moderate", label: "Balanced / Moderate" },
        { color: "bg-deficit", label: "Energy Deficit" },
      ].map(({ color, label }) => (
        <div key={label} className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
          <span className={`w-2 h-2 rounded-full ${color}`} />
          {label}
        </div>
      ))}
    </div>
  );
}
