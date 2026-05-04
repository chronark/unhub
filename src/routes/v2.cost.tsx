import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/cost")({
  component: CostPage,
});

function CostPage() {
  return (
    <div className="mx-auto max-w-6xl px-2 py-8">
      <Header />
      <Hero />
      <SpendChart />
      <BreakdownTable />
      <ByApi />
      <ByIdentity />
      <ByRegion />
      <Anomalies />
      <SavedViews />
      <Optimizations />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-12">
      <div className="flex items-start justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">
            Cost explorer
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Where your spend is going this month, what it looks like next,
            and what to fix.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Export CSV
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            New budget
          </button>
          <Link
            to="/v2/billing"
            className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90"
          >
            Plan & billing
          </Link>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — one primary insight, two supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-14">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        Month to date · Apr 2026
      </div>
      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="mono-num text-[64px] font-semibold leading-none tracking-tighter text-fg">
            $483<span className="text-[36px] text-fg-muted">.21</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-[14px] text-fg-muted">
            <span className="rounded-full border border-amber/30 bg-amber/[0.07] px-2 py-px font-mono text-[11px] uppercase tracking-wider text-amber">
              +12% MoM
            </span>
            <span>up from $432.18 in March</span>
          </div>
        </div>

        <div className="border-l border-line pl-6">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Forecast · period end
          </div>
          <div className="mono-num mt-3 text-[32px] font-semibold tracking-tighter text-amber">
            $612
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            ±$54 at 90% confidence · $117 of $600 budget left
          </div>
        </div>

        <div className="border-l border-line pl-6">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Anomalies
          </div>
          <div className="mono-num mt-3 text-[32px] font-semibold tracking-tighter text-amber">
            2
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            Egress to ap-south-1 · AI gateway spend
          </div>
        </div>
      </div>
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
  [54, 38, 41, 18, 12, 28, 8, 4, 6, 4],
  [62, 41, 44, 21, 13, 32, 10, 5, 7, 4],
  [78, 49, 51, 25, 14, 38, 18, 6, 8, 5],
  [92, 58, 62, 31, 15, 44, 28, 7, 10, 6],
  [108, 68, 78, 38, 17, 52, 42, 8, 12, 7],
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
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Spend over time
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Six months, stacked by category
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center overflow-hidden rounded-md border border-line-strong">
            {["Day", "Week", "Month", "Quarter"].map((p, i) => (
              <button
                key={p}
                className={`px-3 py-1.5 font-mono text-[11px] ${
                  i === 2 ? "bg-fg text-canvas" : "bg-surface text-fg-muted hover:text-fg"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface px-6 py-6">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-[300px] w-full">
          {[0, 0.25, 0.5, 0.75, 1].map((p) => {
            const yy = PADTOP + innerH * (1 - p);
            return (
              <g key={p}>
                <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
                <text x={PADX - 8} y={yy + 3} textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">
                  ${Math.round(max * p)}
                </text>
              </g>
            );
          })}

          {layers.map((l) => (
            <path key={l.key} d={l.d} fill={l.color} fillOpacity={0.85} stroke={l.color} strokeWidth="0.6" />
          ))}

          {MONTHS.map((m, i) => (
            <text key={m} x={x(i)} y={H - 12} textAnchor="middle" className="font-mono text-[10px]" fill="var(--color-fg-dim)">
              {m}
            </text>
          ))}

          <line
            x1={x(MONTHS.length - 1)}
            y1={PADTOP - 4}
            x2={x(MONTHS.length - 1)}
            y2={PADTOP + innerH}
            stroke="var(--color-fg-muted)"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <text x={x(MONTHS.length - 1) - 8} y={PADTOP - 6} textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-muted)">
            MTD · day 22
          </text>
        </svg>

        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4 font-mono text-[11px] text-fg-muted">
          {layers.map((l) => (
            <span key={l.key} className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-sm" style={{ background: l.color }} />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 font-mono text-[11px] text-fg-dim">
        Range: Nov 1, 2025 → Apr 30, 2026 · env: production · USD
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
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Breakdown
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Where the money goes
          </h2>
        </div>
        <div className="flex gap-3 font-mono text-[11px]">
          <a href="#" className="text-fg-muted hover:text-fg">CSV</a>
          <a href="#" className="text-fg-muted hover:text-fg">JSON</a>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_110px_140px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Category</span>
          <span className="text-right">MTD</span>
          <span className="text-right">Trend</span>
          <span className="text-right">Forecast</span>
        </div>
        {BREAKDOWN_ROWS.map((r) => {
          const delta = ((r.mtd - r.last) / r.last) * 100;
          const up = delta >= 0;
          const share = (r.mtd / total) * 100;
          return (
            <div
              key={r.cat}
              className="grid grid-cols-[2fr_110px_140px_110px] items-center gap-4 border-t border-line px-6 py-4 text-[14px] hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="text-fg">{r.cat}</div>
                <div className="mt-1.5 h-[3px] w-40 overflow-hidden rounded bg-surface-2">
                  <span
                    className="block h-full bg-fg-muted"
                    style={{ width: `${Math.min(100, share * 2.5)}%` }}
                  />
                </div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">
                  {share.toFixed(1)}% of total
                </div>
              </div>
              <span className="mono-num text-right text-fg">${r.mtd.toFixed(2)}</span>
              <span className={`mono-num inline-flex items-center justify-end gap-2 text-right text-[13px] ${up ? "text-amber" : "text-green"}`}>
                {up ? "+" : "−"}
                {Math.abs(delta).toFixed(1)}%
                <svg className="h-4 w-12" viewBox="0 0 80 22">
                  <path d={r.spark} fill="none" stroke={up ? "var(--color-amber)" : "var(--color-green)"} strokeWidth="1.4" />
                </svg>
              </span>
              <span className="mono-num text-right text-fg-muted">${r.forecast.toFixed(0)}</span>
            </div>
          );
        })}
        <div className="grid grid-cols-[2fr_110px_140px_110px] items-center gap-4 border-t border-line-strong bg-surface-2 px-6 py-4 text-[14px]">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Total · MTD
          </span>
          <span className="mono-num text-right font-semibold text-fg">${total.toFixed(2)}</span>
          <span className="mono-num text-right text-amber">+12.0%</span>
          <span className="mono-num text-right text-fg">$612</span>
        </div>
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
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            By API
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Production-api drives 85% of spend
          </h2>
        </div>
        <Link to="/v2/api" className="text-[13px] text-fg-muted hover:text-fg">
          All APIs →
        </Link>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        {APIS.map((a, i) => {
          const total = a.ver + a.kv + a.db + a.eg + a.ai;
          const pct = (n: number) => `${(n / total) * 100}%`;
          const widthPct = (a.cost / max) * 100;
          return (
            <Link
              key={a.name}
              to="/v2/api"
              className={`block px-6 py-5 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <div className="flex items-center justify-between gap-6">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[15px] font-medium text-fg">{a.name}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                      {a.env}
                    </span>
                  </div>
                </div>
                <span className="mono-num shrink-0 text-[16px] font-medium text-fg">
                  ${a.cost.toFixed(2)}
                </span>
              </div>
              <div className="mt-3 flex h-2 w-full overflow-hidden rounded bg-surface-2" style={{ maxWidth: `${widthPct}%` }}>
                <span style={{ width: pct(a.ver), background: "var(--color-cyan)" }} />
                <span style={{ width: pct(a.kv), background: "var(--color-fg)" }} />
                <span style={{ width: pct(a.db), background: "var(--color-purple)" }} />
                <span style={{ width: pct(a.eg), background: "var(--color-amber)" }} />
                <span style={{ width: pct(a.ai), background: "var(--color-red)" }} />
              </div>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-fg-dim">
                <span>verifications ${a.ver}</span>
                <span>kv ${a.kv}</span>
                <span>db ${a.db}</span>
                <span>egress ${a.eg}</span>
                <span>ai ${a.ai}</span>
              </div>
            </Link>
          );
        })}
      </div>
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
  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            By identity
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            ROI per customer
          </h2>
        </div>
        <Link to="/v2/identity" className="text-[13px] text-fg-muted hover:text-fg">
          All identities →
        </Link>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_110px_140px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Customer</span>
          <span className="text-right">Cost</span>
          <span className="text-right">Revenue</span>
          <span className="text-right">Margin</span>
        </div>
        {IDENTITIES.map((id) => {
          const negative = id.margin < 0;
          const marginColor = negative
            ? "text-red"
            : id.margin < 70
              ? "text-amber"
              : "text-green";
          return (
            <Link
              key={id.name}
              to="/v2/customer"
              className="grid grid-cols-[2fr_110px_140px_90px] items-center gap-4 border-t border-line px-6 py-4 text-[14px] hover:bg-surface-2"
            >
              <span className="font-mono text-fg">{id.name}</span>
              <span className="mono-num text-right text-fg">${id.spend.toFixed(2)}</span>
              <span className="mono-num text-right text-fg-muted">
                ${id.revenue.toLocaleString()}
              </span>
              <span className={`mono-num text-right font-semibold ${marginColor}`}>
                {id.margin}%
              </span>
            </Link>
          );
        })}
      </div>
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
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            By region
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Egress dominates · ap-south-1 flagged
          </h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Egress drilldown →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {regions.map((r) => {
          const egPct = (r.eg / r.spend) * 100;
          return (
            <div
              key={r.code}
              className={`rounded-xl border bg-surface px-5 py-5 ${r.anomaly ? "border-amber/40" : "border-line"}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[12px] uppercase tracking-wider text-fg">
                  {r.code}
                </span>
                {r.anomaly && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                    Anomaly
                  </span>
                )}
              </div>
              <div className="mt-1 text-[12px] text-fg-muted">{r.name}</div>
              <div className="mono-num mt-5 text-[28px] font-semibold leading-none tracking-tighter">
                ${r.spend.toFixed(2)}
              </div>
              <div className="mt-2 font-mono text-[11px] text-fg-dim">
                {r.share}% of total
              </div>
              <div className="mt-5 h-1 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-amber" style={{ width: `${egPct}%` }} />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-fg-dim">
                <span>egress ${r.eg.toFixed(0)}</span>
                <span>{egPct.toFixed(0)}%</span>
              </div>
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
  const items = [
    {
      title: "Egress to ap-south-1 spiked +320% on Apr 28",
      body: "bom1 sent 412 GB to auth-cache·iad in 24h vs ~98 GB baseline. Likely a missing regional cache replica forcing cross-region traffic at 4× rate.",
      delta: "+$48 / day if persists",
      status: "ongoing",
    },
    {
      title: "AI gateway spend doubled in last 7 days",
      body: "AI gateway costs jumped from $4.2/day to $8.4/day on Apr 24 after the policy-ai feature went GA for fireworks-ai. Trend continues.",
      delta: "+$130 / mo if sustained",
      status: "expanding",
    },
  ];

  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-amber">
            Anomalies · 2 detected
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Patterns deviating from baseline
          </h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Tune detection →
        </a>
      </div>

      <div className="space-y-4">
        {items.map((a) => (
          <div
            key={a.title}
            className="rounded-xl border border-amber/30 bg-amber/[0.02] px-6 py-5"
          >
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="text-[16px] font-medium text-fg">{a.title}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-amber">
                    {a.status}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-fg-muted">
                  {a.body}
                </p>
                <div className="mt-4 mono-num text-[13px] font-medium text-amber">
                  {a.delta}
                </div>
              </div>
              <div className="flex shrink-0 flex-col gap-2">
                <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 font-mono text-[11px] text-amber hover:bg-amber/15">
                  Investigate
                </button>
                <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
                  Snooze 24h
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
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
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Saved views
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Pinned reports
          </h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          + Save current view
        </a>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {views.map((v) => (
          <button
            key={v.name}
            className={`rounded-xl border bg-surface px-5 py-4 text-left ${
              v.on ? "border-fg/40" : "border-line hover:border-line-strong"
            }`}
          >
            <div className={`text-[14px] font-medium ${v.on ? "text-fg" : "text-fg-muted"}`}>
              {v.name}
            </div>
            <div className="mt-1.5 font-mono text-[11px] text-fg-dim">{v.sub}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   OPTIMIZATIONS
   ========================================================================= */

function Optimizations() {
  const recs = [
    {
      title: "412 keys haven't been used in 30 days",
      body: "Archive to free up identity slots and reduce key.verify overhead. Restorable for 90 days.",
      save: "$48 / mo",
      cta: "Review stale keys",
      ctaTo: "/v2/api" as const,
    },
    {
      title: "8 KV namespaces with 0 reads in 14 days",
      body: "Idle namespaces still incur baseline storage cost. Two of them store 240 MB you haven't touched since Jan.",
      save: "$32 / mo",
      cta: "View KV namespaces",
    },
    {
      title: "Datadog drain forwarding 84% health-check noise",
      body: "Apply path != /healthz filter to drop 2.7M events/day without affecting alerting coverage.",
      save: "$84 / mo",
      cta: "Apply filter",
    },
    {
      title: "Audit retention is 90 days, but most queries cover < 30 days",
      body: "Of 1,247 audit queries last 30d, 96% queried <30 day windows. Reducing retention saves 14.2 GB on ClickHouse.",
      save: "$23 / mo",
      cta: "Configure retention",
    },
  ];
  const total = 187;
  return (
    <section className="mb-4">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-green">
            Optimizations · ${total} / mo
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">
            Cost wins if you apply all four
          </h2>
        </div>
        <Link to="/v2/advisor" className="text-[13px] text-fg-muted hover:text-fg">
          Open advisor →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {recs.map((s) => (
          <div key={s.title} className="rounded-xl border border-line bg-surface px-6 py-5">
            <div className="flex items-start justify-between gap-4">
              <div className="text-[15px] font-medium leading-snug text-fg">
                {s.title}
              </div>
              <span className="mono-num shrink-0 font-mono text-[12px] font-medium text-green">
                {s.save}
              </span>
            </div>
            <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{s.body}</p>
            <div className="mt-5 border-t border-line pt-3 font-mono text-[11px]">
              {s.ctaTo ? (
                <Link to={s.ctaTo} className="text-fg-muted hover:text-fg">
                  {s.cta} →
                </Link>
              ) : (
                <a href="#" className="text-fg-muted hover:text-fg">
                  {s.cta} →
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
