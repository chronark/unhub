import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/healthchecks")({
  component: HealthChecksPage,
});

function HealthChecksPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <CrossLinks />
      <FilterBar />
      <ChecksTable />
      <ProbeMap />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <LiveTail />
        <AlertBinding />
      </div>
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
          <Link to="/app/network" className="hover:text-fg">Network</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Health checks</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Health checks</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">47</span> checks</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            <span className="text-red">2 failing</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">18</span> PoP probes</span>
          <span className="text-fg-dim">·</span>
          <span>deeper than <Link to="/app/synthetics" className="text-fg-muted hover:text-fg underline decoration-dotted">synthetics</Link></span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/load-balancers"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Load balancers
        </Link>
        <Link
          to="/app/alerts"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Alerts
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New check
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total checks", v: "47", delta: "HTTPS 18 · TCP 12 · DNS 6 · gRPC 4 · TLS 4 · ICMP 2 · custom 1", spark: "M0,16 L20,16 L40,16 L60,15 L80,15" },
    { lbl: "Failing now", v: "2", delta: "1 TLS expired · 1 partial gRPC", color: "red" as const, spark: "M0,18 L10,18 L20,17 L30,17 L40,14 L50,11 L60,8 L70,6 L80,4" },
    { lbl: "Avg p99 duration", v: "84", unit: "ms", delta: "across all 18 PoPs", spark: "M0,12 L20,11 L40,12 L60,10 L80,11" },
    { lbl: "Failed checks · 24h", v: "47", delta: "events · 99.94% success", color: "amber" as const, spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "Probe locations", v: "18", delta: "PoPs · 4 continents", color: "green" as const, spark: "M0,12 L20,12 L40,12 L60,12 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
            x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"
          }`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] truncate ${
            x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"
          }`}>
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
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
   CROSS LINKS
   ========================================================================= */

