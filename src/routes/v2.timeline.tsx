import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/timeline")({
  component: TimelinePage,
});

function TimelinePage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Headline />
      <DensitySection />
      <FilterSection />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <Timeline />
        <RightRail />
      </div>
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Timeline</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
            Deploy timeline
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Every release, rollback, and incident across all 8 services for the last 30 days.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Subscribe</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Export CSV</button>
          <Link to="/v2/deploys" className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Deployments</Link>
        </div>
      </div>
    </section>
  );
}

function Headline() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Headline
      </div>
      <div className="rounded-2xl border border-line bg-surface px-7 py-7">
        <p className="max-w-3xl text-[20px] leading-relaxed text-fg">
          <span className="text-fg-muted">Last 30 days were</span> healthy.
          <span className="mono-num text-fg"> 312 </span> deploys shipped at a
          <span className="mono-num text-fg"> 1.6% </span> failure rate, and
          <span className="text-amber"> 1 incident</span> remains active in
          <span className="font-mono text-fg"> ap-south-1</span>.
        </p>
        <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          <Stat
            label="Deploys"
            value="312"
            sub="10.4 / day across 8 services"
          />
          <Stat
            label="Median build"
            value="1m 42s"
            sub="8s faster than previous 30d"
            tone="green"
          />
          <Stat
            label="Failure rate"
            value="1.6%"
            sub="5 rollbacks · 5 incidents · 1 active"
            tone="amber"
          />
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "green" | "amber";
}) {
  const valCls = tone === "amber" ? "text-amber" : tone === "green" ? "text-fg" : "text-fg";
  const subCls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="flex flex-col gap-3 bg-surface px-6 py-6">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</span>
      <span className={`mono-num text-[34px] font-semibold leading-none tracking-tight ${valCls}`}>
        {value}
      </span>
      <span className={`text-[13px] ${subCls}`}>{sub}</span>
    </div>
  );
}

function DensitySection() {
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
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Deploy density
          </div>
          <h2 className="text-[22px] font-semibold tracking-tight">Last 30 days</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            All services. 4 days had at least one rollback, 1 day had an incident.
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-2">
            none
            <span className="inline-flex gap-[2px]">
              {[0, 1, 2, 3, 4].map((l) => <span key={l} className={`size-3 rounded-[2px] ${lvlCls(l)}`} />)}
            </span>
            many
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-[2px] bg-red/60 border border-red" />
            fail
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-3 rounded-[2px] bg-surface-2 ring-1 ring-red" />
            incident
          </span>
        </div>
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
        {cells.map((c, i) => {
          const cls =
            c.kind === "fail" ? "bg-red/60 border border-red" :
            c.kind === "incident" ? `${lvlCls(3)} ring-1 ring-red` :
            lvlCls(c.n);
          return <div key={i} className={`aspect-square rounded ${cls}`} title={`${c.n} deploys`} />;
        })}
      </div>
      <div className="mt-3 flex justify-between font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Apr 1</span><span>Apr 15</span><span>May 1</span>
      </div>
    </section>
  );
}

function FilterSection() {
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
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Filters
      </div>
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap gap-1.5">
          {services.map(([n, c, on]) => (
            <button
              key={n}
              className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-[13px] ${on ? "border-line-strong bg-surface-2 text-fg" : "border-line bg-surface text-fg-muted hover:text-fg"}`}
            >
              <span className={`size-1.5 rounded-full ${on ? "bg-fg-muted" : "bg-line-strong"}`} />
              {n}
              <span className="font-mono text-[11px] text-fg-dim">{c}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5 text-[13px]">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[
              ["Prod", true],
              ["Staging", false],
              ["Preview", false],
            ].map(([l, on]) => (
              <button key={String(l)} className={`rounded px-3 py-1 text-[12px] font-medium ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>{l as string}</button>
            ))}
          </div>
          <label className="inline-flex items-center gap-2 text-[12px] text-fg-muted">
            <span className="inline-flex h-4 w-7 rounded-full bg-surface-2 border border-line-strong p-px">
              <span className="size-[14px] rounded-full bg-fg-muted" />
            </span>
            Only failed
          </label>
          <span className="ml-auto inline-flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[12px] text-fg">
              Last 30 days
              <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
                <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
              </svg>
            </button>
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Permalink</a>
          </span>
        </div>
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
    desc: <>bom1 instances recovered after KV cache pre-warm · <Link to="/v2/deploy" className="text-fg-muted hover:underline">incident #482</Link></>,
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
  return <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${b.cls}`}>{b.label}</span>;
}

function Timeline() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Timeline
          </div>
          <h2 className="text-[22px] font-semibold tracking-tight">{EVENTS.length} events</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Newest first, grouped by hour cluster.</p>
        </div>
        <div className="flex gap-1.5 text-[12px] text-fg-muted">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 hover:text-fg">Newest first</a>
          <a href="#" className="rounded-md border border-line bg-surface px-3 py-1.5 hover:text-fg">Group: hour</a>
        </div>
      </div>
      <div className="relative">
        <div className="absolute left-[96px] top-0 bottom-0 w-px bg-line" aria-hidden />
        <ol className="space-y-6">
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

  const svcGlyph = serviceGlyph(e.service);

  return (
    <li className="relative grid grid-cols-[96px_24px_1fr] items-start gap-0">
      <div className="pt-3 pr-4 text-right">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted mono-num">{e.ts}</div>
        {e.who && <div className="mt-1 font-mono text-[11px] text-fg-dim mono-num">{e.who}</div>}
      </div>
      <div className="relative flex h-full justify-center pt-3.5">
        <span className={`relative z-10 size-2.5 rounded-full ${dotCls} ${ringCls}`} />
      </div>
      <div className="pt-2 pb-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex size-5 items-center justify-center rounded border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-muted">{svcGlyph}</span>
            <span className="text-[14px] font-medium text-fg">{e.service}</span>
          </span>
          {kindBadge(e.kind)}
          <span className="text-[14px] text-fg-muted">{e.title}</span>
        </div>
        {e.desc && <div className="mt-2 max-w-2xl text-[13px] leading-relaxed text-fg-muted">{e.desc}</div>}
        {(e.regions || e.share) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            {e.regions && (
              <div className="flex flex-wrap items-center gap-1.5">
                {e.regions.map((r, i) => (
                  <span
                    key={i}
                    className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${
                      r[0] === "red" ? "border-red/40 bg-red/10 text-red" :
                      r[0] === "amber" ? "border-amber/40 bg-amber/10 text-amber" :
                      "border-line-strong bg-surface-2 text-fg-muted"
                    }`}
                  >
                    {r[1]}
                  </span>
                ))}
              </div>
            )}
            {e.share && (
              <div className="flex min-w-[180px] flex-1 items-center gap-2">
                <span className="font-mono text-[11px] text-fg-dim">traffic</span>
                <span className="flex h-1.5 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${e.kind === "rollback" ? "bg-red/70" : "bg-green/70"}`} style={{ width: `${e.share.live}%` }} />
                  {e.prev && <span className="block h-full bg-fg-dim" style={{ width: `${e.share.prev}%` }} />}
                </span>
                <span className="mono-num w-10 text-right text-[11px] text-fg-muted">{e.share.live}%</span>
              </div>
            )}
          </div>
        )}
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
    <aside className="flex flex-col gap-10 lg:sticky lg:top-6 lg:self-start">
      <SelectedDetail />
      <DeployFreqChart />
      <MttrTrend />
    </aside>
  );
}

