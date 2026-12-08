import { createFileRoute, Outlet } from "@tanstack/react-router";

import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin")({
  component: Layout,
});

function Layout() {
  return (
    <DashboardShell role="admin">
      <Outlet />
    </DashboardShell>
  );
}
