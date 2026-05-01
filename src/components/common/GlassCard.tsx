import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "glow-green" | "glow-red" | "glow-blue";
  onClick?: () => void;
  padding?: boolean;
}

export function GlassCard({ children, className, variant = "default", onClick, padding = true }: GlassCardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "glass-card",
        padding && "p-4",
        variant === "glow-green" && "border-surplus/20 shadow-glow-green",
        variant === "glow-red"   && "border-deficit/20 shadow-glow-red",
        variant === "glow-blue"  && "border-accent/20 shadow-glow-blue",
        onClick && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  );
}
