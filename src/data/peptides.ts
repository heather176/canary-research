/**
 * Phase 1 peptide hubs — biography + named papers only.
 *
 * Seed order (BPC-157, TB-500, GHK-Cu) is inventory order, not an efficacy
 * ranking. No compound scores, community census, or desk synthesis wearing
 * study IDs. A paper is listed only when title, authors, and DOI are named.
 */

export type PeptideCategoryId = "regenerative" | "copper";

export type PeptideCategory = {
  id: PeptideCategoryId;
  label: string;
  blurb: string;
};

export const PEPTIDE_CATEGORIES: Record<PeptideCategoryId, PeptideCategory> = {
  regenerative: {
    id: "regenerative",
    label: "Tissue-repair fragment",
    blurb: "Synthetic fragments studied in animal or cell models of connective tissue.",
  },
  copper: {
    id: "copper",
    label: "Copper-binding tripeptide",
    blurb: "Gly-His-Lys isolated from plasma; later studied as a copper(II) complex.",
  },
};

export type NamedPaper = {
  doi: string;
  pmid?: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  /** What objects, models, and endpoints the paper actually used. */
  whatWasStudied: string;
  /** What that paper reported — not a Canary verdict. */
  whatPaperReported: string;
  /** Questions the paper did not address. */
  whatItDidNotStudy: string;
  /** Design, translation, and identity limits of that paper. */
  limits: string;
};

