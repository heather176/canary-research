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

/**
 * "Amino-acid string" icon — renders the sequence as a row of monospace residue
 * tiles tinted with the category accent. Long chains can cap visible tiles and
 * show a "+N" remainder.
 */
export function AminoAcidStrip({
  sequence,
  more = 0,
  category,
  max,
  size = "md",
  className,
}: {
  sequence: string[];
  more?: number;
  category: PeptideCategoryId;
  /** Cap visible tiles; extra residues fold into the "+N" chip. */
  max?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const s = CATEGORY_STYLE[category];
  const shown = typeof max === "number" ? sequence.slice(0, max) : sequence;
  const hidden = (typeof max === "number" ? sequence.length - shown.length : 0) + more;
  const tile =
    size === "sm"
      ? "h-5 min-w-5 px-1 text-[0.62rem]"
      : "h-6 min-w-6 px-1.5 text-[0.72rem]";

  return (
    <div
      className={cn("flex flex-wrap items-center gap-1", className)}
      role="img"
      aria-label={`Amino-acid sequence: ${sequence.join("-")}${more ? ` plus ${more} more residues` : ""}`}
    >
      {shown.map((res, i) => (
        <span
          key={`${res}-${i}`}
          className={cn(
            "inline-flex items-center justify-center rounded-[0.3rem] border border-border font-mono font-medium leading-none",
            s.softBg,
            s.text,
            tile,
          )}
        >
          {res}
        </span>
      ))}
      {hidden > 0 && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-[0.3rem] border border-dashed border-border font-mono font-medium leading-none text-muted",
            tile,
          )}
        >
          +{hidden}
        </span>
      )}
    </div>
  );
}
