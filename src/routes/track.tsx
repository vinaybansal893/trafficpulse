import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { SampleDataBadge, SeverityBadge, StatusBadge } from "@/components/common/badges";
import { Field, fieldClass } from "@/components/common/Field";
import { HistoryList, StatusProgress } from "@/components/report/StatusProgress";
import { Button } from "@/components/ui/button";
import { getCity } from "@/lib/regions";
import { trackingCodeSchema } from "@/lib/report-schema";
import { SAMPLE_INCIDENTS, sampleHistoryFor, sampleIncidentByTrackingCode } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { INCIDENT_TYPES, type Incident } from "@/lib/traffic";

export const Route = createFileRoute("/track")({
  head: () => pageHead("Track a report", "Check the status of a traffic report with its tracking code."),
  component: TrackReport,
});

type Lookup = { kind: "idle" } | { kind: "invalid"; message: string } | { kind: "missing" } | { kind: "found"; report: Incident };

function TrackReport() {
  const [code, setCode] = useState("");
  const [lookup, setLookup] = useState<Lookup>({ kind: "idle" });
  const sampleCodes = SAMPLE_INCIDENTS.flatMap((incident) => (incident.trackingCode ? [incident.trackingCode] : []));

  const find = (raw: string) => {
    const parsed = trackingCodeSchema.safeParse(raw);
    if (!parsed.success) {
      setLookup({ kind: "invalid", message: parsed.error.issues[0]?.message ?? "Check the code and try again." });
      return;
    }
    const report = sampleIncidentByTrackingCode(parsed.data);
    setLookup(report ? { kind: "found", report } : { kind: "missing" });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    find(code);
  };

  return (
    <AuthFrame title="Track a report" subtitle="Enter the tracking code you were given when you reported.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field label="Tracking code" hint="Looks like TP-XXXX-XXXX-XXXX.">
          <input
            type="text"
            name="code"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            className={`${fieldClass} font-mono uppercase`}
          />
        </Field>
        <Button type="submit" className="w-full">
          Check status
        </Button>
      </form>

      <div className="mt-6" aria-live="polite">
        {lookup.kind === "invalid" ? (
          <p role="alert" className="text-sm text-severity-heavy">
            {lookup.message}
          </p>
        ) : null}
        {lookup.kind === "missing" ? (
          <p role="alert" className="text-sm text-muted-foreground">
            No report matches that code. Real codes will work once reporting is connected.
          </p>
        ) : null}
        {lookup.kind === "found" ? (
          <section className="space-y-4 rounded-lg border border-border bg-background/40 p-4" aria-label="Report status">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={lookup.report.status} />
              <SeverityBadge severity={lookup.report.severity} />
              <SampleDataBadge />
            </div>
            <div>
              <p className="font-medium text-foreground">{INCIDENT_TYPES[lookup.report.type].label}</p>
              <p className="text-sm text-muted-foreground">
                {lookup.report.location} · {getCity(lookup.report.cityId)?.name ?? "—"}
              </p>
            </div>
            <StatusProgress status={lookup.report.status} />
            <HistoryList events={sampleHistoryFor(lookup.report.id)} showPrivate={false} />
            <p className="text-xs text-muted-foreground">
              This page never shows who sent a report or who reviewed it.
            </p>
          </section>
        ) : null}
      </div>

      <div className="mt-8 rounded-lg border border-dashed border-border p-4">
        <p className="text-sm font-medium text-foreground">Try a sample code</p>
        <p className="mt-1 text-xs text-muted-foreground">For review only. These belong to sample reports, not real ones.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {sampleCodes.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => {
                setCode(sample);
                find(sample);
              }}
              className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-foreground hover:bg-accent"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        <Link to="/report" className="font-medium text-primary hover:underline">
          Report traffic
        </Link>{" "}
        ·{" "}
        <Link to="/" className="font-medium text-primary hover:underline">
          Back to website
        </Link>
      </p>
    </AuthFrame>
  );
}
