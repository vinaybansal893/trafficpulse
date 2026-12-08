import { MapPin } from "lucide-react";
import { useMemo, useState } from "react";

import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { MapCanvas, type MapMarker } from "@/components/map/MapCanvas";
import { RegionPicker } from "@/components/map/RegionPicker";
import { DEFAULT_CITY_ID, cityLabel, getCity } from "@/lib/regions";
import { sampleIncidentsForCity } from "@/lib/sample-data";
import {
  INCIDENT_TYPES,
  SEVERITY,
  SEVERITY_ORDER,
  SOURCE,
  formatTimestamp,
  isOfficialRecord,
  type Severity,
} from "@/lib/traffic";
import { cn } from "@/lib/utils";

export function SeverityLegend({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 text-xs", className)} aria-label="Traffic severity legend">
      {SEVERITY_ORDER.map((level) => (
        <li key={level} className="flex items-center gap-1.5">
          <span className={cn("size-2.5 rounded-full", SEVERITY[level].dot)} aria-hidden="true" />
          <span className="font-medium">{SEVERITY[level].label}</span>
          <span className="opacity-70">· {SEVERITY[level].hint}</span>
        </li>
      ))}
    </ul>
  );
}

/** Explains the two marker styles: filled = official, hollow = not yet verified. */
export function VerificationLegend({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 text-xs", className)} aria-label="Marker style legend">
      <li className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full bg-foreground" aria-hidden="true" />
        <span className="font-medium">Filled</span>
        <span className="opacity-70">· Verified or official</span>
      </li>
      <li className="flex items-center gap-1.5">
        <span className="size-2.5 rounded-full border-2 border-foreground" aria-hidden="true" />
        <span className="font-medium">Hollow</span>
        <span className="opacity-70">· Citizen report, not yet verified</span>
      </li>
    </ul>
  );
}

const toggleClass =
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors";
const toggleOn = "border-border bg-secondary text-foreground";
const toggleOff = "border-border/60 text-muted-foreground line-through";

/**
 * Traffic map panel: a real street map with one marker per record, placed by its coordinates.
 * Verified/official records and unverified citizen reports are drawn differently and can be
 * shown or hidden separately.
 */
export function TrafficMap({ showFilters = true, className }: { showFilters?: boolean; className?: string }) {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [hidden, setHidden] = useState<Severity[]>([]);
  const [showOfficial, setShowOfficial] = useState(true);
  const [showUnverified, setShowUnverified] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const city = getCity(cityId);

  const incidents = useMemo(
    () =>
      sampleIncidentsForCity(cityId).filter((incident) => {
        if (incident.status === "rejected") return false;
        if (hidden.includes(incident.severity)) return false;
        return isOfficialRecord(incident) ? showOfficial : showUnverified;
      }),
    [cityId, hidden, showOfficial, showUnverified],
  );

  const markers = useMemo<MapMarker[]>(
    () =>
      incidents.map((incident) => {
        const official = isOfficialRecord(incident);
        return {
          id: incident.id,
          lat: incident.lat,
          lng: incident.lng,
          label: `${official ? "Verified" : "Unverified"} · ${SEVERITY[incident.severity].label}: ${incident.title}, ${incident.location}`,
          dotClass: SEVERITY[incident.severity].dot,
          outlineClass: SEVERITY[incident.severity].outline,
          hollow: !official,
          active: incident.id === selectedId,
        };
      }),
    [incidents, selectedId],
  );

  const selected = incidents.find((incident) => incident.id === selectedId);

  const toggleSeverity = (level: Severity) =>
    setHidden((current) => (current.includes(level) ? current.filter((item) => item !== level) : [...current, level]));

  return (
    <div className={cn("space-y-4", className)}>
      {showFilters ? (
        <div className="space-y-3">
          <RegionPicker
            cityId={cityId}
            onChange={(next) => {
              setCityId(next);
              setSelectedId(null);
            }}
          />
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by verification">
            <button
              type="button"
              aria-pressed={showOfficial}
              onClick={() => setShowOfficial((value) => !value)}
              className={cn(toggleClass, showOfficial ? toggleOn : toggleOff)}
            >
              <span className="size-2 rounded-full bg-foreground" aria-hidden="true" />
              Verified incidents
            </button>
            <button
              type="button"
              aria-pressed={showUnverified}
              onClick={() => setShowUnverified((value) => !value)}
              className={cn(toggleClass, showUnverified ? toggleOn : toggleOff)}
            >
              <span className="size-2 rounded-full border-2 border-foreground" aria-hidden="true" />
              Unverified reports
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by severity">
            {SEVERITY_ORDER.map((level) => {
              const active = !hidden.includes(level);
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleSeverity(level)}
                  className={cn(toggleClass, active ? toggleOn : toggleOff)}
                >
                  <span className={cn("size-2 rounded-full", SEVERITY[level].dot)} aria-hidden="true" />
                  {SEVERITY[level].label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {city ? (
        <MapCanvas
          bounds={city.bounds}
          markers={markers}
          interactive={showFilters}
          onMarkerSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
        >
          <div className="pointer-events-none absolute top-3 left-3 z-[1000] flex max-w-[75%] flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-2.5 py-1 text-xs font-medium text-foreground">
              <MapPin className="size-3 text-primary" aria-hidden="true" />
              {cityLabel(city.id)}
            </span>
            <SampleDataBadge className="bg-background/90" />
          </div>
        </MapCanvas>
      ) : (
        <p className="text-sm text-muted-foreground">No city selected.</p>
      )}

      <div className="space-y-2">
        <SeverityLegend className="text-muted-foreground" />
        <VerificationLegend className="text-muted-foreground" />
      </div>

      {showFilters ? (
        <div className="rounded-lg border border-border bg-background/40 p-4" aria-live="polite">
          {selected ? (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <SeverityBadge severity={selected.severity} />
                <StatusBadge status={selected.status} />
                <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
              </div>
              <p className="font-medium text-foreground">{selected.title}</p>
              <p className="text-sm text-muted-foreground">
                {INCIDENT_TYPES[selected.type].label} · {selected.location} · {SOURCE[selected.source].label}
              </p>
              <p className="font-mono text-xs text-muted-foreground">
                {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)} · observed {formatTimestamp(selected.observedAt)}
              </p>
              {isOfficialRecord(selected) ? null : (
                <p className="text-xs text-muted-foreground">
                  Not yet verified by a traffic authority. Treat as unconfirmed.
                </p>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {incidents.length > 0
                ? "Select a marker on the map to see its details."
                : "No markers match these filters."}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
