import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { Button } from "@/components/ui/button";
import { cityLabel } from "@/lib/regions";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { INCIDENT_TYPES, type ReportStatus } from "@/lib/traffic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/authority/reports")({
  head: () => pageHead("Incoming reports", "Review and verify citizen traffic reports."),
  component: IncomingReports,
});

function IncomingReports() {
  const queue = SAMPLE_INCIDENTS.filter((incident) => incident.source === "citizen_report");
  const [selectedId, setSelectedId] = useState(queue[0]?.id ?? "");
  // Decisions live only on this screen for now; saving them needs the database.
  const [decisions, setDecisions] = useState<Record<string, ReportStatus>>({});

  const statusOf = (id: string, fallback: ReportStatus) => decisions[id] ?? fallback;
  const selected = queue.find((incident) => incident.id === selectedId);
  const decide = (status: ReportStatus) => {
    if (selected) setDecisions((current) => ({ ...current, [selected.id]: status }));
  };

  return (
    <>
      <PageHeader title="Incoming citizen reports" description="Pick a report, check it, then verify or reject it.">
        <SampleDataBadge />
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Panel title="Queue" description={`${queue.length} sample reports`}>
          <ul className="-m-2 space-y-1">
            {queue.map((incident) => (
              <li key={incident.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(incident.id)}
                  aria-pressed={incident.id === selectedId}
                  className={cn(
                    "w-full rounded-lg border px-3 py-3 text-left transition-colors",
                    incident.id === selectedId ? "border-primary bg-primary/10" : "border-transparent hover:bg-secondary",
                  )}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-muted-foreground">{incident.id}</span>
                    <StatusBadge status={statusOf(incident.id, incident.status)} />
                  </span>
                  <span className="mt-1.5 block text-sm font-medium text-foreground">{incident.title}</span>
                  <span className="block text-xs text-muted-foreground">{incident.location}</span>
                </button>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Verification" description="Decisions here are not saved yet.">
          {selected ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <SeverityBadge severity={selected.severity} />
                <StatusBadge status={statusOf(selected.id, selected.status)} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{selected.title}</h3>
                <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Type</dt>
                    <dd className="text-foreground">{INCIDENT_TYPES[selected.type].label}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Location</dt>
                    <dd className="text-foreground">{selected.location}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">City</dt>
                    <dd className="text-foreground">{cityLabel(selected.cityId)}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Coordinates</dt>
                    <dd className="font-mono text-foreground">
                      {selected.lat.toFixed(3)}, {selected.lng.toFixed(3)}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => decide("verified")}>Verify</Button>
                <Button variant="secondary" onClick={() => decide("under_review")}>
                  Keep under review
                </Button>
                <Button variant="outline" onClick={() => decide("rejected")}>
                  Reject
                </Button>
              </div>
            </div>
          ) : (
            <NotConnected title="No report selected" body="Choose a report from the queue." />
          )}
        </Panel>
      </div>
    </>
  );
}
