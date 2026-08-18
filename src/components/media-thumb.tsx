import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BookOpen,
  Droplets,
  FlaskConical,
  HeartPulse,
  Leaf,
  MessageSquareQuote,
  Newspaper,
  Scale,
  Store,
  Waves,
  Wind,
} from "lucide-react";
import { cn } from "@/lib/utils";

/** Soft thumbnail tile with field/topic icon + optional claim line. */
export function MediaThumb({
  icon: Icon,
  label,
  claim,
  tone = "canary",
  className,
  size = "md",
}: {
  icon: LucideIcon;
  label?: string;
  claim?: string;
  tone?: "canary" | "ink" | "fresh" | "warm";
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const tones = {
    canary: "bg-canary-soft text-ink",
    ink: "bg-surface-muted text-ink",
    fresh: "bg-fresh-soft text-fresh",
    warm: "bg-caution-soft text-caution",
  } as const;

  const sizes = {
    sm: "min-h-[4.5rem] w-[4.5rem]",
    md: "min-h-[5.5rem] w-full sm:w-[6.25rem]",
    lg: "min-h-[7rem] w-full sm:w-36",
  } as const;

  return (
    <div
      className={cn(
        "relative flex shrink-0 flex-col justify-between overflow-hidden rounded-[var(--radius)] p-3",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-surface/80 shadow-sm ring-1 ring-border/50">
          <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.65} />
        </span>
        {label ? (
          <span className="max-w-[5.5rem] text-right font-display text-[0.62rem] font-medium uppercase tracking-wide text-ink-soft/90">
            {label}
          </span>
        ) : null}
      </div>
      {claim ? (
        <p className="mt-2 line-clamp-3 font-display text-[0.78rem] font-medium leading-snug text-ink">
          {claim}
        </p>
      ) : null}
    </div>
  );
}

const fieldIcons: Record<string, LucideIcon> = {
  "Environmental health": Leaf,
  "Post-viral research": HeartPulse,
  "Air quality": Wind,
  "Water & infrastructure": Droplets,
  Methods: BookOpen,
  "Peptide literature": Atom,
  default: FlaskConical,
};

const fieldTones: Record<string, "canary" | "ink" | "fresh" | "warm"> = {
  "Environmental health": "fresh",
  "Post-viral research": "warm",
  "Air quality": "ink",
  "Water & infrastructure": "canary",
  Methods: "ink",
  "Peptide literature": "ink",
};

export function studyThumbMeta(field: string): {
  icon: LucideIcon;
  tone: "canary" | "ink" | "fresh" | "warm";
} {
  return {
    icon: fieldIcons[field] ?? fieldIcons.default,
    tone: fieldTones[field] ?? "canary",
  };
}

const newsIcons: Record<string, LucideIcon> = {
  Reviews: Scale,
  Methods: BookOpen,
  Marketplace: Store,
  "Call for notes": MessageSquareQuote,
  Community: Waves,
  default: Newspaper,
};

const newsTones: Record<string, "canary" | "ink" | "fresh" | "warm"> = {
  Reviews: "fresh",
  Methods: "ink",
  Marketplace: "canary",
  "Call for notes": "warm",
};

export function newsThumbMeta(tag: string): {
  icon: LucideIcon;
  tone: "canary" | "ink" | "fresh" | "warm";
} {
  return {
    icon: newsIcons[tag] ?? newsIcons.default,
    tone: newsTones[tag] ?? "canary",
  };
}

export function defaultStudyClaim(field: string, score: number): string {
  if (field.includes("Water")) return `Access map · score ${score}`;
  if (field.includes("Post-viral")) return `Trajectory notes · score ${score}`;
  if (field.includes("Air") || field.includes("Wildfire")) return `AQI-linked logs · score ${score}`;
  if (field.includes("Environmental") || field.includes("PFAS"))
    return `Exposure signal · score ${score}`;
  if (field.includes("Methods")) return `Methods note · score ${score}`;
  if (field.includes("Peptide")) return `Literature signal · score ${score}`;
  return `Research score ${score}`;
}
