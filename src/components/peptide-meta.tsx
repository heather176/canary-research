import type { LucideIcon } from "lucide-react";
import { Sprout } from "lucide-react";
import type { PeptideCategoryId } from "@/data/peptides";
import { PEPTIDE_CATEGORIES } from "@/data/peptides";
import { cn } from "@/lib/utils";

const CATEGORY_STYLE: Record<
  PeptideCategoryId,
  { icon: LucideIcon; chip: string; softBg: string; text: string }
> = {
  regenerative: {
    icon: Sprout,
    chip: "border border-border bg-surface text-ink-soft",
    softBg: "bg-surface-muted",
    text: "text-ink-soft",
  },
};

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
      <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} strokeWidth={1.9} aria-hidden />
      {PEPTIDE_CATEGORIES[category].label}
    </span>
  );
}

export function AminoAcidStrip({
  sequence,
  category,
  max,
  size = "md",
  className,
}: {
  sequence: string[];
  category: PeptideCategoryId;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const s = CATEGORY_STYLE[category];
  const shown = typeof max === "number" ? sequence.slice(0, max) : sequence;
  const hidden = typeof max === "number" ? Math.max(0, sequence.length - shown.length) : 0;
  const tile = size === "sm" ? "h-5 min-w-5 px-1 text-[0.62rem]" : "h-6 min-w-6 px-1.5 text-[0.72rem]";

  return (
    <div
      className={cn("flex flex-wrap items-center gap-1", className)}
      role="img"
      aria-label={`Amino-acid sequence: ${sequence.join("-")}`}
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