function CrossLinks() {
  const links: Array<{ to: "/app" | "/app/network" | "/app/cdn" | "/app/dns" | "/app/gateway" | "/app/synthetics" | "/app/topology" | "/app/deploy" | "/app/alerts" | "/app/load-balancers"; label: string }> = [
    { to: "/app/network", label: "network" },
    { to: "/app/cdn", label: "cdn" },
    { to: "/app/dns", label: "dns" },
    { to: "/app/gateway", label: "gateway" },
    { to: "/app/load-balancers", label: "load balancers" },
    { to: "/app/synthetics", label: "synthetics" },
    { to: "/app/topology", label: "topology" },
    { to: "/app/alerts", label: "alerts" },
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-line bg-surface px-4 py-2.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">related</span>
      {links.map((l) => (
        <Link
          key={l.to}
          to={l.to}
          className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg"
        >
          {l.label}
        </Link>
      ))}
      <span className="ml-auto font-mono text-[10px] text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const types = ["All", "TCP", "ICMP", "HTTP", "HTTPS", "DNS", "gRPC", "TLS-handshake", "Custom-script"];
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">type</span>
        {types.map((t, i) => (
          <button
            key={t}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
              i === 0
                ? "border border-line-strong bg-surface-2 text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
        <span className="mx-2 h-4 w-px bg-line" />
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          status: any
          <span className="text-fg-dim">▾</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          location: all 18
          <span className="text-fg-dim">▾</span>
        </button>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="search"
          placeholder="Search checks · target · owner…"
          className="w-[260px] rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none focus:ring-1 focus:ring-fg/30"
        />
      </div>
    </div>
  );
}

/* =========================================================================
   CHECKS TABLE
   ========================================================================= */

type CheckType = "HTTPS" | "HTTP" | "TCP" | "DNS" | "gRPC" | "TLS" | "ICMP" | "custom";
type CheckStatus = "passing" | "failing" | "degraded";

type Check = {
  id: string;
  type: CheckType;
  name: string;
  target: string;
  method: string;
  expect: string;
  interval: string;
  locations: number;
  uptime: number;
  uptimeBars: number[];
  p99: string;
  spark: string;
  lastFail: string;
  owner: string;
  status: CheckStatus;
  detail?: FailingDetail;
};

type FailingDetail = {
  banner: string;
  since: string;
  perPop: Array<{ code: string; city: string; status: "ok" | "fail" | "degraded"; p99: string; lastResult: string }>;
  attempts: Array<{ ts: string; pop: string; code: string; latency: string; error: string; peek: string }>;
  bindings: Array<{ kind: "lb" | "dns" | "pool"; id: string; to: "/app/load-balancers" | "/app/dns" }>;
};

const CHECKS: Check[] = [
  {
    id: "hc-api-prod-deep", type: "HTTPS", name: "api.unkey.com",
    target: "api.unkey.com:443", method: "GET /healthz", expect: "200 · body.ok = true",
    interval: "10s", locations: 18, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "82ms", spark: "M0,12 L10,11 L20,12 L30,11 L40,12 L50,11 L60,12 L70,11 L80,12",
    lastFail: "—", owner: "AC", status: "passing",
  },
  {
    id: "hc-pg-primary", type: "TCP", name: "postgres-primary",
    target: "postgres-primary.internal:5432", method: "TCP connect", expect: "handshake < 200ms",
    interval: "10s", locations: 6, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "12ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "JR", status: "passing",
  },
  {
    id: "hc-redis-primary", type: "TCP", name: "redis-primary",
    target: "redis-primary.internal:6379", method: "TCP connect + PING", expect: "PONG",
    interval: "10s", locations: 4, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "4ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "JR", status: "passing",
  },
  {
    id: "hc-billing", type: "HTTPS", name: "billing-api.unkey.com",
    target: "billing-api.unkey.com:443", method: "GET /v1/health", expect: "200",
    interval: "30s", locations: 18, uptime: 99.97, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "118ms", spark: "M0,12 L20,11 L40,12 L60,11 L80,12",
    lastFail: "4h ago", owner: "FL", status: "passing",
  },
  {
    id: "hc-dns-root", type: "DNS", name: "unkey.com / @ resolver",
    target: "unkey.com A", method: "DNS A · resolver chain", expect: "A record · TTL > 60s",
    interval: "30s", locations: 8, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "18ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "AC", status: "passing",
  },
  {
    id: "hc-grpc-gateway", type: "gRPC", name: "gateway.internal",
    target: "gateway.internal:50051", method: "health.v1.Health/Check", expect: "SERVING",
    interval: "10s", locations: 4, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "8ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "AC", status: "passing",
  },
  {
    id: "hc-tls-api", type: "TLS", name: "api.unkey.com cert",
    target: "api.unkey.com:443", method: "TLS handshake", expect: "cert chain · expiry > 30d",
    interval: "1m", locations: 18, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "62ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "FL", status: "passing",
  },
  {
    id: "hc-keys-verify-body", type: "HTTP", name: "/v1/keys.verify · body match",
    target: "api.unkey.com:443", method: "POST /v1/keys.verify", expect: "200 · body contains \"valid\"",
    interval: "30s", locations: 12, uptime: 99.94, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "14ms", spark: "M0,12 L20,11 L40,12 L60,11 L80,12",
    lastFail: "12m ago", owner: "AC", status: "passing",
  },
  {
    id: "hc-icmp-iad-bastion", type: "ICMP", name: "iad-bastion ping",
    target: "10.0.4.21", method: "ICMP echo", expect: "reply < 100ms",
    interval: "30s", locations: 4, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "8ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "JR", status: "passing",
  },
  {
    id: "hc-status-page", type: "HTTPS", name: "status.unkey.com",
    target: "status.unkey.com:443", method: "GET /", expect: "200",
    interval: "30s", locations: 18, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "142ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "FL", status: "passing",
  },
  {
    id: "hc-legacy-tls", type: "TLS", name: "legacy.chronark.dev cert",
    target: "legacy.chronark.dev:443", method: "TLS handshake", expect: "cert chain · expiry > 30d",
    interval: "1m", locations: 18, uptime: 84.3, uptimeBars: [3, 3, 3, 3, 2, 1, 0],
    p99: "—", spark: "M0,8 L10,10 L20,9 L30,12 L40,18 L50,20 L60,22 L70,22 L80,22",
    lastFail: "now", owner: "AC", status: "failing",
    detail: {
      banner: "TLS handshake failed · expired certificate (since 2h 14m ago)",
      since: "2h 14m",
      perPop: [
        { code: "iad", city: "Ashburn", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "lhr", city: "London", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "fra", city: "Frankfurt", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "cdg", city: "Paris", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "sin", city: "Singapore", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "nrt", city: "Tokyo", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "sfo", city: "San Francisco", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
        { code: "syd", city: "Sydney", status: "fail", p99: "—", lastResult: "TLS_EXPIRED · 2026-04-29" },
      ],
      attempts: [
        { ts: "10:42:14", pop: "iad", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired (NotAfter 2026-04-29)", peek: "" },
        { ts: "10:41:14", pop: "fra", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:40:14", pop: "lhr", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:39:14", pop: "sin", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:38:14", pop: "sfo", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:37:14", pop: "syd", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:36:14", pop: "cdg", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:35:14", pop: "nrt", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:34:14", pop: "iad", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:33:14", pop: "fra", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:32:14", pop: "lhr", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:31:14", pop: "sin", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:30:14", pop: "sfo", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:29:14", pop: "syd", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:28:14", pop: "iad", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:27:14", pop: "fra", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:26:14", pop: "lhr", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:25:14", pop: "sin", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:24:14", pop: "sfo", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "10:23:14", pop: "syd", code: "TLS_EXPIRED", latency: "—", error: "x509: certificate has expired", peek: "" },
        { ts: "08:28:14", pop: "iad", code: "200", latency: "84ms", error: "—", peek: "{ ok: true }" },
        { ts: "08:27:14", pop: "fra", code: "200", latency: "112ms", error: "—", peek: "{ ok: true }" },
        { ts: "08:26:14", pop: "lhr", code: "200", latency: "94ms", error: "—", peek: "{ ok: true }" },
        { ts: "08:25:14", pop: "sin", code: "200", latency: "168ms", error: "—", peek: "{ ok: true }" },
      ],
      bindings: [
        { kind: "lb", id: "lb-archive-readers", to: "/app/load-balancers" },
        { kind: "dns", id: "legacy.chronark.dev (A pool)", to: "/app/dns" },
        { kind: "pool", id: "dns-health-pool-archive", to: "/app/dns" },
      ],
    },
  },
  {
    id: "hc-grpc-ai", type: "gRPC", name: "ai-inference.internal",
    target: "ai-inference.internal:50051", method: "ml.v1.Inference/Health", expect: "SERVING",
    interval: "30s", locations: 6, uptime: 98.4, uptimeBars: [3, 3, 3, 3, 2, 2, 2],
    p99: "184ms", spark: "M0,12 L10,12 L20,11 L30,14 L40,16 L50,15 L60,17 L70,14 L80,15",
    lastFail: "8m ago", owner: "OO", status: "degraded",
  },
  {
    id: "hc-warmup", type: "custom", name: "cache warm-up hit ratio",
    target: "script · warm-up-cache.ts", method: "Custom · evaluate hit_ratio > 0.85", expect: "true",
    interval: "1m", locations: 1, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "412ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "JR", status: "passing",
  },
  {
    id: "hc-docs-static", type: "HTTPS", name: "docs.unkey.com",
    target: "docs.unkey.com:443", method: "GET /", expect: "200",
    interval: "30s", locations: 12, uptime: 99.96, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "212ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "5d ago", owner: "FL", status: "passing",
  },
  {
    id: "hc-tcp-clickhouse", type: "TCP", name: "clickhouse-cluster",
    target: "clickhouse.internal:9000", method: "TCP connect", expect: "handshake < 200ms",
    interval: "30s", locations: 4, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "18ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "JR", status: "passing",
  },
  {
    id: "hc-dns-mx", type: "DNS", name: "unkey.com MX",
    target: "unkey.com MX", method: "DNS MX · resolver chain", expect: "MX records present",
    interval: "1m", locations: 8, uptime: 100, uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "21ms", spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—", owner: "AC", status: "passing",
  },
];

function ChecksTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Checks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            {CHECKS.length} of 47 shown · grouped by type · click a failing row for deep diagnosis
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span>sort:</span>
          <button className="text-fg">status</button>
          <span>·</span>
          <button>name</button>
          <span>·</span>
          <button>uptime</button>
        </div>
      </div>
      <div className="grid grid-cols-[28px_70px_1fr_60px_50px_120px_72px_84px_88px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>type</span>
        <span>name · target · method</span>
        <span className="text-right">PoPs</span>
        <span className="text-right">int</span>
        <span>uptime · 7d</span>
        <span className="text-right">p99</span>
        <span>p99 trend</span>
        <span className="text-right">last fail</span>
        <span className="text-right">owner</span>
      </div>
      <div>
        {CHECKS.map((c) => (
          <CheckRow key={c.id} check={c} expanded={c.id === "hc-legacy-tls"} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          showing {CHECKS.length} of <strong className="text-fg">47</strong> · 32 hidden
        </span>
        <button className="font-mono text-fg-dim hover:text-fg">load all →</button>
      </div>
    </section>
  );
}

function CheckRow({ check, expanded }: { check: Check; expanded: boolean }) {
  const tone = check.status === "passing" ? "green" : check.status === "failing" ? "red" : "amber";
  const toneClass = check.status === "passing" ? "text-green" : check.status === "failing" ? "text-red" : "text-amber";
  return (
    <div className="border-t border-line first:border-t-0">
      <div
        className={`grid grid-cols-[28px_70px_1fr_60px_50px_120px_72px_84px_88px_60px] items-center gap-3 px-5 py-2.5 text-xs hover:bg-surface-2 ${
          check.status === "failing" ? "bg-red/[0.03]" : ""
        }`}
      >
        <span className="flex items-center gap-1.5">
          <span
            className={`size-1.5 rounded-full bg-${tone} ${
              check.status === "failing"
                ? "[box-shadow:0_0_6px_rgba(248,113,113,0.55)]"
                : check.status === "degraded"
                ? "[box-shadow:0_0_5px_rgba(251,191,36,0.45)]"
                : ""
            }`}
          />
        </span>
        <TypeBadge type={check.type} />
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[12px] text-fg">
            <span className="truncate font-medium">{check.name}</span>
            <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
              check.status === "passing" ? "border-green/30 bg-green/[0.05] text-green" :
              check.status === "failing" ? "border-red/30 bg-red/[0.05] text-red" :
              "border-amber/30 bg-amber/[0.05] text-amber"
            }`}>
              {check.status}
            </span>
            <span className="font-mono text-[10px] text-fg-dim truncate">{check.id}</span>
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
            <span className="text-fg-muted">{check.target}</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span>{check.method}</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span>expect {check.expect}</span>
          </div>
        </div>
        <span className="mono-num text-right text-[11px] text-fg-muted">{check.locations}</span>
        <span className="mono-num text-right text-[11px] text-fg-muted">{check.interval}</span>
        <div className="flex items-center gap-1.5">
          <span className="flex h-3 flex-1 items-end gap-px">
            {check.uptimeBars.map((lvl, i) => (
              <span
                key={i}
                className={`flex-1 rounded-[1px] ${
                  lvl === 0 ? "bg-red" : lvl === 1 ? "bg-amber" : lvl === 2 ? "bg-amber/60" : "bg-green/60"
                }`}
                style={{ height: `${30 + lvl * 22}%` }}
              />
            ))}
          </span>
          <span className={`mono-num text-[10px] ${
            check.uptime < 95 ? "text-red" : check.uptime < 99 ? "text-amber" : "text-fg-muted"
          }`}>
            {check.uptime.toFixed(2)}
          </span>
        </div>
        <span className={`mono-num text-right text-[11px] ${toneClass}`}>{check.p99}</span>
        <svg className="h-4 w-20" viewBox="0 0 80 22">
          <path
            d={check.spark}
            fill="none"
            stroke={check.status === "failing" ? "var(--color-red)" : check.status === "degraded" ? "var(--color-amber)" : "var(--color-fg-dim)"}
            strokeWidth="1.2"
          />
        </svg>
        <span className={`mono-num text-right text-[10px] ${check.lastFail === "now" ? "text-red" : "text-fg-dim"}`}>
          {check.lastFail}
        </span>
        <span className="text-right">
          <span className="inline-grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-muted">
            {check.owner}
          </span>
        </span>
      </div>
      {expanded && check.detail && <CheckDetail check={check} />}
    </div>
  );
}

function TypeBadge({ type }: { type: CheckType }) {
  const map: Record<CheckType, { label: string; cls: string }> = {
    HTTPS: { label: "https", cls: "border-green/30 bg-green/[0.05] text-green" },
    HTTP: { label: "http", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" },
    TCP: { label: "tcp", cls: "border-blue/30 bg-blue/[0.05] text-blue" },
    DNS: { label: "dns", cls: "border-purple/30 bg-purple/[0.05] text-purple" },
    gRPC: { label: "grpc", cls: "border-amber/30 bg-amber/[0.05] text-amber" },
    TLS: { label: "tls", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" },
    ICMP: { label: "icmp", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    custom: { label: "custom", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  };
  const t = map[type];
  return (
    <span className={`rounded-md border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${t.cls}`}>
      {t.label}
    </span>
  );
}

function CheckDetail({ check }: { check: Check }) {
  if (!check.detail) return null;
  const d = check.detail;
  return (
    <div className="border-t border-line bg-canvas/40 px-5 py-4">
      {/* Big red banner */}
      <div className="mb-4 flex items-start gap-3 rounded-md border border-red/40 bg-red/[0.06] px-4 py-3">
        <span className="relative mt-0.5 flex size-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-red [box-shadow:0_0_8px_rgba(248,113,113,0.6)]" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-red/80">FAILING · 8/8 PoPs</div>
              <div className="mt-0.5 text-[14px] font-semibold text-red">{d.banner}</div>
            </div>
            <span className="font-mono text-[11px] text-red">since {d.since} ago</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">
            target <span className="text-fg">{check.target}</span> · NotAfter
            <span className="ml-1 text-fg">2026-04-29 00:00:00 UTC</span> · subject CN=legacy.chronark.dev · issuer Let&apos;s Encrypt R3
          </div>
          <div className="mt-3 flex gap-2">
            <button className="rounded-md border border-red/40 bg-red/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-red hover:bg-red/15">
              Acknowledge
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
              Renew certificate
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">
              Suppress 1h
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.2fr]">
        <PerLocationGrid pops={d.perPop} />
        <RecentAttempts attempts={d.attempts} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BoundEntities bindings={d.bindings} />
        <PageOnCall />
      </div>
    </div>
  );
}

function PerLocationGrid({ pops }: { pops: FailingDetail["perPop"] }) {
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">per-location · 8 PoPs</div>
        <span className="font-mono text-[10px] text-red">8/8 failing</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {pops.map((p) => (
          <div key={p.code} className="rounded-md border border-red/30 bg-red/[0.04] p-2">
            <div className="flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.55)]" />
              <span className="font-mono text-[11px] uppercase text-fg">{p.code}</span>
              <span className="ml-auto font-mono text-[9px] text-fg-dim truncate">{p.city}</span>
            </div>
            <div className="mt-1 grid grid-cols-2 gap-1 font-mono text-[9px]">
              <div>
                <div className="text-fg-dim uppercase tracking-wider">p99</div>
                <div className="mono-num text-[10px] text-red">{p.p99}</div>
              </div>
              <div className="text-right">
                <div className="text-fg-dim uppercase tracking-wider">last</div>
                <div className="mono-num text-[10px] text-red">{p.lastResult.split(" · ")[0]}</div>
              </div>
            </div>
            <button className="mt-1.5 w-full rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted hover:text-fg">
              ↻ retry
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentAttempts({ attempts }: { attempts: FailingDetail["attempts"] }) {
  return (
    <div className="rounded-md border border-line bg-surface">
      <div className="flex items-baseline justify-between border-b border-line px-3 py-2">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent attempts · 24 most recent</div>
        <span className="font-mono text-[10px] text-fg-dim">tail follow ON</span>
      </div>
      <div className="grid grid-cols-[68px_36px_72px_50px_1fr] gap-2 border-b border-line bg-surface-2 px-3 py-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>pop</span>
        <span>code</span>
        <span className="text-right">lat</span>
        <span>error · peek</span>
      </div>
      <div className="max-h-[360px] overflow-y-auto">
        {attempts.map((a, i) => {
          const failing = a.code !== "200";
          return (
            <div
              key={i}
              className={`grid grid-cols-[68px_36px_72px_50px_1fr] items-baseline gap-2 border-t border-line px-3 py-1 text-[10px] first:border-t-0 ${
                failing ? "" : "bg-green/[0.02]"
              } ${i === 0 ? "animate-pulse" : ""}`}
            >
              <span className="font-mono text-fg-dim mono-num">{a.ts}</span>
              <span className="font-mono uppercase text-fg-muted">{a.pop}</span>
              <span className={`font-mono ${failing ? "text-red" : "text-green"}`}>{a.code}</span>
              <span className={`mono-num text-right ${failing ? "text-red" : "text-fg-muted"}`}>{a.latency}</span>
              <span className="min-w-0 truncate font-mono text-fg-muted">
                {failing ? a.error : <span className="text-green">{a.peek}</span>}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BoundEntities({ bindings }: { bindings: FailingDetail["bindings"] }) {
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <h5 className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">bound to</h5>
        <span className="font-mono text-[10px] text-amber">{bindings.length} consumers</span>
      </div>
      <div className="space-y-1.5">
        {bindings.map((b, i) => (
          <Link
            key={i}
            to={b.to}
            className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-3 py-2 hover:border-line-strong hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                {b.kind}
              </span>
              <span className="font-mono text-[11px] text-fg">{b.id}</span>
            </div>
            <span className="font-mono text-[10px] text-fg-dim">↗</span>
          </Link>
        ))}
      </div>
      <div className="mt-3 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2 font-mono text-[10px] text-amber">
        impact: 1 LB pool drained · DNS A pool serving fallback · ~84 req/s rerouted
      </div>
    </div>
  );
}

function PageOnCall() {
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">trigger when failing</div>
      <div className="space-y-1.5 font-mono text-[11px] text-fg-muted">
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">if</span>
          <span className="text-fg">failing for 3 consecutive checks</span>
          <span className="ml-auto rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-[9px] uppercase tracking-wider text-red">tripped</span>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">then</span>
          <span className="text-fg">page on-call rotation</span>
          <Link to="/app/oncall" className="ml-auto text-fg-dim hover:text-fg">↗</Link>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted">then</span>
          <span className="text-fg">open incident · auto-link related</span>
          <Link to="/app/incidents" className="ml-auto text-fg-dim hover:text-fg">↗</Link>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">paged</div>
          <div className="mono-num text-[11px] text-red">2h 13m ago</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">incident</div>
          <div className="mono-num text-[11px] text-amber">INC-2418</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">acked</div>
          <div className="mono-num text-[11px] text-fg-muted">no</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PROBE LOCATION MAP
   ========================================================================= */

const PROBES = [
  { code: "iad", city: "Ashburn · US", asn: "AS396982", seen: "now", status: "ok" as const, x: 5, y: 2 },
  { code: "ord", city: "Chicago · US", asn: "AS396982", seen: "1s", status: "ok" as const, x: 4, y: 2 },
  { code: "atl", city: "Atlanta · US", asn: "AS396982", seen: "2s", status: "ok" as const, x: 4, y: 3 },
  { code: "dfw", city: "Dallas · US", asn: "AS396982", seen: "1s", status: "ok" as const, x: 3, y: 3 },
  { code: "sfo", city: "San Francisco · US", asn: "AS396982", seen: "now", status: "amber" as const, x: 3, y: 2 },
  { code: "yul", city: "Montreal · CA", asn: "AS396982", seen: "1s", status: "ok" as const, x: 5, y: 1 },
  { code: "gru", city: "São Paulo · BR", asn: "AS396982", seen: "3s", status: "ok" as const, x: 5, y: 5 },
  { code: "lhr", city: "London · UK", asn: "AS396982", seen: "1s", status: "ok" as const, x: 9, y: 2 },
  { code: "cdg", city: "Paris · FR", asn: "AS396982", seen: "1s", status: "ok" as const, x: 9, y: 3 },
  { code: "fra", city: "Frankfurt · DE", asn: "AS396982", seen: "1s", status: "ok" as const, x: 10, y: 2 },
  { code: "ams", city: "Amsterdam · NL", asn: "AS396982", seen: "1s", status: "ok" as const, x: 9, y: 1 },
  { code: "arn", city: "Stockholm · SE", asn: "AS396982", seen: "1s", status: "ok" as const, x: 10, y: 1 },
  { code: "bom", city: "Mumbai · IN", asn: "AS396982", seen: "1s", status: "amber" as const, x: 11, y: 3 },
  { code: "sin", city: "Singapore · SG", asn: "AS396982", seen: "1s", status: "ok" as const, x: 13, y: 4 },
  { code: "hkg", city: "Hong Kong · HK", asn: "AS396982", seen: "2s", status: "ok" as const, x: 13, y: 3 },
  { code: "nrt", city: "Tokyo · JP", asn: "AS396982", seen: "1s", status: "ok" as const, x: 15, y: 3 },
  { code: "icn", city: "Seoul · KR", asn: "AS396982", seen: "1s", status: "ok" as const, x: 14, y: 2 },
  { code: "syd", city: "Sydney · AU", asn: "AS396982", seen: "13m", status: "red" as const, x: 16, y: 6 },
];

function ProbeMap() {
  // 18×9 dot grid · land approximation
  const cells: Array<{ x: number; y: number; level: number }> = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) ||
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) ||
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) ||
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) ||
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) ||
        (y === 6 && x >= 14 && x <= 15);
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Probe locations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            18 PoPs · check execution distributed · per-PoP health rolled up below
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green" />all checks passing</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-amber" />some failing</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" />PoP unreachable</span>
        </div>
      </div>
      <div className="relative bg-surface-2 p-4">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
          })}
          {PROBES.map((p, i) => {
            const color = p.status === "ok" ? "var(--color-green)" : p.status === "amber" ? "var(--color-amber)" : "var(--color-red)";
            const pulse = p.status === "red" ? "animate-pulse" : "";
            return (
              <g key={i} className={pulse}>
                <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="6" fill={color} opacity="0.18" />
                <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="3" fill={color} opacity="0.45" />
                <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="1.4" fill={color} />
                <text x={p.x * 20 + 14} y={p.y * 20 + 11} className="font-mono fill-fg-muted" fontSize="7">{p.code}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="grid grid-cols-2 gap-px border-t border-line bg-line md:grid-cols-3 lg:grid-cols-6">
        {PROBES.map((p) => {
          const tone = p.status === "ok" ? "green" : p.status === "amber" ? "amber" : "red";
          return (
            <div key={p.code} className="bg-surface px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className={`size-1.5 rounded-full bg-${tone} ${
                  p.status === "red" ? "[box-shadow:0_0_4px_rgba(248,113,113,0.55)]" :
                  p.status === "amber" ? "[box-shadow:0_0_3px_rgba(251,191,36,0.45)]" : ""
                }`} />
                <span className="font-mono text-[11px] uppercase font-medium text-fg">{p.code}</span>
                <span className="ml-auto font-mono text-[9px] text-fg-dim">{p.seen}</span>
              </div>
              <div className="mt-1 truncate font-mono text-[10px] text-fg-muted">{p.city.split(" · ")[0]}</div>
              <div className="font-mono text-[9px] text-fg-dim">probe.{p.code}.unkey.net</div>
              <div className="font-mono text-[9px] text-fg-dim">{p.asn}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE TAIL
   ========================================================================= */

const TAIL: Array<{ ts: string; check: string; pop: string; type: CheckType; latency: string; code: string; status: "ok" | "fail" | "degraded" }> = [
  { ts: "10:42:18", check: "api.unkey.com", pop: "iad", type: "HTTPS", latency: "82ms", code: "200", status: "ok" },
  { ts: "10:42:18", check: "postgres-primary", pop: "iad", type: "TCP", latency: "12ms", code: "OK", status: "ok" },
  { ts: "10:42:17", check: "legacy.chronark.dev cert", pop: "fra", type: "TLS", latency: "—", code: "TLS_EXPIRED", status: "fail" },
  { ts: "10:42:17", check: "ai-inference.internal", pop: "fra", type: "gRPC", latency: "184ms", code: "SERVING", status: "degraded" },
  { ts: "10:42:16", check: "redis-primary", pop: "lhr", type: "TCP", latency: "4ms", code: "PONG", status: "ok" },
  { ts: "10:42:16", check: "billing-api.unkey.com", pop: "lhr", type: "HTTPS", latency: "118ms", code: "200", status: "ok" },
  { ts: "10:42:15", check: "unkey.com / @ resolver", pop: "sin", type: "DNS", latency: "18ms", code: "NOERROR", status: "ok" },
  { ts: "10:42:15", check: "/v1/keys.verify · body match", pop: "sin", type: "HTTP", latency: "14ms", code: "200", status: "ok" },
  { ts: "10:42:14", check: "legacy.chronark.dev cert", pop: "iad", type: "TLS", latency: "—", code: "TLS_EXPIRED", status: "fail" },
  { ts: "10:42:14", check: "gateway.internal", pop: "iad", type: "gRPC", latency: "8ms", code: "SERVING", status: "ok" },
  { ts: "10:42:13", check: "iad-bastion ping", pop: "ord", type: "ICMP", latency: "8ms", code: "REPLY", status: "ok" },
  { ts: "10:42:13", check: "status.unkey.com", pop: "syd", type: "HTTPS", latency: "142ms", code: "200", status: "ok" },
];

function LiveTail() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live tail</strong>
          <span className="text-fg-dim"> · 12 most-recent executions across all checks</span>
        </span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">tail follow ON</span>
      </div>
      <div className="grid grid-cols-[68px_60px_1fr_42px_72px_70px_44px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>type</span>
        <span>check</span>
        <span>pop</span>
        <span className="text-right">latency</span>
        <span className="text-right">code</span>
        <span className="text-right">res</span>
      </div>
      <div>
        {TAIL.map((t, i) => {
          const tone = t.status === "ok" ? "green" : t.status === "fail" ? "red" : "amber";
          return (
            <div
              key={i}
              className={`grid grid-cols-[68px_60px_1fr_42px_72px_70px_44px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${
                i === 0 ? "animate-pulse" : ""
              } ${t.status === "fail" ? "bg-red/[0.03]" : ""}`}
            >
              <span className="text-fg-dim mono-num">{t.ts}</span>
              <span><TypeBadge type={t.type} /></span>
              <span className="truncate text-fg-muted">{t.check}</span>
              <span className="font-mono text-[10px] uppercase text-fg-muted">{t.pop}</span>
              <span className={`mono-num text-right ${t.status === "fail" ? "text-red" : t.status === "degraded" ? "text-amber" : "text-fg"}`}>
                {t.latency}
              </span>
              <span className={`mono-num text-right ${
                t.code.includes("ERR") || t.code.includes("EXPIRED") ? "text-red" :
                t.code === "200" || t.code === "OK" || t.code === "PONG" || t.code === "NOERROR" || t.code === "REPLY" || t.code === "SERVING" ? "text-fg-muted" :
                "text-fg-muted"
              }`}>
                {t.code}
              </span>
              <span className={`text-right text-${tone}`}>
                {t.status === "ok" ? "✓" : t.status === "fail" ? "✕" : "~"}
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>
          82.4k executions · last hour ·{" "}
          <strong className="text-red">128 failed</strong> ·{" "}
          <strong className="text-amber">412 degraded</strong>
        </span>
        <button className="text-fg-muted hover:text-fg">pause tail</button>
      </div>
    </div>
  );
}

/* =========================================================================
   ALERT BINDING
   ========================================================================= */

function AlertBinding() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Alert binding</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">applies to all 47 checks · per-check overrides allowed</div>
        </div>
        <Link to="/app/alert-rules" className="text-[11px] text-fg-muted hover:text-fg">All rules →</Link>
      </div>
      <div className="space-y-3 px-4 py-3">
        <div className="rounded-md border border-line bg-surface-2/40 p-3">
          <div className="flex items-center gap-2">
            <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">when</span>
            <span className="font-mono text-[12px] text-fg">failing &gt; 3 consecutive attempts</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">then</span>
            <Link to="/app/oncall" className="font-mono text-[12px] text-fg hover:underline decoration-dotted">page /app/oncall</Link>
            <span className="font-mono text-[10px] text-fg-dim">+</span>
            <Link to="/app/incidents" className="font-mono text-[12px] text-fg hover:underline decoration-dotted">open incident in /app/incidents</Link>
          </div>
        </div>
        <div className="rounded-md border border-line bg-surface-2/40 p-3">
          <div className="flex items-center gap-2">
            <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">when</span>
            <span className="font-mono text-[12px] text-fg">customer-impacting label = true</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">then</span>
            <span className="font-mono text-[12px] text-fg">auto-create incident · severity P1 · auto-attach to status page</span>
          </div>
        </div>
        <div className="rounded-md border border-line bg-surface-2/40 p-3">
          <div className="flex items-center gap-2">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">when</span>
            <span className="font-mono text-[12px] text-fg">degraded &gt; 5min · single PoP</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">then</span>
            <span className="font-mono text-[12px] text-fg">post to slack #oncall · no page</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-line pt-3">
          <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">paged · 24h</div>
            <div className="mono-num mt-1 text-[15px] text-amber">3</div>
          </div>
          <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">incidents · 7d</div>
            <div className="mono-num mt-1 text-[15px] text-fg">5</div>
          </div>
          <div className="rounded-md border border-line bg-surface-2/40 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">MTTR · 30d</div>
            <div className="mono-num mt-1 text-[15px] text-fg">8m 14s</div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5">
        <Link to="/app/alert-rules" className="font-mono text-[11px] text-fg-muted hover:text-fg">edit binding rules →</Link>
        <Link to="/app/incidents" className="font-mono text-[11px] text-fg-muted hover:text-fg">incidents triggered by health checks →</Link>
      </div>
    </div>
  );
}
