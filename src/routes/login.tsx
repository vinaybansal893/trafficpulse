import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { Field, fieldClass } from "@/components/common/Field";
import { StageNote } from "@/components/dashboard/blocks";
import { Button } from "@/components/ui/button";
import { ROLE_NAV, ROLE_ORDER } from "@/lib/navigation";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  head: () => pageHead("Log in", "Log in to TrafficPulse as a citizen, traffic authority or administrator."),
  component: Login,
});

function Login() {
  const [tried, setTried] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <AuthFrame title="Log in" subtitle="One login for every role. Your menu depends on the role of your account.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Email">
          <input type="email" name="email" autoComplete="email" required className={fieldClass} />
        </Field>
        <Field label="Password">
          <input type="password" name="password" autoComplete="current-password" required className={fieldClass} />
        </Field>
        <Button type="submit" className="w-full">
          Log in
        </Button>
        {tried ? (
          <StageNote>Accounts are not connected yet. Use the preview links below to open a dashboard.</StageNote>
        ) : null}
      </form>

      <div className="mt-8 rounded-lg border border-dashed border-border p-4">
        <p className="text-sm font-medium text-foreground">Preview a dashboard</p>
        <p className="mt-1 text-xs text-muted-foreground">
          For this review stage only. Once sign-in is connected, each account opens only its own role.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          {ROLE_ORDER.map((role) => (
            <Button key={role} asChild variant="secondary" size="sm">
              <Link to={ROLE_NAV[role].home}>{ROLE_NAV[role].label}</Link>
            </Button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        New here?{" "}
        <Link to="/register" className="font-medium text-primary hover:underline">
          Register as a citizen
        </Link>
      </p>
    </AuthFrame>
  );
}
