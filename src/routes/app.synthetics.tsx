import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/synthetics")({
  component: SyntheticsPage,
});

function SyntheticsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <ProbeMap />
      <ChecksTable />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <LiveTicker />
        <ActiveAlerts />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Synthetic monitoring</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">32</span>
          <span>checks</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            <span className="text-red">2 failing</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span>
            <span className="text-fg">99.97%</span> uptime last 30d
          </span>
          <span className="text-fg-dim">·</span>
          <span>12 probe locations</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⏱ Schedule maintenance
        </button>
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
    {
      lbl: "Total checks",
      v: "32",
      delta: "uptime 14 · API 11 · browser 4 · multi 3",
      spark: "M0,16 L20,16 L40,15 L60,14 L80,14",
    },
    {
      lbl: "Failing now",
      v: "2",
      delta: "1 cert · 1 degraded",
      color: "red" as const,
      spark: "M0,18 L10,18 L20,17 L30,16 L40,14 L50,12 L60,9 L70,7 L80,4",
    },
    {
      lbl: "Uptime · 30d",
      v: "99.97",
      unit: "%",
      delta: "↑ 0.04pp · within SLO",
      color: "green" as const,
      spark: "M0,8 L20,8 L40,7 L60,7 L80,6",
    },
    {
      lbl: "p99 check duration",
      v: "1.42",
      unit: "s",
      delta: "↓ 84ms vs prev period",
      spark: "M0,10 L10,11 L20,9 L30,12 L40,10 L50,8 L60,9 L70,7 L80,6",
    },
    {
      lbl: "Locations probed",
      v: "12",
      delta: "iad · lhr · fra · cdg · sin · …",
      spark: "M0,14 L20,14 L40,14 L60,13 L80,13",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">type</span>
        {["All", "Uptime", "API", "Browser", "Multi-step"].map((t, i) => (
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
          location: all 12
          <span className="text-fg-dim">▾</span>
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="search"
            placeholder="Search checks…"
            className="w-[220px] rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:outline-none focus:ring-1 focus:ring-fg/30"
          />
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PROBE MAP / LOCATION GRID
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

function ProbeMap() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Probe locations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            12 cities · running checks every 1m / 5m / 15m · last status per location
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-green" />all passing
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-amber" />degraded
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-red" />failing
          </span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 px-5 py-4 lg:grid-cols-[1.5fr_1fr]">
        <ProbeWorldGrid />
        <ProbePillList />
      </div>
    </section>
  );
}

function ProbeWorldGrid() {
  // 18×9 dot grid with landmass approximation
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
  const probePositions: Array<{ x: number; y: number; code: string; status: "ok" | "fail" | "degraded" }> = [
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
    <div className="rounded-xl border border-line bg-surface-2 p-4">
      <svg viewBox="0 0 360 180" className="w-full">
        {cells.map((c, i) => {
          const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
          return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
        })}
        {probePositions.map((p, i) => {
          const color = p.status === "ok" ? "var(--color-green)" : p.status === "fail" ? "var(--color-red)" : "var(--color-amber)";
          return (
            <g key={i}>
              <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="6" fill={color} opacity="0.18" />
              <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="3" fill={color} opacity="0.45" />
              <circle cx={p.x * 20 + 8} cy={p.y * 20 + 8} r="1.4" fill={color} />
              <text x={p.x * 20 + 14} y={p.y * 20 + 11} className="font-mono fill-fg-muted" fontSize="7">
                {p.code}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ProbePillList() {
  return (
    <div className="grid grid-cols-2 gap-1.5 content-start">
      {PROBES.map((p) => {
        const tone =
          p.status === "ok" ? "green" : p.status === "fail" ? "red" : "amber";
        return (
          <div
            key={p.code}
            className="flex items-center justify-between gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`size-1.5 rounded-full bg-${tone} ${
                  p.status === "fail"
                    ? "[box-shadow:0_0_6px_rgba(248,113,113,0.5)]"
                    : p.status === "degraded"
                    ? "[box-shadow:0_0_4px_rgba(251,191,36,0.45)]"
                    : ""
                }`}
              />
              <span className="font-mono text-[11px] text-fg uppercase">{p.code}</span>
              <span className="truncate font-mono text-[10px] text-fg-dim">{p.city}</span>
            </div>
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${
                p.status === "ok" ? "text-green" : p.status === "fail" ? "text-red" : "text-amber"
              }`}
            >
              {p.status === "ok" ? "ok" : p.status === "fail" ? "fail" : "degraded"}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   CHECKS TABLE
   ========================================================================= */

type Check = {
  id: string;
  type: "uptime" | "api" | "browser" | "multi";
  name: string;
  target: string;
  locations: number;
  interval: string;
  status: "passing" | "failing" | "degraded";
  uptime: number; // pct
  uptimeBars: number[]; // 0-3 levels for last 7 days
  p99: string;
  spark: string;
  lastFail: string;
  owner: string;
  detail?: {
    reason: string;
    perLocation: Array<{ code: string; p99: string; success: number; status: "ok" | "fail" | "degraded" }>;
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
      reason: "TLS handshake failed · certificate expired 2026-04-29 (2 days ago) · all locations red",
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
      reason: "bom1 location elevated · p99 412ms (target 100ms) · all other locations passing",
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

function ChecksTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Checks</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            {CHECKS.length} configured · grouped by type · click a row for per-location detail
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
      <div className="grid grid-cols-[28px_60px_1fr_60px_60px_120px_72px_84px_88px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>type</span>
        <span>name · target</span>
        <span className="text-right">locs</span>
        <span className="text-right">int</span>
        <span>uptime · 7d</span>
        <span className="text-right">p99</span>
        <span>p99 trend</span>
        <span className="text-right">last fail</span>
        <span className="text-right">owner</span>
      </div>
      <div>
        {CHECKS.map((c, i) => (
          <CheckRow key={c.id} check={c} expanded={c.id === "ck_legacy_chronark" || c.id === "ck_ratelimit"} alt={i % 2 === 1} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          showing {CHECKS.length} of <strong className="text-fg">32</strong> checks
        </span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </section>
  );
}

function CheckRow({ check, expanded, alt: _alt }: { check: Check; expanded: boolean; alt: boolean }) {
  const tone =
    check.status === "passing"
      ? "green"
      : check.status === "failing"
      ? "red"
      : "amber";
  const toneClass =
    check.status === "passing"
      ? "text-green"
      : check.status === "failing"
      ? "text-red"
      : "text-amber";
  return (
    <div className="border-t border-line first:border-t-0">
      <div
        className={`grid grid-cols-[28px_60px_1fr_60px_60px_120px_72px_84px_88px_60px] items-center gap-3 px-5 py-2.5 text-xs hover:bg-surface-2 ${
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
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <TypeBadge type={check.type} />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[12px] text-fg">
            <span className="truncate font-medium">{check.name}</span>
            <span
              className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                check.status === "passing"
                  ? "border-green/30 bg-green/[0.05] text-green"
                  : check.status === "failing"
                  ? "border-red/30 bg-red/[0.05] text-red"
                  : "border-amber/30 bg-amber/[0.05] text-amber"
              }`}
            >
              {check.status}
            </span>
          </div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{check.target}</div>
        </div>
        <span className="mono-num text-right text-[11px] text-fg-muted">{check.locations}</span>
        <span className="mono-num text-right text-[11px] text-fg-muted">{check.interval}</span>
        <div className="flex items-center gap-1.5">
          <span className="flex h-3 flex-1 items-end gap-px">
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
            className={`mono-num text-[10px] ${
              check.uptime < 95 ? "text-red" : check.uptime < 99 ? "text-amber" : "text-fg-muted"
            }`}
          >
            {check.uptime.toFixed(2)}
          </span>
        </div>
        <span className={`mono-num text-right text-[11px] ${toneClass}`}>{check.p99}</span>
        <svg className="h-4 w-20" viewBox="0 0 80 22">
          <path
            d={check.spark}
            fill="none"
            stroke={
              check.status === "failing"
                ? "var(--color-red)"
                : check.status === "degraded"
                ? "var(--color-amber)"
                : "var(--color-fg-dim)"
            }
            strokeWidth="1.2"
          />
        </svg>
        <span
          className={`mono-num text-right text-[10px] ${
            check.lastFail === "now" ? "text-red" : "text-fg-dim"
          }`}
        >
          {check.lastFail}
        </span>
        <span className="text-right">
          <span className="inline-grid size-5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-muted">
            {check.owner}
          </span>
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
    <span className={`rounded-md border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${t.cls}`}>
      {t.label}
    </span>
  );
}

function CheckDetail({ detail }: { detail: NonNullable<Check["detail"]> }) {
  return (
    <div className="border-t border-line bg-canvas/40 px-5 py-4">
      <div className="mb-3 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2 text-[11px] text-amber">
        <span className="font-mono text-[10px] uppercase tracking-wider text-amber/80">root cause</span>
        <span className="ml-2 text-fg">{detail.reason}</span>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr_1fr]">
        <PerLocationTable rows={detail.perLocation} />
        <UptimeTimeline />
        <RecentFailures rows={detail.failures} />
      </div>
    </div>
  );
}

function PerLocationTable({ rows }: { rows: Array<{ code: string; p99: string; success: number; status: "ok" | "fail" | "degraded" }> }) {
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        per-location · last 1h
      </div>
      <div className="grid grid-cols-[40px_1fr_60px_50px] gap-2 border-b border-line py-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>loc</span>
        <span />
        <span className="text-right">p99</span>
        <span className="text-right">ok%</span>
      </div>
      {rows.map((r) => {
        const tone = r.status === "ok" ? "green" : r.status === "fail" ? "red" : "amber";
        return (
          <div
            key={r.code}
            className="grid grid-cols-[40px_1fr_60px_50px] items-center gap-2 border-t border-line py-1.5 text-[11px] first:border-t-0"
          >
            <span className="font-mono text-[11px] uppercase text-fg">{r.code}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full bg-${tone}`}
                style={{ width: `${r.success}%` }}
              />
            </span>
            <span
              className={`mono-num text-right ${
                r.status === "fail" ? "text-red" : r.status === "degraded" ? "text-amber" : "text-fg-muted"
              }`}
            >
              {r.p99}
            </span>
            <span
              className={`mono-num text-right ${
                r.status === "fail" ? "text-red" : r.status === "degraded" ? "text-amber" : "text-fg-muted"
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
  // 24-hour timeline · 24 hourly cells, last 4 hours degraded for the failing one
  const cells = Array.from({ length: 24 }, (_, i) => {
    if (i >= 20) return "fail" as const;
    if (i >= 16) return "degraded" as const;
    return "ok" as const;
  });
  const cls = (c: typeof cells[number]) =>
    c === "fail" ? "bg-red/70" : c === "degraded" ? "bg-amber/70" : "bg-green/40";
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          last 24h · hourly
        </span>
        <span className="mono-num text-[11px] text-fg">86.2%</span>
      </div>
      <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(24, 1fr)" }}>
        {cells.map((c, i) => (
          <div
            key={i}
            className={`h-7 rounded-[2px] border border-white/[0.02] ${cls(c)}`}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>−24h</span>
        <span>−12h</span>
        <span>now</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2">
        <Tile lbl="MTTR" val="—" />
        <Tile lbl="incidents" val="1" tone="red" />
        <Tile lbl="probes" val="6" />
      </div>
    </div>
  );
}

function Tile({ lbl, val, tone }: { lbl: string; val: string; tone?: "red" | "amber" | "green" }) {
  const cls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-[13px] font-semibold ${cls}`}>{val}</div>
    </div>
  );
}

function RecentFailures({ rows }: { rows: Array<{ ts: string; loc: string; status: string; reason: string }> }) {
  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        last 5 failures
      </div>
      {rows.map((r, i) => (
        <div
          key={i}
          className="grid grid-cols-[68px_40px_1fr] items-baseline gap-2 border-t border-line py-1.5 text-[11px] first:border-t-0"
        >
          <span className="font-mono text-[10px] text-fg-dim mono-num">{r.ts}</span>
          <span className="font-mono text-[10px] uppercase text-fg-muted">{r.loc}</span>
          <span className="min-w-0">
            <span className="font-mono text-[10px] text-red">{r.status}</span>
            <span className="ml-2 truncate text-[11px] text-fg-muted">{r.reason}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   LIVE TICKER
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

function LiveTicker() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live ticker</strong> · last 12 check executions across all checks
        </span>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">tail follow ON</span>
      </div>
      <div className="grid grid-cols-[80px_1fr_60px_70px_70px_60px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>check</span>
        <span>loc</span>
        <span className="text-right">latency</span>
        <span className="text-right">code</span>
        <span className="text-right">result</span>
      </div>
      <div>
        {TICKER.map((t, i) => {
          const tone = t.status === "ok" ? "green" : t.status === "fail" ? "red" : "amber";
          return (
            <div
              key={i}
              className={`grid grid-cols-[80px_1fr_60px_70px_70px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${
                i === 0 ? "animate-pulse" : ""
              }`}
            >
              <span className="text-fg-dim mono-num">{t.ts}</span>
              <span className="truncate text-fg-muted">{t.check}</span>
              <span className="font-mono text-[10px] uppercase text-fg-muted">{t.loc}</span>
              <span className={`mono-num text-right ${t.status === "fail" ? "text-red" : t.status === "degraded" ? "text-amber" : "text-fg"}`}>
                {t.latency}
              </span>
              <span className={`mono-num text-right ${t.code.includes("ERR") ? "text-red" : "text-fg-muted"}`}>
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
          14.2k executions · last hour ·{" "}
          <strong className="text-red">42 failed</strong> ·{" "}
          <strong className="text-amber">128 degraded</strong>
        </span>
        <a href="#" className="text-fg-muted hover:text-fg">
          pause tail
        </a>
      </div>
    </div>
  );
}

/* =========================================================================
   ACTIVE ALERTS
   ========================================================================= */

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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Active alerts from synthetics</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">2 firing · auto-paged on-call</div>
        </div>
        <Link to="/app/alerts" className="text-[11px] text-fg-muted hover:text-fg">
          All alerts →
        </Link>
      </div>
      {alerts.map((a) => (
        <div key={a.id} className="border-t border-line px-4 py-3 hover:bg-surface-2">
          <div className="flex items-start gap-3">
            <span
              className={`mt-1 size-2 rounded-full bg-${a.severity} ${
                a.severity === "red"
                  ? "[box-shadow:0_0_6px_rgba(248,113,113,0.55)]"
                  : "[box-shadow:0_0_4px_rgba(251,191,36,0.45)]"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[13px] font-medium text-fg">{a.check}</span>
                <span className="font-mono text-[10px] text-fg-dim">{a.id}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{a.reason}</div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-[11px]">
                <span className="font-mono text-[10px] text-fg-dim">
                  firing <span className={`text-${a.severity}`}>{a.since}</span>
                </span>
                <span className="font-mono text-[10px] text-fg-dim truncate">{a.pages}</span>
                <span className="text-right font-mono text-[10px] text-fg-dim">
                  {a.locs} location{a.locs === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Link
              to="/app/alert"
              className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg"
            >
              View incident
            </Link>
            <Link
              to="/app/runbooks"
              className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg"
            >
              Runbook
            </Link>
            <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
              Snooze 30m
            </button>
            <button
              className={`ml-auto rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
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
      <div className="border-t border-line bg-surface-2 px-4 py-2.5">
        <button className="w-full rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          Schedule maintenance window
        </button>
      </div>
    </div>
  );
}
