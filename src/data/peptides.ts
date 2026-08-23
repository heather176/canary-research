/**
 * Peptide product profiles — literature + room for consented member reviews.
 * One compound at launch. No compound scores or invented census.
 */

export type PeptideCategoryId = "regenerative";

export type PeptideCategory = {
  id: PeptideCategoryId;
  label: string;
  blurb: string;
};

export const PEPTIDE_CATEGORIES: Record<PeptideCategoryId, PeptideCategory> = {
  regenerative: {
    id: "regenerative",
    label: "Tissue-repair fragment",
    blurb: "Synthetic peptide fragment studied in animal connective-tissue models.",
  },
};

export type NamedPaper = {
  doi: string;
  pmid?: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  whatWasStudied: string;
  whatPaperReported: string;
  whatItDidNotStudy: string;
  limits: string;
};

export type Peptide = {
  id: string;
  name: string;
  shortName: string;
  category: PeptideCategoryId;
  sequence: string[];
  sequenceNote?: string;
  fragmentOf: string;
  discoveredBy: string;
  story: string;
  pubmedTerm: string;
  prevalenceNote: string;
  papers: NamedPaper[];
};

export const PEPTIDES: Peptide[] = [
  {
    id: "bpc-157",
    name: "BPC-157",
    shortName: "BPC-157",
    category: "regenerative",
    sequence: ["G", "E", "P", "P", "P", "G", "K", "P", "A", "D", "D", "A", "G", "L", "V"],
    sequenceNote: "15-residue sequence (GEPPPGKPADDAGLV).",
    fragmentOf: "a gastric-juice protein fragment (Body Protection Compound)",
    discoveredBy: "Sikirić and colleagues (Zagreb)",
    story:
      "A stable pentadecapeptide from gastric-juice research, later tested in rat tendon models. Listed papers are named sources only — not a product rating.",
    pubmedTerm: "BPC-157 OR BPC 157",
    prevalenceNote:
      "Widely sold in grey-market channels. We track it so literature and member reviews can be read together — not as an endorsement.",
    papers: [
      {
        doi: "10.1016/S0736-0266(03)00110-4",
        pmid: "14554208",
        title:
          "Gastric pentadecapeptide BPC 157 accelerates healing of transected rat Achilles tendon and in vitro stimulates tendocytes growth",
        authors:
          "Staresinic M, Sebecic B, Patrlj L, et al.",
        year: 2003,
        journal: "Journal of Orthopaedic Research",
        whatWasStudied:
          "Rats with transected Achilles tendons; daily intraperitoneal BPC 157 or saline; biomechanics and histology over 14 days.",
        whatPaperReported:
          "Higher functional index and load-to-failure versus saline in this rat model.",
        whatItDidNotStudy:
          "Human tendon injury, oral use, or identity of commercial vials.",
        limits:
          "Single-species surgical model. Rat results do not establish human outcomes.",
      },
    ],
  },
];

export function getPeptide(id: string): Peptide | undefined {
  return PEPTIDES.find((p) => p.id === id);
}

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi}`;
}

export function pubmedArticleUrl(pmid: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;
}

export function pubmedSearchUrl(term: string): string {
  return `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(term)}`;
}
