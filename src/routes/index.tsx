import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  CircleDashed,
  MessageSquarePlus,
  ShieldCheck,
  Smartphone,
  Timer,
} from "lucide-react";

import { Logo } from "@/components/brand/Logo";
import { TrafficMap } from "@/components/map/TrafficMap";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";
import { PREDICTION_HORIZONS_MINUTES } from "@/lib/traffic";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Predict. Understand. Prevent.",
      "TrafficPulse brings citizen traffic reports and verified authority updates together to understand congestion and, in time, predict it.",
    ),
  component: Landing,
});

const steps = [
  {
    icon: MessageSquarePlus,
    title: "Collect",
    body: "Citizens report congestion, accidents and roadblocks. Traffic authorities add official updates.",
    state: "Layout ready",
  },
  {
    icon: ShieldCheck,
    title: "Verify",
    body: "Authorities review incoming citizen reports and confirm, correct or reject them.",
    state: "Layout ready",
  },
  {
    icon: BrainCircuit,
    title: "Predict",
    body: "Verified history will feed a model that estimates congestion 15, 30 and 60 minutes ahead.",
    state: "Planned — not active yet",
  },
];

const stats = ["Citizen reports received", "Reports verified by authorities", "Cities connected", "Active incidents"];

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" aria-label="TrafficPulse home">
            <Logo />
          </Link>
          <nav aria-label="Page sections" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#how-it-works" className="hover:text-foreground">
              How it works
            </a>
            <a href="#citizens" className="hover:text-foreground">
              Citizens
            </a>
            <a href="#authorities" className="hover:text-foreground">
              Authorities
            </a>
            <a href="#platform" className="hover:text-foreground">
              Platform
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-x-0 -top-40 h-[32rem] bg-[radial-gradient(ellipse_at_top,var(--primary)_0%,transparent_60%)] opacity-25"
            aria-hidden="true"
          />
          <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:py-24">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                Traffic intelligence platform
              </p>
              <h1 className="mt-5 text-4xl leading-[1.05] font-bold sm:text-5xl lg:text-6xl">
                Predict.
                <br />
                Understand.
                <br />
                <span className="text-primary">Prevent.</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                TrafficPulse brings together what people see on the road and what traffic authorities confirm, so a
                city can understand congestion and act before it builds.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/register">
                    Start reporting
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/login">Log in</Link>
                </Button>
              </div>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link to="/report" className="font-medium text-primary hover:underline">
                  Report without an account
                </Link>
                <Link to="/track" className="font-medium text-primary hover:underline">
                  Track a report
                </Link>
              </p>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <Timer className="size-4 text-primary" aria-hidden="true" />
                Prediction horizons in design: {PREDICTION_HORIZONS_MINUTES.join(", ")} minutes ahead.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-4 shadow-2xl shadow-primary/10">
              <TrafficMap showFilters={false} />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-16 bg-paper text-paper-foreground">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <p className="text-sm font-semibold tracking-wider text-primary uppercase">How TrafficPulse works</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">
              Two sources of truth, one picture of the road.
            </h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-xl border border-paper-border bg-paper-subtle p-6">
                  <div className="flex items-center justify-between">
                    <step.icon className="size-6 text-primary" aria-hidden="true" />
                    <span className="font-mono text-sm text-paper-muted">0{index + 1}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-paper-muted">{step.body}</p>
                  <p className="mt-4 inline-flex rounded-full border border-paper-border bg-paper px-2.5 py-0.5 text-xs font-medium text-paper-muted">
                    {step.state}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="citizens" className="scroll-mt-16 border-t border-paper-border bg-paper-subtle text-paper-foreground">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:py-20">
            <div>
              <Smartphone className="size-7 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-3xl font-semibold">For citizens</h2>
              <p className="mt-3 text-paper-muted">
                See something on the road? Report it in under a minute and follow what happens next.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Report congestion, accidents, roadblocks and road conditions",
                  "No account needed: report as a guest and follow it with a tracking code",
                  "See reports on a map of your city",
                  "Track each report from pending verification to resolved",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                Create a citizen account <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                <Link to="/report" className="font-semibold text-primary hover:underline">
                  Report as a guest
                </Link>
                <Link to="/track" className="font-semibold text-primary hover:underline">
                  Track a report
                </Link>
              </p>
            </div>
            <div id="authorities" className="scroll-mt-20 md:border-l md:border-paper-border md:pl-10">
              <BadgeCheck className="size-7 text-primary" aria-hidden="true" />
              <h2 className="mt-4 text-3xl font-semibold">For traffic authorities</h2>
              <p className="mt-3 text-paper-muted">
                A working desk for control rooms: review what citizens send in and publish official updates.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Verify, correct or reject incoming citizen reports",
                  "Manage incidents and publish road closures and diversions",
                  "Look back at historical traffic for your area",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-sm text-paper-muted">
                Authority accounts are not open sign-up. Access is given by invitation or administrator approval.
              </p>
            </div>
          </div>
        </section>

        <section id="platform" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <p className="text-sm font-semibold tracking-wider text-primary uppercase">Platform statistics</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-semibold sm:text-4xl">Numbers appear here when they are real.</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              TrafficPulse has not launched, so there is nothing to count yet. These figures will be filled from live
              platform data, never estimated.
            </p>
            <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((label) => (
                <div key={label} className="rounded-xl border border-border bg-card p-5">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-3 font-mono text-4xl text-foreground" aria-label="No data yet">
                    —
                  </dd>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <CircleDashed className="size-3" aria-hidden="true" />
                    Awaiting live data
                  </p>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-border bg-card">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold sm:text-3xl">Ready to look around?</h2>
              <p className="mt-2 text-muted-foreground">Create a citizen account, or log in if you already have access.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/register">Register as a citizen</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/login">Log in</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo />
          <p>Built for any city, state or country.</p>
        </div>
      </footer>
    </div>
  );
}
