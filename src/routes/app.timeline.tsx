import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/timeline")({
  component: TimelinePage,
});

function TimelinePage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <Heatmap />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <Timeline />
        <RightRail />
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Deploy timeline</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Deploy timeline</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          All services · last 30 days ·{" "}
          <strong className="text-fg">312</strong> deploys ·{" "}
          <strong className="text-fg">5</strong> incidents (
          <span className="text-amber">1 active</span>, 4 resolved)
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Subscribe</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export CSV</button>
        <Link to="/app/deploys" className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Deployments →</Link>
      </div>
    </section>
  );
}

function KpiStrip() {
  const items = [
    { lbl: "Deploys", v: "312", delta: "10.4 / day · 99.1% ok", spark: "M0,22 L10,20 L20,18 L30,16 L40,14 L50,12 L60,10 L70,8 L80,6" },
    { lbl: "Services", v: "8", unit: " involved", delta: "auth-api leads · 84 deploys" },
    { lbl: "Median build", v: "1m 42", unit: "s", delta: "↓ 8s vs prev 30d", up: true, spark: "M0,12 L20,11 L40,12 L60,10 L80,9" },
    { lbl: "Failure rate", v: "1.6", unit: "%", delta: "5 of 312 needed rollback", spark: "M0,16 L20,15 L40,17 L60,15 L80,16" },
    { lbl: "Incidents", v: "5", delta: "1 active · 4 resolved", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,14 L80,15" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {items.map((k) => (
        <div key={k.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${k.color === "amber" ? "text-amber" : ""}`}>
            {k.v}
            {k.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${k.up ? "text-green" : k.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{k.delta}</span>
          {k.spark && (
            <svg className="absolute bottom-2.5 right-3 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
              <path d={k.spark} fill="none" stroke={k.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  const services: Array<[string, string, boolean?]> = [
    ["auth-api", "84", true],
    ["billing-worker", "42", true],
    ["mail-service", "28"],
    ["webhook-dispatcher", "37", true],
    ["analytics-ingestor", "21"],
    ["billing-cron", "8"],
    ["docs-site", "62"],
    ["edge-router", "30"],
  ];
  return (
    <section className="mb-4 flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-4 py-3">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Services</span>
      <div className="flex flex-wrap gap-1">
        {services.map(([n, c, on]) => (
          <button
            key={n}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs ${on ? "border-line-strong bg-surface-2 text-fg" : "border-line bg-surface text-fg-muted hover:text-fg"}`}
          >
            <span className={`size-1.5 rounded-full ${on ? "bg-fg-muted" : "bg-line-strong"}`} />
            {n}
            <span className="font-mono text-[10px] text-fg-dim">{c}</span>
          </button>
        ))}
      </div>
      <span className="ml-2 text-fg-dim">·</span>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Env</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[
          ["Prod", true],
          ["Staging", false],
          ["Preview", false],
        ].map(([l, on]) => (
          <button key={String(l)} className={`rounded px-2 py-1 text-[11px] font-medium ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l as string}</button>
        ))}
      </div>
      <label className="ml-2 inline-flex items-center gap-1.5 text-[11px] text-fg-muted">
        <span className="inline-flex h-3.5 w-7 rounded-full bg-surface-2 border border-line-strong p-px">
          <span className="size-[12px] rounded-full bg-fg-muted" />
        </span>
        Only failed
      </label>
      <span className="ml-auto inline-flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-xs text-fg">
          Last 30 days
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
            <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
          </svg>
        </button>
        <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted hover:text-fg">Permalink</a>
      </span>
    </section>
  );
}

function Heatmap() {
  // 30 days · deterministic deploy density 0..4 plus failure / incident markers
  const cells = Array.from({ length: 30 }, (_, i) => {
    const day = i % 7;
    const weekend = day === 5 || day === 6;
    const r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    const score = (weekend ? 0.25 : 0.7) + r * 0.5;
    if (i === 4 || i === 11 || i === 18 || i === 22) return { kind: "fail" as const, n: Math.floor(8 + r * 14) };
    if (i === 17) return { kind: "incident" as const, n: 12 };
    if (score < 0.3) return { kind: "lvl" as const, n: 0 };
    if (score < 0.6) return { kind: "lvl" as const, n: 1 };
    if (score < 0.85) return { kind: "lvl" as const, n: 2 };
    if (score < 1.05) return { kind: "lvl" as const, n: 3 };
    return { kind: "lvl" as const, n: 4 };
  });
  const lvlCls = (l: number) =>
    l === 0 ? "bg-surface-2" :
    l === 1 ? "bg-[#1f1f23]" :
    l === 2 ? "bg-[#2f2f33]" :
    l === 3 ? "bg-[#4a4a52]" :
    "bg-fg-muted";
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3.5 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Deploy density · last 30 days</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">All services · 4 failure days · 1 incident day</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">none
            <span className="inline-flex gap-[2px]">
              {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`size-2.5 rounded-[2px] ${lvlCls(l)}`} />)}
            </span>
            many
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-red/60 border border-red" />
            fail
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-[2px] bg-surface-2 ring-1 ring-red" />
            incident
          </span>
        </div>
      </div>
      <div className="grid gap-1" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
        {cells.map((c, i) => {
          const cls =
            c.kind === "fail" ? "bg-red/60 border border-red" :
            c.kind === "incident" ? `${lvlCls(3)} ring-1 ring-red` :
            lvlCls(c.n);
          return <div key={i} className={`aspect-square rounded-[3px] ${cls}`} title={`${c.n} deploys`} />;
        })}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Apr 1</span><span>Apr 15</span><span>May 1</span>
      </div>
    </section>
  );
}

type Kind = "deploy" | "promote" | "rollback" | "incident-start" | "incident-end" | "config" | "canary";
type Event = {
  ts: string;
  service: string;
  version: string;
  prev?: string;
  kind: Kind;
  title: React.ReactNode;
  desc?: React.ReactNode;
  share?: { live: number; prev: number };
  regions?: Array<["ok" | "amber" | "red", string]>;
  who?: string;
};

const EVENTS: Event[] = [
  {
    ts: "14m ago",
    service: "auth-api",
    version: "v1.42.3",
    prev: "v1.42.2",
    kind: "promote",
    title: <>Promoted <span className="font-mono text-fg">v1.42.3</span> to <span className="text-green">production</span></>,
    desc: <>Traffic shift 0 → 100% in 2.7s · 4/4 regions healthy</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "chronark",
  },
  {
    ts: "1h ago",
    service: "billing-worker",
    version: "v0.18.2",
    prev: "v0.18.1",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v0.18.2</span></>,
    desc: <><code className="font-mono text-fg">fix(stripe)</code> retry idempotency conflicts · 58s build</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"]],
    who: "perkinsjr",
  },
  {
    ts: "3h ago",
    service: "mail-service",
    version: "v2.0.9",
    prev: "v2.1.0",
    kind: "rollback",
    title: <><span className="text-red">ROLLBACK</span> · <span className="font-mono text-fg">v2.1.0</span> → <span className="font-mono text-fg">v2.0.9</span></>,
    desc: <>p99 spike on <code className="font-mono text-fg">/send_email</code> · delivery rate dropped 12% · 8m exposure</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["amber", "bom"]],
    who: "ogzhanolguncu",
  },
  {
    ts: "5h ago",
    service: "webhook-dispatcher",
    version: "v3.2.1",
    prev: "v3.2.0",
    kind: "promote",
    title: <>Promoted <span className="font-mono text-fg">v3.2.1</span></>,
    desc: <>perf: batch deliveries by destination · −38ms p99</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "Flo4604",
  },
  {
    ts: "9h ago",
    service: "auth-api",
    version: "v1.42.2",
    prev: "v1.42.1",
    kind: "canary",
    title: <>Canary <span className="font-mono text-fg">v1.42.2</span> · 10% → 100% over 2h</>,
    desc: <>Auto-promoted after error budget burn check passed</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "github-actions",
  },
  {
    ts: "12h ago",
    service: "auth-api",
    version: "—",
    kind: "incident-start",
    title: <><span className="text-amber">INCIDENT</span> · ap-south-1 degraded</>,
    desc: <>p99 in bom1 climbed to 312ms · auto-mitigation engaged · routed traffic to lhr</>,
    regions: [["red", "bom"]],
    who: "auto · sentry",
  },
  {
    ts: "11h 46m ago",
    service: "auth-api",
    version: "—",
    kind: "incident-end",
    title: <>Incident <span className="text-green">resolved</span> · 14m duration</>,
    desc: <>bom1 instances recovered after KV cache pre-warm · <Link to="/app/deploy" className="text-fg-muted hover:underline">incident #482</Link></>,
    regions: [["ok", "bom"]],
    who: "auto",
  },
  {
    ts: "yesterday",
    service: "edge-router",
    version: "v2.0.131",
    prev: "v2.0.130",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v2.0.131</span> to all 4 regions</>,
    desc: <>chore: bump h2 client to 0.42 · 1m 18s build</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "imeyer",
  },
  {
    ts: "yesterday · 16:42",
    service: "auth-api",
    version: "v1.42.1",
    prev: "v1.42.0",
    kind: "config",
    title: <>Config update · <span className="font-mono text-fg">JWT_OVERLAP_WINDOW=5m</span></>,
    desc: <>No restart · hot-reloaded across 7 instances</>,
    who: "chronark",
  },
  {
    ts: "2d ago",
    service: "auth-api",
    version: "v1.42.2",
    prev: "v1.42.1",
    kind: "canary",
    title: <>Promoted <span className="font-mono text-fg">v1.42.2</span> · canary 10% → 100% over 2h</>,
    desc: <>Promoted by automation after 2h soak with green budget</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "github-actions",
  },
  {
    ts: "3d ago",
    service: "edge-router",
    version: "—",
    kind: "incident-start",
    title: <><span className="text-red">INCIDENT</span> · gateway false-positive on /v1/keys.verify</>,
    desc: <>WAF rule v0.42 blocked 18% of legitimate fireworks-ai traffic for 8m</>,
    regions: [["red", "iad"], ["red", "lhr"], ["red", "bom"], ["red", "gru"]],
    who: "auto · firewall",
  },
  {
    ts: "3d ago · +8m",
    service: "edge-router",
    version: "v2.0.119",
    prev: "v2.0.120",
    kind: "rollback",
    title: <><span className="text-red">REVERT</span> · WAF rule v0.42 disabled</>,
    desc: <>Reverted to baseline rule set · incident resolved · post-mortem pending</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "Flo4604",
  },
  {
    ts: "4d ago",
    service: "billing-cron",
    version: "v0.3.7",
    prev: "v0.3.6",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v0.3.7</span></>,
    desc: <>fix(invoices): handle TZ for monthly rollups</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"]],
    who: "mcstepp",
  },
  {
    ts: "5d ago",
    service: "analytics-ingestor",
    version: "v0.4.1",
    prev: "v0.4.0",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v0.4.1</span></>,
    desc: <>chore: bump clickhouse client · 38s build</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "imeyer",
  },
  {
    ts: "6d ago",
    service: "docs-site",
    version: "v8.4.18",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v8.4.18</span></>,
    desc: <>OpenAPI v0.18 published · 24 routes added · 3 deprecated</>,
    share: { live: 100, prev: 0 },
    who: "perkinsjr",
  },
  {
    ts: "8d ago",
    service: "webhook-dispatcher",
    version: "v3.2.0",
    prev: "v3.1.4",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v3.2.0</span></>,
    desc: <>feat: payload signing v2 · backfill in progress</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "Flo4604",
  },
  {
    ts: "9d ago",
    service: "mail-service",
    version: "—",
    kind: "incident-start",
    title: <><span className="text-amber">INCIDENT</span> · Resend upstream timeouts</>,
    desc: <>3rd-party degradation · auto-failover to SMTP · 22m duration</>,
    regions: [["red", "iad"], ["red", "lhr"]],
    who: "auto",
  },
  {
    ts: "9d ago · +22m",
    service: "mail-service",
    version: "—",
    kind: "incident-end",
    title: <>Incident <span className="text-green">resolved</span> · 22m duration</>,
    desc: <>Resend recovered · failed to deliver: 84 emails · all retried</>,
    regions: [["ok", "iad"], ["ok", "lhr"]],
    who: "auto",
  },
  {
    ts: "11d ago",
    service: "auth-api",
    version: "v1.41.9",
    prev: "v1.41.8",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v1.41.9</span></>,
    desc: <>refactor(jwt): extract validators · 14 files · −182 LoC</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "chronark",
  },
  {
    ts: "13d ago",
    service: "billing-worker",
    version: "v0.17.4",
    kind: "rollback",
    title: <><span className="text-red">ROLLBACK</span> · <span className="font-mono text-fg">v0.18.0</span> → <span className="font-mono text-fg">v0.17.4</span></>,
    desc: <>Stripe webhook signature mismatch in 4% of events · investigating</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"]],
    who: "perkinsjr",
  },
  {
    ts: "16d ago",
    service: "edge-router",
    version: "v2.0.118",
    prev: "v2.0.117",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v2.0.118</span></>,
    desc: <>perf: connection coalescing for HTTP/2 backends · −12ms p50</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "imeyer",
  },
  {
    ts: "18d ago",
    service: "docs-site",
    version: "v8.4.10",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v8.4.10</span></>,
    desc: <>chore: 12 broken links fixed</>,
    who: "ogzhanolguncu",
  },
  {
    ts: "21d ago",
    service: "auth-api",
    version: "v1.41.0",
    kind: "promote",
    title: <>Promoted <span className="font-mono text-fg">v1.41.0</span> · breaking</>,
    desc: <>Identity v2 schema · migration window 7d · all consumers ack'd</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "chronark",
  },
  {
    ts: "23d ago",
    service: "analytics-ingestor",
    version: "—",
    kind: "incident-start",
    title: <><span className="text-amber">INCIDENT</span> · ClickHouse partition lag</>,
    desc: <>Backlog grew to 412k events · paused new writes for 6m · auto-recovered</>,
    regions: [["red", "iad"]],
    who: "auto",
  },
  {
    ts: "25d ago",
    service: "billing-worker",
    version: "v0.17.0",
    kind: "deploy",
    title: <>Deployed <span className="font-mono text-fg">v0.17.0</span></>,
    desc: <>feat: Paddle integration alongside Stripe</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"]],
    who: "perkinsjr",
  },
  {
    ts: "27d ago",
    service: "edge-router",
    version: "v2.0.110",
    kind: "config",
    title: <>Config update · <span className="font-mono text-fg">CIRCUIT_BREAKER=enabled</span></>,
    desc: <>Per-region circuit breaker enabled with 50% error threshold over 30s window</>,
    who: "Flo4604",
  },
  {
    ts: "29d ago",
    service: "auth-api",
    version: "v1.40.0",
    kind: "promote",
    title: <>Promoted <span className="font-mono text-fg">v1.40.0</span></>,
    desc: <>JWT key rotation foundation · overlap window introduced</>,
    share: { live: 100, prev: 0 },
    regions: [["ok", "iad"], ["ok", "lhr"], ["ok", "bom"], ["ok", "gru"]],
    who: "chronark",
  },
];

function railColor(k: Kind) {
  switch (k) {
    case "incident-start": return "bg-red";
    case "incident-end": return "bg-green";
    case "rollback": return "bg-red";
    case "promote": return "bg-green";
    case "canary": return "bg-fg-muted";
    case "config": return "bg-cyan/70";
    case "deploy":
    default: return "bg-fg-muted";
  }
}

function kindBadge(k: Kind) {
  const map: Record<Kind, { label: string; cls: string }> = {
    "deploy": { label: "deploy", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    "promote": { label: "promote", cls: "border-green/40 bg-green/10 text-green" },
    "rollback": { label: "rollback", cls: "border-red/40 bg-red/10 text-red" },
    "incident-start": { label: "incident", cls: "border-amber/40 bg-amber/10 text-amber" },
    "incident-end": { label: "resolved", cls: "border-green/40 bg-green/10 text-green" },
    "config": { label: "config", cls: "border-cyan/40 bg-cyan/10 text-cyan" },
    "canary": { label: "canary", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  const b = map[k];
  return <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${b.cls}`}>{b.label}</span>;
}

function Timeline() {
  return (
    <section className="relative">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h3 className="text-[13px] font-semibold">Timeline</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">{EVENTS.length} events · grouped by hour cluster</div>
        </div>
        <div className="flex gap-1.5 text-[11px] text-fg-muted">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">Newest first</a>
          <a href="#" className="rounded-md border border-line bg-surface px-2.5 py-1 hover:text-fg">Group: hour</a>
        </div>
      </div>
      <div className="relative">
        {/* central rail */}
        <div className="absolute left-[88px] top-0 bottom-0 w-px bg-line" aria-hidden />
        <ol className="space-y-3">
          {EVENTS.map((e, i) => <TimelineRow key={i} e={e} />)}
        </ol>
      </div>
    </section>
  );
}

function TimelineRow({ e }: { e: Event }) {
  const dotCls = railColor(e.kind);
  const ringCls =
    e.kind === "incident-start" || e.kind === "rollback" ? "ring-3 ring-red/15 [box-shadow:0_0_8px_rgba(248,113,113,0.35)]" :
    e.kind === "incident-end" || e.kind === "promote" ? "ring-3 ring-green/15" :
    "ring-2 ring-line";
  const cardBorder =
    e.kind === "incident-start" || e.kind === "rollback" ? "border-red/30" :
    e.kind === "promote" || e.kind === "incident-end" ? "border-green/30" :
    e.kind === "config" ? "border-cyan/25" :
    "border-line";
  const cardBg =
    e.kind === "incident-start" || e.kind === "rollback" ? "bg-red/[0.025]" :
    e.kind === "promote" || e.kind === "incident-end" ? "bg-green/[0.02]" :
    "bg-surface";

  const svcGlyph = serviceGlyph(e.service);

  return (
    <li className="relative grid grid-cols-[88px_24px_1fr] items-start gap-0">
      <div className="pt-3 pr-3 text-right">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted mono-num">{e.ts}</div>
        {e.who && <div className="mt-0.5 font-mono text-[10px] text-fg-dim mono-num">by {e.who}</div>}
      </div>
      <div className="relative flex h-full justify-center pt-3.5">
        <span className={`relative z-10 size-2.5 rounded-full ${dotCls} ${ringCls}`} />
      </div>
      <div className={`rounded-lg border ${cardBorder} ${cardBg} px-4 py-3`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-flex size-5 items-center justify-center rounded-md border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-muted">{svcGlyph}</span>
            <span className="text-[12.5px] font-medium text-fg">{e.service}</span>
          </span>
          {kindBadge(e.kind)}
          <span className="text-[12px] text-fg-muted">{e.title}</span>
        </div>
        {e.desc && <div className="mt-1.5 text-[11.5px] leading-relaxed text-fg-muted">{e.desc}</div>}
        <div className="mt-2.5 grid grid-cols-1 gap-2 lg:grid-cols-[1fr_180px]">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-fg-dim">
            {e.regions?.map((r, i) => (
              <span
                key={i}
                className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                  r[0] === "red" ? "border-red/40 bg-red/10 text-red" :
                  r[0] === "amber" ? "border-amber/40 bg-amber/10 text-amber" :
                  "border-line-strong bg-surface-2 text-fg-muted"
                }`}
              >
                {r[1]}
              </span>
            ))}
          </div>
          {e.share && (
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-fg-dim w-12 text-right">traffic</span>
              <span className="flex h-1.5 flex-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${e.kind === "rollback" ? "bg-red/70" : "bg-green/70"}`} style={{ width: `${e.share.live}%` }} />
                {e.prev && <span className="block h-full bg-fg-dim" style={{ width: `${e.share.prev}%` }} />}
              </span>
              <span className="mono-num text-right text-[10px] text-fg-muted w-10">{e.share.live}%</span>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function serviceGlyph(name: string) {
  if (name.startsWith("auth")) return "A";
  if (name.startsWith("billing")) return "B";
  if (name.startsWith("mail")) return "M";
  if (name.startsWith("webhook")) return "W";
  if (name.startsWith("analytics")) return "I";
  if (name.startsWith("docs")) return "D";
  if (name.startsWith("edge")) return "E";
  return name.slice(0, 1).toUpperCase();
}

function RightRail() {
  return (
    <aside className="flex flex-col gap-4">
      <SelectedDetail />
      <DeployFreqChart />
      <MttrTrend />
    </aside>
  );
}

function SideBox({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{title}</h4>
        {action}
      </div>
      {children}
    </div>
  );
}

function SelectedDetail() {
  return (
    <SideBox title="Selected · 3h ago" action={<span className="rounded border border-red/40 bg-red/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">rollback</span>}>
      <div className="mb-2.5 flex items-center gap-2">
        <span className="inline-flex size-6 items-center justify-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px] text-fg-muted">M</span>
        <span className="text-[14px] font-medium text-fg">mail-service</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">prod</span>
      </div>
      <div className="mb-3 grid grid-cols-2 gap-2 rounded-lg border border-line bg-surface-2 px-3 py-2.5">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">from</div>
          <div className="mono-num text-[12.5px] text-fg-muted line-through">v2.1.0</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">to</div>
          <div className="mono-num text-[12.5px] font-medium text-fg">v2.0.9</div>
        </div>
      </div>
      <div className="text-[11.5px] leading-relaxed text-fg-muted">
        <strong className="text-fg">Why:</strong> p99 on <code className="font-mono text-fg">/send_email</code> jumped from 84ms to 412ms 6m after promote. Resend SDK v4 introduced a synchronous DNS resolution path. Delivery rate dropped 12%.
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 text-xs">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">trigger</div>
          <div className="font-mono text-[11px] text-fg">ogzhanolguncu</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">duration</div>
          <div className="mono-num text-[11px] text-fg">8m exposure</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">affected</div>
          <div className="mono-num text-[11px] text-fg">~12.4 k req</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">post-mortem</div>
          <div className="font-mono text-[11px] text-fg-muted">due 2d</div>
        </div>
      </div>
      <div className="mt-3 flex gap-2">
        <Link to="/app/deploy" className="inline-flex flex-1 items-center justify-center rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:bg-surface-2">View in deploys</Link>
        <a href="#" className="inline-flex flex-1 items-center justify-center rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:bg-surface-2">Open incident</a>
      </div>
    </SideBox>
  );
}

function DeployFreqChart() {
  const services: Array<[string, number[], boolean?]> = [
    ["auth-api", [3, 4, 2, 5, 4, 3, 6, 4, 5, 3], true],
    ["billing-worker", [1, 0, 2, 1, 1, 2, 0, 1, 2, 1]],
    ["mail-service", [0, 1, 0, 0, 1, 0, 0, 2, 0, 1]],
    ["webhook-disp.", [1, 1, 0, 1, 2, 1, 0, 1, 1, 1]],
    ["analytics", [0, 0, 1, 0, 0, 1, 0, 0, 1, 0]],
    ["docs-site", [2, 1, 2, 3, 1, 2, 2, 1, 2, 1]],
  ];
  const max = 6;
  return (
    <SideBox title="Service deploy frequency" action={<span className="font-mono text-[10px] text-fg-dim">last 30d</span>}>
      <div className="space-y-2.5">
        {services.map(([name, bars, hi]) => (
          <div key={name} className="grid grid-cols-[100px_1fr_30px] items-center gap-2">
            <span className={`truncate font-mono text-[11px] ${hi ? "text-fg" : "text-fg-muted"}`}>{name}</span>
            <div className="flex h-5 items-end gap-[2px]">
              {bars.map((b, i) => (
                <span
                  key={i}
                  className={`min-h-[2px] flex-1 rounded-[1px] ${hi ? "bg-fg-muted" : "bg-fg-dim"}`}
                  style={{ height: `${(b / max) * 100}%` }}
                />
              ))}
            </div>
            <span className="mono-num text-right text-[10px] text-fg-dim">{bars.reduce((a, b) => a + b, 0)}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
        <span>30d ago</span><span>today</span>
      </div>
    </SideBox>
  );
}

function MttrTrend() {
  return (
    <SideBox title="Incident MTTR" action={<span className="font-mono text-[10px] text-fg-dim">6mo</span>}>
      <div className="mb-2 flex items-baseline gap-2">
        <span className="mono-num text-[26px] font-semibold tracking-tighter text-fg">8m 24s</span>
        <span className="font-mono text-[11px] text-green">↓ 2m vs prev</span>
      </div>
      <svg className="h-[110px] w-full" viewBox="0 0 280 110" preserveAspectRatio="none">
        {[12, 42, 72, 102].map((y) => <line key={y} x1="30" y1={y} x2="280" y2={y} stroke="var(--color-line)" />)}
        {[[16, "20m"], [46, "15"], [76, "10"], [106, "5"]].map(([y, label]) => (
          <text key={String(y)} x="24" y={y as number} textAnchor="end" className="font-mono text-[8px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        <path
          fill="rgba(52,211,153,0.08)"
          d="M30,42 L70,38 L110,46 L150,52 L190,68 L230,78 L270,84 L270,108 L30,108 Z"
        />
        <path
          fill="none"
          stroke="var(--color-fg)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          d="M30,42 L70,38 L110,46 L150,52 L190,68 L230,78 L270,84"
        />
        <circle cx="270" cy="84" r="3" fill="var(--color-green)" />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-xs">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">mttd</div>
          <div className="mono-num text-[12px] text-fg">42s</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">mttr</div>
          <div className="mono-num text-[12px] text-fg">8m 24s</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">cfr</div>
          <div className="mono-num text-[12px] text-fg">1.6%</div>
        </div>
      </div>
    </SideBox>
  );
}
