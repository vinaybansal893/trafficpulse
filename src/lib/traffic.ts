/** Shared traffic vocabulary: severity levels, incident types and report statuses. */

export type Severity = "severe" | "heavy" | "moderate" | "clear";
export type IncidentType = "incident" | "congestion" | "roadblock" | "accident";
export type ReportStatus = "submitted" | "under_review" | "verified" | "resolved" | "rejected";
export type ReportSource = "citizen" | "authority";

export const SEVERITY_ORDER: Severity[] = ["severe", "heavy", "moderate", "clear"];

export const SEVERITY: Record<Severity, { label: string; hint: string; dot: string; badge: string }> = {
  severe: {
    label: "Severe",
    hint: "Standstill or road blocked",
    dot: "bg-severity-severe",
    badge: "border-severity-severe/40 bg-severity-severe/15 text-severity-severe",
  },
  heavy: {
    label: "Heavy",
    hint: "Slow, long delays",
    dot: "bg-severity-heavy",
    badge: "border-severity-heavy/40 bg-severity-heavy/15 text-severity-heavy",
  },
  moderate: {
    label: "Moderate",
    hint: "Some slowing",
    dot: "bg-severity-moderate",
    badge: "border-severity-moderate/40 bg-severity-moderate/15 text-severity-moderate",
  },
  clear: {
    label: "Clear",
    hint: "Flowing normally",
    dot: "bg-severity-clear",
    badge: "border-severity-clear/40 bg-severity-clear/15 text-severity-clear",
  },
};

export const INCIDENT_TYPES: Record<IncidentType, { label: string; description: string }> = {
  incident: { label: "Traffic incident", description: "Breakdown, hazard or anything unusual" },
  congestion: { label: "Congestion", description: "Slow or stopped traffic" },
  roadblock: { label: "Roadblock", description: "Closure, barricade or works" },
  accident: { label: "Accident", description: "Collision on the road" },
};

export const STATUS: Record<ReportStatus, { label: string; badge: string }> = {
  submitted: { label: "Submitted", badge: "border-border bg-muted text-muted-foreground" },
  under_review: { label: "Under review", badge: "border-primary/40 bg-primary/15 text-primary-glow" },
  verified: {
    label: "Verified",
    badge: "border-severity-clear/40 bg-severity-clear/15 text-severity-clear",
  },
  resolved: { label: "Resolved", badge: "border-border bg-secondary text-foreground" },
  rejected: {
    label: "Rejected",
    badge: "border-severity-severe/40 bg-severity-severe/15 text-severity-severe",
  },
};

/** The steps a citizen report moves through, in order. */
export const STATUS_STEPS: ReportStatus[] = ["submitted", "under_review", "verified", "resolved"];

export interface Incident {
  id: string;
  cityId: string;
  title: string;
  location: string;
  lat: number;
  lng: number;
  type: IncidentType;
  severity: Severity;
  status: ReportStatus;
  source: ReportSource;
  reportedAgo: string;
}
