import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { PageHeader } from "@/components/dashboard/blocks";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { INCIDENT_TYPES, STATUS, STATUS_STEPS } from "@/lib/traffic";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/citizen/reports")({
  head: () => pageHead("My reports", "Reports you submitted and where each one stands."),
  component: MyReports,
});

function MyReports() {
  const mine = SAMPLE_INCIDENTS.filter((incident) => incident.source === "citizen_report").slice(0, 4);

  return (
    <>
      <PageHeader title="My reports" description="Every report you submit, with its progress from pending verification to resolved.">
        <SampleDataBadge />
      </PageHeader>
      <ul className="space-y-4">
        {mine.map((report) => {
          const reached = STATUS_STEPS.indexOf(report.status);
          return (
            <li key={report.id} className="rounded-xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium text-foreground">{report.title}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {INCIDENT_TYPES[report.type].label} · {report.location} ·{" "}
                    <span className="font-mono text-xs">{report.id}</span>
                  </p>
                </div>
                <div className="flex gap-2">
                  <SeverityBadge severity={report.severity} />
                  <StatusBadge status={report.status} />
                </div>
              </div>
              <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Report progress">
                {STATUS_STEPS.map((step, index) => {
                  const done = index <= reached;
                  return (
                    <li key={step}>
                      <div className={cn("h-1 rounded-full", done ? "bg-primary" : "bg-secondary")} />
                      <p className={cn("mt-2 flex items-center gap-1 text-xs", done ? "text-foreground" : "text-muted-foreground")}>
                        {done ? <Check className="size-3 text-primary" aria-hidden="true" /> : null}
                        {STATUS[step].label}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ul>
    </>
  );
}
