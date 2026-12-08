import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldQuestion } from "lucide-react";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { ReportForm } from "@/components/report/ReportForm";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/report")({
  head: () =>
    pageHead("Report traffic without an account", "Report congestion, an accident, a roadblock or a road condition. No account needed."),
  component: GuestReport,
});

function GuestReport() {
  return (
    <AuthFrame wide title="Report traffic" subtitle="No account needed. You get a tracking code to follow your report.">
      <div className="mb-6 flex gap-3 rounded-lg border border-border bg-background/40 p-4">
        <ShieldQuestion className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm text-muted-foreground">
          Guest reports are shown as <span className="font-medium text-foreground">unverified</span> until a traffic
          authority reviews them or other reports confirm them. We do not ask for your name, email or phone number.
        </p>
      </div>
      <ReportForm mode="guest" />
      <p className="mt-6 text-sm text-muted-foreground">
        Already reported?{" "}
        <Link to="/track" className="font-medium text-primary hover:underline">
          Track a report
        </Link>{" "}
        · Want a history of your reports?{" "}
        <Link to="/register" className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </AuthFrame>
  );
}
