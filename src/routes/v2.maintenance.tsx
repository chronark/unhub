import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/maintenance")({
  component: MaintenancePage,
});

function MaintenancePage() {
  return (
    <div className="space-y-16 pb-20">
      <Header />
      <Hero />
      <StatsSection />
      <CalendarSection />
      <WizardSection />
      <PastSection />
      <CommsSection />
      <PolicySection />
      <CrossLinks />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Maintenance</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
            Maintenance windows
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Plan, communicate, and execute scheduled changes without surprising customers.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export ICS
          </button>
          <Link
            to="/v2/statuspages"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Status page
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Schedule maintenance
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight: the next window
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Next window
      </div>
      <div className="overflow-hidden rounded-2xl border border-purple/30 bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr]">
          <div className="px-8 py-9">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-purple">
              <span className="size-1.5 rounded-full bg-purple" />
              <span>scheduled · in 4 days</span>
            </div>
            <h2 className="mt-4 text-[30px] font-semibold leading-[1.1] tracking-tight">
              Database failover drill
            </h2>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed text-fg-muted">
              Drill #4 of the quarterly plan. Pre-window notice was sent on{" "}
              <Link to="/v2/email" className="text-cyan hover:underline">
                Apr 28
              </Link>
              ; the 24-hour reminder is queued for May 4 02:00 UTC.
            </p>
            <div className="mt-7 flex gap-2">
              <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-2 text-[13px] font-medium text-purple hover:bg-purple/15">
                Edit window
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:text-fg">
                Cancel
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 border-t border-line lg:border-l lg:border-t-0">
            <HeroFact label="When" value="May 5" sub="02:00–02:30 UTC" />
            <HeroFact label="Duration" value="30" sub="minutes" mono />
            <HeroFact label="Service" value="prod-postgres-iad" sub="single region" mono />
            <HeroFact label="Impact" value="None" sub="expected" tone="green" />
            <HeroFact label="Subscribers" value="47k" sub="will be notified" mono />
            <HeroFact
              label="Runbook"
              value="rb_db_failover"
              sub="open"
              mono
              link="/v2/runbooks"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroFact({
  label,
  value,
  sub,
  mono,
  tone,
  link,
}: {
  label: string;
  value: string;
  sub: string;
  mono?: boolean;
  tone?: "green";
  link?: string;
}) {
  const valueCls = `${mono ? "font-mono" : ""} ${tone === "green" ? "text-green" : "text-fg"}`;
  return (
    <div className="border-b border-line px-6 py-5 last:border-b-0 [&:nth-child(odd)]:border-r [&:nth-child(odd)]:border-line">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className={`mt-2 text-[16px] ${valueCls}`}>
        {link ? (
          <Link to={link} className="text-cyan hover:underline">
            {value}
          </Link>
        ) : (
          value
        )}
      </div>
      <div className="mt-1 text-[12px] text-fg-dim">{sub}</div>
    </div>
  );
}

/* =========================================================================
   STATS — 3 hero stats, much larger
   ========================================================================= */

function StatsSection() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Last 30 days
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat value="4" sub="windows completed" detail="all delivered, 1 ran late" />
        <BigStat
          value="94"
          unit="%"
          sub="finished on time"
          detail="median 28 min · avg 32 min"
        />
        <BigStat
          value="47k"
          sub="subscribers notified"
          detail="pre-window average reach"
        />
      </div>
      <div className="mt-3 flex items-center gap-2 text-[13px] text-amber">
        <span className="size-1.5 rounded-full bg-amber" />
        <span>
          1 impact mismatch · ap-south-1 maintenance ran longer than expected.{" "}
          <Link to="/v2/postmortem" className="underline underline-offset-2">
            View retro
          </Link>
        </span>
      </div>
    </section>
  );
}

function BigStat({
  value,
  unit,
  sub,
  detail,
}: {
  value: string;
  unit?: string;
  sub: string;
  detail: string;
}) {
  return (
    <div className="bg-surface px-7 py-7">
      <div className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
        {value}
        {unit && (
          <span className="ml-1 text-[18px] font-normal text-fg-muted">{unit}</span>
        )}
      </div>
      <div className="mt-3 text-[14px] text-fg">{sub}</div>
      <div className="mt-1 text-[12px] text-fg-dim">{detail}</div>
    </div>
  );
}

