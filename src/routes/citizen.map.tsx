import { createFileRoute } from "@tanstack/react-router";

import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { TrafficMap } from "@/components/map/TrafficMap";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/citizen/map")({
  head: () => pageHead("Traffic map", "Incidents on a map, filtered by country, state, city and severity."),
  component: CitizenMap,
});

function CitizenMap() {
  return (
    <>
      <PageHeader title="Traffic map" description="Choose a country, state and city, then filter markers by severity." />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        <Panel title="Incident map">
          <TrafficMap />
        </Panel>
        <Panel title="Live layers" description="Reserved for future integrations.">
          <NotConnected
            title="No live feeds connected"
            body="Live traffic speed, cameras and congestion predictions will appear as map layers here."
          />
        </Panel>
      </div>
    </>
  );
}
