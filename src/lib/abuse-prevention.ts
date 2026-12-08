/**
 * Guest abuse-prevention rules.
 *
 * These are plain functions with no storage of their own, so the same rules can run in the
 * form (as a first filter) and on the server (as the real gate, using stored submissions).
 * Only the server copy can be trusted: anything in the browser can be bypassed.
 */
import type { Incident, IncidentType } from "./traffic";

/** A guest may send at most `max` reports inside each window. */
export const GUEST_RATE_LIMITS = [
  { windowMinutes: 10, max: 3 },
  { windowMinutes: 24 * 60, max: 10 },
] as const;

export interface RateLimitResult {
  allowed: boolean;
  /** Seconds until the next report is allowed. 0 when allowed. */
  retryAfterSeconds: number;
}

/** `previous` holds the times (ISO) of earlier reports from the same device or network. */
export function checkRateLimit(previous: string[], now: Date): RateLimitResult {
  let retryAfterSeconds = 0;
  for (const limit of GUEST_RATE_LIMITS) {
    const windowMs = limit.windowMinutes * 60_000;
    const inWindow = previous
      .map((value) => new Date(value).getTime())
      .filter((time) => time <= now.getTime() && now.getTime() - time < windowMs)
      .sort((a, b) => a - b);
    if (inWindow.length >= limit.max) {
      // Allowed again once enough old reports have left the window.
      const blocker = inWindow[inWindow.length - limit.max];
      if (blocker !== undefined) {
        const wait = Math.ceil((blocker + windowMs - now.getTime()) / 1000);
        retryAfterSeconds = Math.max(retryAfterSeconds, wait);
      }
    }
  }
  return { allowed: retryAfterSeconds === 0, retryAfterSeconds };
}

/** People need a few seconds to fill the form; scripts usually do not. */
export const MIN_FILL_MS = 3000;

/**
 * Cheap bot signals: a hidden field that people never see was filled in, or the form was
 * submitted faster than a person could complete it.
 */
export function looksAutomated(signal: { honeypot: string; elapsedMs: number }): boolean {
  return signal.honeypot.trim() !== "" || signal.elapsedMs < MIN_FILL_MS;
}

export function distanceMetres(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(h));
}

export const DUPLICATE_RADIUS_METRES = 150;
export const DUPLICATE_WINDOW_MINUTES = 30;

/**
 * Open records of the same type, close by and recent. A match does not block the report:
 * it is linked to the existing one, and several matching reports corroborate each other.
 */
export function findLikelyDuplicates(
  candidate: { type: IncidentType; lat: number; lng: number; at: string },
  existing: Incident[],
): Incident[] {
  const at = new Date(candidate.at).getTime();
  return existing.filter((record) => {
    if (record.type !== candidate.type) return false;
    if (record.status === "rejected" || record.status === "resolved") return false;
    const ageMinutes = Math.abs(at - new Date(record.observedAt).getTime()) / 60_000;
    if (ageMinutes > DUPLICATE_WINDOW_MINUTES) return false;
    return distanceMetres(candidate, record) <= DUPLICATE_RADIUS_METRES;
  });
}
