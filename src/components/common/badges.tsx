import { FlaskConical } from "lucide-react";

import { cn } from "@/lib/utils";
import { SEVERITY, STATUS, type ReportStatus, type Severity } from "@/lib/traffic";

const pill = "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap";

/** Must sit next to anything rendered from src/lib/sample-data.ts. */
export function SampleDataBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(pill, "border-dashed border-primary/50 bg-primary/10 text-primary-glow", className)}
      title="Illustrative data for layout review only. Not real traffic."
    >
      <FlaskConical className="size-3" aria-hidden="true" />
      Sample design data
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: Severity }) {
  const meta = SEVERITY[severity];
  return (
    <span className={cn(pill, meta.badge)}>
      <span className={cn("size-1.5 rounded-full", meta.dot)} aria-hidden="true" />
      {meta.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: ReportStatus }) {
  const meta = STATUS[status];
  return <span className={cn(pill, meta.badge)}>{meta.label}</span>;
}

export function PlainBadge({ children }: { children: React.ReactNode }) {
  return <span className={cn(pill, "border-border bg-muted text-muted-foreground")}>{children}</span>;
}
