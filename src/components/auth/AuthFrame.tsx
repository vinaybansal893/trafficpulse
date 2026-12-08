import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import { cn } from "@/lib/utils";

/** Centered card used by the login and registration pages. */
export function AuthFrame({
  title,
  subtitle,
  wide = false,
  children,
}: {
  title: string;
  subtitle: string;
  /** Wider card for pages that hold a map. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-background px-4 py-10 text-foreground">
      <Link to="/" aria-label="TrafficPulse home">
        <Logo />
      </Link>
      <main
        className={cn(
          "mt-8 w-full rounded-2xl border border-border bg-card p-6 sm:p-8",
          wide ? "max-w-3xl" : "max-w-md",
        )}
      >
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-1.5 text-sm text-muted-foreground">{subtitle}</p>
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
