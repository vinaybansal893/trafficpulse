import { createFileRoute } from "@tanstack/react-router";

import { IncidentTable } from "@/components/dashboard/IncidentTable";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { SAMPLE_INCIDENTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";
import { isOfficialRecord } from "@/lib/traffic";

export const Route = createFileRoute("/admin/moderation")({
  head: () => pageHead("Report moderation", "Moderate citizen reports across the platform."),
  component: ModerationPage,
});

function ModerationPage() {
  return (
    <>
      <PageHeader title="Report moderation" description="All reports across cities, for removing spam, duplicates and abuse." />
      <div className="space-y-6">
        <Panel title="Unverified citizen reports" description="Pending or under review, including guest reports." sample>
          <IncidentTable incidents={SAMPLE_INCIDENTS.filter((item) => !isOfficialRecord(item) && item.status !== "rejected")} showCity />
        </Panel>
        <Panel title="Verified and official records" sample>
          <IncidentTable incidents={SAMPLE_INCIDENTS.filter((item) => isOfficialRecord(item))} showCity />
        </Panel>
        <Panel title="Rejected reports" sample>
          <IncidentTable incidents={SAMPLE_INCIDENTS.filter((item) => item.status === "rejected")} showCity />
        </Panel>
        <Panel title="Flagged for review">
          <NotConnected title="Nothing flagged" body="Reports flagged by citizens, authorities or automatic checks will be listed here." />
        </Panel>
      </div>
    </>
  );
}
