import type { ResidueClass } from "@/data/amino-acids";
import { classesInSequence, residueInfo } from "@/data/amino-acids";
import { cn } from "@/lib/utils";

/** A single typed-residue motif shape (color + shape encode the AA class). */
function ResidueShapeGlyph({ cls, size }: { cls: ResidueClass; size: number }) {
  const common = {
    fill: cls.fill,
    stroke: cls.stroke,
    strokeWidth: 1.8,
    strokeLinejoin: "round" as const,
  };
  let shape;
  switch (cls.shape) {
    case "hexagon":
      shape = <polygon points="12,2.6 20.4,7.3 20.4,16.7 12,21.4 3.6,16.7 3.6,7.3" {...common} />;
      break;
    case "square":
      shape = <rect x="3.4" y="3.4" width="17.2" height="17.2" rx="3.6" {...common} />;
      break;
    case "triangle-down":
      shape = <polygon points="2.8,5 21.2,5 12,21" {...common} />;
      break;
    case "triangle-up":
      shape = <polygon points="12,3 21.2,19 2.8,19" {...common} />;
      break;
    case "pentagon":
      shape = <polygon points="12,2.4 21,9 17.4,20.4 6.6,20.4 3,9" {...common} />;
      break;
    case "diamond":
      shape = <polygon points="12,2.6 21.4,12 12,21.4 2.6,12" {...common} />;
      break;
    case "dot":
      shape = <circle cx="12" cy="12" r="6.5" {...common} />;
      break;
    case "circle":
    default:
      shape = <circle cx="12" cy="12" r="9.4" {...common} />;
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="shrink-0"
      style={{ filter: "drop-shadow(0 1px 1px rgba(34,36,43,0.16))" }}
      aria-hidden
    >
      {shape}
      {/* small specular highlight → subtle 3D bead (kept faint for shape clarity) */}
      <ellipse cx="9" cy="8" rx="1.7" ry="1.1" fill="#ffffff" opacity="0.35" />
    </svg>
  );
}

function Bond({ w = 7 }: { w?: number }) {
  return (
    <span
      aria-hidden
      className="mx-0.5 inline-block h-[2px] shrink-0 rounded-full"
      style={{ width: w, background: "var(--color-border-strong)" }}
    />
  );
}

/**
 * Sequence rendered as a linked chain of typed residue motifs: each shape/color
 * encodes the amino-acid class, the one-letter code sits beside it, and thin
 * bonds link consecutive residues. Long chains fold into a "+N" chip.
 */
export function AminoAcidMotif({
  sequence,
  more = 0,
  max,
  size = "md",
  className,
}: {
  sequence: string[];
  more?: number;
  max?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const shown = typeof max === "number" ? sequence.slice(0, max) : sequence;
  const hidden = (typeof max === "number" ? sequence.length - shown.length : 0) + more;
  const glyph = size === "sm" ? 17 : 23;
  const letter = size === "sm" ? "text-[0.6rem]" : "text-[0.76rem]";
  const bondW = size === "sm" ? 6 : 8;

  return (
    <div
      className={cn("flex flex-wrap items-center gap-y-2", className)}
      role="img"
      aria-label={`Amino-acid sequence: ${sequence.join("-")}${more ? ` plus ${more} more residues` : ""}`}
    >
      {shown.map((token, i) => {
        const info = residueInfo(token);
        return (
          <span key={`${token}-${i}`} className="inline-flex items-center">
            {i > 0 && <Bond w={bondW} />}
            <span className="inline-flex items-center gap-1" title={`${info.title} (${info.cls.label})`}>
              <ResidueShapeGlyph cls={info.cls} size={glyph} />
              <span
                className={cn("font-mono font-semibold leading-none", letter)}
                style={{ color: info.cls.text }}
              >
                {info.code}
              </span>
            </span>
          </span>
        );
      })}
      {hidden > 0 && (
        <span className="inline-flex items-center">
          <Bond w={bondW} />
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-dashed border-border-strong px-1.5 font-mono font-medium leading-none text-muted",
              size === "sm" ? "h-[1.05rem] text-[0.6rem]" : "h-6 text-[0.72rem]",
            )}
          >
            +{hidden}
          </span>
        </span>
      )}
    </div>
  );
}

/** Small key mapping the motif shapes/colors to the residue classes present. */
export function AminoAcidLegend({
  sequence,
  className,
}: {
  sequence: string[];
  className?: string;
}) {
  const classes = classesInSequence(sequence);
  if (classes.length === 0) return null;
  return (
    <div className={cn("flex flex-wrap gap-x-3 gap-y-1.5", className)}>
      {classes.map((cls) => (
        <span key={cls.id} className="inline-flex items-center gap-1 text-[0.68rem] text-muted">
          <ResidueShapeGlyph cls={cls} size={16} />
          {cls.label}
        </span>
      ))}
    </div>
  );
}
