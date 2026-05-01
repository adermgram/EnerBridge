"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { WizardPanel } from "./WizardPanel";
import { useStore } from "@/store";
import { MapLayerPanel } from "@/components/map/MapLayerPanel";
import { MapLegend } from "@/components/map/MapLegend";

const AfricaMap = dynamic(
  () => import("@/components/map/AfricaMap").then((m) => m.AfricaMap),
  { ssr: false, loading: () => <div className="flex-1 bg-bg-deep animate-pulse" /> }
);

export function TradeSimulatorScreen() {
  const { sourceCode, destCode, step } = useStore();

  const showArc =
    step === 3 && sourceCode && destCode
      ? { sourceCode, destCode }
      : null;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-[rgba(255,255,255,0.06)] bg-bg-surface flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-[12px] font-semibold text-[#F9FAFB]">ENERBRIDGE AI</span>
          </div>
          <span className="text-[rgba(255,255,255,0.15)]">|</span>
          <span className="text-[12px] text-[#94A3B8]">Trade Simulator</span>
        </div>
        <Link
          href="/map"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-[12px] text-[#64748B] hover:text-[#94A3B8] hover:bg-[rgba(255,255,255,0.05)] transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Map
        </Link>
      </div>

      {/* Content: map + wizard */}
      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute top-3 left-3 z-10">
            <MapLayerPanel />
          </div>
          <div className="absolute bottom-3 left-3 z-10">
            <MapLegend />
          </div>
          <AfricaMap
            interactive={true}
            showTradeArc={showArc}
            onCountryClick={(code) => {
              const { step: currentStep, setSource, setDest } = useStore.getState();
              if (currentStep === 1) setSource(code);
              else if (currentStep === 2) setDest(code);
            }}
          />
        </div>

        {/* Wizard panel */}
        <WizardPanel />
      </div>
    </div>
  );
}
