/** Citizen-science / knowledge-marketplace data (observational, non-clinical). */

export type Topic = {
  id: string;
  name: string;
  blurb: string;
  members: number;
  openQuestions: number;
  notesLogged: number;
  color: "canary" | "ink" | "fresh";
  /**
   * Observational peptide hub (literature + consented accounts).
   * Census fields stay at zero until consented text exists — do not invent counts.
   */
  kind?: "peptide";
};

export type ExperienceNote = {
  id: string;
  topicId: string;
  author: string;
  date: string;
  /** What was observed — not a diagnosis */
  observation: string;
  context: string;
  /** Optional self-rated intensity 0–10 */
  intensity?: number;
  tags: string[];
};

export type Thread = {
  id: string;
  topicId: string;
  title: string;
  author: string;
  date: string;
  replies: number;
  excerpt: string;
  tags: string[];
};

export type Contribution = {
  id: string;
  title: string;
  kind: "data" | "review" | "protocol" | "replication" | "notes";
  topicId: string;
  reward: string;
  status: "open" | "in progress" | "filled";
  summary: string;
  skills: string[];
};

export type MemberProfile = {
  id: string;
  name: string;
  focus: string[];
  contributions: number;
  reviews: number;
  notes: number;
  bio: string;
};

export const topics: Topic[] = [
  {
    id: "pfas",
    name: "PFAS & forever chemicals",
    blurb: "Exposure mapping, testing access, household pathways — observational notes only.",
    members: 428,
    openQuestions: 36,
    notesLogged: 1902,
    color: "canary",
  },
  {
    id: "post-viral",
    name: "Post-viral trajectories",
    blurb: "Longitudinal fatigue and recovery notes with careful non-diagnostic language.",
    members: 612,
    openQuestions: 54,
    notesLogged: 3401,
    color: "fresh",
  },
  {
    id: "water-air",
    name: "Water & air quality",
    blurb: "Wells, AQI, wildfire smoke days, community sensors.",
    members: 291,
    openQuestions: 22,
    notesLogged: 1544,
    color: "ink",
  },
  {
    id: "wildfire",
    name: "Wildfire season logs",
    blurb: "Smoke-day check-ins and filtration experiments (self-reported).",
    members: 188,
    openQuestions: 14,
    notesLogged: 877,
    color: "canary",
  },
  {
    id: "chemical-sensitivity",
    name: "Chemical sensitivity notes",
    blurb: "Environment–response journals using methods that avoid overclaim.",
    members: 240,
    openQuestions: 19,
    notesLogged: 1102,
    color: "ink",
  },
  {
    id: "methods",
    name: "Citizen science methods",
    blurb: "Protocols, scoring, language guides, and reproducibility checklists.",
    members: 505,
    openQuestions: 28,
    notesLogged: 640,
    color: "fresh",
  },
  {
    id: "fatigue",
    name: "Fatigue observation",
    blurb: "Shared scales and pacing notes for research mapping — not treatment advice.",
    members: 377,
    openQuestions: 31,
    notesLogged: 2104,
    color: "canary",
  },
  {
    id: "peptides",
    name: "Peptide literature signals",
    blurb: "Separating peer signals from marketing noise in open literature maps.",
    members: 156,
    openQuestions: 12,
    notesLogged: 220,
    color: "ink",
  },
  {
    id: "bpc-157",
    name: "BPC-157",
    blurb:
      "Literature and consented-accounts map for BPC-157. Grey-market prevalence is why this compound is tracked — not an endorsement. Not a clinic, shop, or advice page.",
    members: 0,
    openQuestions: 0,
    notesLogged: 0,
    color: "ink",
    kind: "peptide",
  },
  {
    id: "tb-500",
    name: "TB-500",
    blurb:
      "Literature and consented-accounts map for TB-500 (a marketed name for a thymosin β4 fragment). Named papers are listed individually. Not a clinic, shop, or advice page.",
    members: 0,
    openQuestions: 0,
    notesLogged: 0,
    color: "ink",
    kind: "peptide",
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    blurb:
      "Literature and consented-accounts map for the copper-binding tripeptide GHK-Cu. Named papers are cell-culture or rat wound-chamber studies. Not a clinic, shop, or advice page.",
    members: 0,
    openQuestions: 0,
    notesLogged: 0,
    color: "ink",
    kind: "peptide",
  },
];

export const experienceNotes: ExperienceNote[] = [
  {
    id: "e1",
    topicId: "wildfire",
    author: "S. Hale",
    date: "2026-08-04",
    observation: "Sore throat and eye irritation logged on AQI 165 day; both eased after 36h indoors with MERV-13.",
    context: "Foothill county, window AC only, outdoor time ~20 min.",
    intensity: 6,
    tags: ["AQI", "filtration", "self-report"],
  },
  {
    id: "e2",
    topicId: "pfas",
    author: "R. Nguyen",
    date: "2026-07-19",
    observation: "Private well retest turnaround was 18 days for expanded PFAS panel; cost documented for access map.",
    context: "Rural parcel, no municipal hookup.",
    tags: ["well-testing", "access", "cost"],
  },
  {
    id: "e3",
    topicId: "post-viral",
    author: "Anonymous contributor",
    date: "2026-07-02",
    observation: "Weekly fatigue score 7→4 over 8 weeks with paced activity notes; infection timing recorded.",
    context: "Longitudinal personal log using Canary fatigue items.",
    intensity: 5,
    tags: ["fatigue", "longitudinal", "pacing"],
  },
  {
    id: "e4",
    topicId: "chemical-sensitivity",
    author: "L. Ortiz",
    date: "2026-06-15",
    observation: "New carpet install correlated with headache log for 9 days; outdoor air days scored lower.",
    context: "Home renovation; confound log includes sleep debt and pollen count.",
    intensity: 7,
    tags: ["indoor", "renovation", "confound-log"],
  },
];

