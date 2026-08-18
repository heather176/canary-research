export type Badge =
  | "High quality"
  | "Needs replication"
  | "Preliminary"
  | "Community reviewed"
  | "Observational"
  | "Longitudinal";

export type CriterionKey =
  | "model"
  | "controls"
  | "sample"
  | "transparency"
  | "conflicts"
  | "reproducibility"
  | "measurement"
  | "generalizability";

export type Criterion = {
  key: CriterionKey;
  label: string;
  /** 0–10 dimension score */
  score: number;
  /** true = this dimension hurts the overall rating */
  isDetracting: boolean;
  /** Required when isDetracting; always preferred */
  rationale: string;
};

export type Study = {
  id: string;
  title: string;
  summary: string;
  field: string;
  year: number;
  score: number;
  reviewCount: number;
  badges: Badge[];
  source: string;
  publishedAt: string;
  topicIds: string[];
  criteria: Criterion[];
  methodsNote?: string;
  /** Short claim chip for card thumbnail */
  claim?: string;
};

export type NewsItem = {
  id: string;
  title: string;
  blurb: string;
  date: string;
  tag: string;
  /** One-line claim shown in the news thumbnail */
  claim?: string;
};

export type Review = {
  id: string;
  studyId: string;
  author: string;
  score: number;
  body: string;
  date: string;
  /** Optional structured detractors called out by reviewer */
  detractors?: { criterion: CriterionKey | string; rationale: string }[];
};

export const CRITERION_LABELS: Record<CriterionKey, string> = {
  model: "Model / design",
  controls: "Controls & confounds",
  sample: "Sample & power",
  transparency: "Transparency",
  conflicts: "Conflicts of interest",
  reproducibility: "Reproducibility",
  measurement: "Measurement validity",
  generalizability: "Generalizability",
};

