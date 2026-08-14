/**
 * Canary Points — earn only for account + sharing observation notes on Canary.
 * Redeem as a discount on Grael RUO products when ordering.
 * Not medical, not PHI, not a clinical program.
 */

export type PointActionId =
  | "create_account"
  | "verify_email"
  | "link_observation_log"
  | "log_observation";

export type PointAction = {
  id: PointActionId;
  title: string;
  description: string;
  points: number;
  once?: boolean;
  maxPerAccount?: number;
  category: "account" | "research";
};

export type PointLedgerEntry = {
  id: string;
  actionId: PointActionId | "redeem" | "bonus";
  label: string;
  points: number;
  at: string;
};

export type PointsState = {
  accountEmail: string | null;
  emailVerified: boolean;
  displayName: string;
  balance: number;
  lifetimeEarned: number;
  lifetimeRedeemed: number;
  completedOnce: PointActionId[];
  actionCounts: Partial<Record<PointActionId, number>>;
  ledger: PointLedgerEntry[];
  lastRedeemCode: string | null;
  lastRedeemAt: string | null;
};

/** Keep key stable so existing demo balances persist */
export const POINTS_STORAGE_KEY = "grael-points-v1";

/** 100 Canary Points = $5 off a Grael product order (demo). */
export const POINTS_PER_DOLLAR = 20;
export const MIN_REDEEM_POINTS = 100;
export const MAX_REDEEM_PERCENT_OF_ORDER = 25;

/** Only these actions award Canary Points. */
export const POINT_ACTIONS: PointAction[] = [
  {
    id: "create_account",
    title: "Create practice account",
    description: "Link an email so points can follow you on this device.",
    points: 100,
    once: true,
    category: "account",
  },
  {
    id: "verify_email",
    title: "Verify email",
    description: "Confirm your address (practice: one-tap). Required before redeeming.",
    points: 50,
    once: true,
    category: "account",
  },
  {
    id: "link_observation_log",
    title: "Opt in observation log",
    description: "Connect My log so shared notes earn points.",
    points: 75,
    once: true,
    category: "research",
  },
  {
    id: "log_observation",
    title: "Save an observation note",
    description: "Each structured note you share after opt-in.",
    points: 15,
    maxPerAccount: 40,
    category: "research",
  },
];

export const emptyPointsState = (): PointsState => ({
  accountEmail: null,
  emailVerified: false,
  displayName: "",
  balance: 0,
  lifetimeEarned: 0,
  lifetimeRedeemed: 0,
  completedOnce: [],
  actionCounts: {},
  ledger: [],
  lastRedeemCode: null,
  lastRedeemAt: null,
});

export function pointsToUsd(points: number): number {
  return Math.floor(points / POINTS_PER_DOLLAR);
}

export function usdToPoints(usd: number): number {
  return Math.ceil(usd * POINTS_PER_DOLLAR);
}

export function getAction(id: PointActionId): PointAction | undefined {
  return POINT_ACTIONS.find((a) => a.id === id);
}
