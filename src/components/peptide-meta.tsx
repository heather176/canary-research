import type { LucideIcon } from "lucide-react";
import { Activity, Atom, Brain, Sprout, Sun, Zap } from "lucide-react";
import type { PeptideCategoryId } from "@/data/peptides";
import { PEPTIDE_CATEGORIES } from "@/data/peptides";
import { cn } from "@/lib/utils";

/** Icon + accent classes per peptide category. Colors are theme accent tokens. */
export const CATEGORY_STYLE: Record<
  PeptideCategoryId,
  { icon: LucideIcon; chip: string; softBg: string; text: string; dot: string }
> = {
  regenerative: {
    icon: Sprout,
    chip: "bg-fresh-soft text-fresh",
    softBg: "bg-fresh-soft",
    text: "text-fresh",
    dot: "bg-fresh",
  },
  copper: {
    icon: Atom,
    chip: "bg-caution-soft text-caution",
    softBg: "bg-caution-soft",
    text: "text-caution",
    dot: "bg-caution",
  },
  "gh-secretagogue": {
    icon: Zap,
    chip: "bg-canary-soft text-ink",
    softBg: "bg-canary-soft",
    text: "text-canary-deep",
    dot: "bg-canary-deep",
  },
  incretin: {
    icon: Activity,
    chip: "bg-metabolic-soft text-metabolic",
    softBg: "bg-metabolic-soft",
    text: "text-metabolic",
    dot: "bg-metabolic",
  },
  melanocortin: {
    icon: Sun,
    chip: "bg-melano-soft text-melano",
    softBg: "bg-melano-soft",
    text: "text-melano",
    dot: "bg-melano",
  },
  neuropeptide: {
    icon: Brain,
    chip: "bg-neuro-soft text-neuro",
    softBg: "bg-neuro-soft",
    text: "text-neuro",
    dot: "bg-neuro",
  },
};

/** Small color + icon pill naming the peptide category. */
export function CategoryBadge({
  category,
  size = "md",
  className,
}: {
  category: PeptideCategoryId;
  size?: "sm" | "md";
  className?: string;
}) {
  const s = CATEGORY_STYLE[category];
  const Icon = s.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-display font-medium",
        s.chip,
        size === "sm" ? "px-2 py-0.5 text-[0.65rem]" : "px-2.5 py-1 text-xs",
        className,
      )}
    >
      <Icon
        className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"}
        strokeWidth={1.9}
        aria-hidden
      />
      {PEPTIDE_CATEGORIES[category].label}
    </span>
  );
}