export const studies: Study[] = [
  {
    id: "pfas-household-exposure-2024",
    title: "Household dust pathways and PFAS body burden in rural cohorts",
    summary:
      "Observational multi-site sampling linking indoor dust markers with serum PFAS levels. Methods are transparent; sample size modest; replication recommended before policy claims.",
    field: "Environmental health",
    year: 2024,
    score: 78,
    reviewCount: 24,
    badges: ["Observational", "Needs replication", "Community reviewed"],
    source: "Independent synthesis",
    publishedAt: "2024-11-12",
    topicIds: ["pfas", "water-air"],
    claim: "Dust ↔ serum link · n modest",
    methodsNote: "Cross-sectional environmental sampling + self-reported household factors.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 7,
        isDetracting: false,
        rationale:
          "Clear exposure–outcome pathway stated; observational design is appropriate for first-pass mapping.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "Limited control for occupational exposure and diet. No matched control households outside the study counties, so residual confounding remains plausible.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 5,
        isDetracting: true,
        rationale:
          "n is modest for multi-site claims. Rural sites dominate; underpowered for subgroup effects by age or well type.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 9,
        isDetracting: false,
        rationale: "Sampling protocol, lab LODs, and exclusion rules are published in full.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 8,
        isDetracting: false,
        rationale: "Funding disclosed; no commercial lab product promotion in the write-up.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 6,
        isDetracting: true,
        rationale:
          "Raw dust assay tables are summarized, not fully deposited. Independent labs would need author contact to re-run the same extraction method.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 8,
        isDetracting: false,
        rationale: "Serum PFAS panel uses established LC-MS methods with blanks and spikes.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Findings apply best to similar foothill rural housing stock; urban multi-unit housing not sampled.",
      },
    ],
  },
  {
    id: "long-covid-fatigue-markers-2025",
    title: "Fatigue trajectories after viral illness: open longitudinal notes",
    summary:
      "Curated longitudinal notes on post-viral fatigue patterns. Explicitly non-diagnostic. Useful as a research map, not a clinical guideline.",
    field: "Post-viral research",
    year: 2025,
    score: 84,
    reviewCount: 41,
    badges: ["Longitudinal", "High quality", "Community reviewed"],
    source: "Canary Research library",
    publishedAt: "2025-06-03",
    topicIds: ["post-viral", "fatigue"],
    claim: "8-week fatigue arcs · non-diagnostic",
    methodsNote: "Longitudinal citizen-reported fatigue scales + optional wearable steps (opt-in).",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 8,
        isDetracting: false,
        rationale:
          "Prospective note structure with fixed check-in windows reduces recall bias vs one-off surveys.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 6,
        isDetracting: true,
        rationale:
          "No concurrent non-post-viral control arm. Sleep and mood are logged but not fully adjusted in the public summary.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 7,
        isDetracting: false,
        rationale:
          "Adequate for trajectory clustering; still convenience-sampled from engaged contributors.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 9,
        isDetracting: false,
        rationale: "Codebook and non-diagnostic framing are explicit in the methods note.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 9,
        isDetracting: false,
        rationale: "No product sponsorship; open contribution model.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 8,
        isDetracting: false,
        rationale: "Anonymized aggregate series and scoring rules are reusable by other groups.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 7,
        isDetracting: false,
        rationale:
          "Uses validated fatigue item sets where possible; wearables optional and labeled as noisy.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 6,
        isDetracting: true,
        rationale:
          "Contributors skew digitally engaged; under-represents people without continuous internet access.",
      },
    ],
  },
  {
    id: "air-quality-wildfire-2023",
    title: "Wildfire smoke days and community symptom logs",
    summary:
      "Community-reported symptom logs correlated with regional AQI spikes. Strength: real-world signal. Limitation: self-report bias and incomplete confounders.",
    field: "Air quality",
    year: 2023,
    score: 71,
    reviewCount: 18,
    badges: ["Observational", "Preliminary", "Community reviewed"],
    source: "Community archive",
    publishedAt: "2023-09-20",
    topicIds: ["water-air", "wildfire"],
    claim: "Smoke days ↔ self-report signal",
    methodsNote: "Daily symptom check-ins matched to regional AQI APIs.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: false,
        rationale:
          "Simple time-series alignment of AQI and self-logs; appropriate for signal detection.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 4,
        isDetracting: true,
        rationale:
          "Indoor filtration, time outdoors, and baseline respiratory conditions are incompletely captured. No sham-exposure control days beyond regional AQI.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 5,
        isDetracting: true,
        rationale:
          "Volunteer fire-season cohort; missing days common; underpowered for rare severe events.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 8,
        isDetracting: false,
        rationale: "AQI source and symptom dictionary published.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 9,
        isDetracting: false,
        rationale: "Community archive with no air-purifier sponsorship.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 7,
        isDetracting: false,
        rationale: "Replication possible with public AQI feeds + same check-in form.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 5,
        isDetracting: true,
        rationale:
          "Self-reported symptoms without objective spirometry. Recall windows of >24h degrade accuracy.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 6,
        isDetracting: false,
        rationale: "Useful for Western US wildfire seasons; not tuned for industrial PM sources.",
      },
    ],
  },
  {
    id: "water-testing-access-2025",
    title: "Private well testing access gaps in foothill counties",
    summary:
      "Maps testing availability and turnaround times for private wells. Focused on access equity rather than clinical outcomes.",
    field: "Water & infrastructure",
    year: 2025,
    score: 88,
    reviewCount: 12,
    badges: ["High quality", "Community reviewed"],
    source: "Regional survey",
    publishedAt: "2025-12-01",
    topicIds: ["water-air", "pfas"],
    claim: "Lab access gaps · not health claims",
    methodsNote: "Structured survey of labs, counties, and household testing history.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale:
          "Access-mapping design matches the research question; no overclaim into health outcomes.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale:
          "Compares lab density and price bands; rural isolation treated as a primary dimension.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 8,
        isDetracting: false,
        rationale: "Broad county coverage; household history n is still growing.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 9,
        isDetracting: false,
        rationale: "Instrument and aggregation rules published.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 8,
        isDetracting: false,
        rationale: "No preferred-vendor ranking; labs listed alphabetically in appendix.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 9,
        isDetracting: false,
        rationale: "Survey can be re-run annually with the same instrument.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 8,
        isDetracting: false,
        rationale: "Price and turnaround are objective when sourced from lab quotes.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 7,
        isDetracting: false,
        rationale: "Region-specific map; method travels to other states.",
      },
    ],
  },
  {
    id: "chemical-sensitivity-methods-2022",
    title: "Methods note: chemical sensitivity without overclaim",
    summary:
      "Language and observation protocols for self-reported chemical sensitivity research. Emphasizes confounds and non-diagnostic framing.",
    field: "Methods",
    year: 2022,
    score: 91,
    reviewCount: 33,
    badges: ["High quality", "Community reviewed"],
    source: "Canary methods desk",
    publishedAt: "2022-04-18",
    topicIds: ["methods", "chemical-sensitivity"],
    claim: "Language guide · no diagnosis",
    methodsNote: "Protocol + language guide for observation studies.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale: "Methods paper; design is the product.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale: "Confound logging required in the protocol template.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 9,
        isDetracting: false,
        rationale: "Not a sample study.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 10,
        isDetracting: false,
        rationale: "Full protocol published.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 9,
        isDetracting: false,
        rationale: "No commercial attachment.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 10,
        isDetracting: false,
        rationale: "Checklists copy-ready.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 8,
        isDetracting: false,
        rationale: "Observation is explicitly not diagnosis.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 9,
        isDetracting: false,
        rationale: "Applies across topic communities.",
      },
    ],
  },
  {
    id: "bpc-157-preclinical-tissue-2023",
    title: "BPC-157 preclinical tissue-repair literature: signal vs. translation gap",
    summary:
      "Observational map of published BPC-157 reports on tendon, ligament, and gut tissue repair. Directional signals recur across animal models, but controlled human evidence is essentially absent and grey-market material identity is unverified. Non-clinical; not dosing guidance.",
    field: "Peptide literature",
    year: 2023,
    score: 58,
    reviewCount: 9,
    badges: ["Observational", "Needs replication", "Preliminary"],
    source: "Independent synthesis",
    publishedAt: "2023-10-05",
    topicIds: ["bpc-157", "peptides"],
    claim: "Preclinical signal · human gap",
    methodsNote:
      "Observational literature map — not clinical, not dosing guidance, no sourcing. Aggregates published and preprint reports; grey-market material identity/purity is unverified and treated as a measurement limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: false,
        rationale:
          "A tissue-repair pathway is plausibly stated and animal designs suit first-pass mechanism mapping, but the design cannot support human efficacy claims.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "Many primary reports are small with variable or absent blinding, and positive-result publication bias is likely across the grey literature.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 4,
        isDetracting: true,
        rationale:
          "Evidence rests on small animal cohorts. No adequately powered human samples exist, so subgroup or dose-response power is not assessable.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 6,
        isDetracting: false,
        rationale:
          "Some protocols and assays are reported, but raw data deposition and full exclusion rules are inconsistent across sources.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: false,
        rationale:
          "Academic sources disclose funding; secondary write-ups circulating in the grey-market space often do not, so disclosure is mixed.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 5,
        isDetracting: true,
        rationale:
          "Protocols and reported compound characterization vary between labs, and independent replications from deposited materials are scarce.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market BPC-157 has unknown identity, purity, and contamination status. Without independent characterization, it is unclear the studied substance is the labeled compound — a direct construct-validity problem.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 3,
        isDetracting: true,
        rationale:
          "Findings come from rodent models and specific compound lots; extrapolation to humans, or to variable grey-market lots, is not supported.",
      },
    ],
  },
  {
    id: "bpc-157-grey-market-identity-2024",
    title: "Identity and purity of grey-market BPC-157 as a measurement limitation",
    summary:
      "Measurement-focused note on why unregulated ‘research-chemical’ BPC-157 undercuts observational claims: unverified identity, purity, and contamination. Grey-market prevalence is the reason to scrutinize the evidence, not an endorsement of use.",
    field: "Peptide literature",
    year: 2024,
    score: 47,
    reviewCount: 6,
    badges: ["Observational", "Preliminary"],
    source: "Canary methods desk",
    publishedAt: "2024-05-19",
    topicIds: ["bpc-157", "methods", "peptides"],
    claim: "Identity/purity unverified",
    methodsNote:
      "Measurement-focused synthesis — non-clinical. Contains no sourcing, dosing, reconstitution, or vendor information; discusses identity/purity only as an evidence-quality issue.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: false,
        rationale:
          "Framed as an evidence-quality analysis rather than an efficacy study, which is the appropriate design for the question asked.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "Cross-source comparison cannot control for undocumented differences between grey-market lots and handling conditions.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 5,
        isDetracting: true,
        rationale:
          "Draws on a limited, non-random set of publicly available characterization reports; not a systematic market sample.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 8,
        isDetracting: false,
        rationale:
          "The note publishes its inclusion logic and states its non-clinical scope explicitly.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 8,
        isDetracting: false,
        rationale: "No commercial attachment; no vendor or product is named or ranked.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 6,
        isDetracting: false,
        rationale:
          "The appraisal approach is reusable, though the underlying grey-market inputs are not stable over time.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 2,
        isDetracting: true,
        rationale:
          "The core finding: without independent identity and purity verification, any downstream observation may be measuring an unknown or contaminated substance rather than BPC-157.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 3,
        isDetracting: true,
        rationale:
          "Because grey-market lots vary batch to batch, conclusions about one sample do not transfer to other material of the same label.",
      },
    ],
  },
  {
    id: "tb-500-preclinical-repair-2023",
    title: "TB-500 tissue-repair claims rest on preclinical and veterinary sources",
    summary:
      "Observational map of TB-500 (a synthetic thymosin β4 fragment) reports on tissue repair and recovery, drawn largely from animal and veterinary literature. Human evidence is minimal and grey-market material identity is unverified. Non-clinical.",
    field: "Peptide literature",
    year: 2023,
    score: 50,
    reviewCount: 7,
    badges: ["Observational", "Needs replication", "Preliminary"],
    source: "Independent synthesis",
    publishedAt: "2023-07-14",
    topicIds: ["tb-500", "peptides"],
    claim: "Preclinical/vet signal · human gap",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Grey-market material identity, purity, and vehicle are unverified and treated as measurement and reproducibility limits.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 5,
        isDetracting: true,
        rationale:
          "Mechanistic claims are inferred from thymosin β4 biology and animal models; the circulating fragment's effects are not established in humans by controlled designs.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "Primary reports are small animal studies with variable blinding; co-interventions and recovery confounds are rarely controlled.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 4,
        isDetracting: true,
        rationale:
          "Evidence rests on small animal cohorts; there are no adequately powered human samples.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 5,
        isDetracting: true,
        rationale:
          "Compound characterization and assay details are often incomplete in the secondary sources that circulate in the grey-market space.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Some circulating write-ups are vendor-adjacent with undisclosed commercial interest; disclosure is inconsistent.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 4,
        isDetracting: true,
        rationale:
          "Peptide sequence and lot are not deposited, and unregistered grey-market material prevents independent labs from re-running the work.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market TB-500 identity and purity are unverified; it is unclear the studied substance matches the labeled fragment.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 3,
        isDetracting: true,
        rationale:
          "Animal and veterinary results, tied to specific lots, do not transfer to human populations.",
      },
    ],
  },
  {
    id: "ghk-cu-topical-invitro-2022",
    title: "GHK-Cu skin and repair signals are strongest topically and in vitro",
    summary:
      "Map of GHK-Cu (copper tripeptide) literature, most credible in topical/cosmetic and in vitro settings. Observational and non-clinical; systemic grey-market use is unsupported and injectable material identity is unverified.",
    field: "Peptide literature",
    year: 2022,
    score: 61,
    reviewCount: 11,
    badges: ["Observational", "Community reviewed", "Preliminary"],
    source: "Independent synthesis",
    publishedAt: "2022-09-08",
    topicIds: ["ghk-cu", "peptides"],
    claim: "Topical/in vitro signal",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Distinguishes topical/in vitro evidence from unsupported systemic grey-market use; injectable material identity/purity is treated as a measurement limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 7,
        isDetracting: false,
        rationale:
          "Plausible mechanisms exist for topical wound/skin models, and in vitro designs are appropriate for the cosmetic-science questions asked.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 6,
        isDetracting: true,
        rationale:
          "Cosmetic studies vary in controls, and systemic-use claims lack controlled human data entirely.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 6,
        isDetracting: true,
        rationale:
          "Samples are small and few controlled trials address systemic outcomes.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 7,
        isDetracting: false,
        rationale:
          "Cosmetic-science literature frequently reports formulations, assays, and endpoints.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Portions of the evidence are industry- or cosmetic-brand-sponsored; disclosure is mixed.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 6,
        isDetracting: true,
        rationale:
          "Topical results are broadly reproducible, but grey-market injectable lots are neither deposited nor independently verified.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market GHK-Cu identity, purity, and copper-complex stability are unverified, so the construct is uncertain for systemic use.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Topical and in vitro findings do not generalize to systemic use in humans.",
      },
    ],
  },
  {
    id: "ipamorelin-gh-secretagogue-2021",
    title: "Ipamorelin: mechanism is characterized, outcome evidence is thin",
    summary:
      "Literature map for Ipamorelin, a selective growth-hormone secretagogue. Mechanistic and short-term pharmacokinetic data exist, but controlled outcome evidence is limited and grey-market material identity is unverified. Non-clinical.",
    field: "Peptide literature",
    year: 2021,
    score: 55,
    reviewCount: 8,
    badges: ["Observational", "Needs replication"],
    source: "Independent synthesis",
    publishedAt: "2021-11-30",
    topicIds: ["ipamorelin", "peptides"],
    claim: "Mechanism > outcomes",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Grey-market material identity/purity is unverified and treated as a measurement limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 7,
        isDetracting: false,
        rationale:
          "The selective GH-secretagogue mechanism is reasonably characterized in early pharmacology.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 6,
        isDetracting: true,
        rationale:
          "Controlled human outcome studies are scarce; short pharmacokinetic studies dominate the record.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 5,
        isDetracting: true,
        rationale:
          "Samples are small and long-term data are limited.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 6,
        isDetracting: true,
        rationale:
          "Pharmacology is described in primary sources, but grey-market products lack characterization.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Secondary sources circulating with the compound are frequently vendor-adjacent; disclosure is inconsistent.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 5,
        isDetracting: true,
        rationale:
          "Sequence and lot for grey-market material are not deposited, blocking independent replication.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market Ipamorelin identity and purity are unverified against the labeled peptide.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Short-term and mechanistic results do not establish population-level outcomes.",
      },
    ],
  },
  {
    id: "cjc-1295-dac-distinction-2022",
    title: "CJC-1295 with and without DAC: distinct molecules, shared uncertainty",
    summary:
      "Map treating CJC-1295 with DAC (long-acting) and without DAC (mod GRF 1-29) as distinct in methods, since their half-lives differ. Controlled outcome data are sparse and grey-market identity — including DAC status — is unverified. Non-clinical.",
    field: "Peptide literature",
    year: 2022,
    score: 50,
    reviewCount: 6,
    badges: ["Observational", "Needs replication", "Preliminary"],
    source: "Independent synthesis",
    publishedAt: "2022-03-22",
    topicIds: ["cjc-1295", "peptides"],
    claim: "DAC vs no-DAC · sparse outcomes",
    methodsNote:
      "Non-clinical literature map. Treats CJC-1295 with DAC and without DAC (mod GRF 1-29) as distinct molecules with different half-lives; no dosing or sourcing. Grey-market identity, purity, and DAC status are unverified.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: true,
        rationale:
          "The GHRH-analog mechanism is plausible, but DAC versus non-DAC changes kinetics, so a single pooled claim is not well specified.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "There is minimal controlled human outcome data; most reports are uncontrolled.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 4,
        isDetracting: true,
        rationale:
          "Evidence draws on small early-phase samples with no powered outcome cohorts.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market products rarely specify DAC status or provide compound characterization.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Vendor-adjacent sources are common and disclosure is inconsistent.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 4,
        isDetracting: true,
        rationale:
          "Material is unregistered; sequence, lot, and DAC status are not deposited for independent verification.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market identity/purity plus DAC-status ambiguity mean the studied substance may not match the label.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 4,
        isDetracting: true,
        rationale:
          "Early kinetic observations do not transfer to outcomes or to broader populations.",
      },
    ],
  },
  {
    id: "pt-141-bremelanotide-evidence-2023",
    title: "PT-141 / bremelanotide: approved-drug evidence vs. grey-market material",
    summary:
      "Map distinguishing regulated bremelanotide clinical evidence from unverified grey-market PT-141. The regulated pathway has controlled trials; grey-market material identity and purity are unverified. Observational and non-clinical.",
    field: "Peptide literature",
    year: 2023,
    score: 63,
    reviewCount: 12,
    badges: ["Observational", "Community reviewed"],
    source: "Independent synthesis",
    publishedAt: "2023-04-11",
    topicIds: ["pt-141", "peptides"],
    claim: "Approved-drug ≠ grey-market",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Separates the regulated approved-drug evidence base from unverified grey-market material, whose identity/purity is treated as a measurement limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 8,
        isDetracting: false,
        rationale:
          "The melanocortin-agonist mechanism is well characterized and controlled approved-drug trials exist for the regulated product.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 7,
        isDetracting: false,
        rationale:
          "Regulated trials used randomized controls; the grey-market context, by contrast, has none.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 6,
        isDetracting: true,
        rationale:
          "Approved-indication trials are bounded, and there is no population data for grey-market material.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 7,
        isDetracting: false,
        rationale:
          "The regulated evidence is published and auditable; grey-market supply is not.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Grey-market write-ups are often vendor-affiliated with mixed disclosure.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market lots are unregistered and undeposited, so independent verification is not possible.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market PT-141 identity and purity are unverified against the approved molecule.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Approved-indication evidence does not generalize to unsanctioned grey-market use.",
      },
    ],
  },
  {
    id: "semax-neuro-literature-2021",
    title: "Semax neuro/cognitive literature: replication and access gaps",
    summary:
      "Map of Semax research, concentrated in Russian-language sources with limited independent Western replication. Observational and non-clinical; grey-market identity and purity are unverified.",
    field: "Peptide literature",
    year: 2021,
    score: 51,
    reviewCount: 7,
    badges: ["Observational", "Needs replication", "Preliminary"],
    source: "Independent synthesis",
    publishedAt: "2021-05-27",
    topicIds: ["semax", "peptides"],
    claim: "Limited independent replication",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Much primary work is untranslated; grey-market identity/purity is treated as a measurement and reproducibility limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: true,
        rationale:
          "Proposed neurotrophic mechanisms are reasonable but not independently established outside the originating literature.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 5,
        isDetracting: true,
        rationale:
          "Many studies are small with variable controls and blinding.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 5,
        isDetracting: true,
        rationale:
          "Samples are small and independent cohorts are limited.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 4,
        isDetracting: true,
        rationale:
          "Primary data and protocols are often inaccessible or untranslated, limiting external appraisal.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Disclosure is inconsistent across the available sources.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 4,
        isDetracting: true,
        rationale:
          "Independent replications are few and grey-market lots are undeposited.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market Semax identity and purity are unverified against the labeled peptide.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 4,
        isDetracting: true,
        rationale:
          "Narrow study contexts do not transfer to general populations.",
      },
    ],
  },
  {
    id: "semaglutide-approved-vs-greymarket-2024",
    title: "Semaglutide: strong approved-drug evidence, grey-market identity risk",
    summary:
      "Map separating robust peer-reviewed evidence for approved semaglutide from unverified grey-market/compounded material. The regulated evidence base is strong; grey-market supply carries identity, purity, and concentration risk. Observational and non-clinical — not dosing guidance.",
    field: "Peptide literature",
    year: 2024,
    score: 66,
    reviewCount: 19,
    badges: ["High quality", "Community reviewed", "Observational"],
    source: "Independent synthesis",
    publishedAt: "2024-02-15",
    topicIds: ["semaglutide", "peptides"],
    claim: "Approved evidence strong · grey-market risk",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Distinguishes the approved drug's peer-reviewed evidence from unverified grey-market/compounded material, whose identity, purity, and concentration are treated as measurement and reproducibility limits.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale:
          "Mechanism and the approved-drug trial design are well established in the peer-reviewed record.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale:
          "Large randomized controlled trials underpin the approved indication.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 8,
        isDetracting: false,
        rationale:
          "Approved-drug trials are well powered with sizeable populations.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 8,
        isDetracting: false,
        rationale:
          "The regulated evidence is published and auditable.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Much secondary grey-market content is vendor- or affiliate-driven; disclosure is mixed.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market and compounded lots are unregistered and not deposited for independent verification.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market/compounded semaglutide identity, purity, and concentration are unverified — the material may not match the labeled molecule.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Approved-drug trial results do not transfer to unverified grey-market material or to off-trial use.",
      },
    ],
  },
  {
    id: "tirzepatide-approved-vs-greymarket-2024",
    title: "Tirzepatide: robust trials for the approved drug, unverified grey-market copies",
    summary:
      "Map distinguishing the approved dual GIP/GLP-1 agonist's peer-reviewed evidence from grey-market/compounded versions of unknown identity and purity. Observational and non-clinical.",
    field: "Peptide literature",
    year: 2024,
    score: 65,
    reviewCount: 16,
    badges: ["High quality", "Community reviewed", "Observational"],
    source: "Independent synthesis",
    publishedAt: "2024-06-09",
    topicIds: ["tirzepatide", "peptides"],
    claim: "Approved trials ≠ grey-market copies",
    methodsNote:
      "Observational literature map — non-clinical, no dosing or sourcing. Separates the approved dual-agonist's peer-reviewed evidence from unverified grey-market/compounded copies, whose identity/purity is treated as a measurement and reproducibility limit.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale:
          "The dual-agonist mechanism and trial design are well characterized in peer-reviewed work.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale:
          "Large randomized controlled trials support the approved indication.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 8,
        isDetracting: false,
        rationale:
          "Approved-drug trials are adequately powered.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 8,
        isDetracting: false,
        rationale:
          "The regulated evidence base is published and auditable.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 6,
        isDetracting: true,
        rationale:
          "Grey-market secondary content is frequently vendor-affiliated; disclosure is mixed.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 5,
        isDetracting: true,
        rationale:
          "Grey-market and compounded lots are unregistered and undeposited, blocking independent verification.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 4,
        isDetracting: true,
        rationale:
          "Grey-market tirzepatide identity, purity, and concentration are unverified against the approved molecule.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 5,
        isDetracting: true,
        rationale:
          "Approved-trial evidence does not transfer to unverified grey-market material.",
      },
    ],
  },
  {
    id: "melanotan-ii-safety-signals-2023",
    title: "Melanotan II: grey-market prevalence and published adverse-signal reports",
    summary:
      "Map of Melanotan II literature — an unapproved melanocortin agonist widely circulated grey-market. Case reports and observational sources note adverse signals; material identity and purity are unverified. Non-clinical; not safety or dosing guidance.",
    field: "Peptide literature",
    year: 2023,
    score: 44,
    reviewCount: 9,
    badges: ["Observational", "Preliminary"],
    source: "Canary methods desk",
    publishedAt: "2023-08-30",
    topicIds: ["melanotan-ii", "peptides"],
    claim: "Unapproved · adverse-signal reports",
    methodsNote:
      "Non-clinical literature map. Summarizes published case reports and observational sources; contains no sourcing, dosing, or protocols. Grey-market prevalence is framed as a reason for scrutiny, not endorsement.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 5,
        isDetracting: true,
        rationale:
          "The mechanism is known, but there is no controlled outcome framework for the grey-market use pattern.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 4,
        isDetracting: true,
        rationale:
          "The evidence is largely uncontrolled case reports without confound adjustment.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 4,
        isDetracting: true,
        rationale:
          "Sources are small, non-random case series.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 6,
        isDetracting: true,
        rationale:
          "Case reports vary in detail, and the grey-market material involved is typically undocumented.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 7,
        isDetracting: false,
        rationale:
          "Independent case reports and poison-center sources are typically non-commercial.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 4,
        isDetracting: true,
        rationale:
          "Material is unregistered with no deposited lots, so reports cannot be independently reconciled.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 3,
        isDetracting: true,
        rationale:
          "Grey-market Melanotan II identity, purity, and contamination are unverified.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 4,
        isDetracting: true,
        rationale:
          "Case reports do not establish population-level estimates.",
      },
    ],
  },
];

