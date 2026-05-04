import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/alerts")({
  component: AlertsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function AlertsPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <SummaryStats />
      <ResultsSection />
      <DetailSection />
      <TimelineSection />
    </div>
  );
}

/* =========================================================================
   Section helpers
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  hint,
  action,
}: {
  eyebrow: string;
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="space-y-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[18px] font-medium leading-tight tracking-tight text-fg">
          {title}
        </h2>
        {hint && <p className="max-w-prose text-[13px] text-fg-muted">{hint}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="space-y-5">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Alerts</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Alerts
          </h1>
          <p className="max-w-2xl text-[16px] leading-relaxed text-fg-muted">
            Three P0 incidents are currently firing. On-call has acknowledged
            and auto-mitigation is engaged.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Search
          </button>
          <Link
            to="/v2/alert-rules"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Rules
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            New rule
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-red/30 bg-gradient-to-br from-red/[0.06] via-surface to-surface px-8 py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(248,113,113,0.10),transparent_60%)]" />

      <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-red" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red">
              P0 incident · firing
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-baseline gap-3">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-red">
                3
              </span>
              <span className="text-[16px] text-fg-muted">P0 alerts firing right now</span>
            </div>
            <p className="max-w-xl text-[14px] leading-relaxed text-fg-muted">
              <code className="font-mono text-fg">auth-api 5xx spike</code>,{" "}
              <code className="font-mono text-fg">webhook backlog</code>, and{" "}
              <code className="font-mono text-fg">datadog drain failing</code>.
              On-call <span className="text-fg">perkinsjr</span> acknowledged at{" "}
              <code className="font-mono text-[12px] text-fg">12:43 UTC</code>.
              Auto-mitigation engaged on <code className="font-mono text-[12px] text-fg">bom1</code>.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[12px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Acknowledge
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[12px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Snooze 1h
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[12px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Silence
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.08] px-3.5 py-2 text-[12px] font-semibold text-red hover:bg-red/15">
            Resolve
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SUMMARY STATS — 3 large, focused stats
   ========================================================================= */

function SummaryStats() {
  return (
    <section>
      <SectionHead
        eyebrow="Last 24 hours"
        title="Response health"
        hint="MTTA and MTTR have improved over the last week even as alert volume held steady."
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Active"
          value="10"
          unit="alerts"
          tone="red"
          context="3 P0 firing · 7 P1/P2 active"
        />
        <BigStat
          label="MTTR"
          value="14"
          unit="m 18s"
          tone="green"
          context="−6% vs last 7 days"
        />
        <BigStat
          label="Resolved"
          value="28"
          unit="last 24h"
          tone="neutral"
          context="↑ 12 vs previous day"
        />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  tone,
  context,
}: {
  label: string;
  value: string;
  unit: string;
  tone: "red" | "green" | "neutral";
  context: string;
}) {
  const valueColor =
    tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="space-y-4 bg-surface px-7 py-7">
      <Eyebrow>{label}</Eyebrow>
      <div className="flex items-baseline gap-2">
        <span
          className={`mono-num text-[36px] font-semibold leading-none tracking-tight ${valueColor}`}
        >
          {value}
        </span>
        <span className="text-[14px] text-fg-muted">{unit}</span>
      </div>
      <div className="text-[13px] text-fg-muted">{context}</div>
    </div>
  );
}

/* =========================================================================
   ALERTS DATA
   ========================================================================= */

type AlertStatus = "firing" | "acknowledged" | "resolved" | "silenced";
type Severity = "P0" | "P1" | "P2" | "P3";

type AlertRow = {
  id: string;
  sev: Severity;
  status: AlertStatus;
  title: string;
  rule: string;
  resource: string;
  resourceTo?: "/v2/api" | "/v2/key" | "/v2/identity" | "/v2/logs" | "/v2/topology" | "/v2/database" | "/v2/webhooks" | "/v2/deploy";
  region?: string;
  metric: string;
  firedAt: string;
  duration: string;
  assignees: { name: string; av?: string }[];
  notifications: number;
  selected?: boolean;
};

