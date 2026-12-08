import { CircleDashed, PlugZap, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { SampleDataBadge } from "@/components/common/badges";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      {children ? <div className="flex shrink-0 flex-wrap gap-2">{children}</div> : null}
    </div>
  );
}

/** A titled card. Pass `sample` whenever its content comes from sample-data.ts. */
export function Panel({
  title,
  description,
  sample = false,
  className,
  children,
}: {
  title: string;
  description?: string;
  sample?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("min-w-0 rounded-xl border border-border bg-card", className)}>
      <header className="flex flex-wrap items-start justify-between gap-2 border-b border-border px-5 py-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-card-foreground">{title}</h2>
          {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {sample ? <SampleDataBadge /> : null}
      </header>
      <div className="p-5">{children}</div>
    </section>
  );
}

/** A headline number. Shows a dash until real data is connected: we never invent figures. */
export function StatCard({ label, hint, icon: Icon }: { label: string; hint: string; icon: LucideIcon }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">{label}</p>
        <Icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
      </div>
      <p className="mt-3 font-mono text-3xl font-medium text-foreground" aria-label="No data yet">
        —
      </p>
      <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
        <CircleDashed className="size-3 shrink-0" aria-hidden="true" />
        {hint}
      </p>
    </div>
  );
}

/** Empty state for anything that needs real data or a later build stage. */
export function NotConnected({ title, body, className }: { title: string; body: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex min-h-40 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-background/40 px-6 py-8 text-center",
        className,
      )}
    >
      <PlugZap className="size-5 text-muted-foreground" aria-hidden="true" />
      <p className="mt-3 text-sm font-medium text-foreground">{title}</p>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

/** Inline note shown after pressing a button whose saving is not built yet. */
export function StageNote({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="rounded-md border border-primary/30 bg-primary/10 px-3 py-2 text-sm text-foreground">
      {children}
    </p>
  );
}
