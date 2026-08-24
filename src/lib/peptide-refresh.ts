/**
 * Per-peptide "last refreshed" timestamps from the user-facing Refresh button.
 *
 * Phase 1 persistence is localStorage only (no backend). The button opens the
 * live PubMed search for the compound and records when the user last refreshed
 * it on this device; the automated weekly re-parse is a later, server-side job.
 */

const STORAGE_KEY = "canary-peptide-refresh-v1";

type RefreshMap = Record<string, string>; // peptideId -> ISO timestamp

function loadMap(): RefreshMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object") return parsed as RefreshMap;
    return {};
  } catch {
    return {};
  }
}

export function getRefreshedAt(peptideId: string): string | null {
  return loadMap()[peptideId] ?? null;
}

/** Stamp "now" for a peptide and return the ISO timestamp written. */
export function setRefreshedNow(peptideId: string): string {
  const now = new Date().toISOString();
  if (typeof window === "undefined") return now;
  try {
    const map = loadMap();
    map[peptideId] = now;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota / serialization failures — the button still opens PubMed.
  }
  return now;
}
