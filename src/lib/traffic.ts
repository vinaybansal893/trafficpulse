/** Shared traffic vocabulary: severity, record types, sources and the verification lifecycle. */

export type Severity = "severe" | "heavy" | "moderate" | "clear";
export type IncidentType = "congestion" | "accident" | "roadblock" | "road_condition" | "incident";

/** Incident lifecycle. Every status change is recorded as a VerificationEvent, never overwritten. */
export type ReportStatus = "pending_verification" | "under_review" | "verified" | "rejected" | "resolved";

/** Where a traffic record came from. Every record carries exactly one source. */
export type RecordSource = "citizen_report" | "authority_update" | "external_api" | "road_sensor";

/** Who sent a citizen report. null for records that did not come from a person. */
export type ReporterKind = "guest" | "registered" | null;

export const SEVERITY_ORDER: Severity[] = ["severe", "heavy", "moderate", "clear"];

export const SEVERITY: Record<
  Severity,
  { label: string; hint: string; dot: string; outline: string; badge: string }
> = {
  severe: {
    label: "Severe",
    hint: "Standstill or road blocked",
    dot: "bg-severity-severe",
    outline: "border-severity-severe",
    badge: "border-severity-severe/40 bg-severity-severe/15 text-severity-severe",
  },
  heavy: {
    label: "Heavy",
    hint: "Slow, long delays",
    dot: "bg-severity-heavy",
    outline: "border-severity-heavy",
    badge: "border-severity-heavy/40 bg-severity-heavy/15 text-severity-heavy",
  },
  moderate: {
    label: "Moderate",
    hint: "Some slowing",
    dot: "bg-severity-moderate",
    outline: "border-severity-moderate",
    badge: "border-severity-moderate/40 bg-severity-moderate/15 text-severity-moderate",
  },
  clear: {
    label: "Clear",
    hint: "Flowing normally",
    dot: "bg-severity-clear",
    outline: "border-severity-clear",
    badge: "border-severity-clear/40 bg-severity-clear/15 text-severity-clear",
  },
};

export const INCIDENT_TYPE_ORDER: IncidentType[] = [
  "congestion",
  "accident",
  "roadblock",
  "road_condition",
  "incident",
];

export const INCIDENT_TYPES: Record<IncidentType, { label: string; description: string }> = {
  congestion: { label: "Congestion", description: "Slow or stopped traffic" },
  accident: { label: "Accident", description: "Collision on the road" },
  roadblock: { label: "Roadblock", description: "Closure, barricade or works" },
  road_condition: { label: "Road condition", description: "Potholes, flooding, debris or poor surface" },
  incident: { label: "Other incident", description: "Breakdown, hazard or anything unusual" },
};

export const SOURCE: Record<RecordSource, { label: string }> = {
  citizen_report: { label: "Citizen report" },
  authority_update: { label: "Authority update" },
  external_api: { label: "External traffic API" },
  road_sensor: { label: "Road sensor" },
};

export const STATUS: Record<ReportStatus, { label: string; badge: string }> = {
  pending_verification: { label: "Pending verification", badge: "border-border bg-muted text-muted-foreground" },
  under_review: { label: "Under review", badge: "border-primary/40 bg-primary/15 text-primary-glow" },
  verified: {
    label: "Verified",
    badge: "border-severity-clear/40 bg-severity-clear/15 text-severity-clear",
  },
  rejected: {
    label: "Rejected",
    badge: "border-severity-severe/40 bg-severity-severe/15 text-severity-severe",
  },
  resolved: { label: "Resolved", badge: "border-border bg-secondary text-foreground" },
};

/** The normal path of a report, in order. "rejected" is the exit from that path. */
export const STATUS_STEPS: ReportStatus[] = ["pending_verification", "under_review", "verified", "resolved"];

/** Every citizen or guest submission starts here and stays unverified until an authority acts. */
export const INITIAL_REPORT_STATUS: ReportStatus = "pending_verification";

/** Which status changes are allowed. The server enforces the same table. */
export const STATUS_TRANSITIONS: Record<ReportStatus, ReportStatus[]> = {
  pending_verification: ["under_review", "verified", "rejected"],
  under_review: ["verified", "rejected"],
  verified: ["resolved"],
  rejected: [],
  resolved: [],
};

export function canTransition(from: ReportStatus, to: ReportStatus): boolean {
  return STATUS_TRANSITIONS[from].includes(to);
}

/** Forecast horizons the future prediction service will produce. No predictions exist yet. */
export const PREDICTION_HORIZONS_MINUTES = [15, 30, 60] as const;

export interface Incident {
  id: string;
  cityId: string;
  /** Road segment from the region catalogue, when the record is matched to one. */
  roadSegmentId: string | null;
  title: string;
  location: string;
  /** Every record has coordinates. */
  lat: number;
  lng: number;
  type: IncidentType;
  severity: Severity;
  status: ReportStatus;
  source: RecordSource;
  reporter: ReporterKind;
  /** When it was observed (ISO, UTC). Stored once and never overwritten. */
  observedAt: string;
  /** Public code a guest uses to follow their report. null when not a guest report. */
  trackingCode: string | null;
}

/** One entry in a record's verification history. */
export interface VerificationEvent {
  id: string;
  incidentId: string;
  from: ReportStatus | null;
  to: ReportStatus;
  /** Authority account that made the change, or "System" for the automatic first entry. */
  actor: string;
  at: string;
  note: string;
}

/**
 * Official = safe to present as a confirmed incident.
 * Citizen and guest reports only become official once an authority has verified them.
 */
export function isOfficialRecord(record: Pick<Incident, "source" | "status">): boolean {
  if (record.source !== "citizen_report") return record.status !== "rejected";
  return record.status === "verified" || record.status === "resolved";
}

const timestampFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
});

/** Same text on server and browser, so pages do not flicker on load. */
export function formatTimestamp(iso: string): string {
  return `${timestampFormat.format(new Date(iso))} UTC`;
}
