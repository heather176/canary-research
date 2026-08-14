import { cn } from "@/lib/utils";
import { scoreLabel } from "@/data/studies";

type Props = {
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
};

export function ScoreBadge({ score, size = "md", showLabel = true, className }: Props) {
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const tone =
    clamped >= 85
      ? "fresh"
      : clamped >= 70
        ? "canary"
        : clamped >= 55
          ? "caution"
          : "dim";

  const ring =
    tone === "fresh"
      ? "stroke-fresh"
      : tone === "canary"
        ? "stroke-canary-deep"
        : tone === "caution"
          ? "stroke-caution"
          : "stroke-dim";

  const text =
    tone === "fresh"
      ? "text-fresh"
      : tone === "canary"
        ? "text-ink"
        : tone === "caution"
          ? "text-caution"
          : "text-dim";

  const dim = size === "sm" ? 48 : size === "lg" ? 88 : 64;
  const stroke = size === "sm" ? 5 : size === "lg" ? 7 : 6;
  const r = (dim - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;
  const font = size === "sm" ? "text-sm" : size === "lg" ? "text-2xl" : "text-lg";

  return (
    <div className={cn("inline-flex flex-col items-center gap-1", className)}>
      <div
        className="relative grid place-items-center"
        style={{ width: dim, height: dim }}
        aria-label={`Research score ${clamped} out of 100`}
      >
        <svg width={dim} height={dim} className="-rotate-90">
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={r}
            fill="none"
            className="stroke-border"
            strokeWidth={stroke}
          />
          <circle
            cx={dim / 2}
            cy={dim / 2}
            r={r}
            fill="none"
            className={ring}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
          />
        </svg>
        <span className={cn("absolute font-display font-medium tabular-nums", font, text)}>
          {clamped}
        </span>
      </div>
      {showLabel && (
        <span className={cn("font-display text-[0.65rem] font-medium tracking-wide uppercase", text)}>
          {scoreLabel(clamped)}
        </span>
      )}
    </div>
  );
}
