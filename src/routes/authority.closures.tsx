import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, fieldClass } from "@/components/common/Field";
import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { PageHeader, Panel, StageNote } from "@/components/dashboard/blocks";
import { Button } from "@/components/ui/button";
import { CITIES, DEFAULT_CITY_ID, cityLabel } from "@/lib/regions";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/authority/closures")({
  head: () => pageHead("Closures & diversions", "Publish official road closures and diversions."),
  component: Closures,
});

function Closures() {
  const [tried, setTried] = useState(false);
  const closures = SAMPLE_INCIDENTS.filter((incident) => incident.type === "roadblock");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <>
      <PageHeader title="Road closures & diversions" description="Official updates that citizens see as verified from the moment they are published." />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel title="Current closures and diversions" sample>
          <IncidentTable incidents={closures} showCity />
        </Panel>
        <Panel title="Publish an update">
          <form onSubmit={submit} className="space-y-4">
            <Field label="Update type">
              <select name="kind" className={fieldClass}>
                <option>Road closure</option>
                <option>Diversion</option>
                <option>Lane restriction</option>
              </select>
            </Field>
            <Field label="City">
              <select name="city" defaultValue={DEFAULT_CITY_ID} className={fieldClass}>
                {CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {cityLabel(city.id)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Road or stretch affected">
              <input type="text" name="road" required className={fieldClass} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Starts">
                <input type="datetime-local" name="starts" className={fieldClass} />
              </Field>
              <Field label="Ends">
                <input type="datetime-local" name="ends" className={fieldClass} />
              </Field>
            </div>
            <Field label="Suggested alternative route (optional)">
              <textarea name="alternative" rows={3} className={fieldClass} />
            </Field>
            <Button type="submit">Publish update</Button>
            {tried ? <StageNote>Publishing is not connected yet. Nothing was sent.</StageNote> : null}
          </form>
        </Panel>
      </div>
    </>
  );
}
