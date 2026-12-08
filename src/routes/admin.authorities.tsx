import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Field, fieldClass } from "@/components/common/Field";
import { AccountTable } from "@/components/dashboard/AccountTable";
import { PageHeader, Panel, StageNote } from "@/components/dashboard/blocks";
import { Button } from "@/components/ui/button";
import { CITIES, DEFAULT_CITY_ID, cityLabel } from "@/lib/regions";
import { SAMPLE_ACCOUNTS } from "@/lib/sample-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/admin/authorities")({
  head: () => pageHead("Authority accounts", "Invite and approve traffic authority accounts."),
  component: AuthoritiesPage,
});

function AuthoritiesPage() {
  const [tried, setTried] = useState(false);
  const authorities = SAMPLE_ACCOUNTS.filter((account) => account.role === "Authority");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setTried(true);
  };

  return (
    <>
      <PageHeader title="Authority account management" description="Authorities join by invitation or by your approval. They cannot register themselves." />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <Panel title="Authority accounts" description="Active, invited and waiting for approval." sample>
          <AccountTable accounts={authorities} />
        </Panel>
        <Panel title="Invite an authority">
          <form onSubmit={submit} className="space-y-4">
            <Field label="Organisation or unit name">
              <input type="text" name="organisation" required className={fieldClass} />
            </Field>
            <Field label="Official email">
              <input type="email" name="email" required className={fieldClass} />
            </Field>
            <Field label="City they cover">
              <select name="city" defaultValue={DEFAULT_CITY_ID} className={fieldClass}>
                {CITIES.map((city) => (
                  <option key={city.id} value={city.id}>
                    {cityLabel(city.id)}
                  </option>
                ))}
              </select>
            </Field>
            <Button type="submit">Send invitation</Button>
            {tried ? <StageNote>Invitations are not connected yet. Nothing was sent.</StageNote> : null}
          </form>
        </Panel>
      </div>
    </>
  );
}
