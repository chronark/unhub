import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/alerts")({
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
    <>
      <Header />
      <PostureBanner />
      <KpiStrip />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_360px]">
        <Filters />
        <Results />
        <DetailPane />
      </div>
      <NotificationTimeline />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Alerts</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Alerts</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="mono-num text-fg">3</span>
          <span>P0 firing</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-amber">7</span>
          <span>P1/P2 active</span>
          <span className="text-fg-dim">·</span>
          <span>MTTR <span className="mono-num text-fg">14m 18s</span></span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⌘K Search</button>
        <Link
          to="/app/alert-rules"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ⚙ Rules
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New rule
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="relative mb-3 overflow-hidden rounded-xl border border-red/30 bg-gradient-to-b from-red/[0.05] to-surface px-5 py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(248,113,113,0.10),transparent_55%)]" />
      <div className="relative flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2.5 rounded-md border border-red/40 bg-red/[0.10] px-3 py-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-red">P0 incident</span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-medium text-fg">
            <span className="mono-num text-red">3</span> P0 firing ·{" "}
            <code className="font-mono text-xs text-red">auth-api 5xx spike</code> +{" "}
            <code className="font-mono text-xs text-red">webhook backlog</code> +{" "}
            <code className="font-mono text-xs text-red">datadog drain failing</code>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            On-call <span className="text-fg">perkinsjr</span> acknowledged at{" "}
            <code className="font-mono text-[10px]">12:43 UTC</code> · auto-mitigation engaged on <code className="font-mono text-[10px]">bom1</code>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Acknowledge selected
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Snooze 1h
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Silence
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.08] px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/15">
            Resolve
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Firing now", v: "3", delta: "1 P0 · 2 P1/P2", color: "red" as const, spark: "M0,18 L10,17 L20,14 L30,12 L40,10 L50,8 L60,6 L70,4 L80,2" },
    { lbl: "Critical · P0", v: "1", delta: "auth-api 5xx · 12m", color: "red" as const, spark: "M0,18 L20,16 L40,14 L60,8 L80,4" },
    { lbl: "Acknowledged", v: "5", delta: "by 4 on-call", spark: "M0,16 L20,15 L40,16 L60,15 L80,14" },
    { lbl: "Resolved · 24h", v: "28", delta: "↑ 12 vs prev", up: true, color: "green" as const, spark: "M0,17 L20,15 L40,12 L60,9 L80,6" },
    { lbl: "MTTA", v: "4m", unit: "32s", delta: "−18% vs 7d", up: true, spark: "M0,15 L10,16 L20,14 L30,15 L40,13 L50,12 L60,11 L70,10 L80,9" },
    { lbl: "MTTR", v: "14m", unit: "18s", delta: "−6% vs 7d", up: true, spark: "M0,16 L20,15 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-1 text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTERS
   ========================================================================= */

function Filters() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Filters</h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear all</button>
      </div>

      <FacetGroup label="Status">
        {[
          ["firing", 3, true, "red"],
          ["acknowledged", 5, true, "amber"],
          ["resolved", 28, false, "green"],
          ["silenced", 4, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} tone={t as Tone} />
        ))}
      </FacetGroup>

      <FacetGroup label="Severity">
        {[
          ["P0", 1, true, "red"],
          ["P1", 4, true, "amber"],
          ["P2", 5, true, "amber"],
          ["P3", 2, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} tone={t as Tone} />
        ))}
      </FacetGroup>

      <FacetGroup label="Service">
        {[
          ["auth-api", 4, true, "red"],
          ["billing-worker", 1, false, "muted"],
          ["mail-service", 2, true, "muted"],
          ["webhook-dispatcher", 2, true, "red"],
          ["analytics-ingestor", 1, false, "muted"],
          ["staging-mysql", 1, true, "amber"],
        ].map(([n, c, on, t]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} tone={t as Tone} />
        ))}
        <a href="#" className="mt-1 block text-[10px] text-fg-muted hover:text-fg">+ 7 more</a>
      </FacetGroup>

      <FacetGroup label="Region">
        <div className="grid grid-cols-2 gap-1">
          {[
            ["iad1", 4, false],
            ["lhr1", 2, false],
            ["bom1", 6, true],
            ["gru1", 3, true],
          ].map(([r, c, on]) => (
            <label key={r as string} className="flex cursor-pointer items-center gap-1.5 py-0.5 text-[11px]">
              <input type="checkbox" defaultChecked={on as boolean} className="size-3 rounded border-line-strong" />
              <span className="flex-1 font-mono text-[10px] text-fg">{r as string}</span>
              <span className="mono-num text-[9px] text-fg-dim">{c as number}</span>
            </label>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1">
          {["1h", "24h", "7d", "30d", "90d", "Custom"].map((r, i) => (
            <button
              key={r}
              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Owner">
        {[
          { name: "perkinsjr", count: 6, on: true, av: AV.perkinsjr },
          { name: "chronark", count: 4, on: true, av: AV.chronark },
          { name: "ogzhanolguncu", count: 2, on: false, av: AV.ogzhan },
          { name: "Flo4604", count: 1, on: false, av: AV.flo },
          { name: "unassigned", count: 3, on: true },
        ].map((a) => (
          <ActorFacet key={a.name} {...a} />
        ))}
      </FacetGroup>

      <FacetGroup label="Notification channel">
        {[
          ["pagerduty", 18, true, "red"],
          ["slack", 41, true, "muted"],
          ["email", 87, false, "muted"],
          ["sms", 12, false, "muted"],
          ["webhook", 6, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} tone={t as Tone} />
        ))}
      </FacetGroup>
    </aside>
  );
}

type Tone = "muted" | "green" | "amber" | "red";

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-3 first:border-t-0 first:pt-0">
      <div className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function FacetItem({ label, count, on, tone = "muted" }: { label: string; count: number; on: boolean; tone?: Tone }) {
  const dot = tone === "green" ? "bg-green" : tone === "amber" ? "bg-amber" : tone === "red" ? "bg-red" : "bg-fg-dim";
  return (
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className={`size-1 rounded-full ${dot}`} />
      <span className="flex-1 truncate text-fg">{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

function ActorFacet({ name, count, on, av }: { name: string; count: number; on: boolean; av?: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      {av ? (
        <img src={av} alt={name} className="!size-3.5" />
      ) : (
        <span className="grid size-3.5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[7px] text-fg-dim">
          {name === "unassigned" ? "—" : "T"}
        </span>
      )}
      <span className="flex-1 truncate text-fg">{name}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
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
  resourceTo?: "/app/api" | "/app/key" | "/app/identity" | "/app/logs" | "/app/topology" | "/app/database" | "/app/webhooks" | "/app/deploy";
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
    resourceTo: "/app/deploy",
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
    resourceTo: "/app/webhooks",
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
    resourceTo: "/app/logs",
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
    resourceTo: "/app/api",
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
    resourceTo: "/app/database",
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
    resourceTo: "/app/identity",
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
    resourceTo: "/app/logs",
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
    resourceTo: "/app/deploy",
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
    resourceTo: "/app/api",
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
    resourceTo: "/app/kv",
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
    resourceTo: "/app/identity",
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
    resourceTo: "/app/audit",
    metric: "resolved",
    firedAt: "yesterday",
    duration: "yesterday",
    assignees: [{ name: "ogzhanolguncu", av: AV.ogzhan }],
    notifications: 1,
  },
];

/* =========================================================================
   RESULTS TABLE
   ========================================================================= */

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs">
          <input type="checkbox" className="size-3 rounded border-line-strong" />
          <span className="text-fg-muted">{ALERTS.length} alerts · sorted by</span>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg hover:bg-surface-2">
            severity ↓
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">
            ⤓ CSV
          </button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">
            ↻ refresh
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[18px_22px_1fr_120px_70px_60px_90px_80px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span />
        <span>title · rule · resource</span>
        <span>status</span>
        <span className="text-right">fired</span>
        <span className="text-right">dur</span>
        <span>assignees</span>
        <span className="text-right">notif</span>
      </div>
      <div className="max-h-[760px] overflow-y-auto">
        {ALERTS.map((a) => (
          <Row key={a.id} a={a} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>showing {ALERTS.length} / <strong className="text-fg">142</strong> alerts · last 24h</span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function Row({ a }: { a: AlertRow }) {
  const sevDot =
    a.sev === "P0" ? "bg-red" : a.sev === "P1" ? "bg-amber" : a.sev === "P2" ? "bg-amber" : "bg-fg-muted";
  const sevText = a.sev === "P0" ? "text-red" : a.sev === "P1" ? "text-amber" : a.sev === "P2" ? "text-amber" : "text-fg-muted";
  const pulsing = a.status === "firing" && (a.sev === "P0" || a.sev === "P1");
  const rowCls = a.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";

  const statusPill =
    a.status === "firing"
      ? "border-red/40 bg-red/[0.06] text-red"
      : a.status === "acknowledged"
      ? "border-amber/40 bg-amber/[0.05] text-amber"
      : a.status === "resolved"
      ? "border-green/40 bg-green/[0.05] text-green"
      : "border-line-strong bg-surface-2 text-fg-dim";

  return (
    <div className={`grid grid-cols-[18px_22px_1fr_120px_70px_60px_90px_80px] items-center gap-3 border-t border-line px-4 py-2 text-[11px] ${rowCls}`}>
      <input type="checkbox" defaultChecked={a.selected} className="size-3 rounded border-line-strong" />
      <span className="grid place-items-center">
        {pulsing ? (
          <span className="relative flex size-2">
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${a.sev === "P0" ? "bg-red" : "bg-amber"} opacity-70`} />
            <span className={`relative inline-flex size-2 rounded-full ${sevDot}`} />
          </span>
        ) : (
          <span className={`size-1.5 rounded-full ${sevDot}`} />
        )}
      </span>
      <div className="min-w-0">
        <div className="flex items-center gap-2 truncate">
          <span className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${sevText}`}>{a.sev}</span>
          <span className="truncate text-fg">{a.title}</span>
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
          <Link to="/app/alert-rules" className="hover:text-cyan">{a.rule}</Link>
          {" · "}
          {a.resourceTo ? (
            <Link to={a.resourceTo} className="hover:text-cyan">{a.resource}</Link>
          ) : (
            <span>{a.resource}</span>
          )}
          {a.region && <> · {a.region}</>}
          {" · "}
          <span className="text-fg-muted">{a.metric}</span>
        </div>
      </div>
      <span className={`inline-flex items-center justify-center rounded-full border px-2 py-px font-mono text-[9px] uppercase tracking-wider ${statusPill}`}>
        {a.status}
      </span>
      <span className="mono-num text-right text-fg-dim">{a.firedAt}</span>
      <span className="mono-num text-right text-fg-muted">{a.duration}</span>
      <span className="flex items-center gap-1">
        {a.assignees.map((u, i) =>
          u.av ? (
            <img key={i} src={u.av} alt={u.name} className="!size-4" />
          ) : (
            <span key={i} className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">
              {u.name === "system" ? "S" : u.name === "unassigned" ? "—" : "T"}
            </span>
          ),
        )}
      </span>
      <span className="mono-num text-right text-fg-muted">{a.notifications}</span>
    </div>
  );
}

/* =========================================================================
   DETAIL PANE — selected: P0 ap-south-1 5xx
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <span className="font-semibold text-red">P0</span>
          <span className="text-fg">firing</span>
          <span className="text-fg-dim">· 12m</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="px-4 py-4">
        <div className="mb-2 text-[13px] font-medium text-fg">ap-south-1 5xx spike &gt;2%</div>
        <div className="font-mono text-[10px] text-fg-dim">alt_01HSJ4f1 · auth-api · bom1</div>

        <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
          <div className="bg-surface-2 px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">current</div>
            <div className="mono-num mt-0.5 text-base font-semibold text-red">412<span className="ml-1 text-[10px] font-normal text-fg-muted">err/min</span></div>
          </div>
          <div className="bg-surface-2 px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">threshold</div>
            <div className="mono-num mt-0.5 text-base font-semibold text-fg">100<span className="ml-1 text-[10px] font-normal text-fg-muted">err/min</span></div>
          </div>
          <div className="bg-surface-2 px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">fired</div>
            <div className="mono-num mt-0.5 text-[12px] font-medium text-fg">12:42:18</div>
          </div>
          <div className="bg-surface-2 px-3 py-2.5">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">on-call</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-[12px]">
              <img src={AV.perkinsjr} alt="perkinsjr" className="!size-4" />
              <span className="text-fg">perkinsjr</span>
            </div>
          </div>
        </div>

        <SectionTitle className="mt-4">Trend · current vs threshold</SectionTitle>
        <div className="overflow-hidden rounded border border-line bg-surface-2 px-3 py-2.5">
          <svg viewBox="0 0 280 70" className="w-full">
            <line x1="0" y1="44" x2="280" y2="44" stroke="var(--color-fg-dim)" strokeDasharray="3,3" strokeWidth="0.8" />
            <text x="2" y="42" className="fill-fg-dim font-mono" fontSize="7">threshold 100/min</text>
            <path d="M0,58 L20,57 L40,55 L60,56 L80,53 L100,50 L120,45 L140,38 L160,28 L180,18 L200,12 L220,9 L240,7 L260,6 L280,4" fill="none" stroke="var(--color-red)" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M0,58 L20,57 L40,55 L60,56 L80,53 L100,50 L120,45 L140,38 L160,28 L180,18 L200,12 L220,9 L240,7 L260,6 L280,4 L280,70 L0,70 Z" fill="var(--color-red)" opacity="0.08" />
          </svg>
        </div>

        <Link
          to="/app/alert"
          className="mt-3 flex items-center justify-center rounded-md border border-fg bg-fg py-2 text-xs font-semibold text-canvas hover:bg-fg/90"
        >
          Open in /app/alert →
        </Link>

        <SectionTitle className="mt-4">Quick actions</SectionTitle>
        <div className="grid grid-cols-2 gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg hover:bg-surface-2">Acknowledge</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg hover:bg-surface-2">Snooze 1h</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg hover:bg-surface-2">Reassign</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1.5 text-[11px] font-medium text-red hover:bg-red/15">Resolve</button>
        </div>

        <SectionTitle className="mt-4">Runbook</SectionTitle>
        <div className="rounded border border-line bg-surface-2 px-3 py-2.5">
          <div className="flex items-center gap-2 text-[12px]">
            <span className="grid size-5 place-items-center rounded-full border border-cyan/30 bg-cyan/10 text-cyan">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M3.75 1.5a.25.25 0 0 0-.25.25v11.5c0 .138.112.25.25.25h6.5a.75.75 0 0 1 0 1.5h-6.5A1.75 1.75 0 0 1 2 13.25V1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914A1.75 1.75 0 0 1 14 4.664v.586a.75.75 0 0 1-1.5 0v-.586a.25.25 0 0 0-.073-.176L9.513 1.573a.25.25 0 0 0-.177-.073H3.75Z" /></svg>
            </span>
            <span className="text-fg">auth-api/5xx-spike.md</span>
            <a href="#" className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg">Open ↗</a>
          </div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-dim">last reviewed 6 days ago · 4 prior fires</div>
        </div>

        <SectionTitle className="mt-4">Recent similar fires</SectionTitle>
        <div className="space-y-px overflow-hidden rounded border border-line bg-surface-2">
          {[
            { ts: "yesterday", title: "5xx spike on bom1 · 412 err/min", who: "perkinsjr", dur: "16m" },
            { ts: "3d ago", title: "5xx spike on bom1 · 287 err/min", who: "chronark", dur: "9m" },
            { ts: "1w ago", title: "5xx spike on bom1 · 342 err/min", who: "perkinsjr", dur: "22m" },
          ].map((r, i) => (
            <div key={i} className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px] last:border-b-0">
              <span className="size-1 rounded-full bg-red" />
              <span className="mono-num text-[10px] text-fg-dim">{r.ts}</span>
              <span className="truncate text-fg-muted">{r.title}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{r.dur}</span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex gap-2 border-t border-line pt-3">
          <Link to="/app/alert-rules" className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-center text-[11px] text-fg-muted hover:text-fg">
            View rule
          </Link>
          <Link to="/app/logs" className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-center text-[11px] text-fg-muted hover:text-fg">
            Logs ↗
          </Link>
        </div>
      </div>
    </aside>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}>{children}</div>;
}

/* =========================================================================
   NOTIFICATION TIMELINE
   ========================================================================= */

function NotificationTimeline() {
  const events: { ts: string; channel: string; who: string; ack?: string; status: "delivered" | "failed" | "ack"; av?: string }[] = [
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
    <section className="my-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Notification timeline</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 12 notifications · across PagerDuty, Slack, email, SMS, webhooks</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">configure routing →</a>
      </div>
      <div className="grid grid-cols-[100px_220px_1fr_70px_80px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>channel</span>
        <span>recipient</span>
        <span className="text-right">ack lag</span>
        <span className="text-right">status</span>
      </div>
      {events.map((e, i) => {
        const tone =
          e.status === "ack" ? "text-green" : e.status === "failed" ? "text-red" : "text-fg-muted";
        return (
          <div key={i} className="grid grid-cols-[100px_220px_1fr_70px_80px] items-center gap-3 border-t border-line px-5 py-2 text-[11px] hover:bg-surface-2">
            <span className="mono-num text-fg-dim">{e.ts}</span>
            <span className="truncate font-mono text-[11px] text-fg">{e.channel}</span>
            <span className="flex min-w-0 items-center gap-1.5 truncate">
              {e.av && <img src={e.av} alt={e.who} className="!size-4" />}
              <span className="truncate text-fg-muted">{e.who}</span>
            </span>
            <span className={`mono-num text-right text-[10px] ${e.ack ? "text-fg" : "text-fg-dim"}`}>{e.ack ?? "—"}</span>
            <span className={`text-right font-mono text-[10px] ${tone}`}>{e.status}</span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>routing rules: 6 active · escalation policy <strong className="text-fg">on-call → backup → manager</strong></span>
        <a href="#" className="text-fg-muted hover:text-fg">view all 218 notifications →</a>
      </div>
    </section>
  );
}
