import { createFileRoute } from "@tanstack/react-router";

import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { isOfficialRecord } from "@/lib/traffic";

export const Route = createFileRoute("/authority/incidents")({
  head: () => pageHead("Incident management", "Manage verified and active traffic incidents."),
  component: Incidents,
});

function Incidents() {
  const active = SAMPLE_INCIDENTS.filter((incident) => isOfficialRecord(incident) && incident.status === "verified");
  const closed = SAMPLE_INCIDENTS.filter((incident) => incident.status === "resolved");

  return (
    <>
      <PageHeader title="Incident management" description="Verified incidents you are handling, and those already resolved." />
      <div className="space-y-6">
        <Panel title="Active incidents" description="Verified citizen reports and official sources, still affecting traffic. Unverified reports are in Incoming reports." sample>
          <IncidentTable incidents={active} showCity />
        </Panel>
        <Panel title="Resolved" sample>
          <IncidentTable incidents={closed} showCity />
        </Panel>
        <Panel title="Incident actions">
          <NotConnected
            title="Editing comes in the next stage"
            body="Updating severity, adding notes and marking incidents resolved will be enabled once the database is connected."
          />
        </Panel>
      </div>
    </>
  );
}
