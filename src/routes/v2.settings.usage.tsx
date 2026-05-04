import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/usage")({
  component: UsageSettings,
});

function UsageSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-16">
      <Header />
      <Hero />
      <Quotas />
      <UsageOverTime />
      <FeatureBreakdown />
      <ApiBreakdown />
      <Optimizations />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">
          Workspace
        </Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/settings" className="hover:text-fg">
          Settings
        </Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Usage</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[28px] font-semibold leading-[1.05] tracking-tighter">Usage</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Month-to-date consumption across every metered feature, with forecasts and
            optimization opportunities for the current billing period.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export CSV
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Period: Apr 2026 ▾
          </button>
          <Link
            to="/v2/settings/billing"
            className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
          >
            Plan & billing
          </Link>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.2fr_1fr_1fr]">
      {/* Hero stat: MTD spend */}
      <div className="flex flex-col gap-4 bg-surface px-8 py-8">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            MTD spend
          </span>
          <span className="font-mono text-[11px] text-fg-dim">day 22 of 30</span>
        </div>
        <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
          $110.72
        </div>
        <div className="text-[13px] text-fg-muted">
          Pro plan base + accrued overage. Updated 2 minutes ago.
        </div>
      </div>

      {/* Forecast */}
      <div className="flex flex-col gap-4 bg-surface px-8 py-8">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Forecast · period end
          </span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-2 py-px font-mono text-[11px] uppercase tracking-wider text-amber">
            +12% MoM
          </span>
        </div>
        <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
          $612
        </div>
        <div className="text-[13px] text-fg-muted">±$54 (90% CI) over $546 last month.</div>
      </div>

      {/* Trend */}
      <div className="flex flex-col gap-4 bg-surface px-8 py-8">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Run-rate / day
          </span>
          <span className="font-mono text-[11px] text-green">+12.4% vs prev</span>
        </div>
        <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
          $22.12
        </div>
        <div className="text-[13px] text-fg-muted">
          Daily avg 178k units · peak 282k on Apr 22.
        </div>
      </div>
    </section>
  );
}

const METRICS = [
  {
    lbl: "Verifications",
    v: "1.34",
    unit: "M",
    quota: "1M plan",
    pct: 78,
    tone: "amber" as const,
  },
  { lbl: "KV ops", v: "2.72", unit: "M", quota: "8M plan", pct: 34 },
  {
    lbl: "DB queries",
    v: "3.10",
    unit: "M",
    quota: "5M plan",
    pct: 62,
    tone: "amber" as const,
  },
  { lbl: "Egress", v: "45.2", unit: "GB", quota: "100GB plan", pct: 45 },
  { lbl: "Identities", v: "8,247", quota: "20k plan", pct: 41 },
  { lbl: "Audit storage", v: "42.0", unit: "GB", quota: "100GB plan", pct: 42 },
];

