import { createFileRoute } from "@tanstack/react-router";

import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/analytics")({
  head: () => pageHead("Platform analytics", "Usage and report quality across TrafficPulse."),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Platform analytics" description="How the platform is used and how reliable its reports are." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Reports per day">
          <NotConnected title="No data yet" body="Appears once reports are being stored." className="min-h-64" />
        </Panel>
        <Panel title="Verification rate">
          <NotConnected title="No data yet" body="Share of citizen reports confirmed by authorities." className="min-h-64" />
        </Panel>
        <Panel title="Activity by city">
          <NotConnected title="No data yet" body="Compares reporting activity across connected cities." className="min-h-64" />
        </Panel>
        <Panel title="Prediction accuracy">
          <NotConnected title="Prediction engine not built" body="Once predictions exist, this compares the 15, 30 and 60 minute forecasts with what actually happened." className="min-h-64" />
        </Panel>
      </div>
    </>
  );
}
