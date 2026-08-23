/**
 * Amino-acid residue typing for the peptide "motif" view.
 *
 * Each residue is mapped to a physio-chemical CLASS. Every class has its own
 * motif (a shape + color), so a sequence reads as a chain of typed shapes with
 * the one-letter code beside each — rather than a flat string of letters.
 * Non-standard residues used in the library (Aib, Nle, 2-Nal, D-Phe, …) are
 * handled too.
 */

export type ResidueClassId =
  | "nonpolar"
  | "aromatic"
  | "polar"
  | "acidic"
  | "basic"
  | "glycine"
  | "proline"
  | "other";

export type ResidueShape =
  | "circle"
  | "hexagon"
  | "square"
  | "triangle-down"
  | "triangle-up"
  | "pentagon"
  | "dot"
  | "diamond";

export type ResidueClass = {
  id: ResidueClassId;
  label: string;
  shape: ResidueShape;
  /** Soft fill + accent stroke + readable text, as hex (used directly in SVG). */
  fill: string;
  stroke: string;
  text: string;
};

export const RESIDUE_CLASSES: Record<ResidueClassId, ResidueClass> = {
  nonpolar: {
    id: "nonpolar",
    label: "Nonpolar / hydrophobic",
    shape: "circle",
    fill: "#f3e4c9",
    stroke: "#c98a2e",
    text: "#875516",
  },
  aromatic: {
    id: "aromatic",
    label: "Aromatic (ring)",
    shape: "hexagon",
    fill: "#ece3f7",
    stroke: "#7a4fb0",
    text: "#553285",
  },
  polar: {
    id: "polar",
    label: "Polar / uncharged",
    shape: "square",
    fill: "#d9efee",
    stroke: "#1f8a86",
    text: "#155f5c",
  },
  acidic: {
    id: "acidic",
    label: "Acidic (−)",
    shape: "triangle-down",
    fill: "#f7e0e0",
    stroke: "#c14b4b",
    text: "#933636",
  },
  basic: {
    id: "basic",
    label: "Basic (+)",
    shape: "triangle-up",
    fill: "#e1e8f6",
    stroke: "#3b60b0",
    text: "#2a4787",
  },
  glycine: {
    id: "glycine",
    label: "Glycine (flexible hinge)",
    shape: "dot",
    fill: "#e9eaee",
    stroke: "#6b7280",
    text: "#454b54",
  },
  proline: {
    id: "proline",
    label: "Proline (rigid kink)",
    shape: "pentagon",
    fill: "#e0efe6",
    stroke: "#2f7d4a",
    text: "#215638",
  },
  other: {
    id: "other",
    label: "Modified / other",
    shape: "diamond",
    fill: "#eceef1",
    stroke: "#74757f",
    text: "#4b4c55",
  },
};

/** One-letter code → class. */
const ONE_LETTER_CLASS: Record<string, ResidueClassId> = {
  A: "nonpolar", V: "nonpolar", L: "nonpolar", I: "nonpolar", M: "nonpolar",
  F: "aromatic", W: "aromatic", Y: "aromatic",
  S: "polar", T: "polar", N: "polar", Q: "polar", C: "polar",
  D: "acidic", E: "acidic",
  K: "basic", R: "basic", H: "basic",
  G: "glycine",
  P: "proline",
};

const AA_NAMES: Record<string, string> = {
  A: "Alanine", R: "Arginine", N: "Asparagine", D: "Aspartate", C: "Cysteine",
  E: "Glutamate", Q: "Glutamine", G: "Glycine", H: "Histidine", I: "Isoleucine",
  L: "Leucine", K: "Lysine", M: "Methionine", F: "Phenylalanine", P: "Proline",
  S: "Serine", T: "Threonine", W: "Tryptophan", Y: "Tyrosine", V: "Valine",
};

/** Three-letter (Title-case) → one-letter. */
const THREE_LETTER: Record<string, string> = {
  Ala: "A", Arg: "R", Asn: "N", Asp: "D", Cys: "C", Glu: "E", Gln: "Q",
  Gly: "G", His: "H", Ile: "I", Leu: "L", Lys: "K", Met: "M", Phe: "F",
  Pro: "P", Ser: "S", Thr: "T", Trp: "W", Tyr: "Y", Val: "V",
};

/** Non-standard residues used in the library. */
const SPECIAL: Record<string, { code: string; cls: ResidueClassId; title: string }> = {
  Aib: { code: "Aib", cls: "nonpolar", title: "α-Aminoisobutyric acid (non-natural)" },
  Nle: { code: "Nle", cls: "nonpolar", title: "Norleucine (non-natural)" },
  "Ac-Nle": { code: "Ac-Nle", cls: "nonpolar", title: "N-acetyl-norleucine" },
  "2-Nal": { code: "2Nal", cls: "aromatic", title: "2-Naphthylalanine (non-natural)" },
  "D-Phe": { code: "ᴅF", cls: "aromatic", title: "D-Phenylalanine" },
  "D-Ala": { code: "ᴅA", cls: "nonpolar", title: "D-Alanine" },
};

export type ResidueInfo = {
  /** Original token from the sequence. */
  token: string;
  /** Short label shown beside the motif (one-letter code where available). */
  code: string;
  cls: ResidueClass;
  title: string;
};

/** Resolve a sequence token to its class + display code + full name. */
export function residueInfo(token: string): ResidueInfo {
  const t = token.trim();
  const special = SPECIAL[t];
  if (special) {
    return { token: t, code: special.code, cls: RESIDUE_CLASSES[special.cls], title: special.title };
  }
  if (t.length === 1 && ONE_LETTER_CLASS[t]) {
    return {
      token: t,
      code: t,
      cls: RESIDUE_CLASSES[ONE_LETTER_CLASS[t]],
      title: AA_NAMES[t] ?? t,
    };
  }
  const letter = THREE_LETTER[t];
  if (letter) {
    return {
      token: t,
      code: letter,
      cls: RESIDUE_CLASSES[ONE_LETTER_CLASS[letter]],
      title: AA_NAMES[letter] ?? t,
    };
  }
  return { token: t, code: t, cls: RESIDUE_CLASSES.other, title: t };
}

/** Distinct classes present in a sequence, in canonical order (for a legend). */
export function classesInSequence(sequence: string[]): ResidueClass[] {
  const order: ResidueClassId[] = [
    "nonpolar",
    "aromatic",
    "polar",
    "acidic",
    "basic",
    "glycine",
    "proline",
    "other",
  ];
  const present = new Set(sequence.map((tok) => residueInfo(tok).cls.id));
  return order.filter((id) => present.has(id)).map((id) => RESIDUE_CLASSES[id]);
}