export const threads: Thread[] = [
  {
    id: "t1",
    topicId: "pfas",
    title: "What fields should a well-test access survey always include?",
    author: "methods desk",
    date: "2026-08-07",
    replies: 18,
    excerpt: "Price, panel type, LOD, turnaround, shipping — what else before we freeze the instrument?",
    tags: ["survey", "methods"],
  },
  {
    id: "t2",
    topicId: "post-viral",
    title: "How do we label wearable gaps without implying clinical monitoring?",
    author: "A. Chen",
    date: "2026-08-05",
    replies: 12,
    excerpt: "Proposal: mark missing wearable days as missing data, never as ‘noncompliance’.",
    tags: ["language", "wearables"],
  },
  {
    id: "t3",
    topicId: "wildfire",
    title: "Replication call: 2025 smoke-day symptom protocol",
    author: "community archive",
    date: "2026-07-30",
    replies: 9,
    excerpt: "Looking for three regions to re-run the same check-in form during 2026 season.",
    tags: ["replication", "call"],
  },
  {
    id: "t4",
    topicId: "methods",
    title: "Detracting criteria must ship with rationale — templates?",
    author: "Canary Research",
    date: "2026-08-10",
    replies: 7,
    excerpt: "If controls score ≤6, the rationale field is required. Share your wording patterns.",
    tags: ["scoring", "transparency"],
  },
];

export const contributions: Contribution[] = [
  {
    id: "c1",
    title: "Replicate wildfire symptom check-in in two new counties",
    kind: "replication",
    topicId: "wildfire",
    reward: "Co-authorship on methods note",
    status: "open",
    summary: "Run the 2023 protocol for 21 smoke-adjacent days; deposit anonymized logs.",
    skills: ["field notes", "AQI APIs", "spreadsheets"],
  },
  {
    id: "c2",
    title: "Structured review: controls section of PFAS dust study",
    kind: "review",
    topicId: "pfas",
    reward: "Reviewer badge + score influence",
    status: "open",
    summary: "Score controls/confounds 0–10 and write a required rationale if ≤6.",
    skills: ["epidemiology literacy", "critical appraisal"],
  },
  {
    id: "c3",
    title: "Deposit de-identified well-test price quotes",
    kind: "data",
    topicId: "water-air",
    reward: "Dataset credit",
    status: "in progress",
    summary: "Upload lab quotes (PDF/CSV) with county, panel, price, turnaround.",
    skills: ["documenting", "local knowledge"],
  },
  {
    id: "c4",
    title: "Draft dual-rater coding guide for peptide claim tags",
    kind: "protocol",
    topicId: "peptides",
    reward: "Methods co-credit",
    status: "open",
    summary: "Reduce measurement detraction by defining claim labels + kappa workflow.",
    skills: ["coding schemes", "literature review"],
  },
  {
    id: "c5",
    title: "30-day fatigue observation cohort (opt-in notes)",
    kind: "notes",
    topicId: "fatigue",
    reward: "Aggregate insights access",
    status: "open",
    summary: "Daily non-clinical fatigue items; optional confounds: sleep, infection, exertion.",
    skills: ["consistency", "self-observation"],
  },
];

export const members: MemberProfile[] = [
  {
    id: "m1",
    name: "M. Rivera",
    focus: ["post-viral", "methods"],
    contributions: 14,
    reviews: 22,
    notes: 86,
    bio: "Longitudinal note-taker. Focused on careful language and open codebooks.",
  },
  {
    id: "m2",
    name: "A. Chen",
    focus: ["pfas", "water-air"],
    contributions: 9,
    reviews: 17,
    notes: 41,
    bio: "Maps testing access and critiques environmental study controls.",
  },
  {
    id: "m3",
    name: "S. Hale",
    focus: ["wildfire", "water-air"],
    contributions: 6,
    reviews: 5,
    notes: 120,
    bio: "Seasonal smoke-day logger; filtration n=1 experiments with confound logs.",
  },
];

export function getTopic(id: string) {
  return topics.find((t) => t.id === id);
}

export function isPeptideTopic(topic: Topic | undefined): boolean {
  return topic?.kind === "peptide";
}

export function communityTopics(): Topic[] {
  return topics.filter((t) => t.kind !== "peptide");
}

/** Seed order — inventory sequence, not an efficacy ranking. */
export function peptideTopics(): Topic[] {
  return topics.filter((t) => t.kind === "peptide");
}

export function notesForTopic(topicId: string) {
  return experienceNotes.filter((n) => n.topicId === topicId);
}

export function threadsForTopic(topicId: string) {
  return threads.filter((t) => t.topicId === topicId);
}
