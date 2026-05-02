import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/maintenance")({
  component: MaintenancePage,
});

function MaintenancePage() {
  return (
    <>
      <Header />
      <UpcomingStrip />
      <Stats />
      <Calendar />
      <ScheduleWizard />
      <PastTable />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <CommunicationTemplates />
        <AudienceCard />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <FreezeWindows />
        <AutoSuggested />
      </div>
      <CrossLinks />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Maintenance windows</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Maintenance windows</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          Plan, communicate, and execute scheduled maintenance ·
          <strong className="text-fg mono-num"> 1</strong> upcoming ·
          <strong className="text-fg mono-num"> 4</strong> past 30d ·
          workspace <span className="font-mono text-fg">chronark</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export ICS</button>
        <Link to="/app/statuspages" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Status page</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Schedule maintenance</button>
      </div>
    </section>
  );
}

/* =========================================================================
   UPCOMING STRIP — 1 wide purple card
   ========================================================================= */

function UpcomingStrip() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.06] to-surface">
      <div className="flex items-center justify-between border-b border-purple/30 bg-purple/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-purple" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-purple">upcoming · in 4 days</span>
          <span className="text-[13px] font-medium text-fg">Database failover drill</span>
          <span className="font-mono text-[11px] text-fg-muted">· May 5, 02:00–02:30 UTC</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-purple/30 bg-purple/[0.08] px-2.5 py-1 text-[11px] font-medium text-purple hover:bg-purple/15">Edit window</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Cancel</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-5">
        <UpcomingMeta label="duration" value="30 min" />
        <UpcomingMeta label="services" value="prod-postgres-iad" mono />
        <UpcomingMeta label="impact" value="None expected" tone="green" />
        <UpcomingMeta label="subscribers notified" value="47k" mono />
        <UpcomingMeta label="runbook" value="rb_db_failover" mono link="/app/runbooks" />
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        Drill #4 of quarterly plan · pre-window notice sent <Link to="/app/email" className="text-cyan hover:underline">Apr 28</Link> · 24h reminder scheduled May 4 02:00 UTC
      </div>
    </section>
  );
}

function UpcomingMeta({ label, value, mono, tone, link }: { label: string; value: string; mono?: boolean; tone?: "green"; link?: string }) {
  const cls = tone === "green" ? "text-green" : "text-fg";
  const inner = mono ? `font-mono ${cls}` : cls;
  return (
    <div className="bg-surface px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mt-1 text-[13px] ${inner}`}>
        {link ? <Link to={link} className="text-cyan hover:underline">{value}</Link> : value}
      </div>
    </div>
  );
}

/* =========================================================================
   STATS
   ========================================================================= */

