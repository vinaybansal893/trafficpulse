import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, fieldClass } from "@/components/common/Field";
import { PageHeader, Panel, StageNote } from "@/components/dashboard/blocks";
import { SeverityLegend } from "@/components/map/TrafficMap";
import { Button } from "@/components/ui/button";
import { CITIES, DEFAULT_CITY_ID, cityLabel } from "@/lib/regions";
import { pageHead } from "@/lib/seo";
import { INCIDENT_TYPES, SEVERITY, SEVERITY_ORDER, type IncidentType } from "@/lib/traffic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/citizen/report")({
  head: () => pageHead("Report traffic", "Report an incident, congestion, a roadblock or an accident."),
  component: ReportTraffic,
});

const typeKeys = Object.keys(INCIDENT_TYPES) as IncidentType[];

function ReportTraffic() {
  const [type, setType] = useState<IncidentType>("congestion");
  const [tried, setTried] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <>
      <PageHeader title="Report traffic" description="Tell us what you see. A traffic authority reviews each report before it is marked verified." />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel title="New report">
          <form onSubmit={submit} className="space-y-5">
            <fieldset>
              <legend className="text-sm font-medium text-foreground">What are you reporting?</legend>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {typeKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={type === key}
                    onClick={() => setType(key)}
                    className={cn(
                      "rounded-lg border px-4 py-3 text-left transition-colors",
                      type === key ? "border-primary bg-primary/15" : "border-border bg-background hover:bg-secondary",
                    )}
                  >
                    <span className="block text-sm font-medium text-foreground">{INCIDENT_TYPES[key].label}</span>
                    <span className="block text-xs text-muted-foreground">{INCIDENT_TYPES[key].description}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="City">
                <select name="city" defaultValue={DEFAULT_CITY_ID} className={fieldClass}>
                  {CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {cityLabel(city.id)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="How bad is it?">
                <select name="severity" defaultValue="moderate" className={fieldClass}>
                  {SEVERITY_ORDER.map((level) => (
                    <option key={level} value={level}>
                      {SEVERITY[level].label} — {SEVERITY[level].hint}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Where is it?" hint="Road name, landmark or junction. Picking a point on the map comes later.">
              <input type="text" name="location" required className={fieldClass} />
            </Field>
            <Field label="Details (optional)">
              <textarea name="details" rows={4} className={fieldClass} />
            </Field>
            <Button type="submit">Submit report</Button>
            {tried ? <StageNote>Saving reports is not connected yet. Nothing was sent.</StageNote> : null}
          </form>
        </Panel>
        <Panel title="Severity guide">
          <SeverityLegend className="flex-col text-muted-foreground" />
        </Panel>
      </div>
    </>
  );
}
