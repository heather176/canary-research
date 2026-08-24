/**
 * Per-compound peptide profile data (observational, non-clinical).
 *
 * Keyed by the same slug as the peptide Topic (see community.ts). Holds the
 * structural/biographical facts about each compound — category, amino-acid
 * sequence, and a short discovery story — plus two non-formal signal indices
 * that sit ALONGSIDE the 0–100 research/tomato-meter score on the studies:
 *
 *   - preclinicalIndex: a 0–1000 "weight of pre-clinical evidence" index. It is
 *     deliberately on a larger scale so it reads as a big number and is never
 *     confused with the strict 0–100 research score.
 *   - communitySignal: a 0–100 PSEUDO-CLINICAL signal from user-provided
 *     observations. Explicitly provisional — NOT a formal research score, not a
 *     clinical outcome, not medical advice.
 *
 * No sourcing, dosing, or vendor data ever lives here.
 */

export type PeptideCategoryId =
  | "regenerative"
  | "copper"
  | "gh-secretagogue"
  | "incretin"
  | "melanocortin"
  | "neuropeptide";

export type PeptideCategory = {
  id: PeptideCategoryId;
  label: string;
  blurb: string;
};

export const PEPTIDE_CATEGORIES: Record<PeptideCategoryId, PeptideCategory> = {
  regenerative: {
    id: "regenerative",
    label: "Tissue-repair / regenerative",
    blurb: "Fragments studied for connective-tissue, gut, and wound repair — mostly preclinical.",
  },
  copper: {
    id: "copper",
    label: "Copper peptide",
    blurb: "Copper-binding tripeptides from plasma/collagen studied in skin and repair biology.",
  },
  "gh-secretagogue": {
    id: "gh-secretagogue",
    label: "GH secretagogue",
    blurb: "GHRH analogs and ghrelin-mimetics that prompt endogenous growth-hormone release.",
  },
  incretin: {
    id: "incretin",
    label: "Incretin (GLP-1 / GIP)",
    blurb: "Gut-hormone analogs; the approved drugs carry large trials, grey-market copies do not.",
  },
  melanocortin: {
    id: "melanocortin",
    label: "Melanocortin agonist",
    blurb: "α-MSH analogs acting on melanocortin receptors (pigment, arousal, appetite pathways).",
  },
  neuropeptide: {
    id: "neuropeptide",
    label: "Neuropeptide",
    blurb: "Short peptides derived from neural/hormone fragments studied for CNS endpoints.",
  },
};

export type Peptide = {
  /** Matches the peptide Topic id / slug in community.ts. */
  id: string;
  name: string;
  category: PeptideCategoryId;
  /**
   * Amino-acid sequence as residue tokens (one-letter where standard;
   * short tokens like "Aib", "Nle", "D-Phe" for non-standard residues).
   */
  sequence: string[];
  /** Residues not shown when the chain is long (e.g. 27 → "+27"). */
  sequenceMore?: number;
  /** Modifications / structural note shown under the sequence strip. */
  sequenceNote?: string;
  /** What larger protein/hormone this is a fragment or analog of. */
  fragmentOf: string;
  /** Who characterized/identified it. */
  discoveredBy: string;
  /** Short discovery / origin story. */
  story: string;
  /** Weight-of-pre-clinical-evidence index (0–1000). Reads as a large number. */
  preclinicalIndex: number;
  /** Provisional pseudo-clinical signal from user-provided observations (0–100). */
  communitySignal: number;
  /** Count of user-provided observations behind communitySignal. */
  communityReports: number;
};