function Quotas() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Quotas"
        title="Plan utilization"
        sub="Verifications and DB queries are trending toward overage this period."
      />
      <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {METRICS.map((m) => (
          <div key={m.lbl} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{m.lbl}</span>
              <span className="font-mono text-[11px] text-fg-dim">{m.quota}</span>
            </div>
            <div className="flex items-baseline gap-1.5">
              <span
                className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
                  m.tone === "amber" ? "text-amber" : "text-fg"
                }`}
              >
                {m.v}
              </span>
              {m.unit && (
                <span className="text-[13px] font-normal text-fg-muted">{m.unit}</span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                <span
                  className={`block h-full ${m.tone === "amber" ? "bg-amber" : "bg-fg-muted"}`}
                  style={{ width: `${m.pct}%` }}
                />
              </div>
              <span
                className={`mono-num text-[11px] ${
                  m.tone === "amber" ? "text-amber" : "text-fg-dim"
                }`}
              >
                {m.pct}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const DAYS = 22;
const SERIES = {
  ver: [42, 48, 51, 54, 60, 58, 62, 68, 72, 76, 81, 85, 88, 92, 96, 99, 104, 108, 112, 118, 122, 128],
  kv: [22, 26, 28, 28, 32, 30, 34, 36, 39, 41, 43, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66],
  db: [18, 20, 22, 24, 26, 25, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58],
  eg: [12, 14, 14, 15, 16, 17, 17, 18, 19, 21, 22, 24, 26, 28, 29, 30, 31, 32, 34, 36, 38, 40],
};

function UsageOverTime() {
  const W = 880;
  const H = 240;
  const PADX = 38;
  const PADTOP = 24;
  const PADBOT = 28;
  const innerW = W - PADX - 8;
  const innerH = H - PADTOP - PADBOT;

  const stacked = Array.from({ length: DAYS }, (_, i) => ({
    ver: SERIES.ver[i],
    kv: SERIES.kv[i],
    db: SERIES.db[i],
    eg: SERIES.eg[i],
  }));
  const totals = stacked.map((s) => s.ver + s.kv + s.db + s.eg);
  const max = Math.ceil((Math.max(...totals) * 1.1) / 50) * 50;

  const x = (i: number) => PADX + (i / (DAYS - 1)) * innerW;
  const y = (v: number) => PADTOP + innerH - (v / max) * innerH;

  const layers: Array<{ key: keyof typeof SERIES; color: string; label: string }> = [
    { key: "ver", color: "var(--color-cyan)", label: "verifications" },
    { key: "kv", color: "var(--color-fg)", label: "KV ops" },
    { key: "db", color: "var(--color-purple)", label: "DB queries" },
    { key: "eg", color: "var(--color-amber)", label: "egress" },
  ];

  const cumTop = Array.from({ length: DAYS }, () => 0);
  const paths = layers.map((l) => {
    const tops: number[] = [];
    const bots: number[] = [];
    for (let i = 0; i < DAYS; i++) {
      bots.push(cumTop[i]);
      cumTop[i] += stacked[i][l.key];
      tops.push(cumTop[i]);
    }
    let d = `M${x(0)},${y(tops[0])}`;
    for (let i = 1; i < DAYS; i++) d += ` L${x(i)},${y(tops[i])}`;
    for (let i = DAYS - 1; i >= 0; i--) d += ` L${x(i)},${y(bots[i])}`;
    d += " Z";
    return { ...l, d };
  });

  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Trend"
        title="Usage over time"
        sub="Stacked daily totals across verifications, KV, DB, and egress. Apr 1–22."
      />

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-muted">
        {layers.map((l) => (
          <span key={l.key} className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: l.color }} />
            {l.label}
          </span>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[260px] w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line
                x1={PADX}
                y1={yy}
                x2={W - 8}
                y2={yy}
                stroke="var(--color-line)"
                strokeWidth={1}
              />
              <text
                x={PADX - 6}
                y={yy + 3}
                textAnchor="end"
                className="font-mono text-[9px]"
                fill="var(--color-fg-dim)"
              >
                {Math.round(max * p)}k
              </text>
            </g>
          );
        })}

        {paths.map((l) => (
          <path
            key={l.key}
            d={l.d}
            fill={l.color}
            fillOpacity={0.18}
            stroke={l.color}
            strokeWidth={1.2}
          />
        ))}

        {Array.from({ length: DAYS }).map((_, i) => {
          if (i % 3 !== 0 && i !== DAYS - 1) return null;
          return (
            <text
              key={i}
              x={x(i)}
              y={H - 10}
              textAnchor="middle"
              className="font-mono text-[9px]"
              fill="var(--color-fg-dim)"
            >
              {`Apr ${i + 1}`}
            </text>
          );
        })}

        <line
          x1={x(DAYS - 1)}
          y1={PADTOP - 6}
          x2={x(DAYS - 1)}
          y2={PADTOP + innerH}
          stroke="var(--color-fg-muted)"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <text
          x={x(DAYS - 1) - 6}
          y={PADTOP - 8}
          textAnchor="end"
          className="font-mono text-[9px]"
          fill="var(--color-fg-muted)"
        >
          today
        </text>
      </svg>

      <div className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-4">
        <Stat label="Daily avg" v="178k" />
        <Stat label="Peak day" v="282k" sub="Apr 22" />
        <Stat label="Trough" v="94k" sub="Apr 3" />
        <Stat label="vs prev period" v="+12.4%" tone="up" />
      </div>
    </section>
  );
}

function Stat({
  label,
  v,
  sub,
  tone,
}: {
  label: string;
  v: string;
  sub?: string;
  tone?: "up" | "down";
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num flex items-baseline gap-1.5 text-[16px] font-semibold">
        <span
          className={tone === "up" ? "text-green" : tone === "down" ? "text-red" : "text-fg"}
        >
          {v}
        </span>
        {sub && <span className="text-[11px] font-normal text-fg-dim">{sub}</span>}
      </div>
    </div>
  );
}

const FEATURES: Array<{
  name: string;
  unit: string;
  used: string;
  overage: string;
  cost: string;
  costN: number;
}> = [
  {
    name: "Verifications",
    unit: "1,000,000 / 1M plan · $0.20 per 1k",
    used: "1,340,000",
    overage: "340,000",
    cost: "$68.00",
    costN: 68.0,
  },
  {
    name: "Ratelimits",
    unit: "8,420,000 / 10M plan · $0.04 per 1k",
    used: "8,420,000",
    overage: "—",
    cost: "—",
    costN: 0,
  },
  {
    name: "KV ops",
    unit: "2,720,000 / 8M plan · $0.0086 per 1k",
    used: "2,720,000",
    overage: "—",
    cost: "—",
    costN: 0,
  },
  {
    name: "KV storage",
    unit: "0.42 / 1.0 GB plan · $0.50 per GB-mo",
    used: "0.42 GB",
    overage: "—",
    cost: "—",
    costN: 0,
  },
  {
    name: "DB queries",
    unit: "3,100,000 / 5M plan · $0.06 per 1k",
    used: "3,100,000",
    overage: "—",
    cost: "—",
    costN: 0,
  },
  {
    name: "DB storage",
    unit: "5.8 / 5.0 GB plan · $0.40 per GB-mo",
    used: "5.8 GB",
    overage: "0.8 GB",
    cost: "$0.32",
    costN: 0.32,
  },
  {
    name: "Egress",
    unit: "45.2 / 100 GB plan · $0.09 per GB",
    used: "45.2 GB",
    overage: "—",
    cost: "—",
    costN: 0,
  },
  {
    name: "Audit retention beyond 90d",
    unit: "12 GB · $0.20 per GB-mo",
    used: "12 GB",
    overage: "12 GB",
    cost: "$2.40",
    costN: 2.4,
  },
  {
    name: "Premium support",
    unit: "subscription · $15.00 per mo",
    used: "1",
    overage: "—",
    cost: "$15.00",
    costN: 15.0,
  },
];

function FeatureBreakdown() {
  const baseN = 25.0;
  const overage = FEATURES.reduce((acc, f) => acc + f.costN, 0);
  const totalN = baseN + overage;
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Line items"
        title="Per-feature breakdown"
        sub="Plan base, included quota, used, overage, and accrued cost. Updated hourly."
        action={
          <div className="flex gap-3">
            <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
              CSV ↓
            </a>
            <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
              JSON ↓
            </a>
          </div>
        }
      />

      <div className="flex flex-col">
        <div className="grid grid-cols-[1.6fr_140px_120px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>feature</span>
          <span className="text-right">overage</span>
          <span className="text-right">MTD cost</span>
        </div>

        <div className="grid grid-cols-[1.6fr_140px_120px] items-center gap-6 border-b border-line py-5 text-[14px]">
          <div>
            <div className="text-fg">Pro plan base</div>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">$25.00 per month</div>
          </div>
          <span className="mono-num text-right text-fg-dim">—</span>
          <span className="mono-num text-right text-fg">$25.00</span>
        </div>

        {FEATURES.map((f) => {
          const isOver = f.overage !== "—";
          return (
            <div
              key={f.name}
              className="grid grid-cols-[1.6fr_140px_120px] items-center gap-6 border-b border-line py-5 text-[14px]"
            >
              <div className="min-w-0">
                <div className="text-fg">{f.name}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">{f.unit}</div>
              </div>
              <span
                className={`mono-num text-right ${isOver ? "text-amber" : "text-fg-dim"}`}
              >
                {f.overage}
              </span>
              <span
                className={`mono-num text-right ${f.costN > 0 ? "text-fg" : "text-fg-dim"}`}
              >
                {f.cost}
              </span>
            </div>
          );
        })}

        <div className="grid grid-cols-[1.6fr_140px_120px] items-center gap-6 border-b border-line py-4 text-[13px]">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Overage subtotal
          </span>
          <span />
          <span className="mono-num text-right text-fg">${overage.toFixed(2)}</span>
        </div>

        <div className="grid grid-cols-[1.6fr_140px_120px] items-center gap-6 border-b border-line py-4 text-[13px]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Credits applied
            </span>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">YC W26 credit</div>
          </div>
          <span />
          <span className="mono-num text-right text-cyan">−$0.00</span>
        </div>

        <div className="grid grid-cols-[1.6fr_140px_120px] items-center gap-6 py-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Total · MTD
            </span>
            <div className="mt-1 font-mono text-[11px] text-fg-dim">accrued · day 22 of 30</div>
          </div>
          <span />
          <span className="mono-num text-right text-[24px] font-semibold tracking-tighter text-fg">
            ${totalN.toFixed(2)}
          </span>
        </div>
      </div>
    </section>
  );
}

const APIS = [
  { name: "production-api", env: "production", ver: 1010000, kv: 1820000, db: 2080000, eg: 32.1, cost: 412.18 },
  { name: "staging-api", env: "staging", ver: 220000, kv: 480000, db: 740000, eg: 6.2, cost: 38.74 },
  { name: "sdk-issued", env: "production", ver: 100000, kv: 380000, db: 240000, eg: 4.8, cost: 21.4 },
  { name: "billing-portal", env: "production", ver: 10000, kv: 40000, db: 40000, eg: 2.1, cost: 10.89 },
];

function ApiBreakdown() {
  const totals = APIS.map((a) => a.ver + a.kv + a.db + a.eg * 1000);
  const max = Math.max(...totals);
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Distribution"
        title="Usage by API"
        sub="Click an API for per-key drilldown. Production-api accounts for over 85% of spend."
      />

      <div className="flex flex-col">
        {APIS.map((a) => {
          const total = a.ver + a.kv + a.db + a.eg * 1000;
          const pct = (n: number) => `${(n / total) * 100}%`;
          const widthPct = (total / max) * 100;
          return (
            <Link
              key={a.name}
              to="/v2/api"
              className="grid grid-cols-[1.4fr_2.2fr_120px] items-center gap-6 border-b border-line py-5 text-[14px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 truncate">
                  <span className="text-[16px] font-medium text-fg">{a.name}</span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                    {a.env}
                  </span>
                </div>
                <div className="mt-1.5 font-mono text-[11px] text-fg-dim">
                  {a.ver.toLocaleString()} ver · {a.kv.toLocaleString()} kv ·{" "}
                  {a.db.toLocaleString()} db · {a.eg} GB
                </div>
              </div>
              <div className="min-w-0">
                <div
                  className="flex h-2 w-full overflow-hidden rounded bg-surface-2"
                  style={{ maxWidth: `${widthPct}%` }}
                >
                  <span style={{ width: pct(a.ver), background: "var(--color-cyan)" }} />
                  <span style={{ width: pct(a.kv), background: "var(--color-fg)" }} />
                  <span style={{ width: pct(a.db), background: "var(--color-purple)" }} />
                  <span style={{ width: pct(a.eg * 1000), background: "var(--color-amber)" }} />
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-fg-dim">
                  <span>ver {((a.ver / total) * 100).toFixed(0)}%</span>
                  <span>kv {((a.kv / total) * 100).toFixed(0)}%</span>
                  <span>db {((a.db / total) * 100).toFixed(0)}%</span>
                  <span>egress {(((a.eg * 1000) / total) * 100).toFixed(0)}%</span>
                </div>
              </div>
              <span className="mono-num text-right text-[16px] font-medium text-fg">
                ${a.cost.toFixed(2)}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

const SUGGESTIONS = [
  {
    title: "412 keys haven't been verified in 30 days",
    body: "Archive or revoke stale keys to reduce active-key footprint and the audit-log retention cost they accrue.",
    save: "$12 / mo",
    severity: "amber" as const,
    cta: "Review stale keys",
  },
  {
    title: "8 KV namespaces with zero reads this month",
    body: "Idle namespaces still incur baseline storage. Two of them store 240 MB you haven't touched since Jan.",
    save: "$8 / mo",
    severity: "amber" as const,
    cta: "View KV namespaces",
  },
  {
    title: "Egress to ap-south-1 is 5× higher than other regions",
    body: "ap-south-1 served 12.4 GB this month vs ~2.5 GB elsewhere. Likely a misconfigured client retrying through Mumbai.",
    save: "$32 / mo",
    severity: "red" as const,
    cta: "Open egress drilldown",
  },
  {
    title: "DB query plan: 2 frequent N+1 patterns detected",
    body: "key_lookup_by_id_loop and identity_keys_join run 4.2M times combined. Adding a join + index could halve DB queries.",
    save: "$18 / mo",
    severity: "amber" as const,
    cta: "Inspect slow queries",
  },
  {
    title: "Switch to annual billing",
    body: "Your average MTD spend is $483. Prepaying 12 months saves 15% on base, ~$45 / yr.",
    save: "$45 / yr",
    severity: "cyan" as const,
    cta: "Compare annual",
  },
];

function Optimizations() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Recommendations"
        title="Optimization opportunities"
        sub={
          <>
            5 actionable items · est.{" "}
            <span className="text-green">$70 / mo</span> savings if all applied.
          </>
        }
        action={
          <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Dismiss all
          </a>
        }
      />

      <div className="flex flex-col">
        {SUGGESTIONS.map((s, i) => {
          const dot =
            s.severity === "red"
              ? "bg-red"
              : s.severity === "amber"
                ? "bg-amber"
                : "bg-cyan";
          const sevText =
            s.severity === "red"
              ? "text-red"
              : s.severity === "amber"
                ? "text-amber"
                : "text-cyan";
          return (
            <div
              key={i}
              className="grid grid-cols-[1fr_auto] items-start gap-6 border-b border-line py-6"
            >
              <div className="flex gap-3">
                <span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} />
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-fg">{s.title}</div>
                  <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-fg-muted">
                    {s.body}
                  </p>
                  <a
                    href="#"
                    className="mt-3 inline-block font-mono text-[11px] text-fg-muted hover:text-fg"
                  >
                    {s.cta} →
                  </a>
                </div>
              </div>
              <span
                className={`mono-num shrink-0 font-mono text-[13px] font-medium ${sevText}`}
              >
                save {s.save}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Eyebrow({
  label,
  title,
  sub,
  action,
}: {
  label: string;
  title: string;
  sub: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {label}
        </div>
        <h2 className="mt-2 text-[18px] font-semibold leading-tight tracking-tight">{title}</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{sub}</p>
      </div>
      {action}
    </div>
  );
}
