import { createFileRoute } from "@tanstack/react-router";

import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/moderation")({
  head: () => pageHead("Report moderation", "Moderate citizen reports across the platform."),
  component: ModerationPage,
});

function ModerationPage() {
  return (
    <>
      <PageHeader title="Report moderation" description="All reports across cities, for removing spam, duplicates and abuse." />
      <div className="space-y-6">
        <Panel title="All reports" sample>
          <IncidentTable incidents={SAMPLE_INCIDENTS} showCity />
        </Panel>
        <Panel title="Flagged for review">
          <NotConnected title="Nothing flagged" body="Reports flagged by citizens, authorities or automatic checks will be listed here." />
        </Panel>
      </div>
    </>
  );
}
