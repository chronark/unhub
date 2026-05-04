import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/synthetics")({
  component: SyntheticsPage,
});

function SyntheticsPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Headline />
      <ProbeSection />
      <ChecksSection />
      <OperationsSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Synthetic monitoring
        </div>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tight">
          Synthetics
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          32 checks running from 12 probe locations, watching the surfaces
          customers depend on.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
          Schedule maintenance
        </button>
        <Link
          to="/v2/alerts"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2"
        >
          Alerts
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New check
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE INSIGHT + KEY STATS
   ========================================================================= */

function Headline() {
  return (
    <section className="space-y-8">
      <div className="rounded-2xl border border-red/30 bg-red/[0.04] p-6 lg:p-8">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-red">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-red" />
          </span>
          Most important right now
        </div>
        <h2 className="mt-4 text-[28px] font-semibold leading-[1.15] tracking-tight">
          <span className="text-red">legacy.chronark.dev</span> is failing from
          all 6 locations — TLS certificate expired 2 days ago.
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-fg-muted">
          On-call has been paged. A second check,{" "}
          <span className="text-fg">POST /v1/ratelimit/limit</span>, is degraded
          on bom1 with p99 at 412ms (target 100ms).
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link
            to="/v2/alert"
            className="rounded-md border border-red/40 bg-red/[0.08] px-3 py-1.5 text-[13px] font-semibold text-red hover:bg-red/15"
          >
            View incident
          </Link>
          <Link
            to="/v2/runbooks"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2"
          >
            Open runbook
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Uptime · last 30d"
          value="99.97"
          unit="%"
          tone="green"
          context="+0.04pp · within SLO"
        />
        <BigStat
          label="Failing now"
          value="2"
          tone="red"
          context="1 cert · 1 degraded"
        />
        <BigStat
          label="p99 check duration"
          value="1.42"
          unit="s"
          context="−84ms vs previous period"
        />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  context,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  context: string;
  tone?: "green" | "red";
}) {
  const valueClass =
    tone === "green" ? "text-green" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="bg-surface px-6 py-7">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        {label}
      </div>
      <div className="mt-4 flex items-baseline gap-2">
        <span
          className={`mono-num text-[36px] font-semibold leading-none tracking-tight ${valueClass}`}
        >
          {value}
        </span>
        {unit && (
          <span className="mono-num text-[16px] text-fg-muted">{unit}</span>
        )}
      </div>
      <div className="mono-num mt-3 text-[13px] text-fg-muted">{context}</div>
    </div>
  );
}

/* =========================================================================
   PROBE SECTION
   ========================================================================= */

const PROBES = [
  { code: "iad", city: "Ashburn · US", status: "ok" as const },
  { code: "lhr", city: "London · UK", status: "ok" as const },
  { code: "fra", city: "Frankfurt · DE", status: "ok" as const },
  { code: "cdg", city: "Paris · FR", status: "ok" as const },
  { code: "sin", city: "Singapore · SG", status: "ok" as const },
  { code: "nrt", city: "Tokyo · JP", status: "ok" as const },
  { code: "sfo", city: "San Francisco · US", status: "ok" as const },
  { code: "atl", city: "Atlanta · US", status: "ok" as const },
  { code: "dfw", city: "Dallas · US", status: "ok" as const },
  { code: "ord", city: "Chicago · US", status: "ok" as const },
  { code: "ams", city: "Amsterdam · NL", status: "fail" as const },
  { code: "syd", city: "Sydney · AU", status: "degraded" as const },
];

function ProbeSection() {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Probe network"
        title="Where checks run from"
        meta="12 cities · running every 1m / 5m / 15m"
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ProbeWorldGrid />
        <ProbePillList />
      </div>
    </section>
  );
}

