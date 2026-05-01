import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/usage")({
  component: UsageSettings,
});

function UsageSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-8">
      <Header />
      <MetricStrip />
      <UsageOverTime />
      <FeatureBreakdown />
      <ApiBreakdown />
      <ForecastAndOptim />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/settings">Settings</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Usage</span>
        </div>
        <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">Usage</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>MTD across all metered features</span>
          <span className="text-fg-dim">·</span>
          <span>
            period: <span className="text-fg">Apr 1 → Apr 30</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span>day 22 of 30</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            updated 2m ago
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Export CSV
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Period: Apr 2026 ▾
        </button>
        <Link
          to="/app/settings/billing"
          className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
        >
          Plan & billing
        </Link>
      </div>
    </section>
  );
}

const METRICS = [
  { lbl: "Verifications", v: "1.34", unit: "M", quota: "1M plan", pct: 78, tone: "amber" as const, spark: "M0,22 L10,20 L20,18 L30,16 L40,14 L50,12 L60,10 L70,8 L80,6" },
  { lbl: "KV ops", v: "2.72", unit: "M", quota: "8M plan", pct: 34, spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
  { lbl: "DB queries", v: "3.10", unit: "M", quota: "5M plan", pct: 62, tone: "amber" as const, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
  { lbl: "Egress GB", v: "45.2", unit: "GB", quota: "100GB plan", pct: 45, spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
  { lbl: "Identities", v: "8,247", quota: "20k plan", pct: 41, spark: "M0,18 L20,17 L40,16 L60,14 L80,13" },
  { lbl: "Audit storage", v: "42.0", unit: "GB", quota: "100GB plan", pct: 42, spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
];

function MetricStrip() {
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {METRICS.map((m) => (
        <div key={m.lbl} className="relative flex min-h-[124px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{m.lbl}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${m.tone === "amber" ? "text-amber" : ""}`}
          >
            {m.v}
            {m.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{m.unit}</span>}
          </span>
          <span className="font-mono text-[10px] text-fg-muted">{m.quota}</span>
          <div className="mt-auto h-1 overflow-hidden rounded bg-surface-2">
            <span
              className={`block h-full ${m.tone === "amber" ? "bg-amber" : "bg-fg-muted"}`}
              style={{ width: `${m.pct}%` }}
            />
          </div>
          <div className={`mono-num text-[10px] ${m.tone === "amber" ? "text-amber" : "text-fg-dim"}`}>{m.pct}% used</div>
          <svg className="absolute right-3.5 top-3 h-6 w-14" viewBox="0 0 80 22">
            <path
              d={m.spark}
              fill="none"
              stroke={m.tone === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
            />
          </svg>
        </div>
      ))}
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

  // stack values per day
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

  // build cumulative areas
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
    <section className="rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Usage over time</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Stacked daily totals · Apr 1–22, 2026 · normalized to 1k units
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] text-fg-muted">
          {layers.map((l) => (
            <span key={l.key} className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[260px] w-full">
        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 8} y2={yy} stroke="var(--color-line)" strokeWidth={1} />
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

        {/* layers */}
        {paths.map((l) => (
          <path key={l.key} d={l.d} fill={l.color} fillOpacity={0.18} stroke={l.color} strokeWidth={1.2} />
        ))}

        {/* day ticks */}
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

        {/* "today" marker */}
        <line
          x1={x(DAYS - 1)}
          y1={PADTOP - 6}
          x2={x(DAYS - 1)}
          y2={PADTOP + innerH}
          stroke="var(--color-fg-muted)"
          strokeWidth={1}
          strokeDasharray="3 3"
        />
        <text x={x(DAYS - 1) - 6} y={PADTOP - 8} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-muted)">
          today
        </text>
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[11px] sm:grid-cols-4">
        <Stat label="Daily avg" v="178k" />
        <Stat label="Peak day" v="282k" sub="Apr 22" />
        <Stat label="Trough" v="94k" sub="Apr 3" />
        <Stat label="vs prev period" v="+12.4%" tone="up" />
      </div>
    </section>
  );
}

function Stat({ label, v, sub, tone }: { label: string; v: string; sub?: string; tone?: "up" | "down" }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-0.5 flex items-baseline gap-1.5 text-[14px] font-semibold">
        <span className={tone === "up" ? "text-green" : tone === "down" ? "text-red" : "text-fg"}>{v}</span>
        {sub && <span className="text-[10px] font-normal text-fg-dim">{sub}</span>}
      </div>
    </div>
  );
}

const FEATURES: Array<{
  name: string;
  unit: string;
  included: string;
  used: string;
  overage: string;
  unitPrice: string;
  cost: string;
  costN: number;
}> = [
  { name: "Verifications", unit: "requests", included: "1,000,000", used: "1,340,000", overage: "340,000", unitPrice: "$0.20 / 1k", cost: "$68.00", costN: 68.0 },
  { name: "Ratelimits", unit: "checks", included: "10,000,000", used: "8,420,000", overage: "—", unitPrice: "$0.04 / 1k", cost: "—", costN: 0 },
  { name: "KV ops", unit: "ops", included: "8,000,000", used: "2,720,000", overage: "—", unitPrice: "$0.0086 / 1k", cost: "—", costN: 0 },
  { name: "KV storage", unit: "GB-month", included: "1.0 GB", used: "0.42 GB", overage: "—", unitPrice: "$0.50 / GB-mo", cost: "—", costN: 0 },
  { name: "DB queries", unit: "queries", included: "5,000,000", used: "3,100,000", overage: "—", unitPrice: "$0.06 / 1k", cost: "—", costN: 0 },
  { name: "DB storage", unit: "GB-month", included: "5.0 GB", used: "5.8 GB", overage: "0.8 GB", unitPrice: "$0.40 / GB-mo", cost: "$0.32", costN: 0.32 },
  { name: "Egress", unit: "GB", included: "100 GB", used: "45.2 GB", overage: "—", unitPrice: "$0.09 / GB", cost: "—", costN: 0 },
  { name: "Audit retention beyond 90d", unit: "GB-month", included: "0", used: "12 GB", overage: "12 GB", unitPrice: "$0.20 / GB-mo", cost: "$2.40", costN: 2.4 },
  { name: "Premium support", unit: "subscription", included: "—", used: "1", overage: "—", unitPrice: "$15.00 / mo", cost: "$15.00", costN: 15.0 },
];

function FeatureBreakdown() {
  const baseN = 25.0;
  const overage = FEATURES.reduce((acc, f) => acc + f.costN, 0);
  const totalN = baseN + overage;
  return (
    <section>
      <SectionHead
        title="Per-feature breakdown"
        sub="Plan base, included quota, used, overage, and accrued cost. Updated hourly."
        action={
          <div className="flex gap-2">
            <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">CSV ↓</a>
            <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">JSON ↓</a>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>feature</span>
          <span className="text-right">included</span>
          <span className="text-right">used</span>
          <span className="text-right">overage</span>
          <span className="text-right">unit price</span>
          <span className="text-right">MTD cost</span>
        </div>
        <div className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px]">
          <span className="text-fg">Pro plan base</span>
          <span className="mono-num text-right text-fg-muted">—</span>
          <span className="mono-num text-right text-fg-muted">—</span>
          <span className="mono-num text-right text-fg-muted">—</span>
          <span className="mono-num text-right text-fg-muted">$25.00 / mo</span>
          <span className="mono-num text-right text-fg">$25.00</span>
        </div>
        {FEATURES.map((f) => {
          const isOver = f.overage !== "—";
          return (
            <div
              key={f.name}
              className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="text-fg">{f.name}</div>
                <div className="font-mono text-[10px] text-fg-dim">{f.unit}</div>
              </div>
              <span className="mono-num text-right text-fg-muted">{f.included}</span>
              <span className={`mono-num text-right ${isOver ? "text-amber" : "text-fg"}`}>{f.used}</span>
              <span className={`mono-num text-right ${isOver ? "text-amber" : "text-fg-dim"}`}>{f.overage}</span>
              <span className="mono-num text-right text-fg-muted">{f.unitPrice}</span>
              <span className={`mono-num text-right ${f.costN > 0 ? "text-fg" : "text-fg-dim"}`}>{f.cost}</span>
            </div>
          );
        })}
        <div className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] items-center gap-3 border-t border-line-strong bg-surface-2 px-5 py-3 font-mono text-[11px]">
          <span className="uppercase tracking-wider text-fg-muted">Subtotal</span>
          <span />
          <span />
          <span />
          <span className="mono-num text-right text-fg-muted">overage subtotal</span>
          <span className="mono-num text-right text-fg">${overage.toFixed(2)}</span>
        </div>
        <div className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] items-center gap-3 border-t border-line bg-surface-2 px-5 py-3 font-mono text-[11px]">
          <span className="uppercase tracking-wider text-fg-muted">Credits applied</span>
          <span />
          <span />
          <span />
          <span className="mono-num text-right text-fg-muted">YC W26 credit</span>
          <span className="mono-num text-right text-cyan">−$0.00</span>
        </div>
        <div className="grid grid-cols-[1.6fr_120px_120px_120px_140px_100px] items-center gap-3 border-t border-line-strong bg-surface-2 px-5 py-3.5 font-mono text-[12px]">
          <span className="uppercase tracking-wider text-fg-muted">Total · MTD</span>
          <span />
          <span />
          <span />
          <span className="mono-num text-right text-fg-muted">accrued · day 22</span>
          <span className="mono-num text-right text-[16px] font-semibold text-fg">${totalN.toFixed(2)}</span>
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
    <section>
      <SectionHead
        title="Usage by API"
        sub="Distribution of consumption across your APIs. Click a row for per-key drilldown."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_2.2fr_100px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>api</span>
          <span>composition · stacked</span>
          <span className="text-right">cost</span>
        </div>
        {APIS.map((a) => {
          const total = a.ver + a.kv + a.db + a.eg * 1000;
          const pct = (n: number) => `${(n / total) * 100}%`;
          const widthPct = (total / max) * 100;
          return (
            <Link
              key={a.name}
              to="/app/api"
              className="grid grid-cols-[1.4fr_2.2fr_100px] items-center gap-3 border-t border-line px-5 py-3 text-[12px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 truncate">
                  <span className="size-1.5 rounded-full bg-fg-muted" />
                  <span className="text-[13px] font-medium text-fg">{a.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{a.env}</span>
                </div>
                <div className="mt-1 font-mono text-[10px] text-fg-dim">
                  {a.ver.toLocaleString()} ver · {a.kv.toLocaleString()} kv · {a.db.toLocaleString()} db · {a.eg} GB egress
                </div>
              </div>
              <div className="min-w-0">
                <div className="flex h-3 w-full overflow-hidden rounded bg-surface-2" style={{ maxWidth: `${widthPct}%` }}>
                  <span style={{ width: pct(a.ver), background: "var(--color-cyan)" }} />
                  <span style={{ width: pct(a.kv), background: "var(--color-fg)" }} />
                  <span style={{ width: pct(a.db), background: "var(--color-purple)" }} />
                  <span style={{ width: pct(a.eg * 1000), background: "var(--color-amber)" }} />
                </div>
                <div className="mt-1.5 flex flex-wrap gap-3 font-mono text-[10px] text-fg-dim">
                  <span>verifications {((a.ver / total) * 100).toFixed(0)}%</span>
                  <span>kv {((a.kv / total) * 100).toFixed(0)}%</span>
                  <span>db {((a.db / total) * 100).toFixed(0)}%</span>
                  <span>egress {(((a.eg * 1000) / total) * 100).toFixed(0)}%</span>
                </div>
              </div>
              <span className="mono-num text-right text-[13px] font-medium text-fg">${a.cost.toFixed(2)}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ForecastAndOptim() {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
      <Forecast />
      <Optimizations />
    </section>
  );
}

function Forecast() {
  // build a forecast curve: actual through day 22, projection day 23-30
  const W = 460;
  const H = 200;
  const PADX = 32;
  const PADTOP = 24;
  const PADBOT = 24;
  const innerW = W - PADX - 12;
  const innerH = H - PADTOP - PADBOT;

  const days = 30;
  const actual: Array<number | null> = Array(days).fill(null);
  for (let i = 0; i < 22; i++) actual[i] = 110 + i * 17 + Math.sin(i / 2) * 10;
  const projected: Array<number | null> = Array(days).fill(null);
  for (let i = 21; i < 30; i++) projected[i] = 110 + i * 17 + (i - 21) * 4;
  const upper = projected.map((v) => (v == null ? null : v * 1.12));
  const lower = projected.map((v) => (v == null ? null : v * 0.92));
  const allVals = [...actual, ...projected, ...upper].filter((v): v is number => v != null);
  const max = Math.max(...allVals) * 1.05;
  const x = (i: number) => PADX + (i / (days - 1)) * innerW;
  const y = (v: number) => PADTOP + innerH - (v / max) * innerH;

  const linePath = (vs: Array<number | null>) =>
    vs
      .map((v, i) => (v == null ? null : `${i === 0 || vs[i - 1] == null ? "M" : "L"}${x(i)},${y(v)}`))
      .filter(Boolean)
      .join(" ");

  // band path: upper forward, lower back
  const bandUpper = upper
    .map((v, i) => (v == null ? null : { i, v }))
    .filter((p): p is { i: number; v: number } => p != null);
  const bandLower = lower
    .map((v, i) => (v == null ? null : { i, v }))
    .filter((p): p is { i: number; v: number } => p != null);
  let bandD = "";
  if (bandUpper.length && bandLower.length) {
    bandD =
      `M${x(bandUpper[0].i)},${y(bandUpper[0].v)} ` +
      bandUpper
        .slice(1)
        .map((p) => `L${x(p.i)},${y(p.v)}`)
        .join(" ") +
      " " +
      [...bandLower].reverse().map((p) => `L${x(p.i)},${y(p.v)}`).join(" ") +
      " Z";
  }

  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-3 flex items-start justify-between">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Forecast · period end</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Linear projection with 90% confidence band.</div>
        </div>
        <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
          +12% MoM
        </span>
      </div>

      <div className="mb-3 flex items-baseline gap-3">
        <span className="mono-num text-[28px] font-semibold tracking-tighter">$612</span>
        <span className="text-[11px] text-fg-muted">est. period end · ±$54 (90% CI)</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[200px] w-full">
        {[0, 0.5, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
              <text
                x={PADX - 4}
                y={yy + 3}
                textAnchor="end"
                className="font-mono text-[9px]"
                fill="var(--color-fg-dim)"
              >
                ${Math.round(max * p)}
              </text>
            </g>
          );
        })}
        {/* confidence band */}
        {bandD && <path d={bandD} fill="var(--color-amber)" fillOpacity={0.1} />}
        {/* projection line */}
        <path d={linePath(projected)} fill="none" stroke="var(--color-amber)" strokeWidth={1.4} strokeDasharray="4 3" />
        {/* actual line */}
        <path d={linePath(actual)} fill="none" stroke="var(--color-fg)" strokeWidth={1.6} />
        {/* today marker */}
        <line x1={x(21)} y1={PADTOP} x2={x(21)} y2={PADTOP + innerH} stroke="var(--color-fg-muted)" strokeDasharray="2 3" />
        <text x={x(21) + 4} y={PADTOP + 10} className="font-mono text-[9px]" fill="var(--color-fg-muted)">
          today
        </text>
        <text x={PADX} y={H - 8} className="font-mono text-[9px]" fill="var(--color-fg-dim)">
          Apr 1
        </text>
        <text x={x(15)} y={H - 8} className="font-mono text-[9px]" fill="var(--color-fg-dim)">
          Apr 15
        </text>
        <text x={W - 12} y={H - 8} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
          Apr 30
        </text>
      </svg>

      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[11px]">
        <Stat label="Last month" v="$546.21" />
        <Stat label="Trend" v="+12%" tone="up" />
        <Stat label="Run-rate / day" v="$22.12" />
      </div>
    </div>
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
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Optimization suggestions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            5 actionable items · est. <span className="text-green">$70 / mo</span> savings if all applied
          </div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
          Dismiss all
        </a>
      </div>
      <div className="flex flex-col">
        {SUGGESTIONS.map((s, i) => {
          const sev =
            s.severity === "red"
              ? "border-red/30 bg-red/[0.04]"
              : s.severity === "amber"
                ? "border-amber/25 bg-amber/[0.03]"
                : "border-cyan/30 bg-cyan/[0.04]";
          const sevText =
            s.severity === "red" ? "text-red" : s.severity === "amber" ? "text-amber" : "text-cyan";
          return (
            <div key={i} className="border-t border-line px-5 py-3.5 first:border-t-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`size-1.5 rounded-full ${s.severity === "red" ? "bg-red" : s.severity === "amber" ? "bg-amber" : "bg-cyan"}`} />
                    <span className="text-[12px] font-medium text-fg">{s.title}</span>
                  </div>
                  <div className="mt-1 pl-3.5 text-[11px] leading-snug text-fg-muted">{s.body}</div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className={`mono-num rounded border px-1.5 py-px text-[10px] uppercase tracking-wider ${sev} ${sevText}`}>
                    save {s.save}
                  </span>
                  <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
                    {s.cta} →
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SectionHead({
  title,
  sub,
  action,
}: {
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>
      </div>
      {action}
    </div>
  );
}