export const news: NewsItem[] = [
  {
    id: "n1",
    title: "New batch of community reviews on water testing access",
    blurb: "Twelve independent reviews added; aggregate score moved from 86 → 88.",
    date: "2026-08-08",
    tag: "Reviews",
    claim: "Score 86 → 88 after 12 reviews",
  },
  {
    id: "n2",
    title: "How we score research (v0.3) — detractors need rationales",
    blurb:
      "Every weak criterion (model, controls, sample, etc.) must include a written rationale. No silent deductions.",
    date: "2026-08-10",
    tag: "Methods",
    claim: "No silent score deductions",
  },
  {
    id: "n3",
    title: "Knowledge marketplace preview: contributions & lived notes",
    blurb:
      "Citizen science tracks, topic communities, and contribution bounties — non-clinical framing.",
    date: "2026-08-10",
    tag: "Marketplace",
    claim: "Open calls · non-clinical",
  },
  {
    id: "n4",
    title: "Call for observational notes: wildfire season 2026",
    blurb: "Submit structured community notes; moderated before publication.",
    date: "2026-07-22",
    tag: "Call for notes",
    claim: "Smoke-season check-ins open",
  },
];

export const seedReviews: Review[] = [
  {
    id: "r1",
    studyId: "long-covid-fatigue-markers-2025",
    author: "M. Rivera",
    score: 86,
    body: "Clear methods section and honest limits. The longitudinal framing is useful without overstating certainty.",
    date: "2026-07-11",
    detractors: [
      {
        criterion: "controls",
        rationale: "Would score higher with a concurrent non-post-viral comparison group.",
      },
    ],
  },
  {
    id: "r2",
    studyId: "pfas-household-exposure-2024",
    author: "A. Chen",
    score: 74,
    body: "Transparent protocol, but controls and sample size pull the score down for good reasons.",
    date: "2026-06-02",
    detractors: [
      {
        criterion: "sample",
        rationale: "Rural-only sampling limits claims beyond foothill housing stock.",
      },
    ],
  },
  {
    id: "r3",
    studyId: "bpc-157-preclinical-tissue-2023",
    author: "J. Okafor",
    score: 55,
    body: "The preclinical directional signal is real, but the review is honest that it stays in animal models. The biggest limiter isn't enthusiasm — it's that grey-market material identity is unverified, so we don't actually know what was studied.",
    date: "2026-08-13",
    detractors: [
      {
        criterion: "measurement",
        rationale:
          "No independent identity/purity verification of the compound used in the cited work.",
      },
      {
        criterion: "generalizability",
        rationale: "Rodent-to-human translation is unsupported by the current record.",
      },
    ],
  },
];

export function getStudy(id: string): Study | undefined {
  return studies.find((s) => s.id === id);
}

export function scoreLabel(score: number): string {
  if (score >= 85) return "Strong";
  if (score >= 70) return "Solid";
  if (score >= 55) return "Mixed";
  return "Weak signal";
}