function Stats() {
  const k = [
    { lbl: "Upcoming", v: "1", delta: "next: May 5", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
    { lbl: "Past · 30d", v: "4", delta: "all completed", spark: "M0,14 L20,12 L40,15 L60,13 L80,11" },
    { lbl: "Avg duration", v: "32", unit: "min", delta: "median 28min", spark: "M0,12 L20,11 L40,13 L60,12 L80,11" },
    { lbl: "On-time finish", v: "94", unit: "%", delta: "1 of 4 ran late", spark: "M0,8 L20,7 L40,10 L60,7 L80,7" },
    { lbl: "Impact mismatch", v: "1", delta: "actual > expected", color: "amber" as const, spark: "M0,18 L20,18 L40,18 L60,15 L80,18" },
    { lbl: "Subscribers notified", v: "47k", delta: "pre-window avg", spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   CALENDAR — 14 days horizontal + monthly mini
   ========================================================================= */

type DayEntry = { day: number; weekday: string; today?: boolean; events?: Array<{ name: string; tone: "purple" | "amber"; time: string }> };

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

function Calendar() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Maintenance calendar</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Next 14 days · UTC · click any day to schedule</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            <button className="rounded bg-surface-2 px-2 py-1 text-fg">14d</button>
            <button className="rounded px-2 py-1 text-fg-muted hover:text-fg">30d</button>
            <button className="rounded px-2 py-1 text-fg-muted hover:text-fg">Quarter</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-px overflow-x-auto bg-line">
        {DAYS_14.map((d, i) => (
          <div
            key={i}
            className={`min-h-[88px] bg-surface px-2 py-2 ${d.today ? "ring-1 ring-inset ring-fg" : ""}`}
          >
            <div className="flex items-baseline justify-between">
              <span className={`mono-num text-[14px] font-semibold ${d.today ? "text-fg" : "text-fg-muted"}`}>{d.day}</span>
              <span className="font-mono text-[9px] uppercase text-fg-dim">{d.weekday}</span>
            </div>
            {d.today && (
              <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-fg">today</div>
            )}
            {d.events?.map((e, j) => (
              <div
                key={j}
                className={`mt-1.5 rounded px-1.5 py-1 text-[10px] ${
                  e.tone === "purple" ? "border border-purple/30 bg-purple/[0.08] text-purple" :
                  "border border-amber/30 bg-amber/[0.08] text-amber"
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
    </section>
  );
}

function MiniMonth() {
  // 5 rows x 7 cols = May 2026 grid; 1st = Friday
  const days: Array<{ d?: number; isMaint?: boolean; isToday?: boolean; isPast?: boolean }> = [];
  for (let i = 0; i < 5; i++) days.push({});
  for (let d = 1; d <= 31; d++) {
    days.push({ d, isMaint: d === 5 || d === 12, isToday: d === 1, isPast: d < 1 });
  }
  while (days.length < 35) days.push({});
  return (
    <div className="border-t border-line bg-surface-2 px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">May 2026 · monthly view</span>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-dim">
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded bg-purple" /> scheduled</span>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded bg-amber" /> suggested</span>
          <span className="flex items-center gap-1.5"><span className="size-1.5 rounded bg-line-strong" /> blocked</span>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-px bg-line">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((w) => (
          <div key={w} className="bg-surface-2 py-1 text-center font-mono text-[9px] uppercase tracking-wider text-fg-dim">{w}</div>
        ))}
        {days.map((d, i) => (
          <div
            key={i}
            className={`flex h-8 items-center justify-center bg-surface text-[11px] ${
              d.isToday ? "bg-fg text-canvas" :
              d.isMaint ? "bg-purple/[0.12] font-semibold text-purple" :
              d.d ? "text-fg-muted" : ""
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

function ScheduleWizard() {
  const steps = [
    { n: 1, name: "Select services", detail: "Pick which components to maintain", status: "done" },
    { n: 2, name: "Pick window", detail: "UTC start/end · timezone-safe", status: "active" },
    { n: 3, name: "Set blast-radius", detail: "Customer-impact prediction", status: "todo" },
    { n: 4, name: "Notify policy", detail: "Audience, lead-time, channels", status: "todo" },
    { n: 5, name: "Schedule", detail: "Confirm + publish to status page", status: "todo" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Schedule new maintenance</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5-step wizard · saves draft after each step</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Resume draft</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-5">
        {steps.map((s) => {
          const isDone = s.status === "done";
          const isActive = s.status === "active";
          return (
            <div key={s.n} className="bg-surface px-4 py-4">
              <div className="flex items-center gap-2">
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] ${
                  isDone ? "border-green/30 bg-green/[0.06] text-green" :
                  isActive ? "border-fg bg-fg text-canvas" :
                  "border-line-strong bg-surface-2 text-fg-dim"
                }`}>
                  {isDone ? "✓" : s.n}
                </span>
                <span className={`text-[12px] font-medium ${isActive ? "text-fg" : "text-fg-muted"}`}>{s.name}</span>
              </div>
              <div className="mt-2 text-[11px] text-fg-muted">{s.detail}</div>
              {isActive && (
                <div className="mt-2 font-mono text-[10px] text-fg-dim">→ in progress</div>
              )}
            </div>
          );
        })}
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

function PastTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Past maintenance</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 12 last 30d · click row for full timeline</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ CSV</button>
          <Link to="/app/audit" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Audit trail</Link>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px_140px_70px_70px_120px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name · services</span>
        <span>scheduled</span>
        <span>actual</span>
        <span className="text-right">notified</span>
        <span className="text-right">on-time</span>
        <span>impact</span>
        <span className="text-right">links</span>
      </div>
      {PAST.map((p) => (
        <div key={p.id} className="grid grid-cols-[1fr_140px_140px_70px_70px_120px_70px] items-start gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2">
          <div className="min-w-0">
            <div className="truncate text-fg">{p.name}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{p.id} · {p.services}</div>
          </div>
          <span className="font-mono text-[11px] text-fg-muted">{p.scheduled}</span>
          <span className={`font-mono text-[11px] ${
            p.onTime === "late" ? "text-amber" :
            p.onTime === "early" ? "text-green" : "text-fg-muted"
          }`}>{p.actual}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{p.notified.toLocaleString()}</span>
          <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${
            p.onTime === "ontime" ? "text-green" :
            p.onTime === "early" ? "text-cyan" : "text-amber"
          }`}>
            {p.onTime === "ontime" ? "✓ ontime" : p.onTime}
          </span>
          <div className="text-[11px]">
            <div className="font-mono text-[10px] text-fg-dim">expected: {p.impactExpected}</div>
            <div className={`font-mono text-[10px] ${
              p.impactActual.includes("ticket") || p.impactActual.includes("longer") ? "text-amber" : "text-fg-muted"
            }`}>actual: {p.impactActual}</div>
          </div>
          <div className="flex justify-end gap-2 text-[11px]">
            <Link to="/app/runbooks" className="font-mono text-[10px] text-cyan hover:underline">{p.runbook}</Link>
            {p.retro && <Link to="/app/postmortem" className="font-mono text-[10px] text-fg-muted hover:text-fg">retro</Link>}
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   COMMUNICATION TEMPLATES
   ========================================================================= */

function CommunicationTemplates() {
  const templates = [
    {
      name: "Early notice · 7 days out",
      lead: "7 days",
      example: "Heads up: scheduled maintenance for {{service}} on {{date}} from {{start}} to {{end}} UTC. {{impact_summary}}.",
    },
    {
      name: "24h reminder",
      lead: "24 hours",
      example: "Reminder: {{service}} maintenance starts in 24 hours ({{date}} {{start}} UTC). Expected impact: {{impact}}.",
    },
    {
      name: "Starting now",
      lead: "T-0",
      example: "Maintenance for {{service}} is starting now and is expected to complete by {{end_eta}} UTC.",
    },
    {
      name: "Completed",
      lead: "T+0",
      example: "Maintenance for {{service}} is complete. Total duration {{duration}}. {{impact_actual}}.",
    },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Communication templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 templates · editable · used per maintenance window</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Template</button>
      </div>
      {templates.map((t, i) => (
        <div key={i} className="border-t border-line px-5 py-3">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[12px] font-medium text-fg">{t.name}</span>
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">{t.lead}</span>
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-canvas px-3 py-2 font-mono text-[11px] text-fg-muted"><code>{t.example}</code></pre>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
            <span>vars: {`{{service}}`} {`{{date}}`} {`{{start}}`} {`{{end}}`} {`{{impact}}`}</span>
            <button className="text-fg-muted hover:text-fg">edit</button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   AUDIENCE CARD
   ========================================================================= */

function AudienceCard() {
  const audiences = [
    { name: "Public subscribers", count: "47k", channel: "email · RSS · Slack", types: "all major windows" },
    { name: "Affected customers", count: "auto", channel: "in-app · email", types: "scoped by service" },
    { name: "On-call team", count: "12", channel: "push · Slack", types: "all windows" },
    { name: "Exec team CC", count: "4", channel: "email", types: "major (>1h or critical)" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Notification audience</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Who gets notified per maintenance type</div>
      </div>
      {audiences.map((a, i) => (
        <div key={i} className="border-t border-line px-5 py-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-fg">{a.name}</span>
            <span className="mono-num text-[12px] text-fg">{a.count}</span>
          </div>
          <div className="mt-0.5 flex items-center justify-between text-[11px] text-fg-muted">
            <span>{a.channel}</span>
            <span className="font-mono text-[10px] text-fg-dim">{a.types}</span>
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        Channel routing: <Link to="/app/email" className="text-cyan hover:underline">/app/email</Link> ·
        <Link to="/app/push" className="ml-1 text-cyan hover:underline">/app/push</Link> ·
        <Link to="/app/sms" className="ml-1 text-cyan hover:underline">/app/sms</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   FREEZE WINDOWS
   ========================================================================= */

function FreezeWindows() {
  const freezes = [
    { name: "Black Friday week", range: "Nov 24 – Dec 1", reason: "Peak traffic · zero non-critical changes", overrides: 0 },
    { name: "Year-end finance", range: "Dec 28 – Jan 5", reason: "Books closing · billing freeze", overrides: 0 },
    { name: "Mobile-team release week", range: "May 19 – May 26", reason: "iOS 18.5 + Android 15 release windows", overrides: 0 },
    { name: "Customer fwks-launch", range: "May 12 – May 14", reason: "Frameworks GA marketing push", overrides: 1 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-amber/30 bg-amber/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-amber">freeze windows · 4 active</span>
        </div>
        <button className="rounded-md border border-amber/30 bg-amber/[0.08] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">+ Freeze</button>
      </div>
      <div className="px-5 py-3 text-[11px] text-fg-muted">
        ALL non-critical maintenance is blocked during these windows. Override requires CTO approval logged in <Link to="/app/audit" className="text-cyan hover:underline">audit</Link>.
      </div>
      {freezes.map((f, i) => (
        <div key={i} className="grid grid-cols-[1fr_120px_60px] items-start gap-3 border-t border-line px-5 py-2.5 text-[12px]">
          <div>
            <div className="text-fg">{f.name}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{f.reason}</div>
          </div>
          <span className="font-mono text-[11px] text-amber">{f.range}</span>
          <span className={`text-right font-mono text-[10px] ${f.overrides ? "text-amber" : "text-fg-dim"}`}>
            {f.overrides ? `${f.overrides} override` : "—"}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   AUTO-SUGGESTED MAINTENANCE
   ========================================================================= */

function AutoSuggested() {
  const suggestions = [
    { what: "Cert legacy.chronark.dev", reason: "expires in 14 days", recommended: "renew · May 12 03:00 UTC", priority: "high" },
    { what: "K8s prod-eu cluster 1.30→1.31", reason: "version EOL in 60 days", recommended: "upgrade · May 19 02:00 UTC", priority: "medium" },
    { what: "Postgres minor version bump", reason: "16.2→16.3 security patch", recommended: "rolling · May 8 04:00 UTC", priority: "high" },
    { what: "Vault token rotation", reason: "90-day cycle hit Jun 2", recommended: "ceremony · Jun 2 16:00 UTC", priority: "low" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.06] to-surface">
      <div className="flex items-center justify-between border-b border-purple/30 bg-purple/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-purple" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-purple">auto-suggested · 4 items</span>
        </div>
        <Link to="/app/advisor" className="text-[11px] text-purple hover:underline">View all suggestions →</Link>
      </div>
      <div className="px-5 py-3 text-[11px] text-fg-muted">
        Suggestions surfaced from <Link to="/app/dns" className="text-cyan hover:underline">DNS</Link>,
        <Link to="/app/clusters" className="ml-1 text-cyan hover:underline">clusters</Link>,
        <Link to="/app/secrets" className="ml-1 text-cyan hover:underline">secrets</Link> and
        <Link to="/app/databases" className="ml-1 text-cyan hover:underline">databases</Link>.
      </div>
      {suggestions.map((s, i) => (
        <div key={i} className="grid grid-cols-[1fr_60px] items-start gap-3 border-t border-line px-5 py-2.5 text-[12px]">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-fg">{s.what}</span>
              <span className={`rounded border px-1.5 py-px font-mono text-[10px] ${
                s.priority === "high" ? "border-red/30 bg-red/[0.06] text-red" :
                s.priority === "medium" ? "border-amber/30 bg-amber/[0.06] text-amber" :
                "border-line-strong bg-surface-2 text-fg-muted"
              }`}>{s.priority}</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{s.reason} · {s.recommended}</div>
          </div>
          <button className="rounded-md border border-purple/30 bg-purple/[0.08] px-2.5 py-1 text-[10px] font-medium text-purple hover:bg-purple/15">Schedule</button>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   CROSS-LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<[string, string, string]> = [
    ["/app/audit", "Audit", "every window logged"],
    ["/app/identity", "Identity", "approver identities"],
    ["/app/customer", "Customer", "per-customer notification"],
    ["/app/incidents", "Incidents", "linked if window goes wrong"],
    ["/app/runbooks", "Runbooks", "step-by-step linked per window"],
    ["/app/oncall", "On-call", "rotation owns each window"],
    ["/app/timeline", "Timeline", "windows on the global timeline"],
    ["/app/dns", "DNS", "TTL planning for changes"],
    ["/app/email", "Email", "subscriber notifications"],
    ["/app/push", "Push", "on-call team push"],
    ["/app/sms", "SMS", "T-0 reminder fallback"],
    ["/app/threats", "Threats", "freeze during active threats"],
    ["/app/statuspages", "Status pages", "publishes maintenance banner"],
    ["/app/postmortem", "Post-mortem", "if window caused incident"],
    ["/app/synthetics", "Synthetics", "pause probes during window"],
  ];
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">related</div>
      <div className="flex flex-wrap gap-1.5">
        {links.map(([to, label, sub]) => (
          <Link key={to} to={to} className="group rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:border-fg-muted">
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] text-fg group-hover:text-fg">{label}</span>
              <span className="font-mono text-[10px] text-fg-dim">{to}</span>
            </div>
            <div className="text-[10px] text-fg-dim">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
