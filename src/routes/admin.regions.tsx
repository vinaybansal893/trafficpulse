import { createFileRoute } from "@tanstack/react-router";

import { PlainBadge } from "@/components/common/badges";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { CITIES, ROAD_SEGMENTS, getCity, getCountry, getRegion } from "@/lib/regions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/regions")({
  head: () => pageHead("Cities & regions", "Manage the countries, states and cities TrafficPulse covers."),
  component: RegionsPage,
});

function RegionsPage() {
  return (
    <>
      <PageHeader title="City and region management" description="The list of places TrafficPulse can work in. Every map and form reads from this list." />
      <div className="space-y-6">
        <Panel title="Cities" description="Read from the project's region list. Example entries show that more places can be added.">
          <div className="-mx-5 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-2 font-medium">City</th>
                  <th className="px-3 py-2 font-medium">State / region</th>
                  <th className="px-3 py-2 font-medium">Country</th>
                  <th className="px-3 py-2 font-medium">Map area (N, S, E, W)</th>
                  <th className="px-5 py-2 font-medium">Rollout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {CITIES.map((city) => {
                  const region = getRegion(city.regionId);
                  const country = region ? getCountry(region.countryId) : undefined;
                  const { north, south, east, west } = city.bounds;
                  return (
                    <tr key={city.id}>
                      <td className="px-5 py-3 font-medium text-foreground">{city.name}</td>
                      <td className="px-3 py-3 text-muted-foreground">{region?.name ?? "—"}</td>
                      <td className="px-3 py-3 text-muted-foreground">{country?.name ?? "—"}</td>
                      <td className="px-3 py-3 font-mono text-xs text-muted-foreground">
                        {north}, {south}, {east}, {west}
                      </td>
                      <td className="px-5 py-3">
                        <PlainBadge>{city.rollout === "launch" ? "Launch city" : "Example entry"}</PlainBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Panel>
        <Panel title="Road segments" description="Named stretches of road inside a city. Reports, incidents and future predictions attach to these.">
          <div className="-mx-5 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-5 py-2 font-medium">Road segment</th>
                  <th className="px-3 py-2 font-medium">City</th>
                  <th className="px-3 py-2 font-medium">Reference</th>
                  <th className="px-5 py-2 font-medium">Line on map</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {ROAD_SEGMENTS.map((segment) => (
                  <tr key={segment.id}>
                    <td className="px-5 py-3 font-medium text-foreground">{segment.name}</td>
                    <td className="px-3 py-3 text-muted-foreground">{getCity(segment.cityId)?.name ?? "—"}</td>
                    <td className="px-3 py-3 font-mono text-xs text-muted-foreground">{segment.id}</td>
                    <td className="px-5 py-3">
                      <PlainBadge>Stored with the database</PlainBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Cities without road segments yet still accept reports; each report keeps its own coordinates.
          </p>
        </Panel>
        <Panel title="Add or edit a place">
          <NotConnected title="Editing comes with the database" body="Adding countries, states, cities and road segments from this screen will be enabled once region data is stored in the database." />
        </Panel>
      </div>
    </>
  );
}
