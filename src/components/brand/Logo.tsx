import { cn } from "@/lib/utils";

/** TrafficPulse mark: a pulse line inside a rounded tile, plus the wordmark. */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <rect width="32" height="32" rx="8" className="fill-primary" />
        <path
          d="M4 17h6l3-8 5 14 3-8h7"
          fill="none"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-primary-foreground"
        />
      </svg>
      <span
        className={cn(
          "font-display text-lg font-semibold tracking-tight",
          tone === "dark" ? "text-foreground" : "text-paper-foreground",
        )}
      >
        Traffic<span className="text-primary">Pulse</span>
      </span>
    </span>
  );
}
