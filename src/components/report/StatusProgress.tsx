import { Check } from "lucide-react";

import { formatTimestamp, STATUS, STATUS_STEPS, type ReportStatus, type VerificationEvent } from "@/lib/traffic";
import { cn } from "@/lib/utils";

/** Four-step progress line. A rejected report shows a plain message instead. */
export function StatusProgress({ status }: { status: ReportStatus }) {
  if (status === "rejected") {
    return (
      <p className="rounded-md border border-severity-severe/30 bg-severity-severe/10 px-3 py-2 text-sm text-foreground">
        This report was reviewed and could not be confirmed.
      </p>
    );
  }
  const reached = STATUS_STEPS.indexOf(status);
  return (
    <ol className="grid grid-cols-4 gap-2" aria-label="Report progress">
      {STATUS_STEPS.map((step, index) => {
        const done = index <= reached;
        return (
          <li key={step}>
            <div className={cn("h-1 rounded-full", done ? "bg-primary" : "bg-secondary")} />
            <p className={cn("mt-2 flex items-start gap-1 text-xs", done ? "text-foreground" : "text-muted-foreground")}>
              {done ? <Check className="mt-0.5 size-3 shrink-0 text-primary" aria-hidden="true" /> : null}
              {STATUS[step].label}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Status changes, oldest first.
 * `showPrivate` adds the authority account and its note; public tracking leaves them out.
 */
export function HistoryList({ events, showPrivate }: { events: VerificationEvent[]; showPrivate: boolean }) {
  if (events.length === 0) {
    return <p className="text-sm text-muted-foreground">No history recorded yet.</p>;
  }
  return (
    <ol className="space-y-3" aria-label="Verification history">
      {events.map((event) => (
        <li key={event.id} className="border-l-2 border-border pl-3">
          <p className="text-sm font-medium text-foreground">{STATUS[event.to].label}</p>
          <p className="text-xs text-muted-foreground">
            {formatTimestamp(event.at)}
            {showPrivate ? ` · ${event.actor}` : ""}
          </p>
          {showPrivate && event.note ? <p className="mt-1 text-sm text-muted-foreground">{event.note}</p> : null}
        </li>
      ))}
    </ol>
  );
}
