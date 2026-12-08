import { ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Field, fieldClass } from "@/components/common/Field";
import { StageNote } from "@/components/dashboard/blocks";
import { LocationPicker, type PickedLocation } from "@/components/map/LocationPicker";
import { Button } from "@/components/ui/button";
import { looksAutomated } from "@/lib/abuse-prevention";
import { CITIES, DEFAULT_CITY_ID, cityLabel } from "@/lib/regions";
import { MAX_PHOTOS, PHOTO_TYPES, reportInputSchema } from "@/lib/report-schema";
import { INCIDENT_TYPES, INCIDENT_TYPE_ORDER, SEVERITY, SEVERITY_ORDER, type IncidentType } from "@/lib/traffic";
import { cn } from "@/lib/utils";

type Outcome = { kind: "idle" } | { kind: "errors"; messages: string[] } | { kind: "passed" } | { kind: "blocked" };

/**
 * The single report form, used by guests (no account) and signed-in citizens.
 * It checks the report against the shared rules, then stops: sending is not connected yet.
 */
export function ReportForm({ mode }: { mode: "guest" | "citizen" }) {
  const [type, setType] = useState<IncidentType>("congestion");
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const [location, setLocation] = useState<PickedLocation | null>(null);
  const [photos, setPhotos] = useState<File[]>([]);
  const [outcome, setOutcome] = useState<Outcome>({ kind: "idle" });
  const startedAt = useRef(0);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => {
      const value = form.get(name);
      return typeof value === "string" ? value : "";
    };

    if (looksAutomated({ honeypot: text("website"), elapsedMs: Date.now() - startedAt.current })) {
      setOutcome({ kind: "blocked" });
      return;
    }

    const result = reportInputSchema.safeParse({
      type,
      severity: text("severity"),
      cityId,
      latitude: location?.lat,
      longitude: location?.lng,
      locationSource: location?.source ?? "manual",
      locationText: text("locationText"),
      details: text("details"),
      photos: photos.map((file) => ({ name: file.name, size: file.size, type: file.type })),
    });

    if (!result.success) {
      setOutcome({ kind: "errors", messages: [...new Set(result.error.issues.map((issue) => issue.message))] });
      return;
    }
    setOutcome({ kind: "passed" });
  };

  return (
    <form onSubmit={submit} className="space-y-5" noValidate>
      <fieldset>
        <legend className="text-sm font-medium text-foreground">What are you reporting?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {INCIDENT_TYPE_ORDER.map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={type === key}
              onClick={() => setType(key)}
              className={cn(
                "rounded-lg border px-4 py-3 text-left transition-colors",
                type === key ? "border-primary bg-primary/15" : "border-border bg-background hover:bg-secondary",
              )}
            >
              <span className="block text-sm font-medium text-foreground">{INCIDENT_TYPES[key].label}</span>
              <span className="block text-xs text-muted-foreground">{INCIDENT_TYPES[key].description}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City">
          <select
            name="city"
            value={cityId}
            onChange={(event) => {
              setCityId(event.target.value);
              setLocation(null);
            }}
            className={fieldClass}
          >
            {CITIES.map((city) => (
              <option key={city.id} value={city.id}>
                {cityLabel(city.id)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="How bad is it?">
          <select name="severity" defaultValue="moderate" className={fieldClass}>
            {SEVERITY_ORDER.map((level) => (
              <option key={level} value={level}>
                {SEVERITY[level].label} — {SEVERITY[level].hint}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="space-y-1.5">
        <p className="text-sm font-medium text-foreground">Where is it?</p>
        <LocationPicker cityId={cityId} value={location} onChange={setLocation} />
      </div>

      <Field label="Location note (optional)" hint="Road name, landmark or direction of travel.">
        <input type="text" name="locationText" maxLength={200} className={fieldClass} />
      </Field>
      <Field label="Details (optional)">
        <textarea name="details" rows={3} maxLength={1000} className={fieldClass} />
      </Field>

      <div className="space-y-2">
        <p className="text-sm font-medium text-foreground">Photos (optional)</p>
        <input
          ref={fileInput}
          type="file"
          accept={PHOTO_TYPES.join(",")}
          multiple
          className="sr-only"
          aria-label="Add photos"
          onChange={(event) => {
            setPhotos((current) => [...current, ...Array.from(event.target.files ?? [])]);
            event.target.value = "";
          }}
        />
        <Button type="button" variant="secondary" size="sm" onClick={() => fileInput.current?.click()}>
          <ImagePlus className="size-4" aria-hidden="true" />
          Add photos
        </Button>
        <p className="text-xs text-muted-foreground">Up to {MAX_PHOTOS} photos, JPEG, PNG or WebP, 5 MB each.</p>
        {photos.length > 0 ? (
          <ul className="space-y-1" aria-label="Attached photos">
            {photos.map((file, index) => (
              <li
                key={`${file.name}-${index}`}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-md border border-border bg-background px-3 py-1.5 text-sm"
              >
                <span className="truncate text-foreground">
                  {file.name} <span className="text-xs text-muted-foreground">· {(file.size / 1024).toFixed(0)} KB</span>
                </span>
                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setPhotos((current) => current.filter((_, position) => position !== index))}
                  className="rounded p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {/* Hidden from people; automated form-fillers tend to complete it. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Button type="submit">Submit report</Button>

      {outcome.kind === "errors" ? (
        <div role="alert" className="rounded-md border border-severity-severe/40 bg-severity-severe/10 px-3 py-2 text-sm text-foreground">
          <p className="font-medium">Please fix these before sending:</p>
          <ul className="mt-1 list-disc pl-5">
            {outcome.messages.map((message) => (
              <li key={message}>{message}</li>
            ))}
          </ul>
        </div>
      ) : null}
      {outcome.kind === "blocked" ? (
        <p role="alert" className="rounded-md border border-severity-heavy/40 bg-severity-heavy/10 px-3 py-2 text-sm text-foreground">
          That was sent too quickly to be accepted. Please wait a moment and try again.
        </p>
      ) : null}
      {outcome.kind === "passed" ? (
        <StageNote>
          This report passed every check. Sending is not connected yet, so nothing was saved
          {mode === "guest" ? " and no tracking code was issued." : "."}
        </StageNote>
      ) : null}
    </form>
  );
}
