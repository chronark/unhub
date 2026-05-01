import { createFileRoute, Link } from "@tanstack/react-router";
import { UnkeyLogo } from "~/components/UnkeyLogo";
import { ThemeToggle } from "~/components/ThemeToggle";

export const Route = createFileRoute("/status")({
  component: StatusPage,
});

function StatusPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-[960px] px-6 pb-32">
        <Hero />
        <ActiveIncidents />
        <Components />
        <Performance />
        <Incidents />
        <Historical />
        <Subscribe />
      </main>
      <Footer />
    </div>
  );
}

/* =========================================================================
   HEADER — minimal public-facing
   ========================================================================= */

function Header() {
  return (
    <header className="border-b border-line bg-canvas/75 backdrop-blur-md sticky top-0 z-30">
      <div className="mx-auto flex h-14 max-w-[960px] items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Link to="/" aria-label="unkey" className="flex h-[20px] items-center text-fg shrink-0">
            <UnkeyLogo />
          </Link>
          <span className="text-fg-dim">/</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
            status
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg hover:bg-surface-2">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1.75 3a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h12.5a.75.75 0 0 0 .75-.75v-8.5A.75.75 0 0 0 14.25 3H1.75ZM2.5 4.5h11v.41l-5.5 3.4-5.5-3.4V4.5Zm0 1.96 5.05 3.12a.75.75 0 0 0 .9 0l5.05-3.12V11.5h-11V6.46Z" />
            </svg>
            Subscribe to updates
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO STATUS BANNER
   ========================================================================= */

function Hero() {
  return (
    <section className="pt-16 pb-12 text-center">
      <div className="mx-auto inline-flex items-center gap-3 rounded-full border border-green/30 bg-green/[0.06] px-4 py-1.5">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
          <span className="relative inline-flex size-2.5 rounded-full bg-green" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">
          all systems operational
        </span>
      </div>
      <h1 className="mt-7 text-[40px] font-semibold leading-[1.05] tracking-tighter sm:text-[52px]">
        <span className="inline-flex items-center gap-3">
          <CheckCircle />
          All systems operational
        </span>
      </h1>
      <p className="mt-4 text-[14px] text-fg-muted">
        <span className="mono-num">Updated 2 minutes ago</span>{" "}
        <span className="text-fg-dim">·</span> Auto-refreshes every 30s
      </p>
    </section>
  );
}

function CheckCircle() {
  return (
    <span className="grid size-10 place-items-center rounded-full bg-green/15 text-green">
      <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm3.78 5.97a.75.75 0 0 0-1.06 0L7 9.69 5.28 7.97a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.06 0l4.25-4.25a.75.75 0 0 0 0-1.06Z" />
      </svg>
    </span>
  );
}

/* =========================================================================
   ACTIVE INCIDENTS — maintenance
   ========================================================================= */

function ActiveIncidents() {
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        Active
      </h2>
      <div className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.04]">
        <div className="flex items-center gap-3 border-b border-amber/20 bg-amber/[0.06] px-5 py-3.5">
          <span className="size-2 rounded-full bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber">
            scheduled maintenance
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            ap-south-1 · network upgrades
          </span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">
            started 09:30 UTC · expected ~2h
          </span>
        </div>
        <div className="px-5 py-4">
          <h3 className="text-[15px] font-medium leading-snug">
            Scheduled network upgrades — ap-south-1 (bom1)
          </h3>
          <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
            We're upgrading core network capacity in our Mumbai region. Traffic is being
            auto-routed to the nearest healthy region during the maintenance window. No
            customer impact is expected. Verification latency may be 10–20 ms higher than
            usual for clients in South Asia until traffic is restored.
          </p>
          <div className="mt-4 border-t border-line pt-4">
            <div className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Updates
            </div>
            <ul className="space-y-3">
              {[
                {
                  ts: "10:42 UTC",
                  label: "Monitoring",
                  body: "Capacity restored on rack 02. Re-routing traffic back gradually. Latency normalizing.",
                  tone: "amber" as const,
                },
                {
                  ts: "10:18 UTC",
                  label: "In progress",
                  body: "Rack 02 software upgrade in progress. Rack 01 already complete.",
                  tone: "amber" as const,
                },
                {
                  ts: "09:30 UTC",
                  label: "Started",
                  body: "Maintenance window opened. Traffic auto-routed to lhr1 and gru1.",
                  tone: "muted" as const,
                },
                {
                  ts: "Wed",
                  label: "Scheduled",
                  body: "Maintenance window announced. Estimated duration ~2h. No customer action required.",
                  tone: "muted" as const,
                },
              ].map((u, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mono-num w-[80px] shrink-0 font-mono text-[11px] text-fg-dim">
                    {u.ts}
                  </span>
                  <span
                    className={`mt-1 size-1.5 shrink-0 rounded-full ${
                      u.tone === "amber" ? "bg-amber" : "bg-fg-dim"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[12px]">
                      <span
                        className={`font-medium ${
                          u.tone === "amber" ? "text-amber" : "text-fg"
                        }`}
                      >
                        {u.label}
                      </span>{" "}
                      <span className="text-fg-muted">— {u.body}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   COMPONENT GRID — 90-day uptime per service
   ========================================================================= */

type Status = "operational" | "degraded" | "outage" | "maintenance";

type Component = {
  name: string;
  detail?: string;
  status: Status;
  uptime: string;
  bars: BarTone[];
};

type BarTone = "green" | "amber" | "red" | "dim";

// generate a deterministic 90-bar pattern with a few amber/red sprinkled in.
function bars(seed: number, ambers: number[] = [], reds: number[] = []): BarTone[] {
  const out: BarTone[] = new Array(90).fill("green");
  for (const i of ambers) out[i] = "amber";
  for (const i of reds) out[i] = "red";
  // mark the last day pattern based on seed for variety
  if (seed % 7 === 3) out[89] = "amber";
  return out;
}

const COMPONENTS: Component[] = [
  {
    name: "API",
    detail: "api.unkey.com",
    status: "operational",
    uptime: "99.97%",
    bars: bars(1, [4, 22, 71], [78]),
  },
  {
    name: "Dashboard",
    detail: "app.unkey.com",
    status: "operational",
    uptime: "100%",
    bars: bars(2),
  },
  {
    name: "Gateway / Firewall",
    status: "operational",
    uptime: "99.99%",
    bars: bars(3, [55]),
  },
  {
    name: "Key verification",
    status: "operational",
    uptime: "99.98%",
    bars: bars(4, [12, 78]),
  },
  {
    name: "KV stores",
    status: "operational",
    uptime: "99.99%",
    bars: bars(5, [44]),
  },
  {
    name: "Databases",
    status: "operational",
    uptime: "99.97%",
    bars: bars(6, [27, 63], [27]),
  },
  {
    name: "Webhook delivery",
    status: "operational",
    uptime: "99.94%",
    bars: bars(7, [9, 33, 81], [81]),
  },
  {
    name: "Log drains",
    status: "operational",
    uptime: "99.92%",
    bars: bars(8, [7, 18, 41, 67], [41]),
  },
  {
    name: "Build / deploy infrastructure",
    status: "operational",
    uptime: "99.96%",
    bars: bars(9, [14, 58]),
  },
  {
    name: "Region · us-east-1",
    detail: "iad1",
    status: "operational",
    uptime: "99.99%",
    bars: bars(10),
  },
  {
    name: "Region · eu-west-1",
    detail: "lhr1",
    status: "operational",
    uptime: "99.98%",
    bars: bars(11, [38]),
  },
  {
    name: "Region · ap-south-1",
    detail: "bom1",
    status: "degraded",
    uptime: "99.84%",
    bars: bars(12, [5, 19, 34, 52, 67, 89], [12]),
  },
  {
    name: "Region · sa-east-1",
    detail: "gru1",
    status: "operational",
    uptime: "99.97%",
    bars: bars(13, [62]),
  },
];

function Components() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Components
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">90 days</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {COMPONENTS.map((c, i) => (
          <ComponentRow key={c.name} c={c} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ComponentRow({ c, first }: { c: Component; first: boolean }) {
  return (
    <div className={`px-5 py-4 ${first ? "" : "border-t border-line"}`}>
      <div className="flex items-center gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-medium">{c.name}</span>
            {c.detail && (
              <span className="font-mono text-[11px] text-fg-dim">· {c.detail}</span>
            )}
          </div>
        </div>
        <StatusPill status={c.status} />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <div className="flex flex-1 items-end gap-[2px]">
          {c.bars.map((t, i) => (
            <span
              key={i}
              title={`day -${90 - i}`}
              className={`h-7 flex-1 rounded-[1px] ${
                t === "green"
                  ? "bg-green"
                  : t === "amber"
                  ? "bg-amber"
                  : t === "red"
                  ? "bg-red"
                  : "bg-fg-dim/30"
              }`}
            />
          ))}
        </div>
        <span className="mono-num shrink-0 font-mono text-[11px] text-fg-muted tabular-nums">
          {c.uptime}
        </span>
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>90 days ago</span>
        <span>today</span>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: Status }) {
  const map = {
    operational: { label: "Operational", cls: "border-green/30 bg-green/[0.06] text-green" },
    degraded: { label: "Degraded", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
    outage: { label: "Outage", cls: "border-red/30 bg-red/[0.06] text-red" },
    maintenance: {
      label: "Maintenance",
      cls: "border-amber/30 bg-amber/[0.06] text-amber",
    },
  } as const;
  const m = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-px font-mono text-[10px] uppercase tracking-wider ${m.cls}`}
    >
      <span
        className={`size-1.5 rounded-full ${
          status === "operational"
            ? "bg-green"
            : status === "outage"
            ? "bg-red"
            : "bg-amber"
        }`}
      />
      {m.label}
    </span>
  );
}

/* =========================================================================
   PERFORMANCE METRICS
   ========================================================================= */

function Performance() {
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        Performance · 24h
      </h2>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        <PerfCard
          label="API · p99 latency"
          value="11"
          unit="ms"
          delta="↓ 2ms vs prev 24h"
          tone="green"
          spark="M0,18 L10,17 L20,18 L30,16 L40,15 L50,16 L60,14 L70,15 L80,12"
        />
        <PerfCard
          label="Verification success rate"
          value="99.98"
          unit="%"
          delta="11.8M of 11.81M"
          tone="green"
          spark="M0,8 L20,7 L40,8 L60,7 L80,6"
        />
        <PerfCard
          label="Median build time"
          value="42"
          unit="s"
          delta="↑ 3s · cache miss"
          tone="amber"
          spark="M0,16 L20,14 L40,15 L60,12 L80,10"
        />
      </div>
    </section>
  );
}

function PerfCard({
  label,
  value,
  unit,
  delta,
  tone,
  spark,
}: {
  label: string;
  value: string;
  unit: string;
  delta: string;
  tone: "green" | "amber" | "red";
  spark: string;
}) {
  const stroke =
    tone === "green"
      ? "var(--color-green)"
      : tone === "amber"
      ? "var(--color-amber)"
      : "var(--color-red)";
  return (
    <div className="relative bg-surface px-5 py-4">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tighter">
        {value}
        <span className="ml-px text-[14px] font-normal text-fg-muted tracking-tight">
          {unit}
        </span>
      </div>
      <div
        className={`mono-num mt-1.5 text-[11px] ${
          tone === "amber" ? "text-amber" : "text-fg-muted"
        }`}
      >
        {delta}
      </div>
      <svg className="absolute bottom-3 right-4 h-7 w-24" viewBox="0 0 80 22">
        <path d={spark} fill="none" stroke={stroke} strokeWidth="1.4" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/* =========================================================================
   RECENT INCIDENTS
   ========================================================================= */

type Incident = {
  title: string;
  ago: string;
  date: string;
  status: "Resolved" | "Monitoring" | "Investigating";
  duration: string;
  impact: string;
  postmortem?: boolean;
  timeline: { ts: string; label: string; body: string }[];
};

const INCIDENTS: Incident[] = [
  {
    title: "Brief Gateway false-positive on /v1/keys.verify",
    ago: "3 days ago",
    date: "Apr 28, 2026",
    status: "Resolved",
    duration: "12 min",
    impact: "0.3% of verifications returned ratelimited incorrectly",
    postmortem: true,
    timeline: [
      {
        ts: "14:22 UTC",
        label: "Resolved",
        body: "Rule rolled back. Success rate returned to baseline. Post-mortem scheduled.",
      },
      {
        ts: "14:14 UTC",
        label: "Mitigated",
        body: "Rolled back firewall rule wf_03kx to previous version. Monitoring recovery.",
      },
      {
        ts: "14:11 UTC",
        label: "Investigating",
        body: "A subset of valid keys are being marked as ratelimited by an over-eager firewall rule.",
      },
      {
        ts: "14:10 UTC",
        label: "Identified",
        body: "Spike in ratelimit responses on /v1/keys.verify across iad1 and lhr1.",
      },
    ],
  },
  {
    title: "Webhook delivery delayed for ~14 minutes",
    ago: "9 days ago",
    date: "Apr 22, 2026",
    status: "Resolved",
    duration: "14 min",
    impact: "Webhooks for key.created and key.revoked queued",
    timeline: [
      {
        ts: "08:24 UTC",
        label: "Resolved",
        body: "All queued webhooks have been delivered. Throughput returned to normal.",
      },
      {
        ts: "08:18 UTC",
        label: "Mitigated",
        body: "Increased dispatcher capacity. Backlog draining at ~2k events/min.",
      },
      {
        ts: "08:12 UTC",
        label: "Identified",
        body: "Single dispatcher pod was unhealthy and not draining the queue.",
      },
      {
        ts: "08:10 UTC",
        label: "Investigating",
        body: "Webhook delivery latency exceeding our 30s SLO.",
      },
    ],
  },
  {
    title: "ap-south-1 region intermittent connectivity",
    ago: "12 days ago",
    date: "Apr 19, 2026",
    status: "Resolved",
    duration: "38 min",
    impact: "Increased latency in bom1; traffic auto-routed to lhr1",
    timeline: [
      {
        ts: "11:42 UTC",
        label: "Resolved",
        body: "Upstream network provider confirmed resolution. Latency back to baseline.",
      },
      {
        ts: "11:08 UTC",
        label: "Investigating",
        body: "Upstream peering issue identified with our network provider in the region.",
      },
      {
        ts: "11:04 UTC",
        label: "Identified",
        body: "Intermittent connectivity to ap-south-1. Auto-routing engaged.",
      },
    ],
  },
  {
    title: "Brief dashboard outage during deploy",
    ago: "18 days ago",
    date: "Apr 13, 2026",
    status: "Resolved",
    duration: "4 min",
    impact: "app.unkey.com returned 503 for ~4 minutes; API unaffected",
    timeline: [
      {
        ts: "17:22 UTC",
        label: "Resolved",
        body: "Rolled forward with fixed asset bundle. Dashboard operational.",
      },
      {
        ts: "17:18 UTC",
        label: "Identified",
        body: "Dashboard deploy v2.0.128 had a missing static asset.",
      },
    ],
  },
  {
    title: "Database failover · prod-postgres-iad to backup",
    ago: "27 days ago",
    date: "Apr 4, 2026",
    status: "Resolved",
    duration: "6 min",
    impact: "Brief read-only window while standby took over; no data loss",
    postmortem: true,
    timeline: [
      {
        ts: "02:42 UTC",
        label: "Resolved",
        body: "Standby promoted. Application reconnected. New replica provisioned.",
      },
      {
        ts: "02:36 UTC",
        label: "Identified",
        body: "Primary instance experiencing CPU saturation; initiating planned failover.",
      },
    ],
  },
];

function Incidents() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Recent incidents · 30 days
        </h2>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">
          History →
        </a>
      </div>
      <div className="space-y-4">
        {INCIDENTS.map((inc, i) => (
          <IncidentCard key={i} inc={inc} />
        ))}
      </div>
    </section>
  );
}

function IncidentCard({ inc }: { inc: Incident }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-green" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-green">
              {inc.status}
            </span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[11px] text-fg-muted">{inc.ago}</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[11px] text-fg-dim">{inc.date}</span>
          </div>
          <h3 className="mt-1 truncate text-[14px] font-medium">{inc.title}</h3>
        </div>
        <div className="hidden shrink-0 text-right sm:block">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            duration
          </div>
          <div className="mono-num text-[13px] font-medium">{inc.duration}</div>
        </div>
      </header>
      <div className="px-5 py-4">
        <p className="mb-4 text-[13px] leading-relaxed text-fg-muted">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            impact
          </span>{" "}
          {inc.impact}
        </p>
        <div className="border-t border-line pt-4">
          <ul className="space-y-3">
            {inc.timeline.map((t, i) => {
              const isLast = i === inc.timeline.length - 1;
              const dot =
                t.label === "Resolved"
                  ? "bg-green"
                  : t.label === "Mitigated" || t.label === "Monitoring"
                  ? "bg-amber"
                  : t.label === "Investigating"
                  ? "bg-amber"
                  : "bg-fg-dim";
              const labelTone =
                t.label === "Resolved"
                  ? "text-green"
                  : t.label === "Investigating" || t.label === "Mitigated"
                  ? "text-amber"
                  : "text-fg";
              return (
                <li key={i} className="relative flex gap-3">
                  <span className="mono-num w-[80px] shrink-0 pt-px font-mono text-[11px] text-fg-dim">
                    {t.ts}
                  </span>
                  <span className="relative">
                    <span className={`mt-1.5 block size-1.5 rounded-full ${dot}`} />
                    {!isLast && (
                      <span className="absolute left-[3px] top-3 bottom-[-12px] w-px bg-line" />
                    )}
                  </span>
                  <div className="min-w-0 flex-1 pb-px">
                    <div className="text-[12px]">
                      <span className={`font-medium ${labelTone}`}>{t.label}</span>
                      <span className="text-fg-muted"> — {t.body}</span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        {inc.postmortem && (
          <div className="mt-4 border-t border-line pt-3">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 text-[12px] text-cyan hover:underline"
            >
              Read post-mortem
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8.78 4.22a.75.75 0 0 1 0 1.06l-2.47 2.47h6.94a.75.75 0 0 1 0 1.5H6.31l2.47 2.47a.75.75 0 1 1-1.06 1.06l-3.75-3.75a.75.75 0 0 1 0-1.06l3.75-3.75a.75.75 0 0 1 1.06 0Z" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

/* =========================================================================
   HISTORICAL UPTIME — 6 months
   ========================================================================= */

function Historical() {
  const months = [
    { name: "Nov 2025", uptime: 99.99 },
    { name: "Dec 2025", uptime: 99.97 },
    { name: "Jan 2026", uptime: 99.94 },
    { name: "Feb 2026", uptime: 100.0 },
    { name: "Mar 2026", uptime: 99.98 },
    { name: "Apr 2026", uptime: 99.92 },
  ];
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        Historical uptime
      </h2>
      <div className="overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
        <div className="flex items-end justify-between gap-4">
          {months.map((m) => {
            // 99.5 → 0%; 100 → 100% scaled to bar
            const pct = Math.max(0, Math.min(1, (m.uptime - 99.5) / 0.5));
            const tone =
              m.uptime >= 99.95 ? "bg-green" : m.uptime >= 99.9 ? "bg-amber" : "bg-red";
            return (
              <div key={m.name} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex h-32 w-full items-end">
                  <div
                    className={`w-full rounded-t-sm ${tone}`}
                    style={{ height: `${20 + pct * 80}%` }}
                  />
                </div>
                <span className="mono-num text-[12px] font-medium">{m.uptime.toFixed(2)}%</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                  {m.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SUBSCRIBE
   ========================================================================= */

function Subscribe() {
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        Subscribe to updates
      </h2>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
          <div className="bg-surface px-5 py-5">
            <h3 className="text-[14px] font-medium">Email notifications</h3>
            <p className="mt-1 text-[12px] text-fg-muted">
              Get notified about incidents and scheduled maintenance.
            </p>
            <form className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-[13px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
              >
                Subscribe
              </button>
            </form>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-fg-dim">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
                <path d="M5 1.75A.75.75 0 0 1 5.75 1h6.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25v-9.5C2 2.784 2.784 2 3.75 2h.5a.75.75 0 0 1 0 1.5h-.5a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25h-6.5A.75.75 0 0 1 5 1.75Z" />
              </svg>
              Unsubscribe anytime · we never share your address
            </div>
          </div>
          <div className="bg-surface px-5 py-5">
            <h3 className="text-[14px] font-medium">Other channels</h3>
            <p className="mt-1 text-[12px] text-fg-muted">
              Programmatic and feed-based subscriptions.
            </p>
            <ul className="mt-3 space-y-1.5 text-[12px]">
              {[
                {
                  icon: "rss",
                  label: "RSS feed",
                  url: "https://status.unkey.com/feed.rss",
                },
                {
                  icon: "atom",
                  label: "Atom feed",
                  url: "https://status.unkey.com/feed.atom",
                },
                {
                  icon: "hook",
                  label: "Webhook (POST on incident)",
                  url: "Configure URL →",
                },
                {
                  icon: "api",
                  label: "Status page API",
                  url: "GET /api/v2/summary.json",
                },
                {
                  icon: "slack",
                  label: "Slack app",
                  url: "Add to workspace →",
                },
              ].map((c) => (
                <li
                  key={c.label}
                  className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2"
                >
                  <span className="flex items-center gap-2.5">
                    <FeedIcon kind={c.icon} />
                    <span className="text-[12px]">{c.label}</span>
                  </span>
                  <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
                    {c.url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeedIcon({ kind }: { kind: string }) {
  const c = { width: "12", height: "12", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "rss":
      return (
        <svg {...c} className="text-amber">
          <path d="M2 2.75A.75.75 0 0 1 2.75 2c6.213 0 11.25 5.037 11.25 11.25a.75.75 0 0 1-1.5 0c0-5.385-4.365-9.75-9.75-9.75A.75.75 0 0 1 2 2.75ZM2 6.75A.75.75 0 0 1 2.75 6c4.004 0 7.25 3.246 7.25 7.25a.75.75 0 0 1-1.5 0c0-3.176-2.574-5.75-5.75-5.75A.75.75 0 0 1 2 6.75ZM3.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        </svg>
      );
    case "atom":
      return (
        <svg {...c} className="text-cyan">
          <circle cx="8" cy="8" r="2" />
          <ellipse cx="8" cy="8" rx="6" ry="2.5" stroke="currentColor" fill="none" strokeWidth="1" />
          <ellipse cx="8" cy="8" rx="6" ry="2.5" stroke="currentColor" fill="none" strokeWidth="1" transform="rotate(60 8 8)" />
          <ellipse cx="8" cy="8" rx="6" ry="2.5" stroke="currentColor" fill="none" strokeWidth="1" transform="rotate(120 8 8)" />
        </svg>
      );
    case "hook":
      return (
        <svg {...c} className="text-fg-muted">
          <path d="M8.5 9.5a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Zm5 0a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Z" />
        </svg>
      );
    case "api":
      return (
        <svg {...c} className="text-green">
          <path d="M3 3.75A.75.75 0 0 1 3.75 3h8.5a.75.75 0 0 1 0 1.5h-8.5A.75.75 0 0 1 3 3.75ZM3 8a.75.75 0 0 1 .75-.75h8.5a.75.75 0 0 1 0 1.5h-8.5A.75.75 0 0 1 3 8Zm0 4.25a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Z" />
        </svg>
      );
    case "slack":
      return (
        <svg {...c} className="text-purple">
          <path d="M5 2a1.5 1.5 0 0 0 0 3h1.5V3.5A1.5 1.5 0 0 0 5 2Zm0 4H1.5a1.5 1.5 0 1 0 0 3H5a1.5 1.5 0 0 0 0-3ZM11 14a1.5 1.5 0 0 0 0-3H9.5v1.5A1.5 1.5 0 0 0 11 14Zm0-4h3.5a1.5 1.5 0 1 0 0-3H11a1.5 1.5 0 1 0 0 3ZM2 11a1.5 1.5 0 0 0 3 0V9.5H3.5A1.5 1.5 0 0 0 2 11Zm4 0v3.5a1.5 1.5 0 1 0 3 0V11a1.5 1.5 0 1 0-3 0Zm8-6a1.5 1.5 0 0 0-3 0v1.5h1.5A1.5 1.5 0 0 0 14 5Zm-4 0V1.5a1.5 1.5 0 1 0-3 0V5a1.5 1.5 0 1 0 3 0Z" />
        </svg>
      );
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[960px] px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Link to="/" aria-label="unkey" className="flex h-[18px] items-center text-fg-muted">
              <UnkeyLogo />
            </Link>
            <span className="font-mono text-[11px] text-fg-dim">© 2026 Unkey, Inc.</span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-fg-muted">
            <a href="#" className="hover:text-fg">Docs</a>
            <a href="#" className="hover:text-fg">API reference</a>
            <Link to="/app" className="hover:text-fg">Dashboard</Link>
            <a href="#" className="hover:text-fg">Blog</a>
            <a href="#" className="hover:text-fg">X / Twitter</a>
            <a href="#" className="hover:text-fg">GitHub</a>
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
