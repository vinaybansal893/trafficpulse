import { MapPin } from "lucide-react";
import { useState } from "react";

import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { RegionPicker } from "@/components/map/RegionPicker";
import { DEFAULT_CITY_ID, cityLabel, getCity, projectToBounds } from "@/lib/regions";
import { sampleIncidentsForCity } from "@/lib/sample-data";
import { INCIDENT_TYPES, SEVERITY, SEVERITY_ORDER, SOURCE, type Severity } from "@/lib/traffic";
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

/**
 * Traffic map panel.
 *
 * Markers are placed from latitude/longitude against the selected city's bounds, so it
 * works for any city in the catalogue. The background is a schematic placeholder: a real
 * street map and live traffic layers plug into this same component in a later stage.
 */
export function TrafficMap({ showFilters = true, className }: { showFilters?: boolean; className?: string }) {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [hidden, setHidden] = useState<Severity[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const city = getCity(cityId);
  const incidents = sampleIncidentsForCity(cityId).filter((incident) => !hidden.includes(incident.severity));
  const selected = incidents.find((incident) => incident.id === selectedId);

  const toggle = (level: Severity) =>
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
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by severity">
            {SEVERITY_ORDER.map((level) => {
              const active = !hidden.includes(level);
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggle(level)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-border bg-secondary text-foreground"
                      : "border-border/60 text-muted-foreground line-through",
                  )}
                >
                  <span className={cn("size-2 rounded-full", SEVERITY[level].dot)} aria-hidden="true" />
                  {SEVERITY[level].label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-sidebar sm:aspect-[16/10]">
        <svg viewBox="0 0 160 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <pattern id="tp-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M10 0H0V10" fill="none" className="stroke-foreground/5" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="160" height="100" fill="url(#tp-grid)" />
          <g fill="none" className="stroke-foreground/15" strokeWidth="1.4" strokeLinecap="round">
            <path d="M-5 62C30 55 55 70 85 52S130 30 165 38" />
            <path d="M48-5C52 25 40 45 58 70S70 95 66 105" />
            <path d="M112-5C104 20 118 42 106 64S96 90 100 105" />
          </g>
          <g fill="none" className="stroke-foreground/8" strokeWidth="0.7" strokeLinecap="round">
            <path d="M-5 28C35 34 70 20 100 26S140 12 165 16" />
            <path d="M-5 86C40 80 80 92 120 82S150 78 165 84" />
            <path d="M20-5C24 30 14 60 26 105" />
            <path d="M140-5C134 30 146 70 136 105" />
          </g>
        </svg>

        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground">
            <MapPin className="size-3 text-primary" aria-hidden="true" />
            {city ? cityLabel(city.id) : "No city selected"}
          </span>
          <SampleDataBadge className="bg-background/80" />
        </div>

        {city
          ? incidents.map((incident) => {
              const position = projectToBounds(incident, city.bounds);
              const active = incident.id === selectedId;
              return (
                <button
                  key={incident.id}
                  type="button"
                  onClick={() => setSelectedId(active ? null : incident.id)}
                  aria-pressed={active}
                  aria-label={`${SEVERITY[incident.severity].label}: ${incident.title}, ${incident.location}`}
                  style={{ left: `${position.x}%`, top: `${position.y}%` }}
                  className="absolute flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
                >
                  <span
                    className={cn(
                      "absolute size-6 rounded-full opacity-25",
                      SEVERITY[incident.severity].dot,
                      active && "size-8 opacity-40",
                    )}
                    aria-hidden="true"
                  />
                  <span
                    className={cn("size-3 rounded-full ring-2 ring-background", SEVERITY[incident.severity].dot)}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          : null}

        <p className="absolute right-3 bottom-3 max-w-[70%] rounded-md bg-background/80 px-2.5 py-1 text-right text-[11px] text-muted-foreground">
          Schematic placeholder — street map and live traffic connect later
        </p>
      </div>

      <SeverityLegend className="text-muted-foreground" />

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