export const PEPTIDES: Peptide[] = [
  {
    id: "bpc-157",
    name: "BPC-157",
    category: "regenerative",
    sequence: ["G", "E", "P", "P", "P", "G", "K", "P", "A", "D", "D", "A", "G", "L", "V"],
    sequenceNote: "15-residue partial sequence (Gly-Glu-Pro…Leu-Val).",
    fragmentOf: "a partial sequence of human gastric juice protein BPC (Body Protection Compound)",
    discoveredBy: "characterized by Sikirić and colleagues (Zagreb) from gastric-protection research",
    story:
      "Researchers studying a protective compound in gastric juice isolated a stable 15-residue fragment they called BPC-157. It became a workhorse of rodent connective-tissue and gut-repair studies — but essentially all of that evidence is preclinical.",
    preclinicalIndex: 615,
    communitySignal: 58,
    communityReports: 1240,
  },
  {
    id: "tb-500",
    name: "TB-500",
    category: "regenerative",
    sequence: ["L", "K", "K", "T", "E", "T", "Q"],
    sequenceNote: "Actin-binding motif (LKKTETQ) of the 43-residue Thymosin β4.",
    fragmentOf: "the actin-binding region of Thymosin β4, a 43-residue regeneration peptide",
    discoveredBy: "Thymosin β4 first isolated from calf thymus (Goldstein et al., 1980s)",
    story:
      "Thymosin β4 is a small protein that sequesters actin and helps cells migrate during wound repair. TB-500 is marketed as its 'active fragment' built around the LKKTETQ actin-binding motif — again, largely animal and veterinary data.",
    preclinicalIndex: 470,
    communitySignal: 49,
    communityReports: 640,
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    category: "copper",
    sequence: ["G", "H", "K"],
    sequenceNote: "Gly-His-Lys tripeptide chelated to copper(II).",
    fragmentOf: "a copper-binding tripeptide fragment (Gly-His-Lys) found in collagen and plasma",
    discoveredBy: "isolated from human plasma by Loren Pickart (1973)",
    story:
      "Pickart noticed a plasma fraction that made aged liver tissue behave 'younger', and traced it to the tripeptide GHK, which binds copper(II). It has since been studied mostly in topical and in-vitro skin biology, not systemic use.",
    preclinicalIndex: 540,
    communitySignal: 61,
    communityReports: 900,
  },
  {
    id: "ipamorelin",
    name: "Ipamorelin",
    category: "gh-secretagogue",
    sequence: ["Aib", "His", "2-Nal", "D-Phe", "Lys"],
    sequenceNote: "Synthetic pentapeptide with non-natural residues (not a natural fragment).",
    fragmentOf: "no natural parent — a designed ghrelin-mimetic growth-hormone secretagogue",
    discoveredBy: "developed at Novo Nordisk in the 1990s (Helle Birk Olsen and colleagues)",
    story:
      "Ipamorelin was engineered as a selective pentapeptide that prompts the pituitary to release growth hormone with little early effect on cortisol or prolactin. It is a lab-designed molecule, not a fragment of anything in the body.",
    preclinicalIndex: 300,
    communitySignal: 44,
    communityReports: 410,
  },
  {
    id: "cjc-1295",
    name: "CJC-1295",
    category: "gh-secretagogue",
    sequence: [
      "Y", "D-Ala", "D", "A", "I", "F", "T", "Q", "S", "Y", "R", "K", "V", "L", "A",
      "Q", "L", "S", "A", "R", "K", "L", "L", "Q", "D", "I", "L", "S", "R",
    ],
    sequenceNote: "Tetra-substituted GHRH(1-29); CJC-1295 adds a DAC albumin linker for a long half-life.",
    fragmentOf: "a substituted analog of GHRH(1-29) — the first 29 residues of growth-hormone-releasing hormone",
    discoveredBy: "GHRH characterized by Guillemin & Rivier (1982 Nobel work); DAC analog by ConjuChem",
    story:
      "GHRH's activity lives in its first 29 residues. CJC-1295 substitutes four of them for protease resistance; the 'with DAC' version adds a linker that binds albumin so it lasts days instead of minutes — which is why the methods note treats ±DAC as distinct.",
    preclinicalIndex: 280,
    communitySignal: 42,
    communityReports: 330,
  },
  {
    id: "pt-141",
    name: "PT-141 (bremelanotide)",
    category: "melanocortin",
    sequence: ["Ac-Nle", "Asp", "His", "D-Phe", "Arg", "Trp", "Lys"],
    sequenceNote: "Cyclic heptapeptide; C-terminal acid. The active metabolite of Melanotan II.",
    fragmentOf: "an analog of the melanocortin α-MSH; the active metabolite of Melanotan II",
    discoveredBy: "from University of Arizona melanocortin research (Hruby, Hadley) via Palatin",
    story:
      "While Melanotan II was being studied for tanning, testers reported an unexpected arousal effect. Researchers traced it to a metabolite, PT-141 (bremelanotide), which was later developed as a melanocortin-4 receptor agonist drug.",
    preclinicalIndex: 520,
    communitySignal: 55,
    communityReports: 720,
  },
  {
    id: "semax",
    name: "Semax",
    category: "neuropeptide",
    sequence: ["M", "E", "H", "F", "P", "G", "P"],
    sequenceNote: "ACTH(4-7) fragment (Met-Glu-His-Phe) extended with Pro-Gly-Pro for stability.",
    fragmentOf: "an analog of the ACTH(4-7) fragment of adrenocorticotropic hormone",
    discoveredBy: "developed in Russia at the Institute of Molecular Genetics (Ashmarin and colleagues)",
    story:
      "Semax takes a four-residue fragment of ACTH and caps it with Pro-Gly-Pro to resist breakdown. It has been studied mainly in Russian-language literature for neuroprotective and cognitive endpoints, with limited independent Western replication.",
    preclinicalIndex: 260,
    communitySignal: 47,
    communityReports: 380,
  },
  {
    id: "semaglutide",
    name: "Semaglutide",
    category: "incretin",
    sequence: [
      "H", "Aib", "E", "G", "T", "F", "T", "S", "D", "V", "S", "S", "Y", "L", "E", "G",
      "Q", "A", "A", "K", "E", "F", "I", "A", "W", "L", "V", "R", "G", "R", "G",
    ],
    sequenceNote: "Analog of GLP-1(7-37): Aib at position 2, a C18 di-acid chain on Lys20.",
    fragmentOf: "an analog of human GLP-1(7-37), the active fragment of the incretin hormone GLP-1",
    discoveredBy: "developed at Novo Nordisk (Lotte Bjerre Knudsen and team)",
    story:
      "Semaglutide is engineered from the gut hormone GLP-1: an Aib substitution blocks the DPP-4 enzyme and a fatty-acid chain lets it ride on albumin for about a week. The approved drug has large randomized trials — grey-market copies of the same sequence do not.",
    preclinicalIndex: 820,
    communitySignal: 66,
    communityReports: 2100,
  },
  {
    id: "tirzepatide",
    name: "Tirzepatide",
    category: "incretin",
    sequence: ["Y", "Aib", "E", "G", "T", "F", "T", "S", "D", "Y", "S", "I"],
    sequenceMore: 27,
    sequenceNote: "39-residue GIP-based dual GIP/GLP-1 agonist; Aib substitutions + a C20 di-acid chain.",
    fragmentOf: "a synthetic dual agonist built on the GIP hormone backbone (also engaging GLP-1)",
    discoveredBy: "developed by Eli Lilly",
    story:
      "Tirzepatide is a single 39-residue peptide engineered to switch on two gut-hormone receptors at once (GIP and GLP-1). Like semaglutide it uses an Aib substitution and a fatty-acid tail for weekly dosing, and it is backed by large randomized trials.",
    preclinicalIndex: 780,
    communitySignal: 65,
    communityReports: 1500,
  },
  {
    id: "melanotan-ii",
    name: "Melanotan II",
    category: "melanocortin",
    sequence: ["Ac-Nle", "Asp", "His", "D-Phe", "Arg", "Trp", "Lys"],
    sequenceNote: "Cyclic lactam (amide) α-MSH analog; superpotent, non-selective melanocortin agonist.",
    fragmentOf: "a cyclic lactam analog of the melanocortin α-MSH",
    discoveredBy: "synthesized at the University of Arizona (Victor Hruby, Mac Hadley), 1980s–90s",
    story:
      "Chasing a 'sunless tan', Arizona chemists cyclized an α-MSH analog into the superpotent Melanotan II. Its broad, non-selective activity — and the off-target effects that pointed toward PT-141 — are exactly why it is unapproved and scrutinized here.",
    preclinicalIndex: 350,
    communitySignal: 44,
    communityReports: 560,
  },
];