function ProbeWorldGrid() {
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
  const probePositions: Array<{
    x: number;
    y: number;
    code: string;
    status: "ok" | "fail" | "degraded";
  }> = [
    { x: 5, y: 2, code: "iad", status: "ok" },
    { x: 4, y: 2, code: "ord", status: "ok" },
    { x: 3, y: 3, code: "dfw", status: "ok" },
    { x: 3, y: 2, code: "sfo", status: "ok" },
    { x: 9, y: 2, code: "lhr", status: "ok" },
    { x: 9, y: 3, code: "cdg", status: "ok" },
    { x: 10, y: 2, code: "fra", status: "ok" },
    { x: 9, y: 1, code: "ams", status: "fail" },
    { x: 13, y: 4, code: "sin", status: "ok" },
    { x: 15, y: 3, code: "nrt", status: "ok" },
    { x: 16, y: 6, code: "syd", status: "degraded" },
    { x: 4, y: 1, code: "atl", status: "ok" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <svg viewBox="0 0 360 180" className="w-full">
        {cells.map((c, i) => {
          const cls =
            c.level >= 4
              ? "fill-fg-muted"
              : c.level === 3
                ? "fill-fg-dim"
                : "fill-fg-dim/60";
          return (
            <circle
              key={i}
              cx={c.x * 20 + 8}
              cy={c.y * 20 + 8}
              r="1.6"
              className={cls}
            />
          );
        })}
        {probePositions.map((p, i) => {
          const color =
            p.status === "ok"
              ? "var(--color-green)"
              : p.status === "fail"
                ? "var(--color-red)"
                : "var(--color-amber)";
          return (
            <g key={i}>
              <circle
                cx={p.x * 20 + 8}
                cy={p.y * 20 + 8}
                r="6"
                fill={color}
                opacity="0.18"
              />
              <circle
                cx={p.x * 20 + 8}
                cy={p.y * 20 + 8}
                r="3"
                fill={color}
                opacity="0.45"
              />
              <circle
                cx={p.x * 20 + 8}
                cy={p.y * 20 + 8}
                r="1.4"
                fill={color}
              />
              <text
                x={p.x * 20 + 14}
                y={p.y * 20 + 11}
                className="font-mono fill-fg-muted"
                fontSize="7"
              >
                {p.code}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-5 flex items-center gap-5 font-mono text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-green" />
          passing
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-amber" />
          degraded
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-red" />
          failing
        </span>
      </div>
    </div>
  );
}

function ProbePillList() {
  return (
    <div className="grid grid-cols-2 content-start gap-2">
      {PROBES.map((p) => {
        const tone =
          p.status === "ok" ? "green" : p.status === "fail" ? "red" : "amber";
        return (
          <div
            key={p.code}
            className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2.5"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className={`size-1.5 rounded-full bg-${tone}`} />
              <span className="font-mono text-[12px] uppercase text-fg">
                {p.code}
              </span>
              <span className="truncate font-mono text-[11px] text-fg-dim">
                {p.city}
              </span>
            </div>
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                p.status === "ok"
                  ? "text-fg-muted"
                  : p.status === "fail"
                    ? "text-red"
                    : "text-amber"
              }`}
            >
              {p.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   CHECKS SECTION
   ========================================================================= */

type Check = {
  id: string;
  type: "uptime" | "api" | "browser" | "multi";
  name: string;
  target: string;
  locations: number;
  interval: string;
  status: "passing" | "failing" | "degraded";
  uptime: number;
  uptimeBars: number[];
  p99: string;
  spark: string;
  lastFail: string;
  owner: string;
  detail?: {
    reason: string;
    perLocation: Array<{
      code: string;
      p99: string;
      success: number;
      status: "ok" | "fail" | "degraded";
    }>;
    failures: Array<{ ts: string; loc: string; status: string; reason: string }>;
  };
};

const CHECKS: Check[] = [
  {
    id: "ck_api_unkey",
    type: "uptime",
    name: "api.unkey.com",
    target: "GET https://api.unkey.com/v1/health",
    locations: 12,
    interval: "1m",
    status: "passing",
    uptime: 100,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "82ms",
    spark: "M0,12 L10,11 L20,12 L30,10 L40,11 L50,10 L60,11 L70,9 L80,10",
    lastFail: "—",
    owner: "AC",
  },
  {
    id: "ck_app_unkey",
    type: "uptime",
    name: "app.unkey.com",
    target: "GET https://app.unkey.com/",
    locations: 12,
    interval: "1m",
    status: "passing",
    uptime: 99.99,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "612ms",
    spark: "M0,10 L10,11 L20,10 L30,12 L40,10 L50,9 L60,10 L70,8 L80,9",
    lastFail: "3d ago",
    owner: "JR",
  },
  {
    id: "ck_legacy_chronark",
    type: "uptime",
    name: "legacy.chronark.dev",
    target: "GET https://legacy.chronark.dev/api/ping",
    locations: 6,
    interval: "5m",
    status: "failing",
    uptime: 84.3,
    uptimeBars: [3, 3, 3, 3, 2, 1, 0],
    p99: "—",
    spark: "M0,8 L10,10 L20,9 L30,12 L40,18 L50,20 L60,22 L70,22 L80,22",
    lastFail: "now",
    owner: "AC",
    detail: {
      reason:
        "TLS handshake failed · certificate expired 2026-04-29 (2 days ago) · all locations red",
      perLocation: [
        { code: "iad", p99: "—", success: 0, status: "fail" },
        { code: "lhr", p99: "—", success: 0, status: "fail" },
        { code: "fra", p99: "—", success: 0, status: "fail" },
        { code: "sin", p99: "—", success: 0, status: "fail" },
        { code: "sfo", p99: "—", success: 0, status: "fail" },
        { code: "syd", p99: "—", success: 0, status: "fail" },
      ],
      failures: [
        { ts: "10:42:14", loc: "iad", status: "TLS_ERR", reason: "certificate expired 2026-04-29" },
        { ts: "10:41:14", loc: "fra", status: "TLS_ERR", reason: "certificate expired 2026-04-29" },
        { ts: "10:40:14", loc: "lhr", status: "TLS_ERR", reason: "certificate expired 2026-04-29" },
        { ts: "10:39:14", loc: "sin", status: "TLS_ERR", reason: "certificate expired 2026-04-29" },
        { ts: "10:38:14", loc: "sfo", status: "TLS_ERR", reason: "certificate expired 2026-04-29" },
      ],
    },
  },
  {
    id: "ck_signup",
    type: "multi",
    name: "Sign-up flow",
    target: "15 steps · email → verify → workspace → key issued",
    locations: 4,
    interval: "5m",
    status: "passing",
    uptime: 99.92,
    uptimeBars: [3, 3, 3, 3, 3, 3, 2],
    p99: "8.4s",
    spark: "M0,11 L10,10 L20,11 L30,9 L40,10 L50,11 L60,9 L70,10 L80,11",
    lastFail: "11h ago",
    owner: "OO",
  },
  {
    id: "ck_issue_verify",
    type: "multi",
    name: "Issue + verify key flow",
    target: "8 steps · POST keys → GET keys.verify → roll → revoke",
    locations: 6,
    interval: "5m",
    status: "passing",
    uptime: 99.98,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "1.84s",
    spark: "M0,10 L10,11 L20,10 L30,11 L40,9 L50,10 L60,11 L70,10 L80,11",
    lastFail: "—",
    owner: "AC",
  },
  {
    id: "ck_login_browser",
    type: "browser",
    name: "Dashboard login flow",
    target: "Playwright · email + magic-link → dashboard render",
    locations: 3,
    interval: "5m",
    status: "passing",
    uptime: 99.84,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "4.21s",
    spark: "M0,11 L10,10 L20,11 L30,11 L40,10 L50,11 L60,10 L70,11 L80,10",
    lastFail: "1d ago",
    owner: "JR",
  },
  {
    id: "ck_onboarding",
    type: "browser",
    name: "Onboarding wizard",
    target: "Playwright · workspace → API → key → first-call",
    locations: 3,
    interval: "15m",
    status: "passing",
    uptime: 99.78,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "12.1s",
    spark: "M0,11 L10,10 L20,12 L30,10 L40,11 L50,10 L60,11 L70,10 L80,10",
    lastFail: "2d ago",
    owner: "OO",
  },
  {
    id: "ck_status",
    type: "uptime",
    name: "status.unkey.com",
    target: "GET https://status.unkey.com/",
    locations: 12,
    interval: "1m",
    status: "passing",
    uptime: 100,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "142ms",
    spark: "M0,12 L20,12 L40,11 L60,12 L80,11",
    lastFail: "—",
    owner: "FL",
  },
  {
    id: "ck_keys_verify",
    type: "api",
    name: "GET /v1/keys.verify",
    target: "POST api.unkey.com · realistic key · expect 200",
    locations: 12,
    interval: "1m",
    status: "passing",
    uptime: 99.99,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "11ms",
    spark: "M0,12 L10,11 L20,12 L30,11 L40,12 L50,11 L60,12 L70,11 L80,12",
    lastFail: "4h ago",
    owner: "AC",
  },
  {
    id: "ck_ratelimit",
    type: "api",
    name: "POST /v1/ratelimit/limit",
    target: "POST api.unkey.com · 1000/min identifier · expect ok",
    locations: 12,
    interval: "1m",
    status: "degraded",
    uptime: 98.4,
    uptimeBars: [3, 3, 3, 2, 2, 2, 2],
    p99: "184ms",
    spark: "M0,12 L10,12 L20,11 L30,14 L40,16 L50,15 L60,17 L70,14 L80,15",
    lastFail: "12m ago",
    owner: "OO",
    detail: {
      reason:
        "bom1 location elevated · p99 412ms (target 100ms) · all other locations passing",
      perLocation: [
        { code: "iad", p99: "11ms", success: 100, status: "ok" },
        { code: "lhr", p99: "14ms", success: 100, status: "ok" },
        { code: "fra", p99: "12ms", success: 100, status: "ok" },
        { code: "bom", p99: "412ms", success: 92, status: "degraded" },
        { code: "sin", p99: "22ms", success: 100, status: "ok" },
        { code: "sfo", p99: "11ms", success: 100, status: "ok" },
      ],
      failures: [
        { ts: "10:30:12", loc: "bom", status: "TIMEOUT", reason: "exceeded 5s SLA · 5142ms" },
        { ts: "10:14:12", loc: "bom", status: "TIMEOUT", reason: "exceeded 5s SLA · 5104ms" },
        { ts: "09:58:12", loc: "bom", status: "SLOW", reason: "p99 412ms · target 100ms" },
        { ts: "09:42:12", loc: "bom", status: "SLOW", reason: "p99 388ms · target 100ms" },
        { ts: "09:26:12", loc: "bom", status: "SLOW", reason: "p99 401ms · target 100ms" },
      ],
    },
  },
  {
    id: "ck_keys_post",
    type: "api",
    name: "POST /v1/keys",
    target: "POST api.unkey.com · expect 200 + key created",
    locations: 8,
    interval: "5m",
    status: "passing",
    uptime: 99.97,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "47ms",
    spark: "M0,12 L20,11 L40,12 L60,11 L80,12",
    lastFail: "1d ago",
    owner: "JR",
  },
  {
    id: "ck_billing_portal",
    type: "browser",
    name: "Billing portal · Stripe checkout",
    target: "Playwright · plan upgrade flow · sandbox card",
    locations: 2,
    interval: "15m",
    status: "passing",
    uptime: 99.71,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "6.42s",
    spark: "M0,11 L20,10 L40,11 L60,10 L80,11",
    lastFail: "8h ago",
    owner: "FL",
  },
  {
    id: "ck_dns",
    type: "uptime",
    name: "DNS · *.unkey.com",
    target: "DNS resolve · expect A record · all 8 nameservers",
    locations: 8,
    interval: "1m",
    status: "passing",
    uptime: 100,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "18ms",
    spark: "M0,12 L20,12 L40,12 L60,12 L80,12",
    lastFail: "—",
    owner: "AC",
  },
  {
    id: "ck_docs",
    type: "uptime",
    name: "docs.unkey.com",
    target: "GET https://docs.unkey.com/",
    locations: 6,
    interval: "5m",
    status: "passing",
    uptime: 99.96,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "212ms",
    spark: "M0,11 L20,11 L40,12 L60,11 L80,11",
    lastFail: "5d ago",
    owner: "OO",
  },
  {
    id: "ck_webhook",
    type: "api",
    name: "Webhook delivery probe",
    target: "POST self-hosted endpoint · expect 200 in < 5s",
    locations: 4,
    interval: "5m",
    status: "passing",
    uptime: 99.84,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "412ms",
    spark: "M0,11 L20,12 L40,11 L60,12 L80,11",
    lastFail: "2h ago",
    owner: "JR",
  },
  {
    id: "ck_oauth",
    type: "multi",
    name: "OAuth flow · GitHub install",
    target: "5 steps · authorize → callback → workspace bind",
    locations: 3,
    interval: "15m",
    status: "passing",
    uptime: 99.61,
    uptimeBars: [3, 3, 3, 3, 3, 3, 3],
    p99: "3.1s",
    spark: "M0,11 L20,11 L40,12 L60,11 L80,11",
    lastFail: "6h ago",
    owner: "FL",
  },
];

function ChecksSection() {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Checks"
        title={`${CHECKS.length} configured checks`}
        meta="Sorted by status · click a row for per-location detail"
      />
      <FilterBar />
      <ChecksTable />
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-1.5">
        {["All", "Uptime", "API", "Browser", "Multi-step"].map((t, i) => (
          <button
            key={t}
            className={`rounded-md px-3 py-1.5 text-[13px] ${
              i === 0
                ? "border border-line-strong bg-surface-2 text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
        <span className="mx-2 h-4 w-px bg-line" />
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
          status: any
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
          location: all 12
        </button>
      </div>
      <input
        type="search"
        placeholder="Search checks…"
        className="w-[240px] rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg placeholder:text-fg-dim focus:outline-none focus:ring-1 focus:ring-fg/30"
      />
    </div>
  );
}

function ChecksTable() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[28px_64px_1fr_140px_88px_80px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">
        <span />
        <span>Type</span>
        <span>Check</span>
        <span>Uptime · 7d</span>
        <span className="text-right">p99</span>
        <span className="text-right">Last fail</span>
      </div>
      <div>
        {CHECKS.map((c) => (
          <CheckRow
            key={c.id}
            check={c}
            expanded={c.id === "ck_legacy_chronark" || c.id === "ck_ratelimit"}
          />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[13px] text-fg-muted">
        <span>
          Showing {CHECKS.length} of <span className="text-fg">32</span> checks
        </span>
        <span className="font-mono text-[11px] text-fg-dim">
          scroll to load more
        </span>
      </div>
    </div>
  );
}

function CheckRow({ check, expanded }: { check: Check; expanded: boolean }) {
  const tone =
    check.status === "passing"
      ? "green"
      : check.status === "failing"
        ? "red"
        : "amber";
  const toneClass =
    check.status === "passing"
      ? "text-fg-muted"
      : check.status === "failing"
        ? "text-red"
        : "text-amber";
  return (
    <div className="border-t border-line first:border-t-0">
      <div
        className={`grid grid-cols-[28px_64px_1fr_140px_88px_80px] items-center gap-4 px-6 py-4 hover:bg-surface-2 ${
          check.status === "failing" ? "bg-red/[0.03]" : ""
        }`}
      >
        <span className="flex items-center">
          <span
            className={`size-2 rounded-full bg-${tone} ${
              check.status === "failing"
                ? "[box-shadow:0_0_8px_rgba(248,113,113,0.55)]"
                : check.status === "degraded"
                  ? "[box-shadow:0_0_6px_rgba(251,191,36,0.45)]"
                  : ""
            }`}
          />
        </span>
        <TypeBadge type={check.type} />
        <div className="min-w-0">
          <div className="text-[14px] font-medium text-fg">{check.name}</div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">
            {check.target} · {check.locations} locations · every{" "}
            {check.interval}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-3.5 flex-1 items-end gap-px">
            {check.uptimeBars.map((lvl, i) => (
              <span
                key={i}
                className={`flex-1 rounded-[1px] ${
                  lvl === 0
                    ? "bg-red"
                    : lvl === 1
                      ? "bg-amber"
                      : lvl === 2
                        ? "bg-amber/60"
                        : "bg-green/60"
                }`}
                style={{ height: `${30 + lvl * 22}%` }}
              />
            ))}
          </span>
          <span
            className={`mono-num text-[12px] ${
              check.uptime < 95
                ? "text-red"
                : check.uptime < 99
                  ? "text-amber"
                  : "text-fg-muted"
            }`}
          >
            {check.uptime.toFixed(2)}
          </span>
        </div>
        <span className={`mono-num text-right text-[13px] ${toneClass}`}>
          {check.p99}
        </span>
        <span
          className={`mono-num text-right text-[12px] ${
            check.lastFail === "now" ? "text-red" : "text-fg-dim"
          }`}
        >
          {check.lastFail}
        </span>
      </div>
      {expanded && check.detail && <CheckDetail detail={check.detail} />}
    </div>
  );
}

function TypeBadge({ type }: { type: Check["type"] }) {
  const map = {
    uptime: { label: "uptime", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    api: { label: "api", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan" },
    browser: { label: "browser", cls: "border-purple/30 bg-purple/[0.05] text-purple" },
    multi: { label: "multi", cls: "border-blue/30 bg-blue/[0.05] text-blue" },
  } as const;
  const t = map[type];
  return (
    <span
      className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${t.cls}`}
    >
      {t.label}
    </span>
  );
}

function CheckDetail({ detail }: { detail: NonNullable<Check["detail"]> }) {
  return (
    <div className="border-t border-line bg-canvas/40 px-6 py-6">
      <div className="mb-5 rounded-lg border border-amber/30 bg-amber/[0.04] px-4 py-3">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber/80">
          Root cause
        </div>
        <div className="mt-1.5 text-[14px] text-fg">{detail.reason}</div>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <PerLocationTable rows={detail.perLocation} />
        <UptimeTimeline />
        <RecentFailures rows={detail.failures} />
      </div>
    </div>
  );
}

function PerLocationTable({
  rows,
}: {
  rows: Array<{
    code: string;
    p99: string;
    success: number;
    status: "ok" | "fail" | "degraded";
  }>;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        Per location · last 1h
      </div>
      {rows.map((r, i) => {
        const tone =
          r.status === "ok" ? "green" : r.status === "fail" ? "red" : "amber";
        return (
          <div
            key={r.code}
            className={`grid grid-cols-[44px_1fr_64px_56px] items-center gap-3 py-2.5 text-[13px] ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="font-mono text-[12px] uppercase text-fg">
              {r.code}
            </span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full bg-${tone}`}
                style={{ width: `${r.success}%` }}
              />
            </span>
            <span
              className={`mono-num text-right ${
                r.status === "fail"
                  ? "text-red"
                  : r.status === "degraded"
                    ? "text-amber"
                    : "text-fg-muted"
              }`}
            >
              {r.p99}
            </span>
            <span
              className={`mono-num text-right ${
                r.status === "fail"
                  ? "text-red"
                  : r.status === "degraded"
                    ? "text-amber"
                    : "text-fg-muted"
              }`}
            >
              {r.success}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

function UptimeTimeline() {
  const cells = Array.from({ length: 24 }, (_, i) => {
    if (i >= 20) return "fail" as const;
    if (i >= 16) return "degraded" as const;
    return "ok" as const;
  });
  const cls = (c: (typeof cells)[number]) =>
    c === "fail"
      ? "bg-red/70"
      : c === "degraded"
        ? "bg-amber/70"
        : "bg-green/40";
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Last 24h · hourly
        </span>
        <span className="mono-num text-[13px] text-fg">86.2%</span>
      </div>
      <div
        className="grid gap-0.5"
        style={{ gridTemplateColumns: "repeat(24, 1fr)" }}
      >
        {cells.map((c, i) => (
          <div key={i} className={`h-8 rounded-[2px] ${cls(c)}`} />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>−24h</span>
        <span>−12h</span>
        <span>now</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
        <Tile lbl="MTTR" val="—" />
        <Tile lbl="incidents" val="1" tone="red" />
        <Tile lbl="probes" val="6" />
      </div>
    </div>
  );
}

function Tile({
  lbl,
  val,
  tone,
}: {
  lbl: string;
  val: string;
  tone?: "red" | "amber" | "green";
}) {
  const cls =
    tone === "red"
      ? "text-red"
      : tone === "amber"
        ? "text-amber"
        : tone === "green"
          ? "text-green"
          : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-fg-muted">
        {lbl}
      </div>
      <div className={`mono-num mt-1 text-[16px] font-semibold ${cls}`}>
        {val}
      </div>
    </div>
  );
}

function RecentFailures({
  rows,
}: {
  rows: Array<{ ts: string; loc: string; status: string; reason: string }>;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
        Last 5 failures
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className={`py-2.5 ${i > 0 ? "border-t border-line" : ""}`}
        >
          <div className="flex items-baseline gap-3 font-mono text-[11px]">
            <span className="mono-num text-fg-dim">{r.ts}</span>
            <span className="uppercase text-fg-muted">{r.loc}</span>
            <span className="text-red">{r.status}</span>
          </div>
          <div className="mt-1 text-[13px] text-fg-muted">{r.reason}</div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   OPERATIONS · LIVE TICKER + ALERTS
   ========================================================================= */

const TICKER: Array<{
  ts: string;
  check: string;
  loc: string;
  latency: string;
  code: string;
  status: "ok" | "fail" | "degraded";
}> = [
  { ts: "10:42:18", check: "GET /v1/keys.verify", loc: "iad", latency: "11ms", code: "200", status: "ok" },
  { ts: "10:42:18", check: "api.unkey.com", loc: "lhr", latency: "82ms", code: "200", status: "ok" },
  { ts: "10:42:17", check: "legacy.chronark.dev", loc: "fra", latency: "—", code: "TLS_ERR", status: "fail" },
  { ts: "10:42:16", check: "POST /v1/ratelimit/limit", loc: "bom", latency: "412ms", code: "200", status: "degraded" },
  { ts: "10:42:15", check: "status.unkey.com", loc: "syd", latency: "142ms", code: "200", status: "ok" },
  { ts: "10:42:14", check: "app.unkey.com", loc: "iad", latency: "612ms", code: "200", status: "ok" },
  { ts: "10:42:13", check: "GET /v1/keys.verify", loc: "lhr", latency: "14ms", code: "200", status: "ok" },
  { ts: "10:42:12", check: "Issue + verify key flow", loc: "sfo", latency: "1.84s", code: "200", status: "ok" },
  { ts: "10:42:11", check: "DNS · *.unkey.com", loc: "ord", latency: "18ms", code: "ok", status: "ok" },
  { ts: "10:42:10", check: "legacy.chronark.dev", loc: "iad", latency: "—", code: "TLS_ERR", status: "fail" },
  { ts: "10:42:09", check: "POST /v1/keys", loc: "fra", latency: "47ms", code: "200", status: "ok" },
  { ts: "10:42:08", check: "Dashboard login flow", loc: "lhr", latency: "4.21s", code: "200", status: "ok" },
];

function OperationsSection() {
  return (
    <section className="space-y-6">
      <SectionHeader
        eyebrow="Operations"
        title="Live activity"
        meta="14.2k executions in the last hour"
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <LiveTicker />
        <ActiveAlerts />
      </div>
    </section>
  );
}

function LiveTicker() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-6 py-4">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <h3 className="text-[14px] font-medium">Live ticker</h3>
        <span className="font-mono text-[11px] text-fg-dim">
          last 12 executions
        </span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">
          tail follow ON
        </span>
      </div>
      <div>
        {TICKER.map((t, i) => {
          const tone =
            t.status === "ok"
              ? "green"
              : t.status === "fail"
                ? "red"
                : "amber";
          return (
            <div
              key={i}
              className={`grid grid-cols-[80px_1fr_56px_80px_70px] items-center gap-4 border-t border-line px-6 py-3 first:border-t-0 hover:bg-surface-2 ${
                i === 0 ? "animate-pulse" : ""
              }`}
            >
              <span className="mono-num font-mono text-[11px] text-fg-dim">
                {t.ts}
              </span>
              <span className="truncate text-[13px] text-fg-muted">
                {t.check}
              </span>
              <span className="font-mono text-[11px] uppercase text-fg-muted">
                {t.loc}
              </span>
              <span
                className={`mono-num text-right text-[12px] ${
                  t.status === "fail"
                    ? "text-red"
                    : t.status === "degraded"
                      ? "text-amber"
                      : "text-fg"
                }`}
              >
                {t.latency}
              </span>
              <span
                className={`mono-num text-right font-mono text-[11px] text-${tone}`}
              >
                {t.code}
              </span>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line px-6 py-3 text-[13px] text-fg-muted">
        <span className="text-red">42 failed</span>
        <span className="mx-2 text-fg-dim">·</span>
        <span className="text-amber">128 degraded</span>
        <span className="mx-2 text-fg-dim">·</span>
        <span>last hour</span>
      </div>
    </div>
  );
}

function ActiveAlerts() {
  const alerts = [
    {
      id: "A-2418",
      check: "legacy.chronark.dev",
      reason: "TLS handshake failure · cert expired 2026-04-29",
      since: "47m",
      severity: "red" as const,
      pages: "PagerDuty · oncall-platform",
      locs: 6,
    },
    {
      id: "A-2419",
      check: "POST /v1/ratelimit/limit",
      reason: "p99 elevated on bom1 · 412ms (target 100ms)",
      since: "12m",
      severity: "amber" as const,
      pages: "Slack · #oncall",
      locs: 1,
    },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h3 className="text-[14px] font-medium">Active alerts</h3>
        <Link
          to="/v2/alerts"
          className="text-[13px] text-fg-muted hover:text-fg"
        >
          All alerts
        </Link>
      </div>
      {alerts.map((a, i) => (
        <div
          key={a.id}
          className={`px-6 py-5 ${i > 0 ? "border-t border-line" : ""}`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`mt-1.5 size-2 rounded-full bg-${a.severity} ${
                a.severity === "red"
                  ? "[box-shadow:0_0_8px_rgba(248,113,113,0.55)]"
                  : "[box-shadow:0_0_6px_rgba(251,191,36,0.45)]"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[15px] font-medium text-fg">
                  {a.check}
                </span>
                <span className="font-mono text-[11px] text-fg-dim">
                  {a.id}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] text-fg-muted">{a.reason}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-fg-dim">
                <span>
                  firing{" "}
                  <span className={`text-${a.severity}`}>{a.since}</span>
                </span>
                <span>{a.pages}</span>
                <span>
                  {a.locs} location{a.locs === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/v2/alert"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              View incident
            </Link>
            <Link
              to="/v2/runbooks"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              Runbook
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Snooze 30m
            </button>
            <button
              className={`ml-auto rounded-md border px-3 py-1.5 text-[13px] font-semibold ${
                a.severity === "red"
                  ? "border-red/40 bg-red/[0.08] text-red hover:bg-red/15"
                  : "border-amber/40 bg-amber/[0.08] text-amber hover:bg-amber/15"
              }`}
            >
              Acknowledge
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          {eyebrow}
        </div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {meta && (
        <p className="text-[13px] text-fg-muted">{meta}</p>
      )}
    </div>
  );
}
