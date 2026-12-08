import { createFileRoute, Outlet } from "@tanstack/react-router";

import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/authority")({
  component: Layout,
});

function Layout() {
  return (
    <DashboardShell role="authority">
      <Outlet />
    </DashboardShell>
  );
}
