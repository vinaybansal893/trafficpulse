import { createFileRoute } from "@tanstack/react-router";

import { PageHeader, Panel } from "@/components/dashboard/blocks";
import { SeverityLegend } from "@/components/map/TrafficMap";
import { ReportForm } from "@/components/report/ReportForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/citizen/report")({
  head: () => pageHead("Report traffic", "Report congestion, an accident, a roadblock or a road condition."),
  component: ReportTraffic,
});

function ReportTraffic() {
  return (
    <>
      <PageHeader title="Report traffic" description="Tell us what you see. A traffic authority reviews each report before it is marked verified." />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Panel title="New report">
          <ReportForm mode="citizen" />
        </Panel>
        <div className="space-y-6">
          <Panel title="Severity guide">
            <SeverityLegend className="flex-col text-muted-foreground" />
          </Panel>
          <Panel title="What happens next">
            <p className="text-sm text-muted-foreground">
              Your report starts as Pending verification and appears as unverified. It moves to My reports, where you
              can follow each step.
            </p>
          </Panel>
        </div>
      </div>
    </>
  );
}
