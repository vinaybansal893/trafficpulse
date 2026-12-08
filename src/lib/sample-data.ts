/**
 * SAMPLE DESIGN DATA — not real traffic.
 *
 * Everything in this file exists only so the layouts have something to show.
 * Any screen that renders it must also render <SampleDataBadge />. When the
 * database is connected, these arrays are replaced by real queries and this file is deleted.
 */
import type {
  Incident,
  IncidentType,
  RecordSource,
  ReporterKind,
  ReportStatus,
  Severity,
  VerificationEvent,
} from "./traffic";

const jaipur = "in-rj-jaipur";
const pune = "in-mh-pune";
const singapore = "sg-singapore";

function record(
  id: string,
  cityId: string,
  roadSegmentId: string | null,
  title: string,
  location: string,
  lat: number,
  lng: number,
  type: IncidentType,
  severity: Severity,
  status: ReportStatus,
  source: RecordSource,
  reporter: ReporterKind,
  observedAt: string,
  trackingCode: string | null = null,
): Incident {
  return { id, cityId, roadSegmentId, title, location, lat, lng, type, severity, status, source, reporter, observedAt, trackingCode };
}

export const SAMPLE_INCIDENTS: Incident[] = [
  record("S-1001", jaipur, "in-rj-jaipur-tonk-road", "Two-vehicle collision blocking left lane", "Tonk Road, southbound", 26.85, 75.8, "accident", "severe", "under_review", "citizen_report", "registered", "2026-01-05T08:42:00Z"),
  record("S-1002", jaipur, "in-rj-jaipur-mi-road", "Slow traffic near market area", "MI Road", 26.915, 75.81, "congestion", "heavy", "verified", "citizen_report", "registered", "2026-01-05T08:10:00Z"),
  record("S-1003", jaipur, "in-rj-jaipur-ajmer-road", "Road works, one lane closed", "Ajmer Road", 26.89, 75.745, "roadblock", "moderate", "verified", "authority_update", null, "2026-01-05T06:30:00Z"),
  record("S-1004", jaipur, "in-rj-jaipur-jln-marg", "Stalled bus on carriageway", "JLN Marg", 26.865, 75.83, "incident", "moderate", "pending_verification", "citizen_report", "guest", "2026-01-05T08:55:00Z", "TP-SAMP-LE22-AAAA"),
  record("S-1005", jaipur, "in-rj-jaipur-sikar-road", "Diversion in place for event", "Sikar Road", 26.97, 75.77, "roadblock", "heavy", "verified", "authority_update", null, "2026-01-05T07:00:00Z"),
  record("S-1006", jaipur, "in-rj-jaipur-delhi-road", "Earlier congestion has cleared", "Delhi Road", 26.955, 75.86, "congestion", "clear", "resolved", "authority_update", null, "2026-01-05T05:15:00Z"),
  record("S-1007", jaipur, "in-rj-jaipur-tonk-road", "Large pothole in middle lane", "Tonk Road, northbound", 26.82, 75.795, "road_condition", "moderate", "pending_verification", "citizen_report", "guest", "2026-01-05T09:02:00Z", "TP-SAMP-LE33-BBBB"),
  record("S-1008", jaipur, "in-rj-jaipur-ajmer-road", "Slow speeds reported by traffic feed", "Ajmer Road", 26.905, 75.775, "congestion", "heavy", "verified", "external_api", null, "2026-01-05T08:50:00Z"),
  record("S-1009", jaipur, "in-rj-jaipur-jln-marg", "Low vehicle speed at counter", "JLN Marg", 26.885, 75.815, "congestion", "moderate", "verified", "road_sensor", null, "2026-01-05T08:58:00Z"),
  record("S-1010", jaipur, "in-rj-jaipur-mi-road", "Reported flooding, could not be confirmed", "MI Road", 26.918, 75.8, "road_condition", "heavy", "rejected", "citizen_report", "guest", "2026-01-04T17:20:00Z", "TP-SAMP-LE44-CCCC"),
  record("S-2001", pune, null, "Signal failure causing queues", "Example junction A", 18.52, 73.85, "incident", "heavy", "under_review", "citizen_report", "registered", "2026-01-05T08:20:00Z"),
  record("S-2002", pune, null, "Lane closed for maintenance", "Example corridor B", 18.57, 73.8, "roadblock", "moderate", "verified", "authority_update", null, "2026-01-05T06:00:00Z"),
  record("S-3001", singapore, null, "Minor collision, shoulder lane", "Example expressway C", 1.3, 103.85, "accident", "moderate", "pending_verification", "citizen_report", "guest", "2026-01-05T08:47:00Z", "TP-SAMP-LE55-DDDD"),
];

