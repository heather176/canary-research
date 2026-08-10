import { cn } from "@/lib/utils";
import type { Badge } from "@/data/studies";

const styles: Record<Badge, string> = {
  "High quality": "bg-fresh-soft text-fresh",
  "Needs replication": "bg-caution-soft text-caution",
  Preliminary: "bg-dim-soft text-dim",
  "Community reviewed": "bg-canary-soft text-ink",
  Observational: "bg-surface-muted text-ink-soft",
  Longitudinal: "bg-fresh-soft text-fresh",
};

export function BadgePill({ label, className }: { label: Badge; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 font-display text-[0.7rem] font-semibold tracking-wide",
        styles[label],
        className,
      )}
    >
      {label}
    </span>
  );
}
