import { describe, expect, it } from "vitest";

import {
  checkRateLimit,
  distanceMetres,
  findLikelyDuplicates,
  looksAutomated,
} from "@/lib/abuse-prevention";
import { DEFAULT_CITY_ID } from "@/lib/regions";
import { MAX_PHOTO_BYTES, reportInputSchema, trackingCodeSchema } from "@/lib/report-schema";
import type { Incident } from "@/lib/traffic";

const valid = {
  type: "road_condition",
  severity: "moderate",
  cityId: DEFAULT_CITY_ID,
  latitude: 26.9,
  longitude: 75.8,
  locationSource: "manual",
  locationText: "Near the flyover",
  details: "",
  photos: [],
};

const photo = (overrides: Partial<{ name: string; size: number; type: string }> = {}) => ({
  name: "road.jpg",
  size: 200_000,
  type: "image/jpeg",
  ...overrides,
});

describe("report validation", () => {
  it("accepts a complete report", () => {
    expect(reportInputSchema.safeParse(valid).success).toBe(true);
  });

  it("accepts congestion, accidents, roadblocks and road conditions", () => {
    for (const type of ["congestion", "accident", "roadblock", "road_condition"]) {
      expect(reportInputSchema.safeParse({ ...valid, type }).success).toBe(true);
    }
  });

  it("rejects a report without coordinates", () => {
    expect(reportInputSchema.safeParse({ ...valid, latitude: undefined, longitude: undefined }).success).toBe(false);
  });

  it("rejects coordinates that are not on Earth", () => {
    expect(reportInputSchema.safeParse({ ...valid, latitude: 91 }).success).toBe(false);
    expect(reportInputSchema.safeParse({ ...valid, longitude: -181 }).success).toBe(false);
  });

  it("rejects a city that is not in the catalogue", () => {
    expect(reportInputSchema.safeParse({ ...valid, cityId: "not-a-city" }).success).toBe(false);
  });

  it("rejects an unknown type or severity", () => {
    expect(reportInputSchema.safeParse({ ...valid, type: "parade" }).success).toBe(false);
    expect(reportInputSchema.safeParse({ ...valid, severity: "extreme" }).success).toBe(false);
  });

  it("limits details to 1000 characters", () => {
    expect(reportInputSchema.safeParse({ ...valid, details: "x".repeat(1001) }).success).toBe(false);
  });

  it("allows up to three photos and rejects a fourth", () => {
    expect(reportInputSchema.safeParse({ ...valid, photos: [photo(), photo(), photo()] }).success).toBe(true);
    expect(reportInputSchema.safeParse({ ...valid, photos: [photo(), photo(), photo(), photo()] }).success).toBe(false);
  });

  it("rejects photos over 5 MB and files that are not images", () => {
    expect(reportInputSchema.safeParse({ ...valid, photos: [photo({ size: MAX_PHOTO_BYTES + 1 })] }).success).toBe(false);
    expect(reportInputSchema.safeParse({ ...valid, photos: [photo({ type: "application/pdf" })] }).success).toBe(false);
  });
});

describe("tracking code format", () => {
  it("accepts a well-formed code in any letter case", () => {
    expect(trackingCodeSchema.parse(" tp-ab12-cd34-ef56 ")).toBe("TP-AB12-CD34-EF56");
  });

  it("rejects anything else", () => {
    for (const bad of ["", "S-1001", "TP-ABCD-EFGH", "TP-ABCD-EFGH-IJK", "XX-ABCD-EFGH-IJKL", "TP-AB!D-EFGH-IJKL"]) {
      expect(trackingCodeSchema.safeParse(bad).success).toBe(false);
    }
  });
});

describe("guest abuse prevention", () => {
  const now = new Date("2026-03-01T12:00:00Z");
  const minutesAgo = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString();

  it("allows a first report", () => {
    expect(checkRateLimit([], now)).toEqual({ allowed: true, retryAfterSeconds: 0 });
  });

  it("blocks a fourth report within ten minutes and says when to retry", () => {
    const result = checkRateLimit([minutesAgo(8), minutesAgo(5), minutesAgo(1)], now);
    expect(result.allowed).toBe(false);
    expect(result.retryAfterSeconds).toBe(120);
  });

  it("allows again once older reports leave the ten-minute window", () => {
    expect(checkRateLimit([minutesAgo(30), minutesAgo(20), minutesAgo(11)], now).allowed).toBe(true);
  });

  it("blocks an eleventh report within a day", () => {
    const spread = Array.from({ length: 10 }, (_, index) => minutesAgo(60 + index * 60));
    expect(checkRateLimit(spread, now).allowed).toBe(false);
  });

  it("flags a filled hidden field or an instant submission as automated", () => {
    expect(looksAutomated({ honeypot: "http://spam.example", elapsedMs: 20_000 })).toBe(true);
    expect(looksAutomated({ honeypot: "", elapsedMs: 500 })).toBe(true);
    expect(looksAutomated({ honeypot: "", elapsedMs: 8_000 })).toBe(false);
  });

  it("measures distance between two points", () => {
    const metres = distanceMetres({ lat: 0, lng: 0 }, { lat: 0, lng: 0.001 });
    expect(metres).toBeGreaterThan(110);
    expect(metres).toBeLessThan(112);
  });

  const existing = (overrides: Partial<Incident>): Incident => ({
    id: "X-1",
    cityId: DEFAULT_CITY_ID,
    roadSegmentId: null,
    title: "",
    location: "",
    lat: 26.9,
    lng: 75.8,
    type: "accident",
    severity: "heavy",
    status: "pending_verification",
    source: "citizen_report",
    reporter: "guest",
    observedAt: minutesAgo(10),
    trackingCode: null,
    ...overrides,
  });
  const candidate = { type: "accident" as const, lat: 26.9005, lng: 75.8005, at: now.toISOString() };

  it("matches a recent report of the same type close by", () => {
    expect(findLikelyDuplicates(candidate, [existing({})])).toHaveLength(1);
  });

  it("does not match a different type, a far-away report, an old one or a closed one", () => {
    expect(findLikelyDuplicates(candidate, [existing({ type: "congestion" })])).toHaveLength(0);
    expect(findLikelyDuplicates(candidate, [existing({ lat: 26.95 })])).toHaveLength(0);
    expect(findLikelyDuplicates(candidate, [existing({ observedAt: minutesAgo(90) })])).toHaveLength(0);
    expect(findLikelyDuplicates(candidate, [existing({ status: "resolved" })])).toHaveLength(0);
  });
});
