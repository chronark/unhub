import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/cost")({
  component: CostPage,
});

function CostPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <SpendChart />
      <BreakdownTable />
      <ByApi />
      <ByIdentity />
      <ByRegion />
      <Anomalies />
      <SavedViews />
      <Optimizations />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Cost explorer</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>MTD <span className="mono-num text-fg">$483.21</span></span>
          <span className="text-fg-dim">·</span>
          <span>forecast period-end <span className="mono-num text-amber">$612</span></span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">3</span> budgets</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-amber">2</span> anomalies detected</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⤓ Export CSV
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          + New budget
        </button>
        <Link
          to="/app/billing"
          className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90"
        >
          Plan & billing
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; up?: boolean; color?: "red" | "amber" | "green" }> = [
    { lbl: "MTD spend", v: "$483", unit: ".21", delta: "↑ 12% vs last month", up: false },
    { lbl: "Last month", v: "$432", unit: ".18", delta: "Apr final" },
    { lbl: "Daily avg", v: "$22", unit: ".12", delta: "across 22 days" },
    { lbl: "Forecast · period end", v: "$612", delta: "±$54 (90% CI)", color: "amber" },
    { lbl: "Budget remaining", v: "$117", delta: "of $600 ceiling", color: "amber" },
    { lbl: "Anomalies", v: "2", delta: "egress + AI gateway", color: "amber" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 text-[22px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && (
              <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">
                {x.unit}
              </span>
            )}
          </div>
          <div
            className={`mono-num mt-1 text-[10px] ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SPEND CHART — stacked area over 6 months
   ========================================================================= */

const CATEGORIES: Array<{ key: string; label: string; color: string }> = [
  { key: "ver", label: "Verifications", color: "var(--color-cyan)" },
  { key: "kv", label: "KV ops", color: "var(--color-fg)" },
  { key: "db", label: "DB queries", color: "var(--color-purple)" },
  { key: "eg", label: "Egress", color: "var(--color-amber)" },
  { key: "audit", label: "Audit storage", color: "var(--color-blue)" },
  { key: "compute", label: "Compute", color: "var(--color-green)" },
  { key: "ai", label: "AI gateway", color: "var(--color-red)" },
  { key: "synth", label: "Synthetics", color: "#b8b8be" },
  { key: "support", label: "Support", color: "#71717a" },
  { key: "other", label: "Other", color: "#52525b" },
];

const MONTHS = ["Nov '25", "Dec '25", "Jan '26", "Feb '26", "Mar '26", "Apr '26"];

const STACK = [
  // Each row: 10 categories per month (in same order as CATEGORIES)
  // values are dollars
  // Nov
  [54, 38, 41, 18, 12, 28, 8, 4, 6, 4],
  // Dec
  [62, 41, 44, 21, 13, 32, 10, 5, 7, 4],
  // Jan
  [78, 49, 51, 25, 14, 38, 18, 6, 8, 5],
  // Feb
  [92, 58, 62, 31, 15, 44, 28, 7, 10, 6],
  // Mar
  [108, 68, 78, 38, 17, 52, 42, 8, 12, 7],
  // Apr (MTD, day 22 of 30)
  [122, 78, 92, 48, 19, 60, 58, 10, 14, 8],
];

function SpendChart() {
  const W = 960;
  const H = 280;
  const PADX = 56;
  const PADTOP = 24;
  const PADBOT = 32;
  const innerW = W - PADX - 12;
  const innerH = H - PADTOP - PADBOT;

  const totals = STACK.map((m) => m.reduce((a, b) => a + b, 0));
  const max = Math.ceil((Math.max(...totals) * 1.15) / 50) * 50;
  const x = (i: number) => PADX + (i / (MONTHS.length - 1)) * innerW;
  const y = (v: number) => PADTOP + innerH - (v / max) * innerH;

  // build cumulative tops per layer
  const layers = CATEGORIES.map((cat, idx) => {
    const tops: number[] = [];
    const bots: number[] = [];
    for (let m = 0; m < MONTHS.length; m++) {
      let cum = 0;
      for (let l = 0; l <= idx; l++) cum += STACK[m][l];
      tops.push(cum);
      let cumBot = 0;
      for (let l = 0; l < idx; l++) cumBot += STACK[m][l];
      bots.push(cumBot);
    }
    let d = `M${x(0)},${y(tops[0])}`;
    for (let i = 1; i < MONTHS.length; i++) d += ` L${x(i)},${y(tops[i])}`;
    for (let i = MONTHS.length - 1; i >= 0; i--) d += ` L${x(i)},${y(bots[i])}`;
    d += " Z";
    return { ...cat, d };
  });

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
      {/* TOOLBAR */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface-2">
            {["Day", "Week", "Month", "Quarter", "Year", "Custom"].map((p, i) => (
              <button
                key={p}
                className={`px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${
                  i === 2 ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface hover:text-fg"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <div className="ml-2 inline-flex items-center gap-1 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted">
            <span className="text-fg-dim">group by</span>
            <span className="text-fg">category</span>
            <span className="text-fg-dim">▾</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {[
              ["+ region", false],
              ["env: production", true],
              ["currency: USD", true],
            ].map(([label, on]) => (
              <span
                key={label as string}
                className={`rounded-full border px-2 py-px font-mono text-[10px] ${
                  on
                    ? "border-fg/40 bg-fg/10 text-fg"
                    : "border-dashed border-line-strong bg-surface text-fg-dim hover:text-fg"
                }`}
              >
                {label as string}
              </span>
            ))}
          </div>
        </div>
        <div className="font-mono text-[10px] text-fg-muted">
          range: <span className="text-fg">Nov 1, 2025 → Apr 30, 2026</span>
        </div>
      </div>

      <div className="mb-3 flex items-baseline gap-3">
        <span className="mono-num text-[32px] font-semibold tracking-tighter">$483.21</span>
        <span className="text-[11px] text-fg-muted">MTD · Apr 2026</span>
        <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
          +12% MoM
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[300px] w-full">
        {/* grid */}
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
              <text x={PADX - 6} y={yy + 3} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
                ${Math.round(max * p)}
              </text>
            </g>
          );
        })}

        {/* layers */}
        {layers.map((l) => (
          <path key={l.key} d={l.d} fill={l.color} fillOpacity={0.85} stroke={l.color} strokeWidth="0.6" />
        ))}

        {/* month ticks */}
        {MONTHS.map((m, i) => (
          <text key={m} x={x(i)} y={H - 12} textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
            {m}
          </text>
        ))}

        {/* MTD marker */}
        <line
          x1={x(MONTHS.length - 1)}
          y1={PADTOP - 4}
          x2={x(MONTHS.length - 1)}
          y2={PADTOP + innerH}
          stroke="var(--color-fg-muted)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text x={x(MONTHS.length - 1) - 6} y={PADTOP - 6} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-muted)">
          MTD (day 22)
        </text>
      </svg>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
        {layers.map((l) => (
          <span key={l.key} className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm" style={{ background: l.color }} />
            {l.label}
          </span>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BREAKDOWN TABLE — by category
   ========================================================================= */

const BREAKDOWN_ROWS: Array<{
  cat: string;
  mtd: number;
  last: number;
  forecast: number;
  spark: string;
}> = [
  { cat: "Verifications", mtd: 122.4, last: 108.2, forecast: 156.8, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
  { cat: "KV ops", mtd: 78.6, last: 68.4, forecast: 102.0, spark: "M0,18 L20,17 L40,15 L60,13 L80,10" },
  { cat: "DB queries", mtd: 92.1, last: 78.2, forecast: 118.0, spark: "M0,17 L20,15 L40,13 L60,10 L80,7" },
  { cat: "Egress", mtd: 48.3, last: 38.0, forecast: 64.0, spark: "M0,18 L10,17 L20,16 L30,16 L40,14 L50,11 L60,8 L70,4 L80,2" },
  { cat: "Audit storage", mtd: 18.9, last: 17.4, forecast: 22.0, spark: "M0,18 L20,17 L40,17 L60,16 L80,16" },
  { cat: "Compute (deploys)", mtd: 60.2, last: 52.1, forecast: 74.0, spark: "M0,17 L20,16 L40,14 L60,12 L80,10" },
  { cat: "AI gateway", mtd: 58.4, last: 42.0, forecast: 88.0, spark: "M0,18 L10,17 L20,15 L30,12 L40,10 L50,8 L60,6 L70,4 L80,2" },
  { cat: "Synthetics", mtd: 9.8, last: 8.4, forecast: 12.0, spark: "M0,17 L80,17" },
  { cat: "Support", mtd: 14.0, last: 12.0, forecast: 14.0, spark: "M0,17 L80,17" },
  { cat: "Other", mtd: 8.5, last: 7.2, forecast: 10.0, spark: "M0,17 L80,17" },
];

function BreakdownTable() {
  const total = BREAKDOWN_ROWS.reduce((a, r) => a + r.mtd, 0);
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Cost breakdown by category</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 categories · MTD · last month · trend · forecast · share</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <a href="#" className="text-fg-muted hover:text-fg">CSV ↓</a>
          <a href="#" className="text-fg-muted hover:text-fg">JSON ↓</a>
        </div>
      </div>
      <div className="grid grid-cols-[1.6fr_90px_90px_120px_90px_60px_50px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>category</span>
        <span className="text-right">MTD</span>
        <span className="text-right">last</span>
        <span className="text-right">delta · trend</span>
        <span className="text-right">forecast</span>
        <span className="text-right">share</span>
        <span />
      </div>
      {BREAKDOWN_ROWS.map((r) => {
        const delta = ((r.mtd - r.last) / r.last) * 100;
        const up = delta >= 0;
        const share = (r.mtd / total) * 100;
        return (
          <div key={r.cat} className="grid grid-cols-[1.6fr_90px_90px_120px_90px_60px_50px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
            <span className="text-fg">{r.cat}</span>
            <span className="mono-num text-right text-fg">${r.mtd.toFixed(2)}</span>
            <span className="mono-num text-right text-fg-muted">${r.last.toFixed(2)}</span>
            <span className={`mono-num inline-flex items-center justify-end gap-2 text-right text-[11px] ${up ? "text-amber" : "text-green"}`}>
              {up ? "↑" : "↓"} {Math.abs(delta).toFixed(1)}%
              <svg className="h-4 w-12" viewBox="0 0 80 22">
                <path d={r.spark} fill="none" stroke={up ? "var(--color-amber)" : "var(--color-green)"} strokeWidth="1.4" />
              </svg>
            </span>
            <span className="mono-num text-right text-fg-muted">${r.forecast.toFixed(0)}</span>
            <span className="mono-num text-right text-fg-dim">{share.toFixed(1)}%</span>
            <span className="block h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${share * 2.5}%` }} />
            </span>
          </div>
        );
      })}
      <div className="grid grid-cols-[1.6fr_90px_90px_120px_90px_60px_50px] items-center gap-3 border-t border-line-strong bg-surface-2 px-5 py-3 font-mono text-[12px]">
        <span className="uppercase tracking-wider text-fg-muted">Total · MTD</span>
        <span className="mono-num text-right text-[14px] font-semibold text-fg">${total.toFixed(2)}</span>
        <span className="mono-num text-right text-fg-muted">$432.18</span>
        <span className="mono-num text-right text-amber">↑ 12.0%</span>
        <span className="mono-num text-right text-fg">$612.00</span>
        <span className="mono-num text-right text-fg-dim">100%</span>
        <span />
      </div>
    </section>
  );
}

/* =========================================================================
   BY API
   ========================================================================= */

const APIS: Array<{ name: string; env: string; cost: number; ver: number; kv: number; db: number; eg: number; ai: number }> = [
  { name: "production-api", env: "production", cost: 412.18, ver: 122, kv: 78, db: 92, eg: 48, ai: 58 },
  { name: "staging-api", env: "staging", cost: 38.74, ver: 12, kv: 8, db: 9, eg: 4, ai: 0 },
  { name: "sdk-issued", env: "production", cost: 21.4, ver: 8, kv: 4, db: 5, eg: 2, ai: 0 },
  { name: "billing-portal", env: "production", cost: 10.89, ver: 3, kv: 2, db: 2, eg: 1, ai: 0 },
];

function ByApi() {
  const max = Math.max(...APIS.map((a) => a.cost));
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">By API</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 APIs · cost composition shown stacked per row</div>
        </div>
        <Link to="/app/api" className="text-[11px] text-fg-muted hover:text-fg">All APIs →</Link>
      </div>
      <div className="grid grid-cols-[1.4fr_2.2fr_100px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>api</span>
        <span>composition</span>
        <span className="text-right">MTD cost</span>
      </div>
      {APIS.map((a) => {
        const total = a.ver + a.kv + a.db + a.eg + a.ai;
        const pct = (n: number) => `${(n / total) * 100}%`;
        const widthPct = (a.cost / max) * 100;
        return (
          <Link
            key={a.name}
            to="/app/api"
            className="grid grid-cols-[1.4fr_2.2fr_100px] items-center gap-3 border-t border-line px-5 py-3 text-[12px] hover:bg-surface-2"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-fg-muted" />
                <span className="text-[13px] font-medium text-fg">{a.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{a.env}</span>
              </div>
              <div className="mt-1 font-mono text-[10px] text-fg-dim">
                ver ${a.ver} · kv ${a.kv} · db ${a.db} · eg ${a.eg} · ai ${a.ai}
              </div>
            </div>
            <div className="min-w-0">
              <div className="flex h-3 w-full overflow-hidden rounded bg-surface-2" style={{ maxWidth: `${widthPct}%` }}>
                <span style={{ width: pct(a.ver), background: "var(--color-cyan)" }} />
                <span style={{ width: pct(a.kv), background: "var(--color-fg)" }} />
                <span style={{ width: pct(a.db), background: "var(--color-purple)" }} />
                <span style={{ width: pct(a.eg), background: "var(--color-amber)" }} />
                <span style={{ width: pct(a.ai), background: "var(--color-red)" }} />
              </div>
              <div className="mt-1.5 flex flex-wrap gap-3 font-mono text-[10px] text-fg-dim">
                <span>verifications {((a.ver / total) * 100).toFixed(0)}%</span>
                <span>kv {((a.kv / total) * 100).toFixed(0)}%</span>
                <span>db {((a.db / total) * 100).toFixed(0)}%</span>
                <span>egress {((a.eg / total) * 100).toFixed(0)}%</span>
                <span>ai {((a.ai / total) * 100).toFixed(0)}%</span>
              </div>
            </div>
            <span className="mono-num text-right text-[13px] font-medium text-fg">${a.cost.toFixed(2)}</span>
          </Link>
        );
      })}
    </section>
  );
}

/* =========================================================================
   BY IDENTITY — top customers by cost-to-serve
   ========================================================================= */

const IDENTITIES: Array<{ name: string; spend: number; revenue: number; margin: number }> = [
  { name: "fireworks-ai", spend: 48.21, revenue: 3200, margin: 92 },
  { name: "cal.com", spend: 42.18, revenue: 2400, margin: 91 },
  { name: "mintlify", spend: 28.12, revenue: 1800, margin: 88 },
  { name: "midday", spend: 22.41, revenue: 1200, margin: 86 },
  { name: "dub", spend: 18.4, revenue: 800, margin: 81 },
  { name: "papermark", spend: 14.2, revenue: 600, margin: 79 },
  { name: "trigger.dev", spend: 12.8, revenue: 800, margin: 86 },
  { name: "openstatus", spend: 9.8, revenue: 200, margin: 51 },
  { name: "polar.sh", spend: 8.4, revenue: 400, margin: 80 },
  { name: "morph-ai", spend: 6.2, revenue: 0, margin: -100 },
];

function ByIdentity() {
  const max = Math.max(...IDENTITIES.map((i) => i.spend));
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">By identity · ROI per customer</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 10 customers by cost-to-serve · MTD</div>
        </div>
        <Link to="/app/identity" className="text-[11px] text-fg-muted hover:text-fg">All identities →</Link>
      </div>
      <div className="grid grid-cols-[1.5fr_1.5fr_100px_100px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>customer</span>
        <span>cost relative</span>
        <span className="text-right">cost</span>
        <span className="text-right">revenue MTD</span>
        <span className="text-right">margin</span>
      </div>
      {IDENTITIES.map((id) => {
        const w = (id.spend / max) * 100;
        const negative = id.margin < 0;
        return (
          <Link
            key={id.name}
            to="/app/customer"
            className="grid grid-cols-[1.5fr_1.5fr_100px_100px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2"
          >
            <span className="font-mono text-[12px] text-fg">{id.name}</span>
            <span className="block h-2 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${negative ? "bg-red" : "bg-fg-muted"}`}
                style={{ width: `${w}%` }}
              />
            </span>
            <span className="mono-num text-right text-fg">${id.spend.toFixed(2)}</span>
            <span className="mono-num text-right text-fg-muted">${id.revenue.toLocaleString()}</span>
            <span className={`mono-num text-right text-[12px] font-semibold ${negative ? "text-red" : id.margin < 70 ? "text-amber" : "text-green"}`}>
              {id.margin}%
            </span>
          </Link>
        );
      })}
    </section>
  );
}

/* =========================================================================
   BY REGION
   ========================================================================= */

function ByRegion() {
  const regions = [
    { code: "iad1", name: "us-east-1 · Virginia", spend: 218.4, eg: 124.2, share: 45 },
    { code: "lhr1", name: "eu-west-2 · London", spend: 142.8, eg: 84.4, share: 30 },
    { code: "bom1", name: "ap-south-1 · Mumbai", spend: 84.2, eg: 62.0, share: 17, anomaly: true },
    { code: "gru1", name: "sa-east-1 · São Paulo", spend: 38.0, eg: 18.4, share: 8 },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">By region</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 regions · egress dominates · ap-south-1 flagged for review</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Egress drilldown →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {regions.map((r) => {
          const egPct = (r.eg / r.spend) * 100;
          return (
            <div key={r.code} className={`relative bg-surface px-5 py-4 ${r.anomaly ? "ring-1 ring-inset ring-amber/30" : ""}`}>
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${r.anomaly ? "bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.6)]" : "bg-fg-muted"}`} />
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg">{r.code}</span>
              </div>
              <div className="mt-1 text-[11px] text-fg-muted">{r.name}</div>
              <div className="mt-2 mono-num text-[20px] font-semibold tracking-tighter">${r.spend.toFixed(2)}</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{r.share}% of total</div>
              <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-amber" style={{ width: `${egPct}%` }} />
              </div>
              <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
                <span>egress ${r.eg.toFixed(0)}</span>
                <span>{egPct.toFixed(0)}%</span>
              </div>
              {r.anomaly && (
                <div className="mt-2 inline-flex rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  anomaly
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   ANOMALIES
   ========================================================================= */

function Anomalies() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.02]">
      <div className="flex items-center justify-between border-b border-amber/20 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md border border-amber/40 bg-amber/10 font-mono text-[12px] text-amber">⚠</span>
          <div>
            <h3 className="text-[13px] font-semibold tracking-tight">Cost anomalies detected</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">2 spending patterns deviating from baseline · auto-detected by AI</div>
          </div>
        </div>
        <a href="#" className="text-[11px] text-amber hover:text-fg">Tune detection →</a>
      </div>
      {[
        {
          title: "Egress to ap-south-1 spiked +320% on Apr 28",
          body: "bom1 sent 412 GB to auth-cache·iad in 24h vs ~98 GB baseline. Likely a missing regional cache replica forcing cross-region traffic at 4× rate.",
          delta: "+$48 / day if persists",
          status: "ongoing",
          spark: "M0,18 L20,17 L40,16 L60,8 L80,2",
        },
        {
          title: "AI gateway spend doubled in last 7 days",
          body: "AI gateway costs jumped from $4.2/day to $8.4/day on Apr 24 after the policy-ai feature went GA for fireworks-ai. Trend continues.",
          delta: "+$130 / mo if sustained",
          status: "expanding",
          spark: "M0,18 L20,17 L40,16 L60,11 L80,4",
        },
      ].map((a, i) => (
        <div key={i} className="border-t border-amber/15 px-5 py-4 first:border-t-0">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-fg">{a.title}</span>
                <span className="rounded-full border border-amber/40 bg-amber/[0.08] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  {a.status}
                </span>
              </div>
              <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{a.body}</div>
              <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[10px] text-amber">
                <span>{a.delta}</span>
                <svg className="h-4 w-16" viewBox="0 0 80 22">
                  <path d={a.spark} fill="none" stroke="var(--color-amber)" strokeWidth="1.4" />
                </svg>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-1.5 font-mono text-[10px]">
              <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-2.5 py-1 text-amber hover:bg-amber/15">
                Investigate
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
                Snooze 24h
              </button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SAVED VIEWS
   ========================================================================= */

function SavedViews() {
  const views = [
    { name: "Daily cost dashboard", sub: "all categories · 30d", on: true },
    { name: "Per-customer ROI", sub: "by identity · MTD", on: false },
    { name: "Pre-launch cost", sub: "compute + ai gateway · staging", on: false },
    { name: "End of quarter forecast", sub: "all · YoY · QoQ", on: false },
  ];
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-3.5">
      <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-wider">
        <span className="text-fg-muted">Saved views</span>
        <span className="h-px flex-1 bg-line" />
        <a href="#" className="text-fg-muted hover:text-fg">+ Save current view</a>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {views.map((v) => (
          <button
            key={v.name}
            className={`group inline-flex flex-col items-start gap-0.5 rounded-md border px-3 py-1.5 ${
              v.on
                ? "border-fg/30 bg-fg/[0.04]"
                : "border-line-strong bg-surface hover:border-fg-muted"
            }`}
          >
            <span className={`text-[12px] font-medium ${v.on ? "text-fg" : "text-fg-muted"}`}>{v.name}</span>
            <span className="font-mono text-[10px] text-fg-dim">{v.sub}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   OPTIMIZATIONS — cost-only recs
   ========================================================================= */

function Optimizations() {
  const recs = [
    {
      title: "412 keys haven't been used in 30 days",
      body: "Archive to free up identity slots and reduce key.verify overhead. Restorable for 90 days.",
      save: "$48 / mo",
      severity: "amber" as const,
      cta: "Review stale keys",
      ctaTo: "/app/api" as const,
    },
    {
      title: "8 KV namespaces with 0 reads in 14 days",
      body: "Idle namespaces still incur baseline storage cost. Two of them store 240 MB you haven't touched since Jan.",
      save: "$32 / mo",
      severity: "amber" as const,
      cta: "View KV namespaces",
    },
    {
      title: "Datadog drain forwarding 84% health-check noise",
      body: "Apply path != /healthz filter to drop 2.7M events/day without affecting alerting coverage.",
      save: "$84 / mo",
      severity: "cyan" as const,
      cta: "Apply filter",
    },
    {
      title: "Audit retention is 90 days, but most queries cover < 30 days",
      body: "Of 1,247 audit queries last 30d, 96% queried <30 day windows. Reducing retention saves 14.2 GB on ClickHouse.",
      save: "$23 / mo",
      severity: "cyan" as const,
      cta: "Configure retention",
    },
  ];
  const total = 187;
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Optimization suggestions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            4 cost wins · est. <span className="text-green">${total} / mo</span> savings if all applied
          </div>
        </div>
        <Link to="/app/advisor" className="text-[11px] text-fg-muted hover:text-fg">Open advisor →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        {recs.map((s, i) => {
          const sev =
            s.severity === "amber"
              ? "border-amber/25 bg-amber/[0.03]"
              : "border-cyan/30 bg-cyan/[0.04]";
          const sevText = s.severity === "amber" ? "text-amber" : "text-cyan";
          return (
            <div key={i} className="bg-surface px-5 py-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`size-1.5 rounded-full ${s.severity === "amber" ? "bg-amber" : "bg-cyan"}`} />
                    <span className="text-[12.5px] font-medium text-fg">{s.title}</span>
                  </div>
                  <div className="mt-1 pl-3.5 text-[11.5px] leading-snug text-fg-muted">{s.body}</div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1.5">
                  <span className={`mono-num rounded border px-1.5 py-px text-[10px] uppercase tracking-wider ${sev} ${sevText}`}>
                    save {s.save}
                  </span>
                </div>
              </div>
              <div className="mt-3 flex justify-end border-t border-line pt-2.5 font-mono text-[10px]">
                {s.ctaTo ? (
                  <Link to={s.ctaTo} className="text-fg-muted hover:text-fg">{s.cta} →</Link>
                ) : (
                  <a href="#" className="text-fg-muted hover:text-fg">{s.cta} →</a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
