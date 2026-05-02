import { createFileRoute, Link } from "@tanstack/react-router";
import { StatusHeader } from "~/components/StatusHeader";
import { UnkeyLogo } from "~/components/UnkeyLogo";

export const Route = createFileRoute("/status/incident")({
  component: PublicIncidentPage,
});

function PublicIncidentPage() {
  return (
    <div className="min-h-screen">
      <StatusHeader active="incidents" />
      <main className="mx-auto max-w-[960px] px-6 pb-32">
        <Breadcrumbs />
        <Hero />
        <AffectedComponents />
        <Timeline />
        <Postmortem />
        <SubscribeStrip />
        <RelatedIncidents />
      </main>
      <Footer />
    </div>
  );
}

/* =========================================================================
   BREADCRUMBS
   ========================================================================= */

function Breadcrumbs() {
  return (
    <nav className="pt-8 text-[12px] text-fg-muted">
      <Link to="/status" className="hover:text-fg">
        Status
      </Link>
      <span className="mx-1.5 text-fg-dim">/</span>
      <Link to="/status/history" className="hover:text-fg">
        Incidents
      </Link>
      <span className="mx-1.5 text-fg-dim">/</span>
      <span className="font-mono text-[11px] text-fg">inc-2138</span>
    </nav>
  );
}

/* =========================================================================
   HERO BLOCK
   ========================================================================= */