const ALERTS: AlertRow[] = [
  {
    id: "alt_01HSJ4f1",
    sev: "P0",
    status: "firing",
    title: "ap-south-1 5xx spike >2%",
    rule: "5xx error rate > 2%",
    resource: "auth-api",
    resourceTo: "/v2/deploy",
    region: "bom1",
    metric: "412 err/min",
    firedAt: "12:42:18",
    duration: "12m",
    assignees: [{ name: "perkinsjr", av: AV.perkinsjr }],
    notifications: 7,
    selected: true,
  },
  {
    id: "alt_01HSJ4f2",
    sev: "P0",
    status: "firing",
    title: "Webhook delivery backlog > 50k events",
    rule: "Webhook delivery backlog > 10k",
    resource: "webhook-dispatcher",
    resourceTo: "/v2/webhooks",
    region: "iad1",
    metric: "84,217 backlog",
    firedAt: "12:50:02",
    duration: "4m",
    assignees: [{ name: "chronark", av: AV.chronark }],
    notifications: 4,
  },
  {
    id: "alt_01HSJ4f3",
    sev: "P0",
    status: "firing",
    title: "Datadog drain failing · API quota exceeded",
    rule: "Drain delivery success < 95%",
    resource: "log-drain · datadog-prod",
    resourceTo: "/v2/logs",
    region: "all",
    metric: "0% delivered",
    firedAt: "12:32:11",
    duration: "22m",
    assignees: [{ name: "unassigned" }],
    notifications: 6,
  },
  {
    id: "alt_01HSJ4f4",
    sev: "P1",
    status: "firing",
    title: "p99 latency degraded · POST /v1/keys.verify",
    rule: "p99 latency > 200ms for 5min",
    resource: "auth-api",
    resourceTo: "/v2/api",
    region: "gru1",
    metric: "312ms (target <100)",
    firedAt: "12:32:14",
    duration: "22m",
    assignees: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    notifications: 3,
  },
  {
    id: "alt_01HSJ4f5",
    sev: "P1",
    status: "acknowledged",
    title: "Database replication lag > 30s",
    rule: "DB replication lag > 30s",
    resource: "staging-mysql",
    resourceTo: "/v2/database",
    region: "iad1",
    metric: "41.8s lag",
    firedAt: "12:48:19",
    duration: "6m",
    assignees: [{ name: "chronark", av: AV.chronark }],
    notifications: 2,
  },
  {
    id: "alt_01HSJ4f6",
    sev: "P2",
    status: "firing",
    title: "Egress > 80% of monthly quota",
    rule: "Quota burn forecast > 100% by month-end",
    resource: "fireworks-ai workspace",
    resourceTo: "/v2/identity",
    metric: "82.4% burned",
    firedAt: "11:54:00",
    duration: "1h",
    assignees: [{ name: "perkinsjr", av: AV.perkinsjr }],
    notifications: 1,
  },
  {
    id: "alt_01HSJ4f7",
    sev: "P2",
    status: "firing",
    title: "Cert expiring < 14 days · legacy.chronark.dev",
    rule: "Cert expiring < 14 days",
    resource: "legacy.chronark.dev",
    metric: "11d left",
    firedAt: "04:54:19",
    duration: "8h",
    assignees: [{ name: "Flo4604", av: AV.flo }],
    notifications: 1,
  },
  {
    id: "alt_01HSJ4f8",
    sev: "P3",
    status: "acknowledged",
    title: "Member 2FA missing — Flo4604",
    rule: "Member 2FA missing > 0",
    resource: "Flo4604",
    metric: "1 member",
    firedAt: "08:14:00",
    duration: "4h",
    assignees: [{ name: "perkinsjr", av: AV.perkinsjr }],
    notifications: 1,
  },
  {
    id: "alt_01HSJ4f9",
    sev: "P0",
    status: "resolved",
    title: "Datadog drain failing (auto-resolved)",
    rule: "Drain delivery success < 95%",
    resource: "log-drain · datadog-prod",
    resourceTo: "/v2/logs",
    metric: "auto-resolved",
    firedAt: "10:32:00",
    duration: "2h ago",
    assignees: [{ name: "system" }],
    notifications: 4,
  },
  {
    id: "alt_01HSJ4fa",
    sev: "P2",
    status: "silenced",
    title: "Cold start spike on sa-east-1",
    rule: "Cold start p99 > 500ms",
    resource: "auth-api",
    resourceTo: "/v2/deploy",
    region: "gru1",
    metric: "snoozed 1h",
    firedAt: "11:18:12",
    duration: "—",
    assignees: [{ name: "chronark", av: AV.chronark }],
    notifications: 0,
  },
  {
    id: "alt_01HSJ4fb",
    sev: "P1",
    status: "firing",
    title: "Failed auth from single IP > 50/min · 203.0.113.42",
    rule: "Failed auth from single IP > 50/min",
    resource: "auth-api",
    resourceTo: "/v2/api",
    region: "lhr1",
    metric: "847 fails/h",
    firedAt: "12:18:00",
    duration: "36m",
    assignees: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    notifications: 2,
  },
  {
    id: "alt_01HSJ4fc",
    sev: "P1",
    status: "acknowledged",
    title: "KV ops/s spike > 10x baseline · namespace test-cache",
    rule: "KV ops/s spike > 10x baseline",
    resource: "kv · test-cache",
    resourceTo: "/v2/kv",
    region: "iad1",
    metric: "12.4× baseline",
    firedAt: "12:32:14",
    duration: "22m",
    assignees: [{ name: "chronark", av: AV.chronark }],
    notifications: 2,
  },
  {
    id: "alt_01HSJ4fd",
    sev: "P2",
    status: "firing",
    title: "Identity quota burn > 90% · cal.com",
    rule: "Identity quota burn > 90%",
    resource: "cal.com",
    resourceTo: "/v2/identity",
    metric: "94.1% burned",
    firedAt: "10:18:00",
    duration: "2h 36m",
    assignees: [{ name: "perkinsjr", av: AV.perkinsjr }],
    notifications: 1,
  },
  {
    id: "alt_01HSJ4fe",
    sev: "P2",
    status: "resolved",
    title: "Gateway shadow rule diff > threshold",
    rule: "Gateway shadow rule diff > threshold",
    resource: "gateway · wf_03kx",
    metric: "resolved 18m",
    firedAt: "yesterday",
    duration: "1h ago",
    assignees: [{ name: "Flo4604", av: AV.flo }],
    notifications: 0,
  },
  {
    id: "alt_01HSJ4ff",
    sev: "P3",
    status: "resolved",
    title: "Slack notification delivery failed",
    rule: "Slack notification delivery failed",
    resource: "channel #unkey-incidents",
    metric: "auto-resolved",
    firedAt: "yesterday",
    duration: "5h ago",
    assignees: [{ name: "system" }],
    notifications: 0,
  },
  {
    id: "alt_01HSJ4fg",
    sev: "P1",
    status: "resolved",
    title: "Audit log gap > 5min · ingestor lag",
    rule: "Audit log gap > 5min",
    resource: "audit · pipeline",
    resourceTo: "/v2/audit",
    metric: "resolved",
    firedAt: "yesterday",
    duration: "yesterday",
    assignees: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    notifications: 1,
  },
];