export function sampleIncidentsForCity(cityId: string): Incident[] {
  return SAMPLE_INCIDENTS.filter((incident) => incident.cityId === cityId);
}

export function sampleIncidentByTrackingCode(code: string): Incident | undefined {
  return SAMPLE_INCIDENTS.find((incident) => incident.trackingCode === code);
}

const authority = "Sample Traffic Control Room";

/** Status changes already recorded for the sample records, oldest first. */
export const SAMPLE_VERIFICATION_HISTORY: VerificationEvent[] = [
  { id: "V-01", incidentId: "S-1001", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T08:42:00Z", note: "Report received." },
  { id: "V-02", incidentId: "S-1001", from: "pending_verification", to: "under_review", actor: authority, at: "2026-01-05T08:47:00Z", note: "Patrol asked to confirm." },
  { id: "V-03", incidentId: "S-1002", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T08:10:00Z", note: "Report received." },
  { id: "V-04", incidentId: "S-1002", from: "pending_verification", to: "verified", actor: authority, at: "2026-01-05T08:21:00Z", note: "Confirmed on camera." },
  { id: "V-05", incidentId: "S-1004", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T08:55:00Z", note: "Report received." },
  { id: "V-06", incidentId: "S-1007", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T09:02:00Z", note: "Report received." },
  { id: "V-07", incidentId: "S-1010", from: null, to: "pending_verification", actor: "System", at: "2026-01-04T17:20:00Z", note: "Report received." },
  { id: "V-08", incidentId: "S-1010", from: "pending_verification", to: "under_review", actor: authority, at: "2026-01-04T17:31:00Z", note: "Checking with field unit." },
  { id: "V-09", incidentId: "S-1010", from: "under_review", to: "rejected", actor: authority, at: "2026-01-04T18:05:00Z", note: "Field unit found the road clear." },
  { id: "V-10", incidentId: "S-2001", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T08:20:00Z", note: "Report received." },
  { id: "V-11", incidentId: "S-2001", from: "pending_verification", to: "under_review", actor: authority, at: "2026-01-05T08:26:00Z", note: "" },
  { id: "V-12", incidentId: "S-3001", from: null, to: "pending_verification", actor: "System", at: "2026-01-05T08:47:00Z", note: "Report received." },
];

export function sampleHistoryFor(incidentId: string): VerificationEvent[] {
  return SAMPLE_VERIFICATION_HISTORY.filter((event) => event.incidentId === incidentId);
}

/** The authority account the preview acts as until sign-in is connected. */
export const SAMPLE_PREVIEW_AUTHORITY = authority;

export interface SampleAccount {
  id: string;
  name: string;
  email: string;
  role: "Citizen" | "Authority" | "Admin";
  cityId: string;
  state: "Active" | "Pending approval" | "Invited" | "Suspended";
}

export const SAMPLE_ACCOUNTS: SampleAccount[] = [
  { id: "U-01", name: "Sample Citizen One", email: "citizen.one@example.com", role: "Citizen", cityId: jaipur, state: "Active" },
  { id: "U-02", name: "Sample Citizen Two", email: "citizen.two@example.com", role: "Citizen", cityId: pune, state: "Active" },
  { id: "U-03", name: "Sample Citizen Three", email: "citizen.three@example.com", role: "Citizen", cityId: jaipur, state: "Suspended" },
  { id: "A-01", name: authority, email: "control.room@example.org", role: "Authority", cityId: jaipur, state: "Active" },
  { id: "A-02", name: "Sample Traffic Police Unit", email: "police.unit@example.org", role: "Authority", cityId: jaipur, state: "Pending approval" },
  { id: "A-03", name: "Sample Road Works Office", email: "road.works@example.org", role: "Authority", cityId: pune, state: "Invited" },
  { id: "M-01", name: "Sample Platform Admin", email: "admin@example.com", role: "Admin", cityId: jaipur, state: "Active" },
];
