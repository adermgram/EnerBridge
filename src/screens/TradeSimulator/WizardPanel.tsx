"use client";
import { StepIndicator } from "./StepIndicator";
import { EnergyTypeCard } from "./EnergyTypeCard";
import { useTradeSimulator } from "@/hooks/useTradeSimulator";
import { COUNTRIES } from "@/data/mock/countries";
import { formatUSD } from "@/lib/formatters";
import type { EnergyType } from "@/types/trade";
import { ArrowRight, RotateCcw } from "lucide-react";

export function WizardPanel() {
  const {
    step, sourceCode, destCode, energyType, volumeMW, simulationResult, isSimulating,
    setEnergyType, setVolumeMW, handleSourceSelect, handleDestSelect,
    goToStep, runSimulation, resetSimulator, canGoToStep2, canSimulate,
  } = useTradeSimulator();

  const availableSources = COUNTRIES.filter((c) => c.surplusDeficitGW > 0);
  const availableDests   = COUNTRIES.filter((c) => c.code !== sourceCode);

  return (
    <div className="w-[300px] flex-shrink-0 flex flex-col bg-bg-surface border-l border-[rgba(255,255,255,0.06)] overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-[rgba(255,255,255,0.06)]">
        <StepIndicator currentStep={step} />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Step 1: Source */}
        {step === 1 && (
          <>
            <div>
              <p className="text-[15px] font-semibold text-[#F9FAFB]">Select Source Country</p>
              <p className="text-[12px] text-[#94A3B8] mt-1">Choose the energy-producing nation with surplus generation capacity available for export.</p>
            </div>

            <div className="space-y-1.5">
              <p className="section-label">Source Country</p>
              <select
                value={sourceCode ?? ""}
                onChange={(e) => handleSourceSelect(e.target.value)}
                className="w-full bg-bg-elevated border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2.5 text-[13px] text-[#F9FAFB] focus:outline-none focus:border-accent transition-colors"
              >
                <option value="">— Select source country —</option>
                {availableSources.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} (+{c.surplusDeficitGW.toFixed(1)} GW surplus)
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <p className="section-label">Energy Type</p>
              <div className="grid grid-cols-2 gap-2">
                {(["solar", "hydro", "gas", "mixed"] as EnergyType[]).map((t) => (
                  <EnergyTypeCard key={t} type={t} selected={energyType === t} onSelect={setEnergyType} />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <p className="section-label">Export Volume (MW)</p>
                <span className="text-[14px] font-bold text-accent tabular-nums">{volumeMW} MW</span>
              </div>
              <input
                type="range"
                min={100}
                max={3000}
                step={50}
                value={volumeMW}
                onChange={(e) => setVolumeMW(Number(e.target.value))}
                className="w-full accent-accent cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#64748B]">
                <span>100 MW</span><span>3,000 MW</span>
              </div>
            </div>
          </>
        )}

        {/* Step 2: Destination */}
        {step === 2 && (
          <>
            <div>
              <p className="text-[15px] font-semibold text-[#F9FAFB]">Select Destination</p>
              <p className="text-[12px] text-[#94A3B8] mt-1">Choose the importing nation. Deficit countries show the highest trade value.</p>
            </div>

            <div className="glass-card p-3 space-y-1">
              <p className="section-label">Source</p>
              <p className="text-[13px] font-medium text-[#F9FAFB]">
                {COUNTRIES.find((c) => c.code === sourceCode)?.name} · {volumeMW} MW · {energyType.replace("gas", "Gas/LNG").replace("mixed", "Mixed Optimal")}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="section-label">Destination Country</p>
              <select
                value={destCode ?? ""}
                onChange={(e) => handleDestSelect(e.target.value)}
                className="w-full bg-bg-elevated border border-[rgba(255,255,255,0.08)] rounded-lg px-3 py-2.5 text-[13px] text-[#F9FAFB] focus:outline-none focus:border-accent transition-colors"
              >
                <option value="">— Select destination —</option>
                {availableDests.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} {c.surplusDeficitGW < 0 ? `(${c.surplusDeficitGW.toFixed(1)} GW deficit)` : "(balanced)"}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {/* Step 3: Results */}
        {step === 3 && simulationResult && (
          <>
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-semibold text-[#F9FAFB]">Feasibility Report</p>
              <button onClick={resetSimulator} className="p-1.5 text-[#64748B] hover:text-[#94A3B8]">
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Viability score */}
            <div className="glass-card p-3 text-center">
              <p className="section-label mb-1">Viability Score</p>
              <p className={`text-[36px] font-bold tabular-nums ${
                simulationResult.viabilityScore >= 70 ? "text-surplus" :
                simulationResult.viabilityScore >= 50 ? "text-moderate" : "text-deficit"
              }`}>
                {simulationResult.viabilityScore}
              </p>
              <p className="text-[10px] text-[#64748B]">out of 100</p>
            </div>

            {/* Cost breakdown */}
            <div className="space-y-1.5">
              <p className="section-label">Cost Breakdown</p>
              {[
                { label: "Base energy cost",  value: simulationResult.baseCostUSD },
                { label: "Transmission loss", value: simulationResult.transmissionLossUSD },
                { label: "Cross-border tariff", value: simulationResult.tariffUSD },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-[12px]">
                  <span className="text-[#94A3B8]">{label}</span>
                  <span className="font-medium text-[#F9FAFB] tabular-nums">{formatUSD(value)}</span>
                </div>
              ))}
              <div className="flex items-center justify-between text-[13px] font-semibold border-t border-[rgba(255,255,255,0.06)] pt-1.5 mt-1.5">
                <span className="text-[#F9FAFB]">Net Profit (annual)</span>
                <span className={simulationResult.netProfitUSD >= 0 ? "text-surplus" : "text-deficit"}>
                  {formatUSD(simulationResult.netProfitUSD)}
                </span>
              </div>
            </div>

            {/* AI Recommendation */}
            <div className="glass-card p-3 border border-accent/20">
              <p className="section-label mb-1.5">AI Recommendation</p>
              <p className="text-[12px] text-[#94A3B8] leading-relaxed">{simulationResult.recommendation}</p>
            </div>

            {/* Risks */}
            {simulationResult.risks.length > 0 && (
              <div className="space-y-1.5">
                <p className="section-label">Key Risks</p>
                {simulationResult.risks.map((risk, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px] text-[#94A3B8]">
                    <span className="text-moderate flex-shrink-0 mt-0.5">⚠</span>
                    {risk}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* CTA Button */}
      <div className="px-4 pb-4 pt-2 border-t border-[rgba(255,255,255,0.06)] flex-shrink-0">
        {step === 1 && (
          <button
            disabled={!canGoToStep2}
            onClick={() => goToStep(2)}
            className="w-full py-3 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition-all bg-accent hover:bg-accent-hover text-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next: Select Destination <ArrowRight className="w-4 h-4" />
          </button>
        )}
        {step === 2 && (
          <div className="space-y-2">
            <button
              disabled={!canSimulate || isSimulating}
              onClick={runSimulation}
              className="w-full py-3 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-2 transition-all bg-accent hover:bg-accent-hover text-white disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isSimulating ? "Running simulation..." : <>Run Feasibility Analysis <ArrowRight className="w-4 h-4" /></>}
            </button>
            <button onClick={() => goToStep(1)} className="w-full py-2 text-[12px] text-[#64748B] hover:text-[#94A3B8]">
              ← Back to Source
            </button>
          </div>
        )}
        {step === 3 && (
          <button
            onClick={resetSimulator}
            className="w-full py-3 rounded-lg text-[13px] font-semibold bg-[rgba(255,255,255,0.05)] text-[#94A3B8] hover:bg-[rgba(255,255,255,0.08)] transition-all"
          >
            New Simulation
          </button>
        )}
      </div>
    </div>
  );
}
