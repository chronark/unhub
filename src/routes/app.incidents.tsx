import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/incidents")({
  component: IncidentsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  michael: "https://avatars.githubusercontent.com/u/148160799?v=4",
};

function IncidentsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ActiveIncidentBanner />
      <FilterBar />
      <IncidentsTable />
      <Heatmap />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Incidents</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Incidents</h1>
        <div className="mt-2 text-xs text-fg-muted">
          <span className="text-red">1 active</span>
          <span className="text-fg-dim"> · </span>
          <strong className="text-fg">14</strong> resolved last 30d
          <span className="text-fg-dim"> · </span>
          MTTR <strong className="text-fg">18m</strong>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/oncall" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          On-call rotations
        </Link>
        <Link to="/app/runbooks" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Runbooks
        </Link>
        <Link to="/app/postmortem" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Post-mortems
        </Link>
        <button className="rounded-md border border-red bg-red px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-red/90">
          + Declare incident
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 6 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active", v: "1", delta: "SEV1 · auth-api · bom1", color: "red" as const, spark: "M0,18 L20,17 L40,15 L60,11 L80,4" },
    { lbl: "This month", v: "8", delta: "↓ 22% vs prev month", up: true, spark: "M0,8 L20,11 L40,12 L60,14 L80,16" },
    { lbl: "MTTA · 30d", v: "3m 42", unit: "s", delta: "↓ 14s vs prev", up: true, spark: "M0,12 L20,11 L40,10 L60,9 L80,8" },
    { lbl: "MTTR · 30d", v: "18m", delta: "p50 · target 25m", up: true, spark: "M0,16 L20,15 L40,12 L60,11 L80,10" },
    { lbl: "SEV0 + SEV1", v: "3", delta: "/30d · 1 active · 2 closed", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
    { lbl: "Customer impact", v: "4", delta: "/quarter · 1 enterprise SLA hit", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,15 L80,13" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   ACTIVE INCIDENT BANNER
   ========================================================================= */

function ActiveIncidentBanner() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl border border-red/30 bg-gradient-to-b from-red/[0.05] to-surface px-5 py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(248,113,113,0.08),transparent_55%)]" />
      <div className="relative grid grid-cols-1 items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
            <span className="relative inline-flex size-2.5 rounded-full bg-red" />
          </span>
          <span className="rounded-md border border-red/40 bg-red/[0.1] px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-red">
            SEV1 · ACTIVE
          </span>
        </div>
        <div className="min-w-0">
          <div className="text-[14px] font-medium text-fg">
            <code className="font-mono text-fg">auth-api</code> · 5xx spike on{" "}
            <code className="font-mono text-amber">bom1</code> · error rate{" "}
            <strong className="mono-num text-red">12.4%</strong>
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3 text-[11.5px] text-fg-muted">
            <span>started <strong className="text-fg">14m ago</strong></span>
            <span className="text-fg-dim">·</span>
            <span className="inline-flex items-center gap-1.5">
              <img src={AV.perkinsjr} alt="perkinsjr" />
              <span>perkinsjr <span className="text-fg-dim">commander</span></span>
            </span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-cyan">#inc-2147</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-fg-muted">SUP-2147</span>
            <span className="text-fg-dim">·</span>
            <span>created from <Link to="/app/alerts" className="text-fg-muted hover:text-fg">alert auth-api · err-rate</Link></span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Join war room ↗
          </button>
          <Link to="/app/incident" className="rounded-md border border-red bg-red px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-red/90">
            Go to incident page →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const tabs: Array<[string, number, "active" | "amber" | "muted" | "fg"]> = [
    ["Active", 1, "active"],
    ["Postmortem-pending", 2, "amber"],
    ["Resolved", 14, "muted"],
    ["All", 17, "fg"],
  ];
  return (
    <section className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-4 py-3">
      <div className="flex flex-wrap gap-1">
        {tabs.map(([l, c, t], i) => {
          const cls =
            t === "active" ? "border-red/40 bg-red/[0.06] text-red" :
            t === "amber" ? "border-amber/30 bg-amber/[0.04] text-amber" :
            i === 3 ? "border-line-strong bg-surface-2 text-fg" :
            "border-line-strong bg-surface text-fg-muted hover:text-fg";
          return (
            <button key={l} className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium ${cls}`}>
              {l}
              <span className="mono-num rounded-full bg-canvas/40 px-1.5 py-px font-mono text-[10px] text-fg-dim">{c}</span>
            </button>
          );
        })}
      </div>
      <span className="ml-2 text-fg-dim">·</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Severity</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
        {["SEV0", "SEV1", "SEV2", "SEV3", "All"].map((s, i) => (
          <button key={s} className={`rounded px-2 py-1 ${i === 4 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{s}</button>
        ))}
      </div>
      <span className="ml-2 text-fg-dim">·</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Range</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
        {["7d", "30d", "90d", "Custom"].map((s, i) => (
          <button key={s} className={`rounded px-2 py-1 ${i === 1 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{s}</button>
        ))}
      </div>
      <span className="ml-auto inline-flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2 py-1">
        <span className="font-mono text-[10px] text-fg-dim">⌕</span>
        <input
          placeholder="Search title, service, commander…"
          className="w-56 bg-transparent font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
      </span>
    </section>
  );
}

/* =========================================================================
   INCIDENTS TABLE
   ========================================================================= */

type Sev = "SEV0" | "SEV1" | "SEV2" | "SEV3";
type Status = "active" | "mitigated" | "resolved" | "postmortem-pending";
type Impact = "yes" | "no" | "investigating";

type Incident = {
  id: string;
  sev: Sev;
  title: React.ReactNode;
  status: Status;
  commander: { name: string; av: string };
  started: string;
  duration: string;
  services: string[];
  impact: Impact;
  source: { kind: "alert" | "manual" | "synthetic"; label: string; href?: "/app/alerts" | "/app/alert" };
  pmPublished?: boolean;
};

const INCIDENTS: Incident[] = [
  {
    id: "inc-2147",
    sev: "SEV1",
    title: <>auth-api 5xx spike on <code className="font-mono text-amber">bom1</code></>,
    status: "active",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "14m ago",
    duration: "14m+",
    services: ["auth-api", "mail-service"],
    impact: "yes",
    source: { kind: "alert", label: "auth-api err-rate", href: "/app/alert" },
  },
  {
    id: "inc-2146",
    sev: "SEV1",
    title: <>Webhook delivery delayed 14min</>,
    status: "postmortem-pending",
    commander: { name: "Flo4604", av: AV.flo },
    started: "3d ago",
    duration: "23m",
    services: ["webhook-dispatcher", "billing-worker"],
    impact: "yes",
    source: { kind: "alert", label: "webhook lag", href: "/app/alerts" },
  },
  {
    id: "inc-2143",
    sev: "SEV2",
    title: <>ap-south-1 intermittent connectivity</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "9d ago",
    duration: "42m",
    services: ["edge-router", "auth-api"],
    impact: "no",
    source: { kind: "synthetic", label: "synthetic probe" },
  },
  {
    id: "inc-2138",
    sev: "SEV0",
    title: <>prod-postgres-iad failover</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "14d ago",
    duration: "47m",
    services: ["auth-api", "billing-worker", "analytics-ingestor"],
    impact: "yes",
    source: { kind: "alert", label: "pg replica lag", href: "/app/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2134",
    sev: "SEV2",
    title: <>Brief dashboard outage during deploy</>,
    status: "resolved",
    commander: { name: "chronark", av: AV.chronark },
    started: "18d ago",
    duration: "8m",
    services: ["dashboard"],
    impact: "investigating",
    source: { kind: "manual", label: "manual" },
  },
  {
    id: "inc-2128",
    sev: "SEV1",
    title: <>Gateway false-positive on /v1/keys.verify</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "21d ago",
    duration: "8m",
    services: ["edge-router"],
    impact: "yes",
    source: { kind: "alert", label: "WAF block-rate", href: "/app/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2122",
    sev: "SEV3",
    title: <>Cert renewal anomaly</>,
    status: "resolved",
    commander: { name: "michael", av: AV.michael },
    started: "25d ago",
    duration: "1h 12m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "ssl probe" },
  },
  {
    id: "inc-2118",
    sev: "SEV2",
    title: <>analytics-ingestor partition lag</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "27d ago",
    duration: "18m",
    services: ["analytics-ingestor"],
    impact: "no",
    source: { kind: "alert", label: "ch-lag", href: "/app/alerts" },
  },
  {
    id: "inc-2114",
    sev: "SEV3",
    title: <>billing-worker stripe webhook backlog</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "29d ago",
    duration: "34m",
    services: ["billing-worker"],
    impact: "investigating",
    source: { kind: "alert", label: "stripe webhook lag", href: "/app/alerts" },
  },
  {
    id: "inc-2112",
    sev: "SEV2",
    title: <>cdg1 KV replica lag</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "30d ago",
    duration: "22m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "kv probe" },
  },
  {
    id: "inc-2108",
    sev: "SEV3",
    title: <>mail-service smtp upstream timeouts</>,
    status: "resolved",
    commander: { name: "ogzhanolguncu", av: AV.ogzhan },
    started: "31d ago",
    duration: "11m",
    services: ["mail-service"],
    impact: "no",
    source: { kind: "alert", label: "mail-deliv", href: "/app/alerts" },
  },
  {
    id: "inc-2104",
    sev: "SEV2",
    title: <>Customer leaked key on public repo</>,
    status: "resolved",
    commander: { name: "chronark", av: AV.chronark },
    started: "32d ago",
    duration: "6m",
    services: ["auth-api"],
    impact: "yes",
    source: { kind: "alert", label: "leaked-key scanner", href: "/app/alerts" },
    pmPublished: true,
  },
  {
    id: "inc-2099",
    sev: "SEV3",
    title: <>edge-router config drift on lhr1</>,
    status: "resolved",
    commander: { name: "michael", av: AV.michael },
    started: "33d ago",
    duration: "14m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "drift check" },
  },
  {
    id: "inc-2096",
    sev: "SEV2",
    title: <>Stripe webhook signature mismatch</>,
    status: "resolved",
    commander: { name: "perkinsjr", av: AV.perkinsjr },
    started: "34d ago",
    duration: "1h 04m",
    services: ["billing-worker"],
    impact: "yes",
    source: { kind: "manual", label: "manual" },
  },
  {
    id: "inc-2092",
    sev: "SEV3",
    title: <>iad1 DNS resolver flap</>,
    status: "resolved",
    commander: { name: "Flo4604", av: AV.flo },
    started: "36d ago",
    duration: "9m",
    services: ["edge-router"],
    impact: "no",
    source: { kind: "synthetic", label: "dns probe" },
  },
];

function IncidentsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[60px_1fr_140px_140px_90px_100px_140px_110px_100px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>sev</span>
        <span>incident</span>
        <span>status</span>
        <span>commander</span>
        <span>started</span>
        <span className="text-right">duration</span>
        <span>services</span>
        <span>customer</span>
        <span className="text-right">source</span>
      </div>
      {INCIDENTS.map((inc) => (
        <Row key={inc.id} inc={inc} />
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>showing 15 of <strong className="text-fg">17</strong> incidents · last 30d</span>
        <a href="#" className="font-mono text-fg-dim hover:text-fg">load older →</a>
      </div>
    </section>
  );
}

function Row({ inc }: { inc: Incident }) {
  const sevCls =
    inc.sev === "SEV0" ? "border-red/40 bg-red/[0.08] text-red" :
    inc.sev === "SEV1" ? "border-red/40 bg-red/[0.05] text-red" :
    inc.sev === "SEV2" ? "border-amber/40 bg-amber/[0.05] text-amber" :
    "border-line-strong bg-surface-2 text-fg-muted";

  const isActive = inc.status === "active";
  return (
    <Link
      to="/app/incident"
      className={`grid grid-cols-[60px_1fr_140px_140px_90px_100px_140px_110px_100px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2 ${isActive ? "bg-red/[0.025]" : ""}`}
    >
      <span className={`pill border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${sevCls}`}>
        {inc.sev}
      </span>
      <span className="min-w-0 truncate text-fg">{inc.title}</span>
      <StatusPill status={inc.status} />
      <span className="flex items-center gap-1.5">
        <img src={inc.commander.av} alt={inc.commander.name} />
        <span className="truncate text-fg-muted">{inc.commander.name}</span>
      </span>
      <span className="font-mono text-[10px] text-fg-dim">{inc.started}</span>
      <span className={`mono-num text-right ${isActive ? "text-red" : "text-fg-muted"}`}>{inc.duration}</span>
      <span className="flex flex-wrap gap-1">
        {inc.services.slice(0, 2).map((s) => (
          <span key={s} className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted">{s}</span>
        ))}
        {inc.services.length > 2 && <span className="font-mono text-[9.5px] text-fg-dim">+{inc.services.length - 2}</span>}
      </span>
      <ImpactPill impact={inc.impact} />
      <span className="text-right">
        {inc.source.kind === "alert" && inc.source.href ? (
          <Link to={inc.source.href} className="font-mono text-[10px] text-fg-muted hover:text-cyan">
            ↗ {inc.source.label}
          </Link>
        ) : (
          <span className="font-mono text-[10px] text-fg-dim">{inc.source.label}</span>
        )}
      </span>
    </Link>
  );
}

function StatusPill({ status }: { status: Status }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-red/40 bg-red/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-red" />
        </span>
        firing
      </span>
    );
  }
  if (status === "mitigated") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber/40 bg-amber/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
        <span className="size-1.5 rounded-full bg-amber" />
        mitigated
      </span>
    );
  }
  if (status === "postmortem-pending") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded border border-amber/40 bg-amber/[0.05] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-amber">
        <span className="size-1.5 rounded-full bg-amber" />
        pm-pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded border border-green/40 bg-green/[0.04] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
      <span className="size-1.5 rounded-full bg-green" />
      resolved
    </span>
  );
}

function ImpactPill({ impact }: { impact: Impact }) {
  if (impact === "yes") {
    return <span className="font-mono text-[10.5px] text-red">Yes</span>;
  }
  if (impact === "investigating") {
    return <span className="font-mono text-[10.5px] text-amber">Investigating</span>;
  }
  return <span className="font-mono text-[10.5px] text-fg-dim">No</span>;
}

/* =========================================================================
   HEATMAP — incidents per day for 30 days
   ========================================================================= */

function Heatmap() {
  // Build deterministic 30-day map; certain days have incidents
  const map: Record<number, { sev: Sev; n: number }> = {
    0: { sev: "SEV1", n: 1 },   // today (active)
    3: { sev: "SEV1", n: 1 },   // 3d ago
    9: { sev: "SEV2", n: 1 },
    14: { sev: "SEV0", n: 1 },
    18: { sev: "SEV2", n: 1 },
    21: { sev: "SEV1", n: 1 },
    25: { sev: "SEV3", n: 1 },
    27: { sev: "SEV2", n: 1 },
    29: { sev: "SEV3", n: 1 },
  };
  const cells = Array.from({ length: 30 }, (_, i) => map[i] || null);
  const sevCls = (s: Sev) =>
    s === "SEV0" ? "bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.55)] ring-1 ring-red/60" :
    s === "SEV1" ? "bg-red/80 ring-1 ring-red/40" :
    s === "SEV2" ? "bg-amber/80 ring-1 ring-amber/40" :
    "bg-amber/40";

  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Incident density · last 30 days</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">9 incidents · 1 SEV0 · 3 SEV1 · 3 SEV2 · 2 SEV3</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.5)]" /> SEV0
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-red/80" /> SEV1
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-amber/80" /> SEV2
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-amber/40" /> SEV3
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-surface-2" /> none
          </span>
        </div>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
        {cells.map((c, i) => (
          <div
            key={i}
            className={`aspect-square rounded-[3px] ${c ? sevCls(c.sev) : "bg-surface-2"}`}
            title={c ? `${c.sev} · ${30 - i}d ago` : `no incident · ${30 - i}d ago`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>30d ago</span>
        <span>15d ago</span>
        <span>today</span>
      </div>
    </section>
  );
}