export function getPeptide(id: string): Peptide | undefined {
  return PEPTIDES.find((p) => p.id === id);
}

/** Highest research-relevant scale for the pre-clinical index (for bar widths). */
export const PRECLINICAL_INDEX_MAX = 1000;

/**
 * Literature-source metadata per peptide.
 *
 * The library summaries are syntheses of the public literature, so rather than
 * pin fragile per-article PMIDs we link to the LIVE PubMed search for each
 * compound — those results stay current. `lastParsedAt` is when the Canary desk
 * last reviewed that search; the cadence is weekly.
 */
export type PeptideSource = {
  /** Base PubMed query term for the compound. */
  pubmedTerm: string;
  /** ISO date the Canary desk last parsed this peptide's literature. */
  lastParsedAt: string;
};

/** Automated re-parse cadence, in days. */
export const PARSE_CADENCE_DAYS = 7;

export const PEPTIDE_SOURCES: Record<string, PeptideSource> = {
  "bpc-157": { pubmedTerm: "BPC-157", lastParsedAt: "2026-08-14" },
  "tb-500": { pubmedTerm: "TB-500 OR thymosin beta-4 fragment", lastParsedAt: "2026-08-14" },
  "ghk-cu": { pubmedTerm: "GHK-Cu OR glycyl-histidyl-lysine copper", lastParsedAt: "2026-08-14" },
  ipamorelin: { pubmedTerm: "Ipamorelin", lastParsedAt: "2026-08-14" },
  "cjc-1295": { pubmedTerm: "CJC-1295 OR modified GRF 1-29", lastParsedAt: "2026-08-14" },
  "pt-141": { pubmedTerm: "bremelanotide OR PT-141", lastParsedAt: "2026-08-14" },
  semax: { pubmedTerm: "Semax", lastParsedAt: "2026-08-14" },
  semaglutide: { pubmedTerm: "Semaglutide", lastParsedAt: "2026-08-16" },
  tirzepatide: { pubmedTerm: "Tirzepatide", lastParsedAt: "2026-08-16" },
  "melanotan-ii": { pubmedTerm: "Melanotan II", lastParsedAt: "2026-08-14" },
};

export function getPeptideSource(id: string): PeptideSource | undefined {
  return PEPTIDE_SOURCES[id];
}

/** Build a live PubMed search URL for a query term. */
export function pubmedUrl(term: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term)}`;
}

/** Curated live-search links (all results, reviews, clinical trials) for a term. */
export function pubmedLinks(term: string): { label: string; url: string }[] {
  return [
    { label: "All results", url: pubmedUrl(term) },
    { label: "Reviews", url: pubmedUrl(`(${term}) AND review[pt]`) },
    { label: "Clinical trials", url: pubmedUrl(`(${term}) AND clinical trial[pt]`) },
  ];
}
