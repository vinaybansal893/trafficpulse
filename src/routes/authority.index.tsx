import { createFileRoute, Link } from "@tanstack/react-router";
import { Construction, Inbox, Radio, ShieldCheck } from "lucide-react";

import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { PageHeader, Panel, StatCard } from "@/components/dashboard/blocks";
import { TrafficMap } from "@/components/map/TrafficMap";
import { Button } from "@/components/ui/button";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/authority/")({
  head: () => pageHead("Authority overview", "Official traffic overview for traffic authorities."),
  component: AuthorityOverview,
});

function AuthorityOverview() {
  const waiting = SAMPLE_INCIDENTS.filter((item) => item.status === "pending_verification" || item.status === "under_review");

  return (
    <>
      <PageHeader title="Official traffic overview" description="Your area at a glance: what needs checking and what is currently active.">
        <Button asChild>
          <Link to="/authority/reports">
            <Inbox className="size-4" aria-hidden="true" />
            Review reports
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Reports awaiting review" hint="Needs live data" icon={Inbox} />
        <StatCard label="Verified today" hint="Needs live data" icon={ShieldCheck} />
        <StatCard label="Active incidents" hint="Needs live data" icon={Radio} />
        <StatCard label="Closures & diversions" hint="Needs live data" icon={Construction} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6">
        <Panel title="Area map" description="Citizen reports and official updates together.">
          <TrafficMap />
        </Panel>
        <Panel title="Waiting for verification" description="Citizen reports not yet confirmed." sample>
          <IncidentTable incidents={waiting} showCity />
        </Panel>
      </div>
    </>
  );
}
