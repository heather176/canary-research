import {
  MIN_REDEEM_POINTS,
  POINT_ACTIONS,
  POINTS_STORAGE_KEY,
  emptyPointsState,
  getAction,
  pointsToUsd,
  type PointActionId,
  type PointLedgerEntry,
  type PointsState,
} from "@/data/grael-points";

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function loadPointsState(): PointsState {
  if (typeof window === "undefined") return emptyPointsState();
  try {
    const raw = localStorage.getItem(POINTS_STORAGE_KEY);
    if (!raw) return emptyPointsState();
    const parsed = JSON.parse(raw) as Partial<PointsState>;
    // Drop legacy action ids that no longer award points
    const validOnce = (parsed.completedOnce ?? []).filter((id): id is PointActionId =>
      POINT_ACTIONS.some((a) => a.id === id),
    );
    const actionCounts: Partial<Record<PointActionId, number>> = {};
    for (const a of POINT_ACTIONS) {
      const n = parsed.actionCounts?.[a.id];
      if (typeof n === "number") actionCounts[a.id] = n;
    }
    return {
      ...emptyPointsState(),
      ...parsed,
      completedOnce: validOnce,
      actionCounts,
    };
  } catch {
    return emptyPointsState();
  }
}

export function savePointsState(state: PointsState) {
  localStorage.setItem(POINTS_STORAGE_KEY, JSON.stringify(state));
}

function canEarn(state: PointsState, actionId: PointActionId): { ok: boolean; reason?: string } {
  const action = getAction(actionId);
  if (!action) return { ok: false, reason: "Unknown action" };

  if (action.once && state.completedOnce.includes(actionId)) {
    return { ok: false, reason: "Already earned" };
  }

  const count = state.actionCounts[actionId] ?? 0;
  if (action.maxPerAccount != null && count >= action.maxPerAccount) {
    return { ok: false, reason: "Cap reached for this account" };
  }

  if (actionId !== "create_account" && !state.accountEmail) {
    return { ok: false, reason: "Create an account first" };
  }

  if (actionId === "verify_email" && state.emailVerified) {
    return { ok: false, reason: "Already verified" };
  }

  if (actionId === "log_observation" && !state.completedOnce.includes("link_observation_log")) {
    return { ok: false, reason: "Opt in the observation log first" };
  }

  return { ok: true };
}

export function earnPoints(
  state: PointsState,
  actionId: PointActionId,
  labelOverride?: string,
): { state: PointsState; ok: boolean; message: string; earned: number } {
  const action = getAction(actionId);
  if (!action) {
    return { state, ok: false, message: "Unknown action", earned: 0 };
  }

  const gate = canEarn(state, actionId);
  if (!gate.ok) {
    return { state, ok: false, message: gate.reason ?? "Cannot earn", earned: 0 };
  }

  const entry: PointLedgerEntry = {
    id: uid("pt"),
    actionId,
    label: labelOverride ?? action.title,
    points: action.points,
    at: new Date().toISOString(),
  };

  const completedOnce = action.once ? [...state.completedOnce, actionId] : state.completedOnce;

  const actionCounts = {
    ...state.actionCounts,
    [actionId]: (state.actionCounts[actionId] ?? 0) + 1,
  };

  const next: PointsState = {
    ...state,
    balance: state.balance + action.points,
    lifetimeEarned: state.lifetimeEarned + action.points,
    completedOnce,
    actionCounts,
    ledger: [entry, ...state.ledger].slice(0, 80),
  };

  if (actionId === "verify_email") {
    next.emailVerified = true;
  }

  savePointsState(next);
  return {
    state: next,
    ok: true,
    message: `+${action.points} Canary Points`,
    earned: action.points,
  };
}

export function createPracticeAccount(
  state: PointsState,
  email: string,
  displayName: string,
): { state: PointsState; ok: boolean; message: string } {
  const clean = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
    return { state, ok: false, message: "Enter a valid email" };
  }
  if (state.accountEmail) {
    return { state, ok: false, message: "Account already created on this device" };
  }

  const next: PointsState = {
    ...state,
    accountEmail: clean,
    displayName: displayName.trim() || clean.split("@")[0],
  };
  savePointsState(next);

  const earned = earnPoints(next, "create_account", "Account created");
  return {
    state: earned.state,
    ok: true,
    message: `Account saved. ${earned.message}`,
  };
}

export function verifyPracticeEmail(state: PointsState): {
  state: PointsState;
  ok: boolean;
  message: string;
} {
  if (!state.accountEmail) {
    return { state, ok: false, message: "Create an account first" };
  }
  if (state.emailVerified) {
    return { state, ok: false, message: "Already verified" };
  }
  const r = earnPoints(state, "verify_email");
  return { state: r.state, ok: r.ok, message: r.message };
}

export function redeemPoints(
  state: PointsState,
  points: number,
): { state: PointsState; ok: boolean; message: string; code?: string; usd?: number } {
  if (!state.accountEmail || !state.emailVerified) {
    return { state, ok: false, message: "Verify your email before redeeming" };
  }
  const use = Math.floor(points);
  if (use < MIN_REDEEM_POINTS) {
    return {
      state,
      ok: false,
      message: `Minimum redeem is ${MIN_REDEEM_POINTS} Canary Points`,
    };
  }
  if (use > state.balance) {
    return { state, ok: false, message: "Not enough Canary Points" };
  }

  const usd = pointsToUsd(use);
  if (usd < 5) {
    return { state, ok: false, message: "Need at least $5 equivalent (100 pts)" };
  }

  const code = `CANARYPTS-${usd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const entry: PointLedgerEntry = {
    id: uid("rd"),
    actionId: "redeem",
    label: `Redeemed for $${usd} off Grael products`,
    points: -use,
    at: new Date().toISOString(),
  };

  const next: PointsState = {
    ...state,
    balance: state.balance - use,
    lifetimeRedeemed: state.lifetimeRedeemed + use,
    ledger: [entry, ...state.ledger].slice(0, 80),
    lastRedeemCode: code,
    lastRedeemAt: entry.at,
  };
  savePointsState(next);

  return {
    state: next,
    ok: true,
    message: `Redeemed ${use} Canary Points → $${usd} off Grael products`,
    code,
    usd,
  };
}

export function actionAvailability(state: PointsState, actionId: PointActionId) {
  const action = getAction(actionId)!;
  const gate = canEarn(state, actionId);
  const count = state.actionCounts[actionId] ?? 0;
  return {
    action,
    ...gate,
    count,
    remaining: action.once
      ? state.completedOnce.includes(actionId)
        ? 0
        : 1
      : action.maxPerAccount != null
        ? Math.max(0, action.maxPerAccount - count)
        : null,
  };
}

export function allActionStatus(state: PointsState) {
  return POINT_ACTIONS.map((a) => actionAvailability(state, a.id));
}