function RailSection({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-dim">{title}</h4>
        {action}
      </div>
      {children}
    </div>
  );
}

function SelectedDetail() {
  return (
    <RailSection
      title="Selected event"
      action={<span className="rounded border border-red/40 bg-red/10 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">rollback</span>}
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="inline-flex size-7 items-center justify-center rounded border border-line-strong bg-surface-2 font-mono text-[12px] text-fg-muted">M</span>
        <div>
          <div className="text-[15px] font-medium text-fg">mail-service</div>
          <div className="font-mono text-[11px] text-fg-dim">prod · 3h ago</div>
        </div>
      </div>
      <div className="mb-5 flex items-baseline gap-3">
        <span className="mono-num text-[14px] text-fg-muted line-through">v2.1.0</span>
        <span className="text-fg-dim">→</span>
        <span className="mono-num text-[18px] font-semibold text-fg">v2.0.9</span>
      </div>
      <p className="text-[13px] leading-relaxed text-fg-muted">
        <span className="text-fg">p99 on </span>
        <code className="font-mono text-fg">/send_email</code>
        <span className="text-fg"> jumped from 84ms to 412ms</span> 6m after promote.
        Resend SDK v4 introduced a synchronous DNS resolution path. Delivery rate dropped 12%.
      </p>
      <dl className="mt-5 grid grid-cols-2 gap-y-4 border-t border-line pt-5">
        <DetailField label="trigger" value="ogzhanolguncu" />
        <DetailField label="duration" value="8m exposure" mono />
        <DetailField label="affected" value="~12.4 k req" mono />
        <DetailField label="post-mortem" value="due 2d" />
      </dl>
      <div className="mt-5 flex gap-2">
        <Link to="/v2/deploy" className="inline-flex flex-1 items-center justify-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">View in deploys</Link>
        <a href="#" className="inline-flex flex-1 items-center justify-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">Open incident</a>
      </div>
    </RailSection>
  );
}

function DetailField({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</dt>
      <dd className={`mt-1 text-[13px] text-fg ${mono ? "mono-num" : ""}`}>{value}</dd>
    </div>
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
    <RailSection title="Deploys per service" action={<span className="font-mono text-[11px] text-fg-dim">30d</span>}>
      <div className="space-y-4">
        {services.map(([name, bars, hi]) => (
          <div key={name} className="grid grid-cols-[100px_1fr_28px] items-center gap-3">
            <span className={`truncate font-mono text-[12px] ${hi ? "text-fg" : "text-fg-muted"}`}>{name}</span>
            <div className="flex h-5 items-end gap-[2px]">
              {bars.map((b, i) => (
                <span
                  key={i}
                  className={`min-h-[2px] flex-1 rounded-[1px] ${hi ? "bg-fg-muted" : "bg-fg-dim"}`}
                  style={{ height: `${(b / max) * 100}%` }}
                />
              ))}
            </div>
            <span className="mono-num text-right text-[11px] text-fg-dim">{bars.reduce((a, b) => a + b, 0)}</span>
          </div>
        ))}
      </div>
    </RailSection>
  );
}

function MttrTrend() {
  return (
    <RailSection title="Incident MTTR" action={<span className="font-mono text-[11px] text-fg-dim">6 mo</span>}>
      <div className="mb-3 flex items-baseline gap-3">
        <span className="mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">8m 24s</span>
        <span className="font-mono text-[12px] text-green">↓ 2m</span>
      </div>
      <p className="mb-4 text-[13px] text-fg-muted">Mean time to recover, vs prior 6 months.</p>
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
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
      </div>
      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">mttd</dt>
          <dd className="mono-num mt-1 text-[14px] text-fg">42s</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">mttr</dt>
          <dd className="mono-num mt-1 text-[14px] text-fg">8m 24s</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">cfr</dt>
          <dd className="mono-num mt-1 text-[14px] text-fg">1.6%</dd>
        </div>
      </dl>
    </RailSection>
  );
}
