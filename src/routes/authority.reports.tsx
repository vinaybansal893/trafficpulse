import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { PlainBadge, SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { Field, fieldClass } from "@/components/common/Field";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { HistoryList } from "@/components/report/StatusProgress";
import { Button } from "@/components/ui/button";
import { cityLabel } from "@/lib/regions";
import { SAMPLE_INCIDENTS, SAMPLE_PREVIEW_AUTHORITY, sampleHistoryFor } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import {
  canTransition,
  formatTimestamp,
  INCIDENT_TYPES,
  SOURCE,
  type ReportStatus,
  type VerificationEvent,
} from "@/lib/traffic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/authority/reports")({
  head: () => pageHead("Incoming reports", "Review and verify citizen traffic reports."),
  component: IncomingReports,
});

const actions: { to: ReportStatus; label: string; variant: "default" | "secondary" | "outline"; needsNote: boolean }[] = [
  { to: "under_review", label: "Start review", variant: "secondary", needsNote: false },
  { to: "verified", label: "Verify", variant: "default", needsNote: false },
  { to: "rejected", label: "Reject", variant: "outline", needsNote: true },
  { to: "resolved", label: "Resolve", variant: "outline", needsNote: true },
];

function IncomingReports() {
  const queue = SAMPLE_INCIDENTS.filter((incident) => incident.source === "citizen_report");
  const [selectedId, setSelectedId] = useState(queue[0]?.id ?? "");
  // Decisions live only on this screen for now; saving them needs the database.
  const [localEvents, setLocalEvents] = useState<VerificationEvent[]>([]);
  const [note, setNote] = useState("");
  const [problem, setProblem] = useState<string | null>(null);

  const historyOf = (id: string) => [...sampleHistoryFor(id), ...localEvents.filter((event) => event.incidentId === id)];
  const statusOf = (id: string, fallback: ReportStatus) => historyOf(id).at(-1)?.to ?? fallback;

  const selected = queue.find((incident) => incident.id === selectedId);
  const current = selected ? statusOf(selected.id, selected.status) : null;

  const decide = (to: ReportStatus, needsNote: boolean) => {
    if (!selected || !current || !canTransition(current, to)) return;
    if (needsNote && note.trim() === "") {
      setProblem("Add a note explaining this decision. It is kept in the history.");
      return;
    }
    setLocalEvents((events) => [
      ...events,
      {
        id: `L-${events.length + 1}`,
        incidentId: selected.id,
        from: current,
        to,
        actor: SAMPLE_PREVIEW_AUTHORITY,
        at: new Date().toISOString(),
        note: note.trim(),
      },
    ]);
    setNote("");
    setProblem(null);
  };

  return (
    <>
      <PageHeader title="Incoming citizen reports" description="Pick a report, check it, then verify, reject or resolve it. Every decision is added to its history.">
        <SampleDataBadge />
      </PageHeader>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <Panel title="Queue" description={`${queue.length} sample citizen reports`}>
          <ul className="-m-2 space-y-1">
            {queue.map((incident) => (
              <li key={incident.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(incident.id);
                    setNote("");
                    setProblem(null);
                  }}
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
          {selected && current ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <SeverityBadge severity={selected.severity} />
                <StatusBadge status={current} />
                <PlainBadge>{SOURCE[selected.source].label}</PlainBadge>
                <PlainBadge>{selected.reporter === "guest" ? "Guest reporter" : "Registered citizen"}</PlainBadge>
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
                      {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Observed</dt>
                    <dd className="text-foreground">{formatTimestamp(selected.observedAt)}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-3">
                <Field label="Verification or resolution note" hint="Required when rejecting or resolving.">
                  <textarea
                    rows={2}
                    maxLength={500}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    className={fieldClass}
                  />
                </Field>
                <div className="flex flex-wrap gap-2">
                  {actions.map((action) => (
                    <Button
                      key={action.to}
                      variant={action.variant}
                      disabled={!canTransition(current, action.to)}
                      onClick={() => decide(action.to, action.needsNote)}
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
                {problem ? (
                  <p role="alert" className="text-sm text-severity-heavy">
                    {problem}
                  </p>
                ) : null}
              </div>

              <div>
                <h3 className="mb-3 text-sm font-semibold text-foreground">Verification history</h3>
                <HistoryList events={historyOf(selected.id)} showPrivate />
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
