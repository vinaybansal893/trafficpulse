import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, FileText, Globe, Users } from "lucide-react";

import { NotConnected, PageHeader, Panel, StatCard } from "@/components/dashboard/blocks";
import { ROLE_NAV } from "@/lib/navigation";
import { CITIES, COUNTRIES, REGIONS } from "@/lib/regions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/")({
  head: () => pageHead("Admin overview", "Platform administration for TrafficPulse."),
  component: AdminOverview,
});

function AdminOverview() {
  const sections = ROLE_NAV.admin.items.filter((item) => !item.exact);

  return (
    <>
      <PageHeader title="Platform overview" description="Accounts, coverage and report quality across every city." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Registered citizens" hint="Needs live data" icon={Users} />
        <StatCard label="Authority accounts" hint="Needs live data" icon={BadgeCheck} />
        <StatCard label="Reports this week" hint="Needs live data" icon={FileText} />
        <StatCard label="Reports flagged" hint="Needs live data" icon={Globe} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Coverage set up" description="Counted from the region list in this project, not sample data.">
          <dl className="grid grid-cols-3 gap-4 text-center">
            {[
              { label: "Countries", value: COUNTRIES.length },
              { label: "States / regions", value: REGIONS.length },
              { label: "Cities", value: CITIES.length },
            ].map((item) => (
              <div key={item.label} className="rounded-lg border border-border bg-background/40 p-4">
                <dd className="font-mono text-3xl text-foreground">{item.value}</dd>
                <dt className="mt-1 text-xs text-muted-foreground">{item.label}</dt>
              </div>
            ))}
          </dl>
        </Panel>
        <Panel title="Admin areas">
          <ul className="-my-2 divide-y divide-border">
            {sections.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="flex items-center gap-3 py-3 text-sm font-medium text-foreground hover:text-primary">
                  <item.icon className="size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="min-w-0 flex-1">{item.label}</span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Recent platform activity" className="lg:col-span-2">
          <NotConnected title="No activity yet" body="Sign-ups, approvals and moderation actions will be listed here once accounts are connected." />
        </Panel>
      </div>
    </>
  );
}