/* =========================================================================
   FILTERS — collapsed into a single horizontal toolbar
   ========================================================================= */

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3">
      <Eyebrow>Filter</Eyebrow>
      <div className="ml-1 flex flex-wrap gap-1.5">
        <Chip label="firing" count={3} tone="red" on />
        <Chip label="acknowledged" count={5} tone="amber" on />
        <Chip label="resolved" count={28} tone="green" />
        <Chip label="silenced" count={4} />
      </div>
      <span className="mx-2 h-4 w-px bg-line" />
      <div className="flex flex-wrap gap-1.5">
        <Chip label="P0" count={1} tone="red" on />
        <Chip label="P1" count={4} tone="amber" on />
        <Chip label="P2" count={5} tone="amber" on />
        <Chip label="P3" count={2} />
      </div>
      <span className="mx-2 h-4 w-px bg-line" />
      <div className="flex flex-wrap gap-1">
        {["1h", "24h", "7d", "30d"].map((r, i) => (
          <button
            key={r}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              i === 1
                ? "border-fg bg-fg text-canvas"
                : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
            }`}
          >
            {r}
          </button>
        ))}
      </div>
      <button className="ml-auto text-[11px] text-fg-muted hover:text-fg">
        Clear all
      </button>
    </div>
  );
}

function Chip({
  label,
  count,
  tone,
  on,
}: {
  label: string;
  count: number;
  tone?: "red" | "amber" | "green";
  on?: boolean;
}) {
  const dot =
    tone === "red"
      ? "bg-red"
      : tone === "amber"
      ? "bg-amber"
      : tone === "green"
      ? "bg-green"
      : "bg-fg-dim";
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] ${
        on
          ? "border-line-strong bg-surface-2 text-fg"
          : "border-line bg-surface text-fg-muted hover:bg-surface-2"
      }`}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      <span>{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count}</span>
    </button>
  );
}

