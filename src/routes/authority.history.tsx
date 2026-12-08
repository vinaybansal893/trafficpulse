import { createFileRoute } from "@tanstack/react-router";

import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/authority/history")({
  head: () => pageHead("Historical traffic", "Past incidents and congestion patterns for your area."),
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <>
      <PageHeader title="Historical traffic information" description="Past incidents and congestion patterns. This history is also what future predictions will learn from." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Incidents over time">
          <NotConnected title="No history yet" body="A chart of incidents per day appears once reports are being stored." className="min-h-64" />
        </Panel>
        <Panel title="Congestion by time of day">
          <NotConnected title="No history yet" body="Peak-hour patterns appear once enough verified reports exist." className="min-h-64" />
        </Panel>
        <Panel title="Most affected roads" className="lg:col-span-2">
          <NotConnected title="No history yet" body="A ranked list of roads by incident count appears once reports are being stored." />
        </Panel>
      </div>
    </>
  );
}