/* =========================================================================
   CALENDAR
   ========================================================================= */

type DayEntry = {
  day: number;
  weekday: string;
  today?: boolean;
  events?: Array<{ name: string; tone: "purple" | "amber"; time: string }>;
};

const DAYS_14: DayEntry[] = [
  { day: 1, weekday: "Fri", today: true },
  { day: 2, weekday: "Sat" },
  { day: 3, weekday: "Sun" },
  { day: 4, weekday: "Mon" },
  { day: 5, weekday: "Tue", events: [{ name: "DB failover drill", tone: "purple", time: "02:00" }] },
  { day: 6, weekday: "Wed" },
  { day: 7, weekday: "Thu" },
  { day: 8, weekday: "Fri" },
  { day: 9, weekday: "Sat" },
  { day: 10, weekday: "Sun" },
  { day: 11, weekday: "Mon" },
  { day: 12, weekday: "Tue", events: [{ name: "Cert legacy.chronark.dev", tone: "amber", time: "03:00" }] },
  { day: 13, weekday: "Wed" },
  { day: 14, weekday: "Thu" },
];

function CalendarSection() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Calendar
          </div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Next 14 days</h2>
          <p className="mt-1 text-[13px] text-fg-muted">UTC · click any day to schedule.</p>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          <button className="rounded bg-surface-2 px-2 py-1 text-fg">14d</button>
          <button className="rounded px-2 py-1 text-fg-muted hover:text-fg">30d</button>
          <button className="rounded px-2 py-1 text-fg-muted hover:text-fg">Quarter</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-px overflow-x-auto bg-line">
          {DAYS_14.map((d, i) => (
            <div
              key={i}
              className={`min-h-[104px] bg-surface px-2.5 py-3 ${d.today ? "ring-1 ring-inset ring-fg" : ""}`}
            >
              <div className="flex items-baseline justify-between">
                <span
                  className={`mono-num text-[15px] font-semibold ${d.today ? "text-fg" : "text-fg-muted"}`}
                >
                  {d.day}
                </span>
                <span className="font-mono text-[9px] uppercase text-fg-dim">{d.weekday}</span>
              </div>
              {d.today && (
                <div className="mt-1 font-mono text-[9px] uppercase tracking-wider text-fg">
                  today
                </div>
              )}
              {d.events?.map((e, j) => (
                <div
                  key={j}
                  className={`mt-2 rounded px-1.5 py-1 text-[10px] ${
                    e.tone === "purple"
                      ? "border border-purple/30 bg-purple/[0.08] text-purple"
                      : "border border-amber/30 bg-amber/[0.08] text-amber"
                  }`}
                >
                  <div className="font-mono text-[9px]">{e.time}</div>
                  <div className="truncate font-medium">{e.name}</div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <MiniMonth />
      </div>
    </section>
  );
}

function MiniMonth() {
  const days: Array<{ d?: number; isMaint?: boolean; isToday?: boolean }> = [];
  for (let i = 0; i < 5; i++) days.push({});
  for (let d = 1; d <= 31; d++) {
    days.push({ d, isMaint: d === 5 || d === 12, isToday: d === 1 });
  }
  while (days.length < 35) days.push({});
  return (
    <div className="border-t border-line bg-surface-2 px-6 py-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          May 2026
        </span>
        <div className="flex items-center gap-4 font-mono text-[10px] text-fg-dim">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-purple" /> scheduled
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-amber" /> suggested
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-line-strong" /> blocked
          </span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-px bg-line">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((w) => (
          <div
            key={w}
            className="bg-surface-2 py-1.5 text-center font-mono text-[9px] uppercase tracking-wider text-fg-dim"
          >
            {w}
          </div>
        ))}
        {days.map((d, i) => (
          <div
            key={i}
            className={`flex h-9 items-center justify-center bg-surface text-[12px] ${
              d.isToday
                ? "bg-fg text-canvas"
                : d.isMaint
                  ? "bg-purple/[0.12] font-semibold text-purple"
                  : d.d
                    ? "text-fg-muted"
                    : ""
            }`}
          >
            {d.d ? <span className="mono-num">{d.d}</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SCHEDULE WIZARD
   ========================================================================= */

function WizardSection() {
  const steps = [
    { n: 1, name: "Select services", detail: "Pick which components to maintain", status: "done" },
    { n: 2, name: "Pick window", detail: "UTC start/end, timezone-safe", status: "active" },
    { n: 3, name: "Set blast-radius", detail: "Customer-impact prediction", status: "todo" },
    { n: 4, name: "Notify policy", detail: "Audience, lead-time, channels", status: "todo" },
    { n: 5, name: "Schedule", detail: "Confirm and publish to status page", status: "todo" },
  ];
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Wizard
          </div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
            Schedule new maintenance
          </h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Five steps. Drafts auto-save between each.
          </p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
          Resume draft
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <ol className="divide-y divide-line">
          {steps.map((s) => {
            const isDone = s.status === "done";
            const isActive = s.status === "active";
            return (
              <li key={s.n} className="flex items-center gap-5 px-6 py-5">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-full border font-mono text-[12px] ${
                    isDone
                      ? "border-green/40 bg-green/[0.08] text-green"
                      : isActive
                        ? "border-fg bg-fg text-canvas"
                        : "border-line-strong bg-surface-2 text-fg-dim"
                  }`}
                >
                  {isDone ? "✓" : s.n}
                </span>
                <div className="flex-1">
                  <div
                    className={`text-[15px] font-medium ${isActive ? "text-fg" : isDone ? "text-fg-muted" : "text-fg-muted"}`}
                  >
                    {s.name}
                  </div>
                  <div className="mt-0.5 text-[13px] text-fg-dim">{s.detail}</div>
                </div>
                {isActive && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg">
                    in progress
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* =========================================================================
   PAST MAINTENANCE TABLE
   ========================================================================= */

type PastMaint = {
  id: string;
  name: string;
  scheduled: string;
  actual: string;
  services: string;
  notified: number;
  onTime: "ontime" | "late" | "early";
  impactExpected: string;
  impactActual: string;
  runbook: string;
  retro?: boolean;
};

const PAST: PastMaint[] = [
  { id: "mw_2128", name: "DB failover drill #3", scheduled: "Apr 7 02:00–02:30", actual: "02:00–02:28", services: "prod-postgres-iad", notified: 47000, onTime: "ontime", impactExpected: "None", impactActual: "None", runbook: "rb_db_failover" },
  { id: "mw_2122", name: "ap-south-1 maintenance", scheduled: "Apr 12 18:00–19:00", actual: "18:00–19:08", services: "Region · bom1 · gateway", notified: 8400, onTime: "late", impactExpected: "Brief 99→97% delivery", impactActual: "12 minor support tickets · longer than planned", runbook: "rb_region_maint", retro: true },
  { id: "mw_2118", name: "Cert rotation · *.unkey.com", scheduled: "Apr 16 04:00–04:30", actual: "04:00–04:18", services: "TLS · all edges", notified: 47000, onTime: "early", impactExpected: "None", impactActual: "None", runbook: "rb_cert_rotation" },
  { id: "mw_2114", name: "K8s cluster upgrade prod-iad 1.30→1.31", scheduled: "Apr 19 02:00–04:00", actual: "02:00–03:54", services: "prod-iad cluster", notified: 47000, onTime: "early", impactExpected: "Rolling restart · zero-downtime", impactActual: "Zero-downtime confirmed", runbook: "rb_k8s_upgrade", retro: true },
  { id: "mw_2110", name: "Stripe webhook signature key rotation", scheduled: "Apr 21 14:00–14:30", actual: "14:00–14:24", services: "Webhook · billing", notified: 412, onTime: "ontime", impactExpected: "None", impactActual: "None", runbook: "rb_stripe_keyrot" },
  { id: "mw_2104", name: "Redis cluster failover · cache-iad", scheduled: "Apr 23 03:00–03:15", actual: "03:00–03:12", services: "Redis · cache-iad", notified: 47000, onTime: "ontime", impactExpected: "Cache cold for ~3min", impactActual: "Confirmed cold cache", runbook: "rb_redis_failover" },
  { id: "mw_2098", name: "DNS provider migration · Route53→NS1", scheduled: "Apr 25 04:00–06:00", actual: "04:00–05:42", services: "DNS · all", notified: 47000, onTime: "early", impactExpected: "TTL-bounded · 5min", impactActual: "Zero customer impact", runbook: "rb_dns_migration", retro: true },
  { id: "mw_2092", name: "OAuth provider key rotation", scheduled: "Apr 27 03:00–03:30", actual: "03:00–03:22", services: "Auth · OAuth", notified: 47000, onTime: "ontime", impactExpected: "None", impactActual: "None", runbook: "rb_oauth_keyrot" },
  { id: "mw_2087", name: "Vault unseal key ceremony", scheduled: "Apr 28 16:00–17:00", actual: "16:00–17:00", services: "Vault · prod", notified: 84, onTime: "ontime", impactExpected: "None", impactActual: "None", runbook: "rb_vault_unseal" },
  { id: "mw_2082", name: "ClickHouse compaction · audit-logs", scheduled: "Apr 30 02:00–03:00", actual: "02:00–02:48", services: "ClickHouse · audit", notified: 412, onTime: "early", impactExpected: "Read latency +20ms", impactActual: "Confirmed +18ms p99", runbook: "rb_ch_compaction" },
];

function PastSection() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            History
          </div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Past maintenance</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            10 of 12 in the last 30 days. Click a row for the full timeline.
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
            CSV
          </button>
          <Link
            to="/v2/audit"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2"
          >
            Audit trail
          </Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_140px_120px_140px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Window</span>
          <span>Scheduled</span>
          <span className="text-right">Notified</span>
          <span className="text-right">Result</span>
        </div>
        <ul>
          {PAST.map((p) => (
            <li
              key={p.id}
              className="grid grid-cols-[1.6fr_140px_120px_140px] items-start gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="truncate text-fg">{p.name}</div>
                <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
                  {p.id} · {p.services}
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px]">
                  <span className="text-fg-dim">
                    expected:{" "}
                    <span className="text-fg-muted">{p.impactExpected}</span>
                  </span>
                  <span className="text-fg-dim">
                    actual:{" "}
                    <span
                      className={
                        p.impactActual.includes("ticket") ||
                        p.impactActual.includes("longer")
                          ? "text-amber"
                          : "text-fg-muted"
                      }
                    >
                      {p.impactActual}
                    </span>
                  </span>
                </div>
                <div className="mt-2 flex gap-3 font-mono text-[11px]">
                  <Link to="/v2/runbooks" className="text-cyan hover:underline">
                    {p.runbook}
                  </Link>
                  {p.retro && (
                    <Link
                      to="/v2/postmortem"
                      className="text-fg-muted hover:text-fg"
                    >
                      retro
                    </Link>
                  )}
                </div>
              </div>
              <div>
                <div className="font-mono text-[12px] text-fg-muted">{p.scheduled}</div>
                <div
                  className={`mt-1 font-mono text-[11px] ${
                    p.onTime === "late"
                      ? "text-amber"
                      : p.onTime === "early"
                        ? "text-green"
                        : "text-fg-dim"
                  }`}
                >
                  ran {p.actual}
                </div>
              </div>
              <div className="mono-num text-right text-[13px] text-fg">
                {p.notified.toLocaleString()}
              </div>
              <div className="text-right">
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    p.onTime === "ontime"
                      ? "text-green"
                      : p.onTime === "early"
                        ? "text-cyan"
                        : "text-amber"
                  }`}
                >
                  {p.onTime === "ontime" ? "on time" : p.onTime}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* =========================================================================
   COMMS — templates + audience side-by-side
   ========================================================================= */

function CommsSection() {
  return (
    <section>
      <div className="mb-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Communications
        </div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
          Notify the right people, on time
        </h2>
        <p className="mt-1 text-[13px] text-fg-muted">
          Templates run automatically per window. Audience scope is set per maintenance type.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <CommunicationTemplates />
        <AudienceCard />
      </div>
    </section>
  );
}

function CommunicationTemplates() {
  const templates = [
    {
      name: "Early notice · 7 days out",
      lead: "7 days",
      example:
        "Heads up: scheduled maintenance for {{service}} on {{date}} from {{start}} to {{end}} UTC. {{impact_summary}}.",
    },
    {
      name: "24h reminder",
      lead: "24 hours",
      example:
        "Reminder: {{service}} maintenance starts in 24 hours ({{date}} {{start}} UTC). Expected impact: {{impact}}.",
    },
    {
      name: "Starting now",
      lead: "T-0",
      example:
        "Maintenance for {{service}} is starting now and is expected to complete by {{end_eta}} UTC.",
    },
    {
      name: "Completed",
      lead: "T+0",
      example:
        "Maintenance for {{service}} is complete. Total duration {{duration}}. {{impact_actual}}.",
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h3 className="text-[15px] font-medium">Templates</h3>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] hover:bg-surface-2">
          New template
        </button>
      </div>
      <ul className="divide-y divide-line">
        {templates.map((t, i) => (
          <li key={i} className="px-6 py-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[14px] font-medium text-fg">{t.name}</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[10px] text-cyan">
                {t.lead}
              </span>
            </div>
            <pre className="overflow-x-auto rounded-md border border-line bg-canvas px-3 py-2.5 font-mono text-[12px] leading-relaxed text-fg-muted">
              <code>{t.example}</code>
            </pre>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-dim">
              <span>
                vars: {`{{service}}`} {`{{date}}`} {`{{start}}`} {`{{end}}`} {`{{impact}}`}
              </span>
              <button className="text-fg-muted hover:text-fg">edit</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AudienceCard() {
  const audiences = [
    { name: "Public subscribers", count: "47k", channel: "email · RSS · Slack", types: "all major windows" },
    { name: "Affected customers", count: "auto", channel: "in-app · email", types: "scoped by service" },
    { name: "On-call team", count: "12", channel: "push · Slack", types: "all windows" },
    { name: "Exec team CC", count: "4", channel: "email", types: "major (>1h or critical)" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <h3 className="text-[15px] font-medium">Audience</h3>
      </div>
      <ul className="divide-y divide-line">
        {audiences.map((a, i) => (
          <li key={i} className="px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-medium text-fg">{a.name}</span>
              <span className="mono-num text-[14px] text-fg">{a.count}</span>
            </div>
            <div className="mt-1.5 text-[12px] text-fg-muted">{a.channel}</div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">{a.types}</div>
          </li>
        ))}
      </ul>
      <div className="border-t border-line bg-surface-2 px-6 py-3 text-[12px] text-fg-muted">
        Channel routing:{" "}
        <Link to="/v2/email" className="text-cyan hover:underline">
          email
        </Link>{" "}
        ·{" "}
        <Link to="/v2/push" className="text-cyan hover:underline">
          push
        </Link>{" "}
        ·{" "}
        <Link to="/v2/sms" className="text-cyan hover:underline">
          sms
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   POLICY — freeze windows + auto-suggested
   ========================================================================= */

function PolicySection() {
  return (
    <section>
      <div className="mb-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Guardrails
        </div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
          What we should and shouldn't be doing
        </h2>
        <p className="mt-1 text-[13px] text-fg-muted">
          Freeze windows protect peak periods. Suggestions surface work that is coming due.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <FreezeWindows />
        <AutoSuggested />
      </div>
    </section>
  );
}

function FreezeWindows() {
  const freezes = [
    { name: "Black Friday week", range: "Nov 24 – Dec 1", reason: "Peak traffic · zero non-critical changes", overrides: 0 },
    { name: "Year-end finance", range: "Dec 28 – Jan 5", reason: "Books closing · billing freeze", overrides: 0 },
    { name: "Mobile-team release week", range: "May 19 – May 26", reason: "iOS 18.5 + Android 15 release windows", overrides: 0 },
    { name: "Customer fwks-launch", range: "May 12 – May 14", reason: "Frameworks GA marketing push", overrides: 1 },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
            <span>Freeze windows</span>
          </div>
          <h3 className="mt-1 text-[15px] font-medium">4 active</h3>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[12px] hover:bg-surface-2">
          New freeze
        </button>
      </div>
      <p className="border-b border-line px-6 py-3 text-[12px] text-fg-muted">
        All non-critical maintenance is blocked during these windows. Override requires CTO
        approval, logged in{" "}
        <Link to="/v2/audit" className="text-cyan hover:underline">
          audit
        </Link>
        .
      </p>
      <ul className="divide-y divide-line">
        {freezes.map((f, i) => (
          <li key={i} className="px-6 py-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[14px] text-fg">{f.name}</div>
                <div className="mt-1 text-[12px] text-fg-muted">{f.reason}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-[12px] text-amber">{f.range}</div>
                <div
                  className={`mt-1 font-mono text-[11px] ${f.overrides ? "text-amber" : "text-fg-dim"}`}
                >
                  {f.overrides ? `${f.overrides} override` : "no overrides"}
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AutoSuggested() {
  const suggestions = [
    { what: "Cert legacy.chronark.dev", reason: "expires in 14 days", recommended: "renew · May 12 03:00 UTC", priority: "high" },
    { what: "K8s prod-eu cluster 1.30→1.31", reason: "version EOL in 60 days", recommended: "upgrade · May 19 02:00 UTC", priority: "medium" },
    { what: "Postgres minor version bump", reason: "16.2→16.3 security patch", recommended: "rolling · May 8 04:00 UTC", priority: "high" },
    { what: "Vault token rotation", reason: "90-day cycle hit Jun 2", recommended: "ceremony · Jun 2 16:00 UTC", priority: "low" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-purple">
            <span className="size-1.5 rounded-full bg-purple" />
            <span>Auto-suggested</span>
          </div>
          <h3 className="mt-1 text-[15px] font-medium">4 items</h3>
        </div>
        <Link to="/v2/advisor" className="text-[12px] text-purple hover:underline">
          View all
        </Link>
      </div>
      <p className="border-b border-line px-6 py-3 text-[12px] text-fg-muted">
        Surfaced from{" "}
        <Link to="/v2/dns" className="text-cyan hover:underline">
          DNS
        </Link>
        ,{" "}
        <Link to="/v2/clusters" className="text-cyan hover:underline">
          clusters
        </Link>
        ,{" "}
        <Link to="/v2/secrets" className="text-cyan hover:underline">
          secrets
        </Link>
        , and{" "}
        <Link to="/v2/databases" className="text-cyan hover:underline">
          databases
        </Link>
        .
      </p>
      <ul className="divide-y divide-line">
        {suggestions.map((s, i) => (
          <li key={i} className="px-6 py-4">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] text-fg">{s.what}</span>
                  <span
                    className={`rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                      s.priority === "high"
                        ? "border-red/30 bg-red/[0.06] text-red"
                        : s.priority === "medium"
                          ? "border-amber/30 bg-amber/[0.06] text-amber"
                          : "border-line-strong bg-surface-2 text-fg-muted"
                    }`}
                  >
                    {s.priority}
                  </span>
                </div>
                <div className="mt-1 text-[12px] text-fg-muted">{s.reason}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">{s.recommended}</div>
              </div>
              <button className="shrink-0 rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[12px] font-medium text-purple hover:bg-purple/15">
                Schedule
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* =========================================================================
   CROSS-LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<[string, string, string]> = [
    ["/v2/audit", "Audit", "every window logged"],
    ["/v2/identity", "Identity", "approver identities"],
    ["/v2/customer", "Customer", "per-customer notification"],
    ["/v2/incidents", "Incidents", "linked if window goes wrong"],
    ["/v2/runbooks", "Runbooks", "step-by-step linked per window"],
    ["/v2/oncall", "On-call", "rotation owns each window"],
    ["/v2/timeline", "Timeline", "windows on the global timeline"],
    ["/v2/dns", "DNS", "TTL planning for changes"],
    ["/v2/email", "Email", "subscriber notifications"],
    ["/v2/push", "Push", "on-call team push"],
    ["/v2/sms", "SMS", "T-0 reminder fallback"],
    ["/v2/threats", "Threats", "freeze during active threats"],
    ["/v2/statuspages", "Status pages", "publishes maintenance banner"],
    ["/v2/postmortem", "Post-mortem", "if window caused incident"],
    ["/v2/synthetics", "Synthetics", "pause probes during window"],
  ];
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Related
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {links.map(([to, label, sub]) => (
          <Link
            key={to}
            to={to}
            className="rounded-lg border border-line bg-surface px-4 py-3 hover:border-line-strong hover:bg-surface-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[14px] text-fg">{label}</span>
              <span className="font-mono text-[11px] text-fg-dim">{to}</span>
            </div>
            <div className="mt-1 text-[12px] text-fg-muted">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
