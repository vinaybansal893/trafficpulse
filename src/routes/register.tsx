import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { AuthFrame } from "@/components/auth/AuthFrame";
import { Field, fieldClass } from "@/components/common/Field";
import { StageNote } from "@/components/dashboard/blocks";
import { Button } from "@/components/ui/button";
import { CITIES, DEFAULT_CITY_ID, cityLabel } from "@/lib/regions";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  head: () => pageHead("Citizen registration", "Create a TrafficPulse citizen account to report traffic in your city."),
  component: Register,
});

function Register() {
  const [tried, setTried] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <AuthFrame title="Create a citizen account" subtitle="Report traffic in your city and follow each report.">
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full name">
          <input type="text" name="name" autoComplete="name" required className={fieldClass} />
        </Field>
        <Field label="Email">
          <input type="email" name="email" autoComplete="email" required className={fieldClass} />
        </Field>
        <Field label="Your city" hint="More cities are added from the admin area, not in code.">
          <select name="city" defaultValue={DEFAULT_CITY_ID} className={fieldClass}>
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {cityLabel(city.id)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Password">
          <input type="password" name="password" autoComplete="new-password" required minLength={8} className={fieldClass} />
        </Field>
        <Button type="submit" className="w-full">
          Create account
        </Button>
        {tried ? <StageNote>Registration is not connected yet. Nothing was saved.</StageNote> : null}
      </form>

      <div className="mt-8 flex gap-3 rounded-lg border border-border bg-background/40 p-4">
        <BadgeCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-foreground">Traffic authority?</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Authority accounts cannot be self-registered. An administrator sends an invitation or approves your
            request, then you log in as usual.
          </p>
        </div>
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Log in
        </Link>
      </p>
    </AuthFrame>
  );
}
