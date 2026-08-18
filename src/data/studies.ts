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
