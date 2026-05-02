import { createFileRoute, Link } from "@tanstack/react-router";
import { StatusHeader } from "~/components/StatusHeader";
import { UnkeyLogo } from "~/components/UnkeyLogo";

export const Route = createFileRoute("/status/history")({
  component: HistoryPage,
});

function HistoryPage() {
  return (
    <div className="min-h-screen">
      <StatusHeader active="history" />
      <main className="mx-auto max-w-[960px] px-6 pb-32">
        <PageHero />
        <KpiStrip />
        <UptimeCalendar />
        <PerComponent />
        <Maintenance />
        <PastIncidents />
        <SubscribeStrip />
      </main>
      <Footer />
    </div>
  );
}

/* =========================================================================
   PAGE HERO
   ========================================================================= */

function PageHero() {
  return (
    <section className="pt-12 pb-8">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        Incident history
      </div>
      <h1 className="mt-2 text-[40px] font-semibold leading-[1.05] tracking-tighter sm:text-[48px]">
        Uptime &amp; incident history
      </h1>
      <p className="mt-3 max-w-[60ch] text-[14px] leading-relaxed text-fg-muted">
        A complete record of incidents, maintenance, and uptime across every
        Unkey region and component. Last 90 days shown by default.
      </p>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const items = [
    {
      label: "90-day uptime",
      value: "99.97",
      unit: "%",
      hint: "across all components",
      tone: "green" as const,
    },
    {
      label: "Resolved incidents",
      value: "14",
      unit: "",
      hint: "in the last 90 days",
      tone: "neutral" as const,
    },
    {
      label: "Mean time to resolve",
      value: "18",
      unit: "min",
      hint: "median across incidents",
      tone: "neutral" as const,
    },
    {
      label: "Subscribers",
      value: "47",
      unit: "k",
      hint: "receiving status updates",
      tone: "neutral" as const,
    },
  ];

  return (
    <section className="mb-12">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.label} className="bg-surface px-5 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              {it.label}
            </div>
            <div
              className={`mono-num mt-2 text-[34px] font-semibold leading-none tracking-tighter ${
                it.tone === "green" ? "text-green" : "text-fg"
              }`}
            >
              {it.value}
              {it.unit && (
                <span className="ml-px text-[16px] font-normal text-fg-muted tracking-tight">
                  {it.unit}
                </span>
              )}
            </div>
            <div className="mt-2 text-[11.5px] text-fg-muted">{it.hint}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   UPTIME CALENDAR — 90 day cells (3 rows x 30 cols)
   ========================================================================= */

type DayTone = "operational" | "degraded" | "outage" | "maintenance";

type Day = {
  // months ago (0,1,2) and day-of-month (1..N)
  monthOffset: 0 | 1 | 2;
  day: number;
  tone: DayTone;
  note?: string;
};

// Build a 90-day grid starting 89 days ago up to today.
// We will hardcode a deterministic but realistic sprinkling.
function buildCalendar(): Day[] {
  // Map "today" to May 1, 2026.
  // Days breakdown:
  //   row 1 (oldest 30): March 2026 (mar-3 .. apr-1)
  //   row 2 (middle 30): April 2026 (apr-2 .. may-1 ... approximately)
  //   row 3 (newest 30): late April + May
  // For a clean grid we just label by relative day-of-month.
  // We'll hardcode interesting cells.
  const days: Day[] = [];
  // we generate 90 days ending today; index 0 is oldest.
  // For labels we cycle day-of-month; March has 31, April 30, May 1.
  // 90 days ending May 1: Feb 1? — close enough; we just pick reasonable labels.
  // Months we care about for labeling (oldest first):
  // [Feb 1..28] (28 cells), [Mar 1..31] (31), [Apr 1..30] (30), [May 1] (1) = 90
  // monthOffset relative to current month: 0=may, 1=apr, 2=mar; treat feb as 2 also
  const sequence: { month: 0 | 1 | 2; days: number }[] = [
    { month: 2, days: 28 }, // Feb (mapped to monthOffset 2 visually)
    { month: 2, days: 31 }, // Mar (also offset 2; we'll just stylize)
    { month: 1, days: 30 }, // Apr
    { month: 0, days: 1 }, // May
  ];
  // The above sums to 90.
  for (const seg of sequence) {
    for (let d = 1; d <= seg.days; d++) {
      days.push({ monthOffset: seg.month, day: d, tone: "operational" });
    }
  }
  // Sprinkle interesting events. Indices into the 90-day array:
  const flag = (idx: number, tone: DayTone, note: string) => {
    if (days[idx]) {
      days[idx].tone = tone;
      days[idx].note = note;
    }
  };
  // ~14 days ago = the incident on Apr 17 → idx 89 - 14 = 75
  flag(75, "degraded", "Minor incident: 47 min");
  // 9 days ago = Apr 22 webhook delay → idx 80
  flag(80, "degraded", "Minor incident: 14 min");
  // 12 days ago = Apr 19 region connectivity → idx 77
  flag(77, "degraded", "Minor incident: 38 min");
  // 18 days ago = Apr 13 dashboard outage → idx 71
  flag(71, "outage", "Brief dashboard outage: 4 min");
  // 27 days ago = Apr 4 db failover → idx 62
  flag(62, "degraded", "Minor incident: 6 min");
  // 3 days ago = Apr 28 gateway false positive → idx 86
  flag(86, "degraded", "Minor incident: 12 min");
  // upcoming maintenance on May 5 — not in past, but mark today (May 1) cell
  // mid-March outage example
  flag(48, "outage", "Major incident: 22 min");
  // scheduled maintenance ap-south-1 — earlier in March
  flag(40, "maintenance", "Scheduled maintenance: 2h");
  // small additional sprinkle
  flag(12, "degraded", "Minor incident: 8 min");
  flag(33, "degraded", "Minor incident: 19 min");
  return days;
}

function UptimeCalendar() {
  const days = buildCalendar();
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Uptime · last 90 days
        </h2>
        <Legend />
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="grid grid-cols-[repeat(30,_minmax(0,1fr))] gap-[3px]">
          {days.map((d, i) => (
            <DayCell key={i} d={d} idx={i} />
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>90 days ago</span>
          <span>today · May 1</span>
        </div>
      </div>
    </section>
  );
}

function DayCell({ d, idx }: { d: Day; idx: number }) {
  const cls =
    d.tone === "operational"
      ? "bg-green/85 hover:bg-green"
      : d.tone === "degraded"
        ? "bg-amber hover:bg-amber/90"
        : d.tone === "outage"
          ? "bg-red hover:bg-red/90"
          : "bg-purple hover:bg-purple/90";
  const monthName =
    idx < 28
      ? "Feb"
      : idx < 28 + 31
        ? "Mar"
        : idx < 28 + 31 + 30
          ? "Apr"
          : "May";
  const title = d.note
    ? `${monthName} ${d.day} — ${d.note}`
    : `${monthName} ${d.day} — Operational`;
  return (
    <div
      title={title}
      className={`relative aspect-square rounded-[3px] ${cls} cursor-default transition-colors`}
    >
      {(d.day === 1 || d.day === 15) && (
        <span className="pointer-events-none absolute inset-0 flex items-end justify-end p-[2px] font-mono text-[8px] font-medium leading-none text-canvas/70 mix-blend-luminosity">
          {d.day}
        </span>
      )}
    </div>
  );
}

function Legend() {
  return (
    <div className="hidden items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted sm:flex">
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[2px] bg-green/85" /> operational
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[2px] bg-amber" /> degraded
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[2px] bg-red" /> outage
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-[2px] bg-purple" /> maintenance
      </span>
    </div>
  );
}

/* =========================================================================
   PER-COMPONENT 90-day strip
   ========================================================================= */

type StripTone = "g" | "a" | "r" | "p";

type ComponentRow = {
  name: string;
  detail?: string;
  uptime: string;
  lastIncident: string;
  bars: StripTone[];
};

function buildBars(
  ambers: number[] = [],
  reds: number[] = [],
  purples: number[] = [],
): StripTone[] {
  const out: StripTone[] = new Array(90).fill("g");
  for (const i of ambers) if (i < 90) out[i] = "a";
  for (const i of reds) if (i < 90) out[i] = "r";
  for (const i of purples) if (i < 90) out[i] = "p";
  return out;
}

const ROWS: ComponentRow[] = [
  {
    name: "API",
    detail: "api.unkey.com",
    uptime: "99.97%",
    lastIncident: "14d ago",
    bars: buildBars([12, 33, 75, 80, 86], [71]),
  },
  {
    name: "Dashboard",
    detail: "app.unkey.com",
    uptime: "99.99%",
    lastIncident: "18d ago",
    bars: buildBars([], [71]),
  },
  {
    name: "Gateway / Firewall",
    uptime: "99.99%",
    lastIncident: "3d ago",
    bars: buildBars([86]),
  },
  {
    name: "Key verification",
    uptime: "99.96%",
    lastIncident: "14d ago",
    bars: buildBars([12, 75, 86]),
  },
  {
    name: "KV stores",
    uptime: "100%",
    lastIncident: "no recent incidents",
    bars: buildBars(),
  },
  {
    name: "Databases",
    uptime: "99.97%",
    lastIncident: "27d ago",
    bars: buildBars([62, 48], [48]),
  },
  {
    name: "Webhook delivery",
    uptime: "99.94%",
    lastIncident: "9d ago",
    bars: buildBars([33, 80]),
  },
  {
    name: "Log drains",
    uptime: "99.92%",
    lastIncident: "21d ago",
    bars: buildBars([19, 41, 67]),
  },
  {
    name: "Build / deploy infrastructure",
    uptime: "99.96%",
    lastIncident: "42d ago",
    bars: buildBars([14, 58]),
  },
  {
    name: "Region · us-east-1",
    detail: "iad1",
    uptime: "100%",
    lastIncident: "no recent incidents",
    bars: buildBars(),
  },
  {
    name: "Region · eu-west-1",
    detail: "lhr1",
    uptime: "99.99%",
    lastIncident: "32d ago",
    bars: buildBars([38]),
  },
  {
    name: "Region · ap-south-1",
    detail: "bom1",
    uptime: "99.84%",
    lastIncident: "14d ago",
    bars: buildBars([33, 52, 75, 77, 86], [75], [40]),
  },
  {
    name: "Region · sa-east-1",
    detail: "gru1",
    uptime: "99.97%",
    lastIncident: "29d ago",
    bars: buildBars([62]),
  },
];

function PerComponent() {
  return (
    <section className="mb-14">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Components · 90-day uptime
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">
          13 components
        </span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {ROWS.map((r, i) => (
          <ComponentBars key={r.name + (r.detail ?? "")} r={r} first={i === 0} />
        ))}
      </div>
    </section>
  );
}

function ComponentBars({ r, first }: { r: ComponentRow; first: boolean }) {
  return (
    <div className={`px-5 py-4 ${first ? "" : "border-t border-line"}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[14px] font-medium">{r.name}</span>
            {r.detail && (
              <span className="font-mono text-[11px] text-fg-dim">
                · {r.detail}
              </span>
            )}
          </div>
        </div>
        <span className="mono-num shrink-0 font-mono text-[12px] text-fg-muted tabular-nums">
          {r.uptime}
        </span>
      </div>
      <div className="mt-3 flex items-end gap-[2px]">
        {r.bars.map((t, i) => (
          <span
            key={i}
            title={`day -${90 - i}`}
            className={`h-6 flex-1 rounded-[1px] ${
              t === "g"
                ? "bg-green"
                : t === "a"
                  ? "bg-amber"
                  : t === "r"
                    ? "bg-red"
                    : "bg-purple"
            }`}
          />
        ))}
      </div>
      <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>{r.uptime} uptime</span>
        <span>last incident · {r.lastIncident}</span>
      </div>
    </div>
  );
}

/* =========================================================================
   SCHEDULED MAINTENANCE
   ========================================================================= */

function Maintenance() {
  return (
    <section className="mb-12">
      <h2 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        Upcoming maintenance
      </h2>
      <div className="overflow-hidden rounded-xl border border-purple/30 bg-purple/[0.04]">
        <div className="flex items-center gap-3 border-b border-purple/20 bg-purple/[0.06] px-5 py-3">
          <span className="size-2 rounded-full bg-purple" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-purple">
            scheduled maintenance
          </span>
          <span className="ml-auto font-mono text-[11px] text-fg-muted">
            May 5 · 02:00 UTC · ~30 min
          </span>
        </div>
        <div className="px-5 py-4">
          <h3 className="text-[15px] font-medium leading-snug">
            Database failover drill — prod-postgres-iad
          </h3>
          <p className="mt-1.5 max-w-[64ch] text-[13px] leading-relaxed text-fg-muted">
            We'll perform a planned failover from our primary database to its
            standby in us-east-1 to validate disaster-recovery procedures. We
            expect a brief read-only window of under 60 seconds. The API and
            verification endpoints will remain available throughout.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Chip>API</Chip>
            <Chip>Dashboard</Chip>
            <Chip>us-east-1</Chip>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line-strong bg-surface px-2.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
      {children}
    </span>
  );
}

/* =========================================================================
   PAST INCIDENTS — paginated by month
   ========================================================================= */

type Severity = "Minor" | "Major" | "Critical" | "Scheduled";

type PastIncident = {
  title: string;
  severity: Severity;
  status: "Resolved" | "Completed";
  started: string;
  duration: string;
  summary: string;
  components: string[];
};

type Month = {
  label: string;
  uptime: string;
  incidents: PastIncident[];
};

const MONTHS: Month[] = [
  {
    label: "May 2026",
    uptime: "100% uptime so far",
    incidents: [],
  },
  {
    label: "April 2026",
    uptime: "99.92% uptime",
    incidents: [
      {
        title: "Brief Gateway false-positive on /v1/keys.verify",
        severity: "Minor",
        status: "Resolved",
        started: "Apr 28 · 14:10 UTC",
        duration: "12 min",
        summary:
          "A small subset of valid keys were briefly flagged as ratelimited by an over-eager firewall rule. Rule rolled back; no successful requests were lost.",
        components: ["Gateway / Firewall", "API"],
      },
      {
        title: "Webhook delivery delayed for ~14 minutes",
        severity: "Minor",
        status: "Resolved",
        started: "Apr 22 · 08:10 UTC",
        duration: "14 min",
        summary:
          "Webhooks for key.created and key.revoked were queued for ~14 minutes while we cycled an unhealthy dispatcher pod. No events were lost.",
        components: ["Webhook delivery"],
      },
      {
        title:
          "Elevated 5xx errors on POST /v1/keys.verify in ap-south-1",
        severity: "Minor",
        status: "Resolved",
        started: "Apr 17 · 13:42 UTC",
        duration: "47 min",
        summary:
          "A regression in the v2.0.119 gateway release caused elevated 5xx responses for key verification in our Mumbai region. Rolled back to v2.0.118; recovery within 47 minutes.",
        components: ["Key verification", "ap-south-1"],
      },
      {
        title: "Brief dashboard outage during deploy",
        severity: "Major",
        status: "Resolved",
        started: "Apr 13 · 17:18 UTC",
        duration: "4 min",
        summary:
          "app.unkey.com returned 503 for ~4 minutes due to a missing static asset in the v2.0.128 dashboard deploy. The API was unaffected.",
        components: ["Dashboard"],
      },
      {
        title: "Database failover · prod-postgres-iad",
        severity: "Minor",
        status: "Resolved",
        started: "Apr 4 · 02:36 UTC",
        duration: "6 min",
        summary:
          "Primary database CPU saturation triggered a planned failover to standby. Brief read-only window while the standby was promoted. No data loss.",
        components: ["Databases", "us-east-1"],
      },
    ],
  },
  {
    label: "March 2026",
    uptime: "99.98% uptime",
    incidents: [
      {
        title: "ap-south-1 region intermittent connectivity",
        severity: "Minor",
        status: "Resolved",
        started: "Mar 28 · 11:04 UTC",
        duration: "38 min",
        summary:
          "Upstream peering issue with our network provider in Mumbai caused intermittent connectivity. Auto-routing to lhr1 engaged within 4 minutes.",
        components: ["ap-south-1"],
      },
      {
        title: "Network upgrades — ap-south-1",
        severity: "Scheduled",
        status: "Completed",
        started: "Mar 22 · 09:30 UTC",
        duration: "2h 12m",
        summary:
          "Planned upgrade of core network capacity in our Mumbai region. Traffic auto-routed to lhr1 and gru1 during the maintenance window. No customer impact reported.",
        components: ["ap-south-1"],
      },
      {
        title: "Elevated p99 latency on /v1/keys.verify",
        severity: "Major",
        status: "Resolved",
        started: "Mar 14 · 16:02 UTC",
        duration: "22 min",
        summary:
          "Cache layer eviction storm caused p99 latency to spike to ~480ms across iad1 and lhr1. Capacity expanded; latency returned to baseline within 22 minutes.",
        components: ["API", "Key verification"],
      },
      {
        title: "Log drain backlog after schema migration",
        severity: "Minor",
        status: "Resolved",
        started: "Mar 6 · 10:14 UTC",
        duration: "19 min",
        summary:
          "Log drains were briefly delayed by ~15 minutes following an internal schema migration. No log data was lost; backfill completed automatically.",
        components: ["Log drains"],
      },
    ],
  },
];

function PastIncidents() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Past incidents
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            ← Older
          </button>
          <button
            type="button"
            className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Newer →
          </button>
        </div>
      </div>

      <div className="space-y-8">
        {MONTHS.map((m) => (
          <MonthSection key={m.label} m={m} />
        ))}
      </div>
    </section>
  );
}

function MonthSection({ m }: { m: Month }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-[18px] font-medium tracking-tight">{m.label}</h3>
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-fg-dim">
          {m.uptime}
        </span>
      </div>
      {m.incidents.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line bg-surface px-5 py-6 text-center">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-fg-dim">
            No incidents reported in {m.label}
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-green">
            <span className="size-1.5 rounded-full bg-green" /> All systems
            operational
          </div>
        </div>
      ) : (
        <ul className="space-y-3">
          {m.incidents.map((inc, i) => (
            <li key={i}>
              <PastIncidentCard inc={inc} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function PastIncidentCard({ inc }: { inc: PastIncident }) {
  const sevCls =
    inc.severity === "Minor"
      ? "border-amber/30 bg-amber/[0.06] text-amber"
      : inc.severity === "Major"
        ? "border-red/30 bg-red/[0.06] text-red"
        : inc.severity === "Critical"
          ? "border-red/40 bg-red/[0.10] text-red"
          : "border-purple/30 bg-purple/[0.06] text-purple";
  const statusCls =
    inc.status === "Completed"
      ? "border-purple/30 bg-purple/[0.06] text-purple"
      : "border-green/30 bg-green/[0.06] text-green";

  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:bg-surface-2/40">
      <div className="px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${sevCls}`}
          >
            {inc.severity}
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider ${statusCls}`}
          >
            {inc.status}
          </span>
          <span className="ml-auto font-mono text-[10.5px] text-fg-muted">
            {inc.started}
          </span>
          <span className="font-mono text-[10.5px] text-fg-dim">·</span>
          <span className="mono-num font-mono text-[10.5px] text-fg-muted">
            {inc.duration}
          </span>
        </div>
        <h4 className="mt-2 text-[14.5px] font-medium leading-snug">
          {inc.title}
        </h4>
        <p className="mt-1.5 max-w-[72ch] text-[12.5px] leading-relaxed text-fg-muted">
          {inc.summary}
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {inc.components.map((c) => (
            <span
              key={c}
              className="inline-flex items-center rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted"
            >
              {c}
            </span>
          ))}
          <span className="ml-auto" />
          <Link
            to="/status/incident"
            className="inline-flex items-center gap-1 text-[12px] text-cyan hover:underline"
          >
            View incident →
          </Link>
        </div>
      </div>
    </article>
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
              Stay in the loop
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
   FOOTER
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
