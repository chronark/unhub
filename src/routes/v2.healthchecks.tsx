import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/healthchecks")({
  component: HealthChecksPage,
});

function HealthChecksPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <HeroIncident />
      <Stats />
      <ChecksSection />
      <ProbeSection />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <LiveTailSection />
        <AlertSection />
      </div>
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/network" className="hover:text-fg">Network</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Health checks</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Health checks</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Continuous probes from 18 PoPs, deeper than{" "}
            <Link to="/v2/synthetics" className="text-fg underline decoration-dotted underline-offset-4 hover:text-fg">
              synthetics
            </Link>{" "}
            — TCP, TLS, DNS, gRPC, HTTP and custom scripts.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/v2/load-balancers"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Load balancers
          </Link>
          <Link
            to="/v2/alerts"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Alerts
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            New check
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO INCIDENT — the single most important insight
   ========================================================================= */

function HeroIncident() {
  return (
    <section>
      <Eyebrow>Active incident</Eyebrow>
      <div className="mt-3 overflow-hidden rounded-xl border border-red/40 bg-red/[0.04]">
        <div className="grid grid-cols-1 gap-8 p-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-red" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-red">Failing · 8 of 8 PoPs</span>
            </div>
            <h2 className="mt-3 text-[28px] font-semibold leading-tight tracking-tight text-fg">
              <span className="font-mono text-fg">legacy.chronark.dev</span> TLS certificate expired
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              Handshake failing on every probe since 2h 14m ago. Subject{" "}
              <span className="font-mono text-fg">CN=legacy.chronark.dev</span>, issuer Let&apos;s Encrypt R3,
              NotAfter <span className="font-mono text-fg">2026-04-29 00:00:00 UTC</span>.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <button className="rounded-md border border-red/50 bg-red/[0.10] px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/15">
                Acknowledge
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
                Renew certificate
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">
                Suppress 1h
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 self-start border-l border-red/20 pl-8">
            <HeroFact label="Since" value="2h 14m" tone="red" />
            <HeroFact label="PoPs failing" value="8/8" tone="red" />
            <HeroFact label="Incident" value="INC-2418" tone="amber" />
            <HeroFact label="Reroute" value="~84 r/s" tone="amber" />
          </div>
        </div>

        <div className="border-t border-red/20 bg-red/[0.02] px-8 py-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[12px]">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Bound to</span>
            <Link to="/v2/load-balancers" className="text-fg-muted underline decoration-dotted underline-offset-4 hover:text-fg">
              lb-archive-readers
            </Link>
            <Link to="/v2/dns" className="text-fg-muted underline decoration-dotted underline-offset-4 hover:text-fg">
              legacy.chronark.dev (A pool)
            </Link>
            <Link to="/v2/dns" className="text-fg-muted underline decoration-dotted underline-offset-4 hover:text-fg">
              dns-health-pool-archive
            </Link>
            <span className="ml-auto text-fg-dim">DNS A pool serving fallback · 1 LB pool drained</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroFact({ label, value, tone }: { label: string; value: string; tone: "red" | "amber" | "fg" }) {
  const cls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tight ${cls}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   STATS — three large stats
   ========================================================================= */

function Stats() {
  return (
    <section>
      <Eyebrow>Fleet at a glance</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <StatCard
          label="Checks"
          value="47"
          sub="HTTPS 18 · TCP 12 · DNS 6 · gRPC 4 · TLS 4 · ICMP 2 · custom 1"
        />
        <StatCard
          label="Success rate · 24h"
          value="99.94"
          unit="%"
          sub="47 failed events of 82.4k executions"
          tone="green"
        />
        <StatCard
          label="Avg p99 duration"
          value="84"
          unit="ms"
          sub="across all 18 probe locations"
        />
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  unit,
  sub,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  tone?: "green" | "red" | "amber";
}) {
  const cls = tone === "green" ? "text-green" : tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter ${cls}`}>
        {value}
        {unit && <span className="ml-1 text-[18px] font-normal text-fg-muted tracking-tight">{unit}</span>}
      </div>
      <div className="mt-3 text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   CHECKS SECTION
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
  bindings: Array<{ kind: "lb" | "dns" | "pool"; id: string; to: "/v2/load-balancers" | "/v2/dns" }>;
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
        { kind: "lb", id: "lb-archive-readers", to: "/v2/load-balancers" },
        { kind: "dns", id: "legacy.chronark.dev (A pool)", to: "/v2/dns" },
        { kind: "pool", id: "dns-health-pool-archive", to: "/v2/dns" },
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

function ChecksSection() {
  return (
    <section>
      <div className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Checks</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">All probes</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            {CHECKS.length} of 47 shown · click a failing row for deep diagnosis
          </p>
        </div>
        <FilterBar />
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[16px_64px_1fr_120px_72px_72px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span />
          <span>Type</span>
          <span>Name · target</span>
          <span>Uptime · 7d</span>
          <span className="text-right">p99</span>
          <span className="text-right">Last fail</span>
        </div>
        <div>
          {CHECKS.map((c) => (
            <CheckRow key={c.id} check={c} expanded={c.id === "hc-legacy-tls"} />
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-6 py-3 text-[12px] text-fg-muted">
          <span>
            Showing {CHECKS.length} of <strong className="text-fg mono-num">47</strong> · 32 hidden
          </span>
          <button className="font-mono text-[11px] text-fg-dim hover:text-fg">load all</button>
        </div>
      </div>
    </section>
  );
}

function FilterBar() {
  const types = ["All", "HTTPS", "TCP", "DNS", "TLS", "gRPC"];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {types.map((t, i) => (
        <button
          key={t}
          className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
            i === 0
              ? "border border-line-strong bg-surface-2 text-fg"
              : "border border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          {t}
        </button>
      ))}
      <span className="mx-1 h-4 w-px bg-line" />
      <input
        type="search"
        placeholder="Search checks…"
        className="w-[220px] rounded-md border border-line-strong bg-surface px-3 py-1 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none focus:ring-1 focus:ring-fg/30"
      />
    </div>
  );
}

function CheckRow({ check, expanded }: { check: Check; expanded: boolean }) {
  const tone = check.status === "passing" ? "green" : check.status === "failing" ? "red" : "amber";
  const toneText = check.status === "passing" ? "text-fg" : check.status === "failing" ? "text-red" : "text-amber";
  return (
    <div className="border-t border-line first:border-t-0">
      <div
        className={`grid grid-cols-[16px_64px_1fr_120px_72px_72px] items-center gap-4 px-6 py-4 hover:bg-surface-2 ${
          check.status === "failing" ? "bg-red/[0.03]" : ""
        }`}
      >
        <span
          className={`size-2 rounded-full bg-${tone} ${
            check.status === "failing"
              ? "[box-shadow:0_0_6px_rgba(248,113,113,0.55)]"
              : check.status === "degraded"
              ? "[box-shadow:0_0_5px_rgba(251,191,36,0.45)]"
              : ""
          }`}
        />
        <TypeBadge type={check.type} />
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[14px]">
            <span className={`truncate font-medium ${toneText}`}>{check.name}</span>
            <span className="font-mono text-[11px] text-fg-dim">{check.id}</span>
          </div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">
            {check.target} · {check.method} · every {check.interval} · {check.locations} PoPs
          </div>
        </div>
        <div className="flex items-center gap-2">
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
          <span className={`mono-num text-[11px] ${
            check.uptime < 95 ? "text-red" : check.uptime < 99 ? "text-amber" : "text-fg-muted"
          }`}>
            {check.uptime.toFixed(2)}
          </span>
        </div>
        <span className={`mono-num text-right text-[13px] ${toneText}`}>{check.p99}</span>
        <span className={`mono-num text-right text-[11px] ${check.lastFail === "now" ? "text-red" : "text-fg-dim"}`}>
          {check.lastFail}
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
    <span className={`inline-block rounded-md border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${t.cls}`}>
      {t.label}
    </span>
  );
}

function CheckDetail({ check }: { check: Check }) {
  if (!check.detail) return null;
  const d = check.detail;
  return (
    <div className="border-t border-line bg-canvas/40 px-6 py-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
        <PerLocationGrid pops={d.perPop} />
        <RecentAttempts attempts={d.attempts} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BoundEntities bindings={d.bindings} />
        <PageOnCall />
      </div>
    </div>
  );
}

function PerLocationGrid({ pops }: { pops: FailingDetail["perPop"] }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <Eyebrow>Per-location · 8 PoPs</Eyebrow>
        <span className="font-mono text-[11px] text-red">8/8 failing</span>
      </div>
      <div className="grid grid-cols-2 gap-2 rounded-md border border-line bg-surface p-3">
        {pops.map((p) => (
          <div key={p.code} className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.55)]" />
              <span className="font-mono text-[12px] uppercase text-fg">{p.code}</span>
              <span className="ml-auto truncate font-mono text-[10px] text-fg-dim">{p.city}</span>
            </div>
            <div className="mt-2 font-mono text-[10px] text-red">{p.lastResult.split(" · ")[0]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function RecentAttempts({ attempts }: { attempts: FailingDetail["attempts"] }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <Eyebrow>Recent attempts · 24</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">tail follow ON</span>
      </div>
      <div className="overflow-hidden rounded-md border border-line bg-surface">
        <div className="grid grid-cols-[68px_36px_92px_50px_1fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>PoP</span>
          <span>Code</span>
          <span className="text-right">Lat</span>
          <span>Error</span>
        </div>
        <div className="max-h-[360px] overflow-y-auto">
          {attempts.map((a, i) => {
            const failing = a.code !== "200";
            return (
              <div
                key={i}
                className={`grid grid-cols-[68px_36px_92px_50px_1fr] items-baseline gap-3 border-t border-line px-4 py-2 text-[11px] first:border-t-0 ${
                  i === 0 ? "animate-pulse" : ""
                }`}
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
    </div>
  );
}

function BoundEntities({ bindings }: { bindings: FailingDetail["bindings"] }) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <Eyebrow>Bound to</Eyebrow>
        <span className="font-mono text-[11px] text-amber">{bindings.length} consumers</span>
      </div>
      <div className="space-y-2 rounded-md border border-line bg-surface p-3">
        {bindings.map((b, i) => (
          <Link
            key={i}
            to={b.to}
            className="flex items-center justify-between rounded-md border border-line bg-surface-2/40 px-4 py-3 hover:border-line-strong hover:bg-surface-2"
          >
            <div className="flex items-center gap-3">
              <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                {b.kind}
              </span>
              <span className="font-mono text-[12px] text-fg">{b.id}</span>
            </div>
            <span className="font-mono text-[11px] text-fg-dim">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function PageOnCall() {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <Eyebrow>Trigger when failing</Eyebrow>
        <span className="font-mono text-[11px] text-red">tripped</span>
      </div>
      <div className="space-y-2 rounded-md border border-line bg-surface p-3">
        <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2/40 px-4 py-3 font-mono text-[12px]">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted">if</span>
          <span className="text-fg">failing for 3 consecutive checks</span>
        </div>
        <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2/40 px-4 py-3 font-mono text-[12px]">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted">then</span>
          <Link to="/v2/oncall" className="text-fg hover:underline decoration-dotted">page on-call rotation</Link>
        </div>
        <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2/40 px-4 py-3 font-mono text-[12px]">
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted">then</span>
          <Link to="/v2/incidents" className="text-fg hover:underline decoration-dotted">open incident · auto-link related</Link>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Paged</div>
          <div className="mono-num mt-1 text-[14px] text-red">2h 13m</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Incident</div>
          <div className="mono-num mt-1 text-[14px] text-amber">INC-2418</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Acked</div>
          <div className="mono-num mt-1 text-[14px] text-fg-muted">no</div>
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

function ProbeSection() {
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
    <section>
      <div className="flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Probe network</Eyebrow>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">18 PoPs across 4 continents</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Check execution distributed globally · per-PoP health rolled up below.
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green" />healthy</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-amber" />degraded</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" />unreachable</span>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="bg-surface-2 p-6">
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
              <div key={p.code} className="bg-surface px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <span className={`size-1.5 rounded-full bg-${tone} ${
                    p.status === "red" ? "[box-shadow:0_0_4px_rgba(248,113,113,0.55)]" :
                    p.status === "amber" ? "[box-shadow:0_0_3px_rgba(251,191,36,0.45)]" : ""
                  }`} />
                  <span className="font-mono text-[12px] uppercase font-medium text-fg">{p.code}</span>
                  <span className="ml-auto font-mono text-[10px] text-fg-dim">{p.seen}</span>
                </div>
                <div className="mt-1.5 truncate text-[11px] text-fg-muted">{p.city.split(" · ")[0]}</div>
                <div className="font-mono text-[10px] text-fg-dim">{p.asn}</div>
              </div>
            );
          })}
        </div>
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

function LiveTailSection() {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Live tail</Eyebrow>
          <h2 className="mt-2 text-[18px] font-semibold tracking-tight">Recent executions</h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="text-cyan">tail follow ON</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[72px_60px_1fr_56px_64px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>Type</span>
          <span>Check</span>
          <span>PoP</span>
          <span className="text-right">Latency</span>
        </div>
        <div>
          {TAIL.map((t, i) => (
            <div
              key={i}
              className={`grid grid-cols-[72px_60px_1fr_56px_64px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2 ${
                i === 0 ? "animate-pulse" : ""
              } ${t.status === "fail" ? "bg-red/[0.03]" : ""}`}
            >
              <span className="font-mono text-fg-dim mono-num">{t.ts}</span>
              <TypeBadge type={t.type} />
              <span className="truncate text-fg">{t.check}</span>
              <span className="font-mono text-[11px] uppercase text-fg-muted">{t.pop}</span>
              <span className={`mono-num text-right ${t.status === "fail" ? "text-red" : t.status === "degraded" ? "text-amber" : "text-fg-muted"}`}>
                {t.latency}
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-[12px] text-fg-muted">
          <span>
            <span className="mono-num text-fg">82.4k</span> last hour ·{" "}
            <span className="text-red mono-num">128 failed</span> ·{" "}
            <span className="text-amber mono-num">412 degraded</span>
          </span>
          <button className="font-mono text-[11px] hover:text-fg">pause tail</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ALERT BINDING
   ========================================================================= */

function AlertSection() {
  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <Eyebrow>Alert binding</Eyebrow>
          <h2 className="mt-2 text-[18px] font-semibold tracking-tight">Routing rules</h2>
        </div>
        <Link to="/v2/alert-rules" className="font-mono text-[11px] text-fg-muted hover:text-fg">all rules →</Link>
      </div>

      <div className="space-y-6 rounded-xl border border-line bg-surface p-6">
        <div className="space-y-3">
          <Rule
            cond="failing > 3 consecutive attempts"
            actions={[
              { label: "page /app/oncall", to: "/v2/oncall" },
              { label: "open incident", to: "/v2/incidents" },
            ]}
          />
          <Rule
            cond="customer-impacting label = true"
            actions={[{ label: "auto-create incident · severity P1 · attach to status page" }]}
          />
          <Rule
            cond="degraded > 5min · single PoP"
            actions={[{ label: "post to slack #oncall · no page" }]}
          />
        </div>

        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
          <Stat label="Paged · 24h" value="3" tone="amber" />
          <Stat label="Incidents · 7d" value="5" />
          <Stat label="MTTR · 30d" value="8m 14s" />
        </div>
      </div>
    </section>
  );
}

function Rule({
  cond,
  actions,
}: {
  cond: string;
  actions: Array<{ label: string; to?: "/v2/oncall" | "/v2/incidents" }>;
}) {
  return (
    <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3.5">
      <div className="flex items-center gap-2 text-[13px]">
        <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">when</span>
        <span className="font-mono text-fg">{cond}</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px]">
        <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">then</span>
        {actions.map((a, i) => (
          <span key={i} className="font-mono text-fg">
            {a.to ? (
              <Link to={a.to} className="hover:underline decoration-dotted">{a.label}</Link>
            ) : (
              a.label
            )}
            {i < actions.length - 1 && <span className="ml-2 font-mono text-[11px] text-fg-dim">+</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "amber" }) {
  const cls = tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1.5 text-[18px] font-semibold tracking-tight ${cls}`}>{value}</div>
    </div>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">{children}</span>
  );
}
