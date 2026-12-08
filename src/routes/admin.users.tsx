import { createFileRoute } from "@tanstack/react-router";

import { AccountTable } from "@/components/dashboard/AccountTable";
import { NotConnected, PageHeader, Panel } from "@/components/dashboard/blocks";
import { SAMPLE_ACCOUNTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/users")({
  head: () => pageHead("User management", "Manage citizen and administrator accounts."),
  component: UsersPage,
});

function UsersPage() {
  const accounts = SAMPLE_ACCOUNTS.filter((account) => account.role !== "Authority");
  return (
    <>
      <PageHeader title="User management" description="Citizen and administrator accounts across all cities." />
      <div className="space-y-6">
        <Panel title="Accounts" sample>
          <AccountTable accounts={accounts} />
        </Panel>
        <Panel title="Account actions">
          <NotConnected title="Actions come with sign-in" body="Suspending, restoring and changing roles will be enabled when accounts are connected." />
        </Panel>
      </div>
    </>
  );
}
