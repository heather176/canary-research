import type { ResidueClass } from "@/data/amino-acids";
import { classesInSequence, residueInfo } from "@/data/amino-acids";
import { cn } from "@/lib/utils";

/** A single typed-residue motif shape (color + shape encode the AA class). */
function ResidueShapeGlyph({ cls, size }: { cls: ResidueClass; size: number }) {
  const common = {
    fill: cls.fill,
    stroke: cls.stroke,
    strokeWidth: 1.6,
    strokeLinejoin: "round" as const,
  };
  let shape;
  switch (cls.shape) {
    case "hexagon":
      shape = <polygon points="12,3.5 19.5,7.75 19.5,16.25 12,20.5 4.5,16.25 4.5,7.75" {...common} />;
      break;
    case "square":
      shape = <rect x="4.5" y="4.5" width="15" height="15" rx="3.5" {...common} />;
      break;
    case "triangle-down":
      shape = <polygon points="4,6.5 20,6.5 12,19.5" {...common} />;
      break;
    case "triangle-up":
      shape = <polygon points="12,4.5 20,18.5 4,18.5" {...common} />;
      break;
    case "pentagon":
      shape = <polygon points="12,3.5 20,9.5 17,19.5 7,19.5 4,9.5" {...common} />;
      break;
    case "diamond":
      shape = <polygon points="12,3.5 20.5,12 12,20.5 3.5,12" {...common} />;
      break;
    case "dot":
      shape = <circle cx="12" cy="12" r="5.5" {...common} />;
      break;
    case "circle":
    default:
      shape = <circle cx="12" cy="12" r="8.5" {...common} />;
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="shrink-0"
      style={{ filter: "drop-shadow(0 1px 1px rgba(34,36,43,0.14))" }}
      aria-hidden
    >
      {shape}
      {/* specular highlight → subtle 3D bead */}
      <ellipse cx="9.2" cy="8.6" rx="2.3" ry="1.4" fill="#ffffff" opacity="0.5" />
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
  const glyph = size === "sm" ? 14 : 20;
  const letter = size === "sm" ? "text-[0.58rem]" : "text-[0.72rem]";
  const bondW = size === "sm" ? 5 : 7;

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
              "inline-flex items-center justify-center rounded-full border border-dashed border-border px-1.5 font-mono font-medium leading-none text-muted",
              size === "sm" ? "h-4 text-[0.58rem]" : "h-5 text-[0.7rem]",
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
        <span key={cls.id} className="inline-flex items-center gap-1 text-[0.65rem] text-muted">
          <ResidueShapeGlyph cls={cls} size={13} />
          {cls.label}
        </span>
      ))}
    </div>
  );
}
