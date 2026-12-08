import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, FileText, Radio, TriangleAlert } from "lucide-react";

import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { PageHeader, Panel, StatCard } from "@/components/dashboard/blocks";
import { TrafficMap } from "@/components/map/TrafficMap";
import { Button } from "@/components/ui/button";
import { DEFAULT_CITY_ID } from "@/lib/regions";
import { sampleIncidentsForCity } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/citizen/")({
  head: () => pageHead("Citizen overview", "Your traffic overview, map and recent reports."),
  component: CitizenOverview,
});

function CitizenOverview() {
  return (
    <>
      <PageHeader title="Traffic overview" description="What is happening on the roads in your city, and where your own reports stand.">
        <Button asChild>
          <Link to="/citizen/report">
            <TriangleAlert className="size-4" aria-hidden="true" />
            Report traffic
          </Link>
        </Button>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active incidents nearby" hint="Needs live data" icon={Radio} />
        <StatCard label="Roads with heavy traffic" hint="Needs live data" icon={TriangleAlert} />
        <StatCard label="My reports" hint="Needs your account" icon={FileText} />
        <StatCard label="My reports verified" hint="Needs your account" icon={CheckCircle2} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6">
        <Panel title="Traffic map" description="Reported incidents by location.">
          <TrafficMap />
        </Panel>
        <Panel title="Recent reports in your city" description="Newest first." sample>
          <IncidentTable incidents={sampleIncidentsForCity(DEFAULT_CITY_ID).slice(0, 4)} />
        </Panel>
      </div>
    </>
  );
}