export type Peptide = {
  /** Matches the Topic id / slug in community.ts. */
  id: string;
  name: string;
  /** Short name used in sentences. */
  shortName: string;
  category: PeptideCategoryId;
  sequence: string[];
  sequenceNote?: string;
  fragmentOf: string;
  discoveredBy: string;
  story: string;
  pubmedTerm: string;
  /** Why grey-market circulation is a tracking reason, not an endorsement. */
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
    sequenceNote: "15-residue sequence commonly given as Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val (GEPPPGKPADDAGLV).",
    fragmentOf: "a 15-residue fragment described from a gastric-juice protein the originating group called Body Protection Compound (BPC)",
    discoveredBy: "characterized by Sikirić and colleagues (Zagreb) in gastric-protection research",
    story:
      "Sikirić and colleagues described a stable 15-residue fragment of a gastric-juice protein. The named papers below used that pentadecapeptide in rat tendon or rat-tendon cell models. Those papers are listed individually; this hub does not collapse them into a compound score.",
    pubmedTerm: "BPC-157 OR BPC 157",
    prevalenceNote:
      "BPC-157 is widely discussed and sold in unregulated research-chemical channels. That circulation is why Canary keeps an observational map — so literature and (later) consented accounts can be read in one place. Prevalence is not evidence of benefit, identity, or purity, and it is not a recommendation to obtain or use the compound.",
    papers: [
      {
        doi: "10.1016/S0736-0266(03)00110-4",
        pmid: "14554208",
        title:
          "Gastric pentadecapeptide BPC 157 accelerates healing of transected rat Achilles tendon and in vitro stimulates tendocytes growth",
        authors:
          "Staresinic M, Sebecic B, Patrlj L, Jadrijevic S, Suknaic S, Perovic D, Aralica G, Zarkovic N, Borovic S, Srdjak M, Hajdarevic K, Kopljar M, Batelja L, Boban-Blagaic A, Turcic I, Anic T, Seiwerth S, Sikiric P",
        year: 2003,
        journal: "Journal of Orthopaedic Research",
        whatWasStudied:
          "Rats with a surgically transected right Achilles tendon (defect 5 mm proximal to the calcaneal insertion). BPC 157 dissolved in saline, or saline alone, was given intraperitoneally once daily. The authors recorded Achilles functional index, load-to-failure and related biomechanics, and macroscopic/microscopic appearance on days 1, 4, 7, 10, and 14. A paired in-vitro assay looked at cultured tendocytes exposed to 4-hydroxynonenal (HNE).",
        whatPaperReported:
          "The authors reported higher Achilles functional index values, higher load-to-failure (and related modulus measures), and histologic/macroscopic differences they interpreted as more complete recovery versus saline. In culture, they reported that BPC 157 did not by itself increase tendocyte growth, but opposed HNE’s growth-inhibiting effect under the conditions they used.",
        whatItDidNotStudy:
          "Human tendon injury, other tendons, oral or topical use in people, or any grey-market vial. The paper is not a randomized clinical trial and does not identify circulating research-chemical lots.",
        limits:
          "Single-species surgical model from the originating laboratory network. Functional and histologic scores in rats do not establish human outcomes. The authors’ closing suggestion of future Achilles tendon therapy is a statement of interest, not a finding this hub adopts. Material used in the experiment is not the same object as an uncharacterized product sold under the same name.",
      },
      {
        doi: "10.1152/japplphysiol.00945.2010",
        pmid: "21030672",
        title:
          "The promoting effect of pentadecapeptide BPC 157 on tendon healing involves tendon outgrowth, cell survival, and cell migration",
        authors: "Chang CH, Tsai WC, Lin MS, Hsu YH, Pang JH",
        year: 2011,
        journal: "Journal of Applied Physiology",
        whatWasStudied:
          "Explant outgrowth and cultured fibroblasts from rat Achilles tendon. Endpoints included explant outgrowth with or without BPC 157, MTT proliferation, survival under hydrogen-peroxide stress, transwell migration, cell spreading, F-actin staining, and Western blots for FAK and paxillin.",
        whatPaperReported:
          "The authors reported faster explant outgrowth, no direct increase in MTT proliferation, higher survival under H₂O₂, dose-dependent increases in migration and spreading, induced F-actin, and dose-dependent increases in FAK and paxillin phosphorylation without changing total protein amounts. They interpreted the migration/survival findings as likely involving the FAK–paxillin pathway.",
        whatItDidNotStudy:
          "Intact human tendons, clinical function, dosing in people, or identity/purity of grey-market products. Despite the title’s reference to tendon healing, the assays here are explant and cell-culture readouts.",
        limits:
          "Rat cells and explants in culture. Title language about “promoting… tendon healing” is an interpretation that extends beyond the measured endpoints. Findings do not transfer to uncharacterized material or to human injury.",
      },
    ],
  },
  {
    id: "tb-500",
    name: "TB-500",
    shortName: "TB-500",
    category: "regenerative",
    sequence: ["L", "K", "K", "T", "E", "T", "Q"],
    sequenceNote:
      "LKKTETQ is the actin-binding motif of the 43-residue peptide thymosin β4. Grey-market “TB-500” is sold as a synthetic piece built around that motif — not as the full sequenced protein.",
    fragmentOf: "the actin-binding region of thymosin β4 (a 43-residue peptide)",
    discoveredBy: "thymosin β4 sequenced from calf thymus by Low, Hu, and Goldstein (1981)",
    story:
      "Thymosin β4 is a 43-residue peptide first sequenced from calf thymus. Later papers (named below) tested the full peptide and a seven-residue actin-binding motif (LKKTETQ) in mouse skin wounds and angiogenic assays. “TB-500” is a marketplace name for a synthetic fragment around that motif. The named papers are about the laboratory peptides they used — not about an uncharacterized product lot.",
    pubmedTerm: "TB-500 OR \"thymosin beta 4\" OR \"thymosin β4\"",
    prevalenceNote:
      "TB-500 is a common grey-market label for a thymosin β4 fragment. Circulation under that name is why this hub exists. It is not evidence that a given vial contains LKKTETQ, full-length thymosin β4, or either one in known purity — and it is not an endorsement of purchase or use.",
    papers: [
      {
        doi: "10.1073/pnas.78.2.1162",
        pmid: "6262773",
        title:
          "Complete amino acid sequence of bovine thymosin beta 4: a thymic hormone that induces terminal deoxynucleotidyl transferase activity in thymocyte populations",
        authors: "Low TL, Hu SK, Goldstein AL",
        year: 1981,
        journal: "Proceedings of the National Academy of Sciences of the USA",
        whatWasStudied:
          "The complete amino-acid sequence of bovine thymosin β4, and the peptide’s effect on terminal deoxynucleotidyl transferase (TdT) activity in thymocyte populations.",
        whatPaperReported:
          "The authors reported the full sequence of the 43-residue peptide and that it induced TdT activity in the thymocyte assays they used.",
        whatItDidNotStudy:
          "Wound repair, angiogenesis, human clinical use, or any product later marketed as TB-500. This is a characterization paper for the parent peptide.",
        limits:
          "Biochemical and thymocyte-assay work from 1981. Sequence identity of bovine thymosin β4 does not identify grey-market vials sold decades later under a fragment trade name.",
      },
      {
        doi: "10.1046/j.1524-475x.2003.11105.x",
        pmid: "12581423",
        title:
          "Thymosin beta 4 and a synthetic peptide containing its actin-binding domain promote dermal wound repair in db/db diabetic mice and in aged mice",
        authors: "Philp D, Badamchian M, Scheremeta B, Nguyen M, Goldstein AL, Kleinman HK",
        year: 2003,
        journal: "Wound Repair and Regeneration",
        whatWasStudied:
          "Full-thickness dermal wounds in db/db diabetic mice and in 26-month-old (aged) mice, plus a note that thymosin β4 in PBS or a hydrogel had been active in normal rats. Endpoints included wound contracture, collagen deposition, and keratinocyte coverage. In aged mice the authors also tested a seven-amino-acid synthetic peptide, LKKTETQ, matching the actin-binding motif.",
        whatPaperReported:
          "In diabetic mice, the authors reported increased wound contracture and collagen deposition with thymosin β4 (PBS or hydrogel), with keratinocyte coverage already nearly complete in all diabetic animals by day 8. In aged mice they reported delayed baseline healing and that thymosin β4 was associated with increases in keratinocyte migration, contracture, and collagen deposition. They reported that LKKTETQ promoted repair in the aged animals comparable to the parent molecule in that model. The hydrogel formulation generally showed similar activity to PBS.",
        whatItDidNotStudy:
          "Humans, systemic injection of grey-market “TB-500,” or identity of commercial research-chemical lots. The paper’s last sentence suggests possible relevance to chronic human wounds; that is a suggestion, not a human result.",
        limits:
          "Mouse (and referenced rat) dermal wounds. The laboratory LKKTETQ peptide is not automatically the contents of a TB-500 vial. Authors’ language about possible human chronic-wound efficacy is outside what the experiment measured.",
      },
      {
        doi: "10.1096/fj.03-0121fje",
        pmid: "14500546",
        title: "The actin binding site on thymosin beta4 promotes angiogenesis",
        authors: "Philp D, Huff T, Gho YS, Hannappel E, Kleinman HK",
        year: 2003,
        journal: "The FASEB Journal",
        whatWasStudied:
          "Naturally occurring thymosin β4, proteolytic fragments, and synthetic peptides in human umbilical-vein endothelial-cell (HUVEC) migration/adhesion assays and chick aortic-arch vessel-sprouting assays. The authors also tested whether soluble actin blocked adhesion and sprouting.",
        whatPaperReported:
          "The authors reported that a seven-amino-acid actin-binding motif was required for angiogenic activity in these assays: thymosin β4 and the motif peptide showed near-identical activity at about 50 nM, peptides lacking any part of the motif were inactive, the motif blocked adhesion to thymosin β4, and 5–50 nM soluble actin inhibited adhesion and sprouting.",
        whatItDidNotStudy:
          "Human therapeutic angiogenesis, wound outcomes in people, or grey-market TB-500. Chick aortic rings and HUVEC dishes are not clinical endpoints.",
        limits:
          "In-vitro and ex-vivo angiogenic assays. Essential-site mapping in those assays does not identify a marketplace fragment or support a treatment claim.",
      },
    ],
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    shortName: "GHK-Cu",
    category: "copper",
    sequence: ["G", "H", "K"],
    sequenceNote: "Gly-His-Lys tripeptide; later papers study the copper(II) complex (GHK-Cu).",
    fragmentOf: "a copper-binding tripeptide (Gly-His-Lys) isolated from human plasma / described in collagen",
    discoveredBy: "isolated from human serum/plasma by Pickart and Thaler (1973)",
    story:
      "Pickart and Thaler isolated a serum tripeptide that affected liver cells in culture; the peptide was later identified as Gly-His-Lys and studied as a copper(II) complex. The named papers below are that isolation note, a fibroblast collagen-synthesis assay, and a rat wound-chamber metalloproteinase study. They are not a map of systemic grey-market use.",
    pubmedTerm: "GHK-Cu OR \"glycyl-histidyl-lysine\" copper OR \"glycyl-L-histidyl-L-lysine-Cu\"",
    prevalenceNote:
      "GHK-Cu appears in cosmetic and research-chemical listings. Those listings are why the compound is tracked here. Marketplace presence does not verify identity, copper-complex stability, or purity, and it is not a recommendation to buy or apply anything.",
    papers: [
      {
        doi: "10.1038/newbio243085a0",
        pmid: "4514471",
        title:
          "Tripeptide in human serum which prolongs survival of normal liver cells and stimulates growth in neoplastic liver",
        authors: "Pickart L, Thaler MM",
        year: 1973,
        journal: "Nature New Biology",
        whatWasStudied:
          "A low-molecular-weight peptide fraction from human serum, tested on cultured normal liver cells and neoplastic liver cells.",
        whatPaperReported:
          "The authors reported a serum tripeptide that prolonged survival of normal liver cells in their culture system and stimulated growth of neoplastic liver cells.",
        whatItDidNotStudy:
          "The copper(II) complex as later formulated, skin or wound endpoints, human clinical use, or grey-market injectables. This is an isolation / cell-culture note.",
        limits:
          "Early cell-culture work. Isolation of a serum factor is not a treatment study and does not characterize later commercial GHK-Cu preparations.",
      },
      {
        doi: "10.1016/0014-5793(88)80509-X",
        pmid: "3169264",
        title:
          "Stimulation of collagen synthesis in fibroblast cultures by the tripeptide-copper complex glycyl-L-histidyl-L-lysine-Cu2+",
        authors: "Maquart FX, Pickart L, Laurent M, Gillery P, Monboisse JC, Borel JP",
        year: 1988,
        journal: "FEBS Letters",
        whatWasStudied:
          "Collagen synthesis by fibroblasts in culture exposed to the tripeptide-copper complex glycyl-L-histidyl-L-lysine-Cu²⁺ (GHK-Cu). The authors also noted a GHK triplet in the α2(I) chain of type I collagen.",
        whatPaperReported:
          "The authors reported that stimulation of collagen synthesis began between 10⁻¹² and 10⁻¹¹ M, reached a maximum at 10⁻⁹ M, and was independent of a change in cell number. They suggested the tripeptide might be liberated by proteases at a wound and act locally — a hypothesis, not a clinical observation.",
        whatItDidNotStudy:
          "Human wounds, systemic use, cosmetic outcomes in people, or identity of later research-chemical lots.",
        limits:
          "Fibroblast cultures. Concentration–response in a dish is not a human outcome. The wound-site liberation remark is mechanistic speculation attached to the in-vitro result.",
      },
      {
        doi: "10.1046/j.1523-1747.1999.00606.x",
        pmid: "10383745",
        title:
          "Expression and activation of matrix metalloproteinases in wounds: modulation by the tripeptide-copper complex glycyl-L-histidyl-L-lysine-Cu2+",
        authors:
          "Siméon A, Monier F, Emonard H, Gillery P, Birembaut P, Hornebeck W, Maquart FX",
        year: 1999,
        journal: "Journal of Investigative Dermatology",
        whatWasStudied:
          "Wound chambers placed under the skin of Sprague–Dawley rats. Chambers received serial injections of glycyl-L-histidyl-L-lysine-Cu(II) or the same volume of saline. Wound fluid and newly deposited connective tissue were assayed for matrix metalloproteinase expression and activity (interstitial collagenase, MMP-9/gelatinase B, MMP-2/gelatinase A).",
        whatPaperReported:
          "The authors reported that interstitial collagenase activity in wound fluid rose over time and was not altered by GHK-Cu in this model. Pro-MMP-9 was strong early; in fluid it fell and was gone after day 18, while in treated wound tissue MMP-9 signal persisted to day 22. Pro-MMP-2 rose then fell; activated MMP-2 rose through about day 12 then declined. GHK-Cu injections increased pro-MMP-2 and activated MMP-2 at later days (18 and/or 22). They concluded that GHK-Cu can modulate MMP expression in this chamber model.",
        whatItDidNotStudy:
          "Human skin, cosmetic endpoints, systemic injection, or grey-market products. Chamber biochemistry in rats is not a clinical remodeling trial.",
        limits:
          "Rat subcutaneous wound chambers from one group. Modulation of gelatinases in that model does not establish benefit or harm in people and does not authenticate commercial GHK-Cu.",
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