function Hero() {
  return (
    <section className="mt-4 mb-10 overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line bg-surface-2/40 px-7 py-3">
        <span className="size-2 rounded-full bg-green" />
        <span className="font-mono text-[11px] uppercase tracking-wider text-green">
          resolved
        </span>
        <span className="text-fg-dim">·</span>
        <span className="font-mono text-[11px] text-fg-muted">
          14 days ago
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded border border-amber/30 bg-amber/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
          <span className="size-1.5 rounded-full bg-amber" />
          Minor incident
        </span>
      </div>
      <div className="px-7 py-7">
        <h1 className="text-[28px] font-semibold leading-[1.15] tracking-tighter sm:text-[34px]">
          Elevated 5xx errors on POST /v1/keys.verify in ap-south-1
        </h1>
        <p className="mt-3 max-w-[64ch] text-[14px] leading-relaxed text-fg-muted">
          A regression introduced in the v2.0.119 deploy caused a subset of key
          verification requests originating in our Mumbai region to return 5xx
          responses. We rolled back to the previous release and traffic
          recovered within 47 minutes.
        </p>

        <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          <Stat label="Started" value="Apr 17 · 13:42 UTC" mono />
          <Stat label="Resolved" value="Apr 17 · 14:29 UTC" mono />
          <Stat label="Duration" value="47 min" mono accent="amber" />
          <Stat
            label="Affected"
            value="API · ap-south-1"
            mono
            accent="amber"
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-[12px] text-fg-muted">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            scope
          </span>
          <span>Mumbai region only</span>
          <span className="text-fg-dim">·</span>
          <span>Other regions unaffected</span>
          <span className="text-fg-dim">·</span>
          <span>~0.6% of global verification traffic impacted</span>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  mono,
  accent,
}: {
  label: string;
  value: string;
  mono?: boolean;
  accent?: "amber";
}) {
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div
        className={`mt-1 text-[13px] ${mono ? "mono-num font-mono" : ""} ${
          accent === "amber" ? "text-amber" : "text-fg"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

/* =========================================================================
   AFFECTED COMPONENTS
   ========================================================================= */

type ImpactTone = "operational" | "degraded" | "outage";

type ImpactedComponent = {
  name: string;
  region: string;
  tone: ImpactTone;
  durationLabel: string;
  // 60 cells representing the 60-minute window — each cell is the worst tone in that minute
  strip: ImpactTone[];
};

function buildStrip(
  total: number,
  ranges: { from: number; to: number; tone: ImpactTone }[],
): ImpactTone[] {
  const out: ImpactTone[] = new Array(total).fill("operational");
  for (const r of ranges) {
    for (let i = r.from; i < r.to && i < total; i++) out[i] = r.tone;
  }
  return out;
}

const COMPONENTS: ImpactedComponent[] = [
  {
    name: "Key verification",
    region: "ap-south-1 · Mumbai",
    tone: "degraded",
    durationLabel: "Degraded for 47m",
    // window is 60 minutes; outage spans from minute 0 to 47
    strip: buildStrip(60, [
      { from: 0, to: 14, tone: "degraded" },
      { from: 14, to: 22, tone: "outage" },
      { from: 22, to: 38, tone: "degraded" },
    ]),
  },
  {
    name: "Key creation",
    region: "ap-south-1 · Mumbai",
    tone: "degraded",
    durationLabel: "Degraded for 22m",
    strip: buildStrip(60, [{ from: 4, to: 26, tone: "degraded" }]),
  },
  {
    name: "Key verification",
    region: "us-east-1 · Virginia",
    tone: "operational",
    durationLabel: "No impact",
    strip: buildStrip(60, []),
  },
  {
    name: "Key verification",
    region: "eu-west-1 · London",
    tone: "operational",
    durationLabel: "No impact",
    strip: buildStrip(60, []),
  },
];

function AffectedComponents() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Affected components
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">
          window · 60 min
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {COMPONENTS.map((c, i) => (
          <ImpactRow key={`${c.name}-${c.region}`} c={c} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ImpactRow({
  c,
  first,
}: {
  c: ImpactedComponent;
  first: boolean;
}) {
  const dotCls =
    c.tone === "operational"
      ? "bg-green"
      : c.tone === "degraded"
        ? "bg-amber"
        : "bg-red";
  const labelCls =
    c.tone === "operational"
      ? "text-green"
      : c.tone === "degraded"
        ? "text-amber"
        : "text-red";

  return (
    <div className={`px-5 py-4 ${first ? "" : "border-t border-line"}`}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[14px] font-medium">{c.name}</span>
            <span className="font-mono text-[11px] text-fg-dim">
              · {c.region}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className={`size-1.5 rounded-full ${dotCls}`} />
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${labelCls}`}
            >
              {c.durationLabel}
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-end gap-[2px]">
        {c.strip.map((t, i) => (
          <span
            key={i}
            title={`min +${i}`}
            className={`h-5 flex-1 rounded-[1px] ${
              t === "operational"
                ? "bg-green/70"
                : t === "degraded"
                  ? "bg-amber"
                  : "bg-red"
            }`}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>13:42 UTC</span>
        <span>14:42 UTC</span>
      </div>
    </div>
  );
}

/* =========================================================================
   PUBLIC TIMELINE
   ========================================================================= */

type UpdateLabel = "Resolved" | "Monitoring" | "Identified" | "Investigating";

type Update = {
  label: UpdateLabel;
  ts: string;
  rel: string;
  body: string;
};

const UPDATES: Update[] = [
  {
    label: "Resolved",
    ts: "Apr 17 · 14:29 UTC",
    rel: "T+47m",
    body: "Service has fully recovered. All 5xx errors have cleared and we're observing normal traffic patterns. We will publish a postmortem within 5 business days. Thank you for your patience.",
  },
  {
    label: "Monitoring",
    ts: "Apr 17 · 14:20 UTC",
    rel: "T+38m",
    body: "We've completed the rollback to v2.0.118. Error rates are returning to normal across the Mumbai region. We're monitoring traffic to confirm full recovery before resolving this incident.",
  },
  {
    label: "Identified",
    ts: "Apr 17 · 14:04 UTC",
    rel: "T+22m",
    body: "We've identified the root cause as a regression in the recently-deployed v2.0.119 build. The release is being rolled back to the previous stable version (v2.0.118). Recovery should follow within ~10 minutes.",
  },
  {
    label: "Investigating",
    ts: "Apr 17 · 13:56 UTC",
    rel: "T+14m",
    body: "We're investigating elevated 5xx error rates affecting POST /v1/keys.verify requests originating in our Mumbai (ap-south-1) region. Other regions are unaffected. Customers in South Asia may experience intermittent verification failures during this window.",
  },
  {
    label: "Investigating",
    ts: "Apr 17 · 13:42 UTC",
    rel: "T+0m",
    body: "We're investigating reports of degraded performance affecting our Mumbai region. Our engineering on-call is engaged and looking into it.",
  },
];

function Timeline() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Public updates
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">
          posted by Engineering team
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <ol className="divide-y divide-line">
          {UPDATES.map((u, i) => (
            <UpdateRow key={i} u={u} />
          ))}
          <li className="bg-surface-2/40 px-6 py-3 text-center font-mono text-[10.5px] uppercase tracking-wider text-fg-dim">
            Incident first posted at{" "}
            <span className="text-fg-muted">Apr 17 · 13:42 UTC</span>
          </li>
        </ol>
      </div>
    </section>
  );
}

