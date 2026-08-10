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
};

export type NewsItem = {
  id: string;
  title: string;
  blurb: string;
  date: string;
  tag: string;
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
    methodsNote: "Cross-sectional environmental sampling + self-reported household factors.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 7,
        isDetracting: false,
        rationale: "Clear exposure–outcome pathway stated; observational design is appropriate for first-pass mapping.",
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
    methodsNote: "Longitudinal citizen-reported fatigue scales + optional wearable steps (opt-in).",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 8,
        isDetracting: false,
        rationale: "Prospective note structure with fixed check-in windows reduces recall bias vs one-off surveys.",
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
        rationale: "Adequate for trajectory clustering; still convenience-sampled from engaged contributors.",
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
        rationale: "Uses validated fatigue item sets where possible; wearables optional and labeled as noisy.",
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
    methodsNote: "Daily symptom check-ins matched to regional AQI APIs.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 6,
        isDetracting: false,
        rationale: "Simple time-series alignment of AQI and self-logs; appropriate for signal detection.",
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
        rationale: "Volunteer fire-season cohort; missing days common; underpowered for rare severe events.",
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
    methodsNote: "Structured survey of labs, counties, and household testing history.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale: "Access-mapping design matches the research question; no overclaim into health outcomes.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale: "Compares counties with documented lab density; costs normalized by panel type.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 8,
        isDetracting: false,
        rationale: "Broad county coverage for the target region.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 9,
        isDetracting: false,
        rationale: "Survey instrument and response rates published.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 8,
        isDetracting: false,
        rationale: "Labs listed without preferred-vendor ranking products for sale.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 9,
        isDetracting: false,
        rationale: "Instrument reusable annually for trend tracking.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 8,
        isDetracting: false,
        rationale: "Turnaround and price are objective lab-reported fields.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 7,
        isDetracting: false,
        rationale: "Region-specific by design; method travels well to other states.",
      },
    ],
  },
  {
    id: "chemical-sensitivity-methods-2022",
    title: "Methods note: documenting chemical sensitivity without overclaim",
    summary:
      "A methods-first note on careful language, observation protocols, and avoiding diagnostic framing in participatory research.",
    field: "Methods",
    year: 2022,
    score: 91,
    reviewCount: 33,
    badges: ["High quality", "Community reviewed"],
    source: "Canary methods series",
    publishedAt: "2022-04-15",
    topicIds: ["methods", "chemical-sensitivity"],
    methodsNote: "Protocol + language guide for participatory observation.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 9,
        isDetracting: false,
        rationale: "Methods paper; design is the product. Scope is clear.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 8,
        isDetracting: false,
        rationale: "Discusses confound logging (sleep, infection, stress) as required fields.",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 9,
        isDetracting: false,
        rationale: "Not a sample study; n/a handled correctly without fake statistics.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 10,
        isDetracting: false,
        rationale: "Full protocol language published for reuse.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 9,
        isDetracting: false,
        rationale: "No commercial product attachment.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 10,
        isDetracting: false,
        rationale: "Checklists and forms are copy-ready.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 8,
        isDetracting: false,
        rationale: "Emphasizes separating observation from diagnosis.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 9,
        isDetracting: false,
        rationale: "Language guide applies across conditions when kept non-clinical.",
      },
    ],
  },
  {
    id: "peptide-literature-map-2026",
    title: "Open literature map: peptide research signals vs marketing noise",
    summary:
      "Separates peer literature signals from commercial claims. Explicit disclaimer: not medical advice; observational research framing only.",
    field: "Literature mapping",
    year: 2026,
    score: 76,
    reviewCount: 9,
    badges: ["Preliminary", "Needs replication", "Observational"],
    source: "Research desk",
    publishedAt: "2026-03-18",
    topicIds: ["methods", "peptides"],
    methodsNote: "Structured literature tagging + claim-vs-evidence matrix.",
    criteria: [
      {
        key: "model",
        label: "Model / design",
        score: 7,
        isDetracting: false,
        rationale: "Evidence map is appropriate; not a meta-analysis and does not pretend to be one.",
      },
      {
        key: "controls",
        label: "Controls & confounds",
        score: 6,
        isDetracting: true,
        rationale:
          "Publication bias is discussed but not quantitatively adjusted (no trim-and-fill / ROB tools applied yet).",
      },
      {
        key: "sample",
        label: "Sample & power",
        score: 6,
        isDetracting: true,
        rationale: "English-language heavy corpus; preprint vs journal mix is uneven across compounds.",
      },
      {
        key: "transparency",
        label: "Transparency",
        score: 8,
        isDetracting: false,
        rationale: "Inclusion tags and claim labels are documented.",
      },
      {
        key: "conflicts",
        label: "Conflicts of interest",
        score: 7,
        isDetracting: false,
        rationale: "Commercial marketing sources are labeled as marketing, not evidence.",
      },
      {
        key: "reproducibility",
        label: "Reproducibility",
        score: 7,
        isDetracting: false,
        rationale: "Search strings listed; full export still incomplete.",
      },
      {
        key: "measurement",
        label: "Measurement validity",
        score: 6,
        isDetracting: true,
        rationale:
          "Claim classification is human-coded without dual-rater kappa reported in v1.",
      },
      {
        key: "generalizability",
        label: "Generalizability",
        score: 7,
        isDetracting: false,
        rationale: "Map is compound-specific; method generalizes to other hype-prone fields.",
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
  },
  {
    id: "n2",
    title: "How we score research (v0.3) — detractors need rationales",
    blurb:
      "Every weak criterion (model, controls, sample, etc.) must include a written rationale. No silent deductions.",
    date: "2026-08-10",
    tag: "Methods",
  },
  {
    id: "n3",
    title: "Knowledge marketplace preview: contributions & lived notes",
    blurb: "Citizen science tracks, topic communities, and contribution bounties — non-clinical framing.",
    date: "2026-08-10",
    tag: "Marketplace",
  },
  {
    id: "n4",
    title: "Call for observational notes: wildfire season 2026",
    blurb: "Submit structured community notes; moderated before publication.",
    date: "2026-07-22",
    tag: "Call for notes",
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
    body: "Strong environmental sampling detail. Would like a larger rural comparison group before citing widely.",
    date: "2026-06-28",
    detractors: [
      {
        criterion: "sample",
        rationale: "Underpowered for well-type subgroups; treat multi-site claims cautiously.",
      },
      {
        criterion: "controls",
        rationale: "Occupational exposure not fully blocked in the model.",
      },
    ],
  },
  {
    id: "r3",
    studyId: "chemical-sensitivity-methods-2022",
    author: "J. Okonkwo",
    score: 94,
    body: "Best language guide I have seen for non-clinical participatory work. Should be required reading for contributors.",
    date: "2026-05-02",
  },
];

export function getStudy(id: string) {
  return studies.find((s) => s.id === id);
}

export function scoreLabel(score: number) {
  if (score >= 85) return "Strong";
  if (score >= 70) return "Solid";
  if (score >= 55) return "Mixed";
  return "Weak signal";
}

export function detractingCriteria(study: Study) {
  return study.criteria.filter((c) => c.isDetracting || c.score <= 6);
}

export function averageCriterionScore(study: Study) {
  if (!study.criteria.length) return study.score;
  const avg = study.criteria.reduce((s, c) => s + c.score, 0) / study.criteria.length;
  return Math.round(avg * 10);
}
