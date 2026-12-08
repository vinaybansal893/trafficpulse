import { describe, expect, it } from "vitest";

import { SAMPLE_INCIDENTS, sampleHistoryFor } from "@/lib/sample-data";
import {
  canTransition,
  INITIAL_REPORT_STATUS,
  isOfficialRecord,
  PREDICTION_HORIZONS_MINUTES,
  SOURCE,
  STATUS,
} from "@/lib/traffic";

describe("incident lifecycle", () => {
  it("has exactly the five approved statuses", () => {
    expect(Object.keys(STATUS).sort()).toEqual(
      ["pending_verification", "rejected", "resolved", "under_review", "verified"].sort(),
    );
  });

  it("starts every new report as pending verification", () => {
    expect(INITIAL_REPORT_STATUS).toBe("pending_verification");
  });

  it("allows review, verification and rejection of a pending report", () => {
    expect(canTransition("pending_verification", "under_review")).toBe(true);
    expect(canTransition("pending_verification", "verified")).toBe(true);
    expect(canTransition("pending_verification", "rejected")).toBe(true);
    expect(canTransition("under_review", "verified")).toBe(true);
    expect(canTransition("under_review", "rejected")).toBe(true);
  });

  it("only resolves a report that was verified first", () => {
    expect(canTransition("verified", "resolved")).toBe(true);
    expect(canTransition("pending_verification", "resolved")).toBe(false);
    expect(canTransition("under_review", "resolved")).toBe(false);
  });

  it("treats rejected and resolved as final", () => {
    for (const to of ["pending_verification", "under_review", "verified", "rejected", "resolved"] as const) {
      expect(canTransition("rejected", to)).toBe(false);
      expect(canTransition("resolved", to)).toBe(false);
    }
  });

  it("never moves a verified report back to unverified", () => {
    expect(canTransition("verified", "pending_verification")).toBe(false);
    expect(canTransition("verified", "under_review")).toBe(false);
  });
});

describe("data sources and verification", () => {
  it("has exactly the four approved sources", () => {
    expect(Object.keys(SOURCE).sort()).toEqual(
      ["authority_update", "citizen_report", "external_api", "road_sensor"].sort(),
    );
  });

  it("keeps citizen reports unverified until an authority verifies them", () => {
    expect(isOfficialRecord({ source: "citizen_report", status: "pending_verification" })).toBe(false);
    expect(isOfficialRecord({ source: "citizen_report", status: "under_review" })).toBe(false);
    expect(isOfficialRecord({ source: "citizen_report", status: "rejected" })).toBe(false);
    expect(isOfficialRecord({ source: "citizen_report", status: "verified" })).toBe(true);
    expect(isOfficialRecord({ source: "citizen_report", status: "resolved" })).toBe(true);
  });

  it("treats authority, API and sensor records as official", () => {
    expect(isOfficialRecord({ source: "authority_update", status: "verified" })).toBe(true);
    expect(isOfficialRecord({ source: "external_api", status: "verified" })).toBe(true);
    expect(isOfficialRecord({ source: "road_sensor", status: "verified" })).toBe(true);
  });

  it("has no guest report that is official without a verification entry by an authority", () => {
    for (const record of SAMPLE_INCIDENTS.filter((item) => item.reporter === "guest")) {
      if (!isOfficialRecord(record)) continue;
      const verified = sampleHistoryFor(record.id).some((event) => event.to === "verified" && event.actor !== "System");
      expect(verified).toBe(true);
    }
  });

  it("keeps each sample record's status equal to the last entry in its history", () => {
    for (const record of SAMPLE_INCIDENTS) {
      const last = sampleHistoryFor(record.id).at(-1);
      if (last) expect(last.to).toBe(record.status);
    }
  });

  it("records only allowed steps in the sample history", () => {
    for (const record of SAMPLE_INCIDENTS) {
      for (const event of sampleHistoryFor(record.id)) {
        if (event.from) expect(canTransition(event.from, event.to)).toBe(true);
      }
    }
  });

  it("plans forecasts at 15, 30 and 60 minutes", () => {
    expect([...PREDICTION_HORIZONS_MINUTES]).toEqual([15, 30, 60]);
  });
});