function UpdateRow({ u }: { u: Update }) {
  const labelCls =
    u.label === "Resolved"
      ? "text-green border-green/30 bg-green/[0.06]"
      : u.label === "Monitoring"
        ? "text-cyan border-cyan/30 bg-cyan/[0.06]"
        : u.label === "Identified"
          ? "text-amber border-amber/30 bg-amber/[0.06]"
          : "text-amber border-amber/30 bg-amber/[0.06]";
  const dotCls =
    u.label === "Resolved"
      ? "bg-green"
      : u.label === "Monitoring"
        ? "bg-cyan"
        : "bg-amber";
  return (
    <li className="px-6 py-5">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-px font-mono text-[10px] uppercase tracking-wider ${labelCls}`}
        >
          <span className={`size-1.5 rounded-full ${dotCls}`} />
          {u.label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          {u.rel}
        </span>
        <span className="ml-auto font-mono text-[11px] text-fg-muted">
          {u.ts}
        </span>
      </div>
      <p className="mt-3 max-w-[68ch] text-[13.5px] leading-relaxed text-fg">
        {u.body}
      </p>
      <div className="mt-3 font-mono text-[10px] text-fg-dim">
        — Engineering team
      </div>
    </li>
  );
}

/* =========================================================================
   POSTMORTEM (public)
   ========================================================================= */

function Postmortem() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Postmortem
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">
          published Apr 22 · 5 business days later
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-7 py-5">
          <h3 className="text-[18px] font-medium tracking-tight">
            What happened
          </h3>
          <p className="mt-2.5 max-w-[68ch] text-[13.5px] leading-relaxed text-fg-muted">
            On April 17 at 13:42 UTC, customers issuing POST /v1/keys.verify
            requests to our Mumbai (ap-south-1) region began to receive
            elevated 5xx errors. A new build of our gateway service (v2.0.119)
            had been promoted to ap-south-1 minutes earlier and contained a
            regression in how it handled an internal cache miss. The faulty
            release was rolled back at 14:20 UTC and traffic fully recovered
            by 14:29 UTC. The total customer-impacting window was 47 minutes.
          </p>
        </div>

        <div className="border-b border-line px-7 py-5">
          <h3 className="text-[18px] font-medium tracking-tight">
            Customer impact
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                k: "Failed verifications",
                v: "~412,000",
                d: "across the impacted window",
              },
              {
                k: "Share of global traffic",
                v: "~0.6%",
                d: "Mumbai region only",
              },
              {
                k: "Regions impacted",
                v: "1 of 4",
                d: "ap-south-1 · others healthy",
              },
              {
                k: "Customer reports",
                v: "23",
                d: "via support and social channels",
              },
            ].map((s) => (
              <li
                key={s.k}
                className="rounded-lg border border-line bg-surface-2/40 px-4 py-3"
              >
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  {s.k}
                </div>
                <div className="mono-num mt-1 text-[20px] font-medium tracking-tight">
                  {s.v}
                </div>
                <div className="mt-0.5 text-[11.5px] text-fg-muted">
                  {s.d}
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 max-w-[68ch] text-[13px] leading-relaxed text-fg-muted">
            Customers using our SDK with default retry behavior would have
            seen most requests succeed on retry, since the same request issued
            seconds later was routed through a healthy gateway instance. We
            recommend always running with retries enabled.
          </p>
        </div>

        <div className="border-b border-line px-7 py-5">
          <h3 className="text-[18px] font-medium tracking-tight">
            Root cause
          </h3>
          <p className="mt-2.5 max-w-[68ch] text-[13.5px] leading-relaxed text-fg-muted">
            The v2.0.119 gateway release introduced an optimization for how
            verification responses are cached in memory. Under a specific
            cache-miss path that triggers when a key is verified for the first
            time on a fresh node, the new code attempted to read from an
            uninitialized struct field and panicked. The panic surfaced to
            callers as a 5xx response. This path was not exercised by our
            integration tests because the test environment pre-warms the cache
            before traffic begins.
          </p>
        </div>

        <div className="px-7 py-5">
          <h3 className="text-[18px] font-medium tracking-tight">
            What we're doing to prevent this
          </h3>
          <ul className="mt-3 space-y-2.5">
            {[
              {
                t: "Additional canary stages",
                d: "Gateway releases will now flow through a single-instance canary that receives 1% of regional traffic for 10 minutes before being promoted region-wide.",
              },
              {
                t: "Expanded synthetic coverage",
                d: "We've added synthetic tests that exercise the cold-cache verification path on every newly-spun-up node, in every region.",
              },
              {
                t: "ap-south-1 read-replica failover",
                d: "We're standing up a hot read replica in ap-south-1 so that future region-local issues can fail over without affecting customer traffic.",
              },
              {
                t: "Improved alerting",
                d: "Per-region 5xx-rate alerts now page within 60 seconds of a sustained anomaly. The Mumbai-specific spike was visible internally for ~3 minutes before our broader regional alert fired.",
              },
            ].map((a, i) => (
              <li
                key={i}
                className="flex gap-3 rounded-lg border border-line bg-surface-2/40 px-4 py-3"
              >
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-green/15 text-green">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0l-3.25-3.25a.75.75 0 0 1 1.06-1.06L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                  </svg>
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[13.5px] font-medium">{a.t}</div>
                  <div className="mt-0.5 max-w-[64ch] text-[12.5px] text-fg-muted leading-relaxed">
                    {a.d}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SUBSCRIBE STRIP
   ========================================================================= */

function SubscribeStrip() {
  return (
    <section className="mb-12">
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-[1.4fr_1fr]">
          <div className="bg-surface px-7 py-6">
            <h3 className="text-[17px] font-medium tracking-tight">
              Get notified about future incidents
            </h3>
            <p className="mt-1.5 max-w-[44ch] text-[12.5px] text-fg-muted">
              Subscribe to receive an email any time we open, update, or
              resolve an incident on this status page.
            </p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-[13px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2.5 font-mono text-[10.5px] text-fg-dim">
              Unsubscribe anytime · we never share your address
            </p>
          </div>
          <div className="bg-surface px-7 py-6">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Other channels
            </div>
            <ul className="mt-3 space-y-2 text-[12.5px]">
              <li className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2">
                <span className="flex items-center gap-2 text-amber">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M2 2.75A.75.75 0 0 1 2.75 2c6.213 0 11.25 5.037 11.25 11.25a.75.75 0 0 1-1.5 0c0-5.385-4.365-9.75-9.75-9.75A.75.75 0 0 1 2 2.75ZM2 6.75A.75.75 0 0 1 2.75 6c4.004 0 7.25 3.246 7.25 7.25a.75.75 0 0 1-1.5 0c0-3.176-2.574-5.75-5.75-5.75A.75.75 0 0 1 2 6.75ZM3.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                  </svg>
                  <span className="text-fg">RSS feed</span>
                </span>
                <a
                  href="#"
                  className="font-mono text-[10px] text-fg-muted hover:text-fg"
                >
                  /feed.rss
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2">
                <span className="flex items-center gap-2 text-cyan">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <circle cx="8" cy="8" r="2" />
                    <ellipse
                      cx="8"
                      cy="8"
                      rx="6"
                      ry="2.5"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="1"
                    />
                  </svg>
                  <span className="text-fg">Atom feed</span>
                </span>
                <a
                  href="#"
                  className="font-mono text-[10px] text-fg-muted hover:text-fg"
                >
                  /feed.atom
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2">
                <span className="flex items-center gap-2 text-fg-muted">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                  >
                    <path d="M8.5 9.5a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Zm5 0a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Z" />
                  </svg>
                  <span className="text-fg">Webhook</span>
                </span>
                <a
                  href="#"
                  className="font-mono text-[10px] text-fg-muted hover:text-fg"
                >
                  Configure URL →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   RELATED INCIDENTS
   ========================================================================= */

const RELATED = [
  {
    title: "Brief Gateway false-positive on /v1/keys.verify",
    severity: "Minor" as const,
    when: "Apr 28, 2026",
    duration: "12 min",
    summary:
      "A small subset of valid keys were briefly flagged as ratelimited by an over-eager firewall rule. Rule rolled back within 12 minutes.",
  },
  {
    title: "Webhook delivery delayed for ~14 minutes",
    severity: "Minor" as const,
    when: "Apr 22, 2026",
    duration: "14 min",
    summary:
      "Webhooks for key.created and key.revoked were queued for ~14 minutes while we cycled an unhealthy dispatcher pod. No events were lost.",
  },
  {
    title: "Database failover · prod-postgres-iad",
    severity: "Major" as const,
    when: "Apr 4, 2026",
    duration: "6 min",
    summary:
      "Primary database CPU saturation triggered a planned failover to standby. Brief read-only window while the standby was promoted.",
  },
];

function RelatedIncidents() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Other recent incidents
        </h2>
        <Link
          to="/status/history"
          className="text-[12px] text-fg-muted hover:text-fg"
        >
          View all history →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {RELATED.map((r) => (
          <Link
            key={r.title}
            to="/status/history"
            className="group rounded-xl border border-line bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${
                  r.severity === "Minor"
                    ? "border-amber/30 bg-amber/[0.06] text-amber"
                    : "border-red/30 bg-red/[0.06] text-red"
                }`}
              >
                {r.severity}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-green">
                Resolved
              </span>
            </div>
            <h3 className="mt-2 text-[13.5px] font-medium leading-snug group-hover:text-fg">
              {r.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-fg-muted">
              {r.summary}
            </p>
            <div className="mt-3 flex items-center justify-between font-mono text-[10.5px] text-fg-dim">
              <span>{r.when}</span>
              <span>{r.duration}</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER (shared shape)
   ========================================================================= */

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[960px] px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="unkey"
              className="flex h-[18px] items-center text-fg-muted"
            >
              <UnkeyLogo />
            </Link>
            <span className="font-mono text-[11px] text-fg-dim">
              © 2026 Unkey, Inc.
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-fg-muted">
            <a href="#" className="hover:text-fg">
              Docs
            </a>
            <a href="#" className="hover:text-fg">
              API reference
            </a>
            <a href="#" className="hover:text-fg">
              Blog
            </a>
            <a href="#" className="hover:text-fg">
              X / Twitter
            </a>
            <a href="#" className="hover:text-fg">
              GitHub
            </a>
          </nav>
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
          <span>powered by</span>
          <Link to="/" className="text-fg-muted hover:text-fg">
            <UnkeyLogo className="h-[12px] w-auto" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
