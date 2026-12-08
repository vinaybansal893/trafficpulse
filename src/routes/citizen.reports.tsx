import { createFileRoute } from "@tanstack/react-router";

import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { StatusProgress } from "@/components/report/StatusProgress";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { formatTimestamp, INCIDENT_TYPES } from "@/lib/traffic";

export const Route = createFileRoute("/citizen/reports")({
  head: () => pageHead("My reports", "Reports you submitted and where each one stands."),
  component: MyReports,
});

function MyReports() {
  const mine = SAMPLE_INCIDENTS.filter((incident) => incident.reporter === "registered");

  return (
    <>
      <PageHeader title="My reports" description="Every report you submit, with its progress from pending verification to resolved.">
        <SampleDataBadge />
      </PageHeader>
      <ul className="space-y-4">
        {mine.map((report) => (
          <li key={report.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-foreground">{report.title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {INCIDENT_TYPES[report.type].label} · {report.location} ·{" "}
                  <span className="font-mono text-xs">{report.id}</span>
                </p>
                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                  {report.lat.toFixed(4)}, {report.lng.toFixed(4)} · {formatTimestamp(report.observedAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <SeverityBadge severity={report.severity} />
                <StatusBadge status={report.status} />
              </div>
            </div>
            <div className="mt-5">
              <StatusProgress status={report.status} />
            </div>
          </li>
        ))}
      </ul>
      <Panel title="Status notifications" className="mt-6">
        <NotConnected
          title="Notifications come with accounts"
          body="When a report of yours is reviewed, verified, rejected or resolved, you will be told here and by email."
        />
      </Panel>
    </>
  );
}
