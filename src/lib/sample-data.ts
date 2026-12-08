/**
 * SAMPLE DESIGN DATA — not real traffic.
 *
 * Everything in this file exists only so the layouts have something to show.
 * Any screen that renders it must also render <SampleDataBadge />. When the
 * database is connected, these arrays are replaced by real queries and this file is deleted.
 */
import type { Incident } from "./traffic";

export const SAMPLE_INCIDENTS: Incident[] = [
  {
    id: "S-1001",
    cityId: "in-rj-jaipur",
    title: "Two-vehicle collision blocking left lane",
    location: "Tonk Road, southbound",
    lat: 26.85,
    lng: 75.8,
    type: "accident",
    severity: "severe",
    status: "under_review",
    source: "citizen",
    reportedAgo: "Sample time",
  },
  {
    id: "S-1002",
    cityId: "in-rj-jaipur",
    title: "Slow traffic near market area",
    location: "MI Road",
    lat: 26.915,
    lng: 75.81,
    type: "congestion",
    severity: "heavy",
    status: "verified",
    source: "citizen",
    reportedAgo: "Sample time",
  },
  {
    id: "S-1003",
    cityId: "in-rj-jaipur",
    title: "Road works, one lane closed",
    location: "Ajmer Road",
    lat: 26.89,
    lng: 75.745,
    type: "roadblock",
    severity: "moderate",
    status: "verified",
    source: "authority",
    reportedAgo: "Sample time",
  },
  {
    id: "S-1004",
    cityId: "in-rj-jaipur",
    title: "Stalled bus on carriageway",
    location: "JLN Marg",
    lat: 26.865,
    lng: 75.83,
    type: "incident",
    severity: "moderate",
    status: "submitted",
    source: "citizen",
    reportedAgo: "Sample time",
  },
  {
    id: "S-1005",
    cityId: "in-rj-jaipur",
    title: "Diversion in place for event",
    location: "Sikar Road",
    lat: 26.97,
    lng: 75.77,
    type: "roadblock",
    severity: "heavy",
    status: "verified",
    source: "authority",
    reportedAgo: "Sample time",
  },
  {
    id: "S-1006",
    cityId: "in-rj-jaipur",
    title: "Earlier congestion has cleared",
    location: "Delhi Road",
    lat: 26.955,
    lng: 75.86,
    type: "congestion",
    severity: "clear",
    status: "resolved",
    source: "authority",
    reportedAgo: "Sample time",
  },
  {
    id: "S-2001",
    cityId: "in-mh-pune",
    title: "Signal failure causing queues",
    location: "Example junction A",
    lat: 18.52,
    lng: 73.85,
    type: "incident",
    severity: "heavy",
    status: "under_review",
    source: "citizen",
    reportedAgo: "Sample time",
  },
  {
    id: "S-2002",
    cityId: "in-mh-pune",
    title: "Lane closed for maintenance",
    location: "Example corridor B",
    lat: 18.57,
    lng: 73.8,
    type: "roadblock",
    severity: "moderate",
    status: "verified",
    source: "authority",
    reportedAgo: "Sample time",
  },
  {
    id: "S-3001",
    cityId: "sg-singapore",
    title: "Minor collision, shoulder lane",
    location: "Example expressway C",
    lat: 1.3,
    lng: 103.85,
    type: "accident",
    severity: "moderate",
    status: "submitted",
    source: "citizen",
    reportedAgo: "Sample time",
  },
];

export function sampleIncidentsForCity(cityId: string): Incident[] {
  return SAMPLE_INCIDENTS.filter((incident) => incident.cityId === cityId);
}

export interface SampleAccount {
  id: string;
  name: string;
  email: string;
  role: "Citizen" | "Authority" | "Admin";
  cityId: string;
  state: "Active" | "Pending approval" | "Invited" | "Suspended";
}

export const SAMPLE_ACCOUNTS: SampleAccount[] = [
  { id: "U-01", name: "Sample Citizen One", email: "citizen.one@example.com", role: "Citizen", cityId: "in-rj-jaipur", state: "Active" },
  { id: "U-02", name: "Sample Citizen Two", email: "citizen.two@example.com", role: "Citizen", cityId: "in-mh-pune", state: "Active" },
  { id: "U-03", name: "Sample Citizen Three", email: "citizen.three@example.com", role: "Citizen", cityId: "in-rj-jaipur", state: "Suspended" },
  { id: "A-01", name: "Sample Traffic Control Room", email: "control.room@example.org", role: "Authority", cityId: "in-rj-jaipur", state: "Active" },
  { id: "A-02", name: "Sample Traffic Police Unit", email: "police.unit@example.org", role: "Authority", cityId: "in-rj-jaipur", state: "Pending approval" },
  { id: "A-03", name: "Sample Road Works Office", email: "road.works@example.org", role: "Authority", cityId: "in-mh-pune", state: "Invited" },
  { id: "M-01", name: "Sample Platform Admin", email: "admin@example.com", role: "Admin", cityId: "in-rj-jaipur", state: "Active" },
];
