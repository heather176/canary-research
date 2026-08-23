/**
 * Peptide product profiles — cited research + member reviews.
 * Papers: named DOI, title, authors only. No compound scores.
 */

export type PeptideCategoryId = "regenerative";

export type StudyTopic =
  | "wound"
  | "nerve"
  | "gut"
  | "vascular"
  | "safety"
  | "pk"
  | "review"
  | "translation";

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

export const STUDY_TOPIC_LABELS: Record<StudyTopic, string> = {
  wound: "Wound & tissue repair",
  nerve: "Nerve & spinal cord",
  gut: "Gut & inflammation",
  vascular: "Blood vessels & ischemia",
  safety: "Safety & toxicity",
  pk: "Pharmacokinetics",
  review: "Literature review",
  translation: "Drug development",
};

export type DiscoveryStep = {
  year: number;
  title: string;
  detail: string;
  doi?: string;
  pmid?: string;
};

export type ResearchSnapshot = {
  summary: string;
  whereWeAre: string;
  gaps: string[];
};

export type NamedPaper = {
  doi: string;
  pmid?: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  topic: StudyTopic;
  /** Highlight in the safety & side-effects panel */
  safetyRelevant?: boolean;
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
  discovery: DiscoveryStep[];
  research: ResearchSnapshot;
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
      "Isolated from gastric-juice research as a stable pentadecapeptide, then studied mainly in rat and dog models.",
    pubmedTerm: "BPC-157 OR BPC 157",
    prevalenceNote:
      "Widely sold in grey-market channels. We track it so literature and member reviews can be read together — not as an endorsement.",
    discovery: [
      {
        year: 1993,
        title: "Isolated from human gastric juice",
        detail:
          "Researchers in Zagreb described a ~40 kDa gastric protein (BPC) and characterized a 15-residue fragment (BPC 157) as the active piece — framing it as an endogenous organoprotective signal.",
        doi: "10.1016/0928-4257(93)90038-U",
        pmid: "8298609",
      },
      {
        year: 2003,
        title: "First tendon-repair animal model",
        detail:
          "Staresinic et al. tested the pentadecapeptide in transected rat Achilles tendons — early connective-tissue work that later grey-market interest often cites.",
        doi: "10.1016/S0736-0266(03)00110-4",
        pmid: "14554208",
      },
      {
        year: 2020,
        title: "Formal preclinical safety package",
        detail:
          "Xu et al. published regulated toxicology in mice, rats, rabbits, and dogs — the main peer-reviewed safety dataset cited before any human trial.",
        doi: "10.1016/j.yrtph.2020.104665",
        pmid: "32334036",
      },
    ],
    research: {
      summary:
        "Most published work is preclinical (mostly rats, some dogs). Studies cluster around wound healing, gut injury, spinal cord compression, and ischemia–reperfusion. A 2020 toxicology package reported no serious harm in animals at tested doses; a 2022 pharmacokinetics paper mapped absorption and clearance in rats and dogs. Human evidence remains thin: a Phase I trial (NCT02637284) was registered but results were not posted.",
      whereWeAre:
        "BPC-157 is not FDA-approved and is prohibited in sport (WADA). Animal data are extensive but do not establish human safety or efficacy. Grey-market vials are not the peptides used in laboratory papers. Member reviews on this page would sit alongside — not replace — that literature.",
      gaps: [
        "No published, peer-reviewed Phase I results in humans",
        "No large randomized trials for any indication",
        "Unknown long-term effects; tumour and angiogenesis questions remain open in reviews",
        "Product identity and purity in consumer channels are unverified",
      ],
    },
    papers: [
      {
        doi: "10.3748/wjg.v23.i48.8465",
        pmid: "29358856",
        title:
          "Stable gastric pentadecapeptide BPC 157 in the treatment of colitis and ischemia and reperfusion in rats: New insights",
        authors: "Duzel A, Vlainic J, Antunovic M, et al.",
        year: 2017,
        journal: "World Journal of Gastroenterology",
        topic: "gut",
        whatWasStudied:
          "Rat models of ischemic colitis with and without reperfusion; BPC 157 bath or systemic dosing; vessel presentation and oxidative-stress markers.",
        whatPaperReported:
          "Faster restoration of blood flow and collateral vessels; improved mucosal appearance versus controls in the models used.",
        whatItDidNotStudy:
          "Human inflammatory bowel disease, oral supplement use, or commercial product lots.",
        limits: "Rat colitis models only. Findings do not translate to human colitis treatment.",
      },
      {
        doi: "10.1186/s13018-019-1242-6",
        pmid: "31266512",
        title:
          "Stable gastric pentadecapeptide BPC 157 can improve the healing course of spinal cord injury and lead to functional recovery in rats",
        authors: "Perovic D, Kolenc D, Bilic V, et al.",
        year: 2019,
        journal: "Journal of Orthopaedic Surgery and Research",
        topic: "nerve",
        whatWasStudied:
          "Rat sacrocaudal spinal cord compression injury; single intraperitoneal BPC 157 dose; motor function and histology up to 360 days.",
        whatPaperReported:
          "Improved tail motor function, reduced autotomy, and histologic changes interpreted as improved recovery versus saline.",
        whatItDidNotStudy:
          "Human spinal cord injury, chronic dosing regimens used online, or uncharacterized vials.",
        limits: "Single compression model in rats. Functional scores in rodents are not clinical outcomes.",
      },
      {
        doi: "10.1016/j.yrtph.2020.104665",
        pmid: "32334036",
        title:
          "Preclinical safety evaluation of body protective compound-157, a potential drug for treating various wounds",
        authors: "Xu C, Sun L, Ren F, et al.",
        year: 2020,
        journal: "Regulatory Toxicology and Pharmacology",
        topic: "safety",
        safetyRelevant: true,
        whatWasStudied:
          "Single- and repeat-dose toxicology, local tolerance, anaphylaxis, genetic toxicity, and embryo-fetal studies in mice, rats, rabbits, and dogs.",
        whatPaperReported:
          "No test-related deaths or serious toxicity at doses studied; mild injection-site irritation; no genetic or embryo-fetal toxicity observed.",
        whatItDidNotStudy:
          "Human volunteers, chronic years-long use, or effects of impure grey-market products.",
        limits:
          "Preclinical species and regulated doses only. Absence of serious toxicity in animals is not proof of human safety.",
      },
      {
        doi: "10.3389/fphar.2021.627533",
        pmid: "34267654",
        title: "Stable Gastric Pentadecapeptide BPC 157 and Wound Healing",
        authors: "Seiwerth S, Milavic M, Vukojevic J, et al.",
        year: 2021,
        journal: "Frontiers in Pharmacology",
        topic: "review",
        whatWasStudied:
          "Narrative review of BPC 157 in skin wounds, burns, fistulas, and related vessel-clotting models (mostly rat data).",
        whatPaperReported:
          "Authors summarize broad wound-healing and cytoprotective claims across organ systems from preclinical literature.",
        whatItDidNotStudy:
          "Human wound trials, independent meta-analysis, or product-quality issues in commerce.",
        limits: "Review by investigators long affiliated with BPC 157 research — not an independent systematic review.",
      },
      {
        doi: "10.3389/fphar.2022.1026182",
        pmid: "36588717",
        title:
          "Pharmacokinetics, distribution, metabolism, and excretion of body-protective compound 157, a potential drug for treating various wounds, in rats and dogs",
        authors: "He L, Feng D, Guo H, et al.",
        year: 2022,
        journal: "Frontiers in Pharmacology",
        topic: "pk",
        whatWasStudied:
          "PK, tissue distribution, metabolism, and excretion of BPC 157 after dosing in Sprague–Dawley rats and beagle dogs.",
        whatPaperReported:
          "Described absorption, distribution, and elimination parameters to support investigational-drug development.",
        whatItDidNotStudy:
          "Human pharmacokinetics, oral supplement bioavailability, or depot injection products sold online.",
        limits: "Two animal species. PK in rats and dogs may not predict human exposure.",
      },
      {
        doi: "10.3748/wjg.v28.i1.23",
        pmid: "35125818",
        title:
          "Cytoprotective gastric pentadecapeptide BPC 157 resolves major vessel occlusion disturbances, ischemia-reperfusion injury following Pringle maneuver, and Budd-Chiari syndrome",
        authors: "Sikiric P, Skrtic A, Gojkovic S, et al.",
        year: 2022,
        journal: "World Journal of Gastroenterology",
        topic: "vascular",
        whatWasStudied:
          "Rat models of major vessel occlusion and ischemia–reperfusion (including Pringle maneuver and Budd-Chiari–type injury).",
        whatPaperReported:
          "BPC 157 therapy associated with resolution of vessel disturbances and reperfusion injury in the models tested.",
        whatItDidNotStudy:
          "Human liver surgery, clotting disorders in patients, or prophylactic use in healthy people.",
        limits: "Highly specialized rat vascular models. Clinical relevance is speculative.",
      },
      {
        doi: "10.3390/cimb44050130",
        pmid: "35678659",
        title:
          "Novel Therapeutic Effects in Rat Spinal Cord Injuries: Recovery of the Definitive and Early Spinal Cord Injury by the Administration of Pentadecapeptide BPC 157 Therapy",
        authors: "Perovic D, Milavic M, Dokuzovic S, et al.",
        year: 2022,
        journal: "Current Issues in Molecular Biology",
        topic: "nerve",
        whatWasStudied:
          "Early vs definitive spinal cord injury in rats; intraperitoneal and oral BPC 157; hematoma, edema, and gene expression in the first hours.",
        whatPaperReported:
          "Reduced acute hemorrhage and edema markers and improved long-term tail function in treated rats.",
        whatItDidNotStudy:
          "Human paralysis, combination stacks sold online, or dosing protocols from forums.",
        limits: "Follow-up to the 2019 spinal cord paper; still rat-only endpoints.",
      },
      {
        doi: "10.3390/ph18020185",
        pmid: "40005999",
        title:
          "Multifunctionality and Possible Medical Application of the BPC 157 Peptide—Literature and Patent Review",
        authors: "Józwiak M, Bauer M, Kamysz W, Kleczkowska P",
        year: 2025,
        journal: "Pharmaceuticals",
        topic: "review",
        safetyRelevant: true,
        whatWasStudied:
          "Literature and patent landscape; includes discussion of reported toxicity, injection-site pain, and absence of a defined lethal dose in cited animal work.",
        whatPaperReported:
          "Summarizes cytoprotective claims and notes limited adverse signals in published toxicology, while flagging pain/necrosis with certain injections and lack of human toxic dose data.",
        whatItDidNotStudy:
          "Independent verification of all cited trials; quality of grey-market products.",
        limits: "Review article — not new experimental data. Authors note research gaps and commercial availability.",
      },
      {
        doi: "10.1038/s41598-026-55449-1",
        pmid: "42204242",
        title:
          "Protective effects of BPC 157 in rats with experimentally induced lower extremity ischemia-reperfusion injury",
        authors: "Yıldırım AK, Demirtaş H, Özer A, Arslan M",
        year: 2026,
        journal: "Scientific Reports",
        topic: "vascular",
        whatWasStudied:
          "Rat hind-limb ischemia–reperfusion; oxidative stress, inflammation, and apoptosis markers with BPC 157 treatment.",
        whatPaperReported:
          "Reduced oxidative and inflammatory markers and apoptosis signals versus untreated I/R rats in this model.",
        whatItDidNotStudy:
          "Peripheral artery disease in humans, athlete use, or combination peptide protocols.",
        limits: "Recent single-lab rat I/R model. Very new; not independently replicated in other cohorts yet.",
      },
      {
        doi: "10.3390/pharmaceutics18050625",
        pmid: "42198317",
        title:
          "BPC-157 as an Investigational Peptide Therapeutic: Biopharmaceutical Challenges, Formulation Strategies, and Translational Development Barriers",
        authors: "Mateescu DM, Gavrilescu DM, Constantinescu FE, et al.",
        year: 2026,
        journal: "Pharmaceutics",
        topic: "translation",
        whatWasStudied:
          "Narrative review of formulation, stability, delivery, and regulatory barriers for BPC 157 as a drug candidate.",
        whatPaperReported:
          "Peptide is unstable in many formulations; translational path requires GMP synthesis, defined routes, and clinical validation — not DIY injection.",
        whatItDidNotStudy:
          "Efficacy claims; does not validate consumer products.",
        limits: "Drug-development perspective. Highlights why lab-grade and grey-market use diverge.",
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
