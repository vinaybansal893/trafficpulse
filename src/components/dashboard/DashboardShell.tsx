import { Link } from "@tanstack/react-router";
import { ArrowLeft, Eye } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/Logo";
import { ROLE_NAV, ROLE_ORDER, type Role } from "@/lib/navigation";

const navLink =
  "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground data-[status=active]:bg-primary/15 data-[status=active]:text-foreground";

/**
 * Frame shared by the Citizen, Authority and Admin areas: side menu, top bar, page content.
 * The menu comes from ROLE_NAV, so each role only sees its own pages.
 */
export function DashboardShell({ role, children }: { role: Role; children: ReactNode }) {
  const nav = ROLE_NAV[role];

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden border-r border-sidebar-border bg-sidebar lg:flex lg:flex-col">
        <div className="px-5 py-5">
          <Link to="/" aria-label="TrafficPulse home">
            <Logo />
          </Link>
        </div>
        <div className="px-5 pb-3">
          <p className="text-xs tracking-wider text-muted-foreground uppercase">{nav.label} dashboard</p>
          <p className="mt-0.5 text-sm text-foreground">{nav.tagline}</p>
        </div>
        <nav aria-label={`${nav.label} menu`} className="flex-1 space-y-1 px-3 py-2">
          {nav.items.map((item) => (
            <Link key={item.to} to={item.to} activeOptions={{ exact: item.exact }} className={navLink}>
              <item.icon className="size-4 shrink-0" aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <Link to="/" className={navLink}>
            <ArrowLeft className="size-4 shrink-0" aria-hidden="true" />
            Back to website
          </Link>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <Link to="/" aria-label="TrafficPulse home" className="lg:hidden">
              <Logo />
            </Link>
            <p className="hidden items-center gap-2 text-sm text-muted-foreground lg:flex">
              <Eye className="size-4 text-primary" aria-hidden="true" />
              Preview mode — sign-in is not connected yet, so you can open any role.
            </p>
            <div
              role="group"
              aria-label="Switch dashboard role"
              className="flex items-center gap-1 rounded-lg border border-border bg-card p-1"
            >
              {ROLE_ORDER.map((key) => (
                <Link
                  key={key}
                  to={ROLE_NAV[key].home}
                  aria-current={key === role ? "page" : undefined}
                  className="rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:bg-primary aria-[current=page]:text-primary-foreground"
                >
                  {ROLE_NAV[key].label}
                </Link>
              ))}
            </div>
          </div>
          <nav
            aria-label={`${nav.label} menu`}
            className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden"
          >
            {nav.items.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="flex shrink-0 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium whitespace-nowrap text-muted-foreground data-[status=active]:bg-primary/15 data-[status=active]:text-foreground"
              >
                <item.icon className="size-4" aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
