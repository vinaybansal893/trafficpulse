import { createFileRoute, Outlet } from "@tanstack/react-router";

import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/citizen")({
  component: Layout,
});

function Layout() {
  return (
    <DashboardShell role="citizen">
      <Outlet />
    </DashboardShell>
  );
}