/* =========================================================================
   RESULTS TABLE — fewer columns, more padding
   ========================================================================= */

function ResultsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="All alerts"
        title={`${ALERTS.length} alerts in the current window`}
        hint="Sorted by severity. Newest fires float to the top."
        action={
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
              CSV
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
              Refresh
            </button>
          </div>
        }
      />

      <div className="space-y-4">
        <FilterBar />

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="grid grid-cols-[24px_1fr_120px_130px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
            <span />
            <span>Alert</span>
            <span>Status</span>
            <span className="text-right">Fired · Duration</span>
          </div>

          <div>
            {ALERTS.map((a) => (
              <Row key={a.id} a={a} />
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
            <span>
              Showing {ALERTS.length} of{" "}
              <span className="mono-num text-fg">142</span> alerts in the last
              24h
            </span>
            <button className="font-mono text-[11px] text-fg-muted hover:text-fg">
              Load more
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({ a }: { a: AlertRow }) {
  const sevDot =
    a.sev === "P0"
      ? "bg-red"
      : a.sev === "P1"
      ? "bg-amber"
      : a.sev === "P2"
      ? "bg-amber"
      : "bg-fg-dim";
  const sevText =
    a.sev === "P0"
      ? "text-red"
      : a.sev === "P1"
      ? "text-amber"
      : a.sev === "P2"
      ? "text-amber"
      : "text-fg-muted";
  const pulsing = a.status === "firing" && (a.sev === "P0" || a.sev === "P1");
  const rowCls = a.selected ? "bg-surface-2" : "hover:bg-surface-2";

  const statusPill =
    a.status === "firing"
      ? "border-red/40 bg-red/[0.06] text-red"
      : a.status === "acknowledged"
      ? "border-amber/40 bg-amber/[0.05] text-amber"
      : a.status === "resolved"
      ? "border-green/40 bg-green/[0.05] text-green"
      : "border-line bg-surface-2 text-fg-dim";

  return (
    <div
      className={`grid grid-cols-[24px_1fr_120px_130px] items-center gap-4 border-t border-line px-6 py-4 ${rowCls}`}
    >
      <span className="grid place-items-center">
        {pulsing ? (
          <span className="relative flex size-2">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
                a.sev === "P0" ? "bg-red" : "bg-amber"
              } opacity-70`}
            />
            <span
              className={`relative inline-flex size-2 rounded-full ${sevDot}`}
            />
          </span>
        ) : (
          <span className={`size-1.5 rounded-full ${sevDot}`} />
        )}
      </span>

      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2.5">
          <span
            className={`font-mono text-[10px] font-semibold uppercase tracking-[0.15em] ${sevText}`}
          >
            {a.sev}
          </span>
          <span className="truncate text-[14px] text-fg">{a.title}</span>
        </div>
        <div className="flex items-center gap-1.5 truncate font-mono text-[11px] text-fg-dim">
          <Link to="/v2/alert-rules" className="hover:text-cyan">
            {a.rule}
          </Link>
          <span>·</span>
          {a.resourceTo ? (
            <Link to={a.resourceTo} className="hover:text-cyan">
              {a.resource}
            </Link>
          ) : (
            <span>{a.resource}</span>
          )}
          {a.region && (
            <>
              <span>·</span>
              <span>{a.region}</span>
            </>
          )}
          <span>·</span>
          <span className="text-fg-muted">{a.metric}</span>
        </div>
        <div className="flex items-center gap-2 pt-1">
          <span className="flex items-center gap-1">
            {a.assignees.map((u, i) =>
              u.av ? (
                <img key={i} src={u.av} alt={u.name} className="!size-4" />
              ) : (
                <span
                  key={i}
                  className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim"
                >
                  {u.name === "system"
                    ? "S"
                    : u.name === "unassigned"
                    ? "—"
                    : "T"}
                </span>
              ),
            )}
            <span className="ml-1 text-[11px] text-fg-muted">
              {a.assignees[0].name}
            </span>
          </span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-[11px] text-fg-dim">
            {a.notifications} notifications
          </span>
        </div>
      </div>

      <span
        className={`inline-flex w-fit items-center justify-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${statusPill}`}
      >
        {a.status}
      </span>

      <div className="space-y-0.5 text-right">
        <div className="mono-num text-[12px] text-fg">{a.firedAt}</div>
        <div className="mono-num text-[11px] text-fg-dim">{a.duration}</div>
      </div>
    </div>
  );
}

/* =========================================================================
   DETAIL — selected: P0 ap-south-1 5xx
   ========================================================================= */

function DetailSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Selected · alt_01HSJ4f1"
        title="ap-south-1 5xx spike >2%"
        hint="Error rate is currently 4× the configured threshold. perkinsjr is on-call."
        action={
          <Link
            to="/v2/alert"
            className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90"
          >
            Open alert →
          </Link>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            <DetailStat
              label="Current"
              value="412"
              unit="err/min"
              tone="red"
            />
            <DetailStat
              label="Threshold"
              value="100"
              unit="err/min"
              tone="neutral"
            />
            <DetailStat label="Fired" value="12:42" unit="UTC" tone="neutral" />
            <DetailStat label="Duration" value="12" unit="m" tone="amber" />
          </div>

          <div className="overflow-hidden rounded-xl border border-line bg-surface px-6 py-5">
            <Eyebrow>Trend · current vs threshold</Eyebrow>
            <svg viewBox="0 0 280 70" className="mt-4 w-full">
              <line
                x1="0"
                y1="44"
                x2="280"
                y2="44"
                stroke="var(--color-fg-dim)"
                strokeDasharray="3,3"
                strokeWidth="0.8"
              />
              <text
                x="2"
                y="42"
                className="fill-fg-dim font-mono"
                fontSize="7"
              >
                threshold 100/min
              </text>
              <path
                d="M0,58 L20,57 L40,55 L60,56 L80,53 L100,50 L120,45 L140,38 L160,28 L180,18 L200,12 L220,9 L240,7 L260,6 L280,4"
                fill="none"
                stroke="var(--color-red)"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M0,58 L20,57 L40,55 L60,56 L80,53 L100,50 L120,45 L140,38 L160,28 L180,18 L200,12 L220,9 L240,7 L260,6 L280,4 L280,70 L0,70 Z"
                fill="var(--color-red)"
                opacity="0.08"
              />
            </svg>
          </div>

          <div>
            <Eyebrow>Recent similar fires</Eyebrow>
            <div className="mt-3 overflow-hidden rounded-xl border border-line bg-surface">
              {[
                {
                  ts: "yesterday",
                  title: "5xx spike on bom1 · 412 err/min",
                  who: "perkinsjr",
                  dur: "16m",
                },
                {
                  ts: "3d ago",
                  title: "5xx spike on bom1 · 287 err/min",
                  who: "chronark",
                  dur: "9m",
                },
                {
                  ts: "1w ago",
                  title: "5xx spike on bom1 · 342 err/min",
                  who: "perkinsjr",
                  dur: "22m",
                },
              ].map((r, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 border-t border-line px-5 py-3 text-[12px] first:border-t-0"
                >
                  <span className="size-1.5 rounded-full bg-red" />
                  <span className="mono-num w-24 text-[11px] text-fg-dim">
                    {r.ts}
                  </span>
                  <span className="flex-1 truncate text-fg">{r.title}</span>
                  <span className="text-[11px] text-fg-muted">{r.who}</span>
                  <span className="mono-num text-[11px] text-fg-dim">
                    {r.dur}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <aside className="space-y-6">
          <div>
            <Eyebrow>On-call</Eyebrow>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
              <img
                src={AV.perkinsjr}
                alt="perkinsjr"
                className="!size-8 rounded-full"
              />
              <div className="space-y-0.5">
                <div className="text-[13px] text-fg">perkinsjr</div>
                <div className="font-mono text-[11px] text-fg-dim">
                  acked 12:43 UTC · 37s lag
                </div>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>Runbook</Eyebrow>
            <a
              href="#"
              className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 hover:bg-surface-2"
            >
              <span className="grid size-7 place-items-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M3.75 1.5a.25.25 0 0 0-.25.25v11.5c0 .138.112.25.25.25h6.5a.75.75 0 0 1 0 1.5h-6.5A1.75 1.75 0 0 1 2 13.25V1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 14 4.664v.586a.75.75 0 0 1-1.5 0v-.586a.25.25 0 0 0-.073-.176L9.513 1.573a.25.25 0 0 0-.177-.073H3.75Z" />
                </svg>
              </span>
              <div className="min-w-0 space-y-0.5">
                <div className="truncate text-[13px] text-fg">
                  auth-api/5xx-spike.md
                </div>
                <div className="font-mono text-[11px] text-fg-dim">
                  last reviewed 6d ago · 4 prior fires
                </div>
              </div>
            </a>
          </div>

          <div>
            <Eyebrow>Quick actions</Eyebrow>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                Acknowledge
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                Snooze 1h
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                Reassign
              </button>
              <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[12px] font-medium text-red hover:bg-red/15">
                Resolve
              </button>
            </div>
            <div className="mt-3 flex gap-2">
              <Link
                to="/v2/alert-rules"
                className="flex-1 rounded-md border border-line bg-surface px-3 py-2 text-center text-[12px] text-fg-muted hover:text-fg"
              >
                View rule
              </Link>
              <Link
                to="/v2/logs"
                className="flex-1 rounded-md border border-line bg-surface px-3 py-2 text-center text-[12px] text-fg-muted hover:text-fg"
              >
                Logs →
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function DetailStat({
  label,
  value,
  unit,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  tone: "red" | "amber" | "neutral";
}) {
  const color =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="space-y-2 bg-surface px-5 py-4">
      <Eyebrow>{label}</Eyebrow>
      <div className="flex items-baseline gap-1.5">
        <span
          className={`mono-num text-[28px] font-semibold leading-none tracking-tight ${color}`}
        >
          {value}
        </span>
        <span className="text-[13px] text-fg-muted">{unit}</span>
      </div>
    </div>
  );
}

/* =========================================================================
   NOTIFICATION TIMELINE
   ========================================================================= */

function TimelineSection() {
  const events: {
    ts: string;
    channel: string;
    who: string;
    ack?: string;
    status: "delivered" | "failed" | "ack";
    av?: string;
  }[] = [
    { ts: "12:42:18", channel: "pagerduty · P0", who: "perkinsjr (on-call)", ack: "37s", status: "ack", av: AV.perkinsjr },
    { ts: "12:42:18", channel: "slack · #unkey-incidents", who: "@channel", status: "delivered" },
    { ts: "12:42:18", channel: "email · ops@unkey.com", who: "perkinsjr, chronark", status: "delivered" },
    { ts: "12:42:19", channel: "sms · +1•••2941", who: "perkinsjr", ack: "47s", status: "ack", av: AV.perkinsjr },
    { ts: "12:50:02", channel: "pagerduty · P0", who: "chronark (escalation)", ack: "1m 12s", status: "ack", av: AV.chronark },
    { ts: "12:50:02", channel: "slack · #unkey-incidents", who: "@channel", status: "delivered" },
    { ts: "12:50:04", channel: "webhook · linear", who: "SUP-2147 created", status: "delivered" },
    { ts: "12:48:19", channel: "pagerduty · P1", who: "chronark", ack: "22s", status: "ack", av: AV.chronark },
    { ts: "12:48:20", channel: "slack · #db-team", who: "@on-call", status: "delivered" },
    { ts: "12:32:14", channel: "slack · #unkey-incidents", who: "(retry 2/3)", status: "failed" },
    { ts: "12:32:14", channel: "slack · #unkey-incidents", who: "@channel", status: "delivered" },
    { ts: "12:32:11", channel: "pagerduty · P0", who: "ogzhanolguncu", ack: "3m 41s", status: "ack", av: AV.ogzhan },
  ];

  return (
    <section>
      <SectionHead
        eyebrow="Notifications"
        title="Last 12 routed notifications"
        hint="Across PagerDuty, Slack, email, SMS, and webhooks. Escalation policy: on-call → backup → manager."
        action={
          <a
            href="#"
            className="text-[12px] text-fg-muted hover:text-fg"
          >
            Configure routing →
          </a>
        }
      />

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[100px_1fr_140px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">
          <span>Time</span>
          <span>Channel · recipient</span>
          <span className="text-right">Ack lag</span>
          <span className="text-right">Status</span>
        </div>

        {events.map((e, i) => {
          const tone =
            e.status === "ack"
              ? "text-green"
              : e.status === "failed"
              ? "text-red"
              : "text-fg-muted";
          return (
            <div
              key={i}
              className="grid grid-cols-[100px_1fr_140px_90px] items-center gap-4 border-t border-line px-6 py-3.5 hover:bg-surface-2"
            >
              <span className="mono-num text-[12px] text-fg-dim">{e.ts}</span>
              <span className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[12px] text-fg">
                  {e.channel}
                </span>
                <span className="text-fg-dim">·</span>
                <span className="flex min-w-0 items-center gap-1.5 truncate">
                  {e.av && (
                    <img src={e.av} alt={e.who} className="!size-4" />
                  )}
                  <span className="truncate text-[12px] text-fg-muted">
                    {e.who}
                  </span>
                </span>
              </span>
              <span
                className={`mono-num text-right text-[11px] ${
                  e.ack ? "text-fg" : "text-fg-dim"
                }`}
              >
                {e.ack ?? "—"}
              </span>
              <span
                className={`text-right font-mono text-[11px] uppercase tracking-wider ${tone}`}
              >
                {e.status}
              </span>
            </div>
          );
        })}

        <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
          <span>
            6 active routing rules · escalation{" "}
            <span className="text-fg">on-call → backup → manager</span>
          </span>
          <a href="#" className="text-fg-muted hover:text-fg">
            View all 218 →
          </a>
        </div>
      </div>
    </section>
  );
}
