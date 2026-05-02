import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/carbon")({
  component: CarbonPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function CarbonPage() {
  return (
    <>
      <Header />
      <PostureBanner />
      <KpiStrip />
      <EmissionsChart />
      <RegionGrid />
      <FeatureTable />
      <AiGatewayCard />
      <CustomerReceiptsCard />
      <OffsetsCard />
      <EthicalCompute />
      <ReportingCard />
      <RoadmapTimeline />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Carbon footprint</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Carbon footprint</h1>
          <p className="mt-2 text-sm text-fg-muted">
            Compute, network, and storage emissions ·{" "}
            <strong className="font-mono text-fg">4.2 tCO2e</strong> this month ·{" "}
            <strong className="text-green">−28% YoY</strong> · Net-zero target{" "}
            <strong className="text-fg">2027</strong>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Annual report PDF</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📊 GHG-Protocol export</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Purchase offsets</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="mb-4 overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.04] to-surface">
      <div className="flex flex-wrap items-center gap-4 px-6 py-5">
        <span className="grid size-12 place-items-center rounded-full border border-cyan/40 bg-cyan/[0.06] font-mono text-[18px] text-cyan">↗</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-[18px] font-semibold tracking-tight text-fg">On track for 2027 net-zero</h2>
            <span className="rounded-full border border-cyan/40 bg-cyan/[0.08] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              verified by Watershed
            </span>
          </div>
          <p className="mt-1 text-[12px] text-fg-muted">
            <strong className="text-fg">84%</strong> renewable-powered regions · offsets purchased for remaining{" "}
            <strong className="text-fg">16%</strong> · <strong className="text-fg">100%</strong> Scope-2 covered ·{" "}
            <strong className="text-fg">B-Corp</strong> recertification due <span className="font-mono">Q3 2026</span>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-line bg-line">
          <div className="bg-surface px-4 py-2.5 text-center">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">2024</div>
            <div className="mono-num text-[14px] font-semibold text-fg">15.0 t</div>
          </div>
          <div className="bg-surface px-4 py-2.5 text-center">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">2025</div>
            <div className="mono-num text-[14px] font-semibold text-fg">5.8 t</div>
          </div>
          <div className="bg-cyan/[0.04] px-4 py-2.5 text-center ring-1 ring-inset ring-cyan/20">
            <div className="font-mono text-[9px] uppercase tracking-wider text-cyan">2026 / mo</div>
            <div className="mono-num text-[14px] font-semibold text-cyan">4.2 t</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 6 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Monthly CO2e", v: "4.2", unit: " t", delta: "Apr 2026", color: "fg" as const },
    { lbl: "Per million reqs", v: "12", unit: " g", delta: "↓ 34% YoY", color: "green" as const },
    { lbl: "Renewables", v: "84", unit: "%", delta: "84% solar / wind / hydro", color: "fg" as const },
    { lbl: "Offsets purchased", v: "$412", delta: "DAC + forestry", color: "fg" as const },
    { lbl: "Reduction YoY", v: "−28", unit: "%", delta: "vs Apr 2025", color: "green" as const },
    { lbl: "Reduction since 2024", v: "−72", unit: "%", delta: "since baseline", color: "green" as const },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold leading-none tracking-tighter ${x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-1.5 text-[10px] ${x.color === "green" ? "text-green" : "text-fg-muted"}`}>
            {x.delta}
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   EMISSIONS CHART — stacked area over 12 months
   ========================================================================= */

const EM_CATEGORIES = [
  { key: "compute", label: "Compute", color: "var(--color-cyan)" },
  { key: "storage", label: "Storage", color: "var(--color-purple)" },
  { key: "network", label: "Network", color: "var(--color-amber)" },
  { key: "other", label: "Other", color: "var(--color-fg-muted)" },
];

const EM_MONTHS = [
  "May", "Jun", "Jul", "Aug", "Sep", "Oct",
  "Nov", "Dec", "Jan", "Feb", "Mar", "Apr",
];

// kg CO2e per category per month, trending down
const EM_STACK: number[][] = [
  // [compute, storage, network, other]
  [3200, 1400, 920, 380],   // May 2025
  [3100, 1380, 890, 360],   // Jun
  [2980, 1360, 860, 340],   // Jul
  [2820, 1320, 820, 320],   // Aug
  [2680, 1280, 780, 300],   // Sep
  [2540, 1240, 740, 280],   // Oct
  [2420, 1200, 700, 260],   // Nov
  [2280, 1180, 680, 240],   // Dec
  [2180, 1140, 640, 220],   // Jan 2026
  [2080, 1100, 600, 200],   // Feb
  [1980, 1060, 580, 180],   // Mar
  [1880, 1020, 540, 160],   // Apr
];

function EmissionsChart() {
  const W = 960;
  const H = 280;
  const PADX = 56;
  const PADTOP = 24;
  const PADBOT = 32;
  const innerW = W - PADX - 12;
  const innerH = H - PADTOP - PADBOT;

  const totals = EM_STACK.map((m) => m.reduce((a, b) => a + b, 0));
  const max = Math.ceil((Math.max(...totals) * 1.15) / 1000) * 1000;
  const x = (i: number) => PADX + (i / (EM_MONTHS.length - 1)) * innerW;
  const y = (v: number) => PADTOP + innerH - (v / max) * innerH;

  const layers = EM_CATEGORIES.map((cat, idx) => {
    const tops: number[] = [];
    const bots: number[] = [];
    for (let m = 0; m < EM_MONTHS.length; m++) {
      let cum = 0;
      for (let l = 0; l <= idx; l++) cum += EM_STACK[m][l];
      tops.push(cum);
      let cumBot = 0;
      for (let l = 0; l < idx; l++) cumBot += EM_STACK[m][l];
      bots.push(cumBot);
    }
    let d = `M${x(0)},${y(tops[0])}`;
    for (let i = 1; i < EM_MONTHS.length; i++) d += ` L${x(i)},${y(tops[i])}`;
    for (let i = EM_MONTHS.length - 1; i >= 0; i--) d += ` L${x(i)},${y(bots[i])}`;
    d += " Z";
    return { ...cat, d };
  });

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface-2">
            {["3M", "6M", "12M", "YTD", "All"].map((p, i) => (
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
          <span className="ml-2 inline-flex items-center gap-1 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted">
            <span className="text-fg-dim">unit</span>
            <span className="text-fg">kg CO2e</span>
            <span className="text-fg-dim">▾</span>
          </span>
        </div>
        <div className="font-mono text-[10px] text-fg-muted">
          range: <span className="text-fg">May 2025 → Apr 2026</span>
        </div>
      </div>

      <div className="mb-3 flex items-baseline gap-3">
        <span className="mono-num text-[32px] font-semibold tracking-tighter">3,600 <span className="text-[16px] text-fg-muted">kg CO2e</span></span>
        <span className="text-[11px] text-fg-muted">Apr 2026 · trending down</span>
        <span className="rounded-full border border-green/30 bg-green/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
          −28% YoY
        </span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[300px] w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
              <text x={PADX - 6} y={yy + 3} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
                {Math.round(max * p / 1000)}t
              </text>
            </g>
          );
        })}

        {layers.map((l) => (
          <path key={l.key} d={l.d} fill={l.color} fillOpacity={0.78} stroke={l.color} strokeWidth="0.6" />
        ))}

        {EM_MONTHS.map((m, i) => (
          <text key={m} x={x(i)} y={H - 12} textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
            {m}
          </text>
        ))}

        {/* target line — net zero by 2027 */}
        <line x1={PADX} y1={y(max * 0.05)} x2={W - 12} y2={y(max * 0.05)} stroke="var(--color-cyan)" strokeWidth="1" strokeDasharray="3 3" />
        <text x={W - 14} y={y(max * 0.05) - 4} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-cyan)">
          2027 target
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
   PER-REGION GRID
   ========================================================================= */

type Region = {
  code: string;
  name: string;
  intensity: number; // g CO2e / kWh
  monthly: number; // kg CO2e
  green: number;
  gas: number;
  nuclear: number;
  coal: number;
  amber?: boolean;
};

const REGIONS: Region[] = [
  { code: "iad1", name: "us-east-1 · Virginia", intensity: 184, monthly: 1280, green: 84, gas: 12, nuclear: 4, coal: 0 },
  { code: "lhr1", name: "eu-west-2 · London", intensity: 92, monthly: 740, green: 94, gas: 4, nuclear: 2, coal: 0 },
  { code: "bom1", name: "ap-south-1 · Mumbai", intensity: 642, monthly: 1420, green: 47, gas: 0, nuclear: 0, coal: 53, amber: true },
  { code: "gru1", name: "sa-east-1 · São Paulo", intensity: 412, monthly: 760, green: 38, gas: 24, nuclear: 0, coal: 38, amber: true },
];

function RegionGrid() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Per-region grid mix</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 regions · electricity-grid intensity from local TSO data</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">view region pricing →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {REGIONS.map((r) => (
          <div key={r.code} className={`relative bg-surface px-5 py-4 ${r.amber ? "ring-1 ring-inset ring-amber/30" : ""}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${r.amber ? "bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.6)]" : "bg-green"}`} />
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg">{r.code}</span>
              </div>
              {r.amber ? (
                <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  high-carbon
                </span>
              ) : (
                <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">
                  low-carbon
                </span>
              )}
            </div>
            <div className="mt-1 text-[11px] text-fg-muted">{r.name}</div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="mono-num text-[20px] font-semibold tracking-tighter">{r.monthly}</span>
              <span className="font-mono text-[10px] text-fg-muted">kg CO2e / mo</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">grid intensity {r.intensity} g / kWh</div>

            <div className="mt-3 flex h-2 w-full overflow-hidden rounded bg-surface-2">
              <span title="renewables" style={{ width: `${r.green}%`, background: "var(--color-green)" }} />
              <span title="gas" style={{ width: `${r.gas}%`, background: "var(--color-amber)" }} />
              <span title="nuclear" style={{ width: `${r.nuclear}%`, background: "var(--color-cyan)" }} />
              <span title="coal" style={{ width: `${r.coal}%`, background: "var(--color-red)" }} />
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1 font-mono text-[10px] text-fg-muted">
              <span className="inline-flex items-center gap-1"><span className="size-1.5 rounded-sm bg-green" />green {r.green}%</span>
              <span className="inline-flex items-center gap-1"><span className="size-1.5 rounded-sm bg-amber" />gas {r.gas}%</span>
              <span className="inline-flex items-center gap-1"><span className="size-1.5 rounded-sm bg-cyan" />nuclear {r.nuclear}%</span>
              <span className="inline-flex items-center gap-1"><span className="size-1.5 rounded-sm bg-red" />coal {r.coal}%</span>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-3 text-[12px]">
        <div className="flex items-start gap-3">
          <span className="grid size-6 shrink-0 place-items-center rounded-md border border-cyan/40 bg-cyan/[0.08] font-mono text-[10px] text-cyan">↗</span>
          <div className="flex-1">
            <div className="font-medium text-fg">Recommendation</div>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              Migrate compute-bound workloads from <span className="font-mono text-fg">bom</span> to{" "}
              <span className="font-mono text-fg">lhr</span> to save{" "}
              <span className="mono-num text-green">412 kg CO2e/mo</span>. Latency cost: +84ms p99 to APAC users.
            </div>
          </div>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1 font-mono text-[10px] hover:bg-surface-2">
            apply via /app/iac →
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PER-FEATURE TABLE
   ========================================================================= */

const FEATURES = [
  { name: "ai-inference", co2: 588, share: 14.0, intensity: 84.0, trend: "up" },
  { name: "audit-storage", co2: 504, share: 12.0, intensity: 12.4, trend: "down" },
  { name: "auth-api", co2: 462, share: 11.0, intensity: 4.2, trend: "down" },
  { name: "billing-worker", co2: 420, share: 10.0, intensity: 18.6, trend: "flat" },
  { name: "mail-service", co2: 378, share: 9.0, intensity: 6.4, trend: "down" },
  { name: "key-verification", co2: 336, share: 8.0, intensity: 0.4, trend: "down" },
  { name: "ratelimit-engine", co2: 294, share: 7.0, intensity: 0.8, trend: "down" },
  { name: "webhook-fanout", co2: 252, share: 6.0, intensity: 12.0, trend: "flat" },
  { name: "analytics-pipeline", co2: 210, share: 5.0, intensity: 24.4, trend: "up" },
  { name: "image-optimizer", co2: 168, share: 4.0, intensity: 38.4, trend: "down" },
  { name: "cdn-revalidate", co2: 126, share: 3.0, intensity: 1.2, trend: "down" },
  { name: "background-cleanup", co2: 84, share: 2.0, intensity: 4.4, trend: "flat" },
];

function FeatureTable() {
  const max = Math.max(...FEATURES.map((f) => f.co2));
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Per-feature emissions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 features · monthly CO2e · intensity = g CO2e per request served</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <a href="#" className="text-fg-muted hover:text-fg">CSV ↓</a>
          <a href="#" className="text-fg-muted hover:text-fg">JSON ↓</a>
        </div>
      </div>
      <div className="grid grid-cols-[1.4fr_1.4fr_90px_60px_90px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>feature</span>
        <span>relative</span>
        <span className="text-right">kg CO2e/mo</span>
        <span className="text-right">share</span>
        <span className="text-right">intensity</span>
        <span className="text-right">trend</span>
      </div>
      {FEATURES.map((f) => {
        const w = (f.co2 / max) * 100;
        return (
          <div key={f.name} className="grid grid-cols-[1.4fr_1.4fr_90px_60px_90px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
            <span className="font-mono text-[12px] text-fg">{f.name}</span>
            <span className="block h-2 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${f.name === "ai-inference" ? "bg-purple" : "bg-fg-muted"}`}
                style={{ width: `${w}%` }}
              />
            </span>
            <span className="mono-num text-right text-fg">{f.co2}</span>
            <span className="mono-num text-right text-fg-muted">{f.share.toFixed(1)}%</span>
            <span className="mono-num text-right text-fg">{f.intensity.toFixed(1)} g</span>
            <span className="text-right">
              <TrendArrow trend={f.trend} />
            </span>
          </div>
        );
      })}
      <div className="grid grid-cols-[1.4fr_1.4fr_90px_60px_90px_60px] items-center gap-3 border-t border-line-strong bg-surface-2 px-5 py-3 font-mono text-[12px]">
        <span className="uppercase tracking-wider text-fg-muted">Total · monthly</span>
        <span />
        <span className="mono-num text-right text-[14px] font-semibold text-fg">3,822</span>
        <span className="mono-num text-right text-fg-dim">100%</span>
        <span className="mono-num text-right text-fg">12.4 g</span>
        <span className="mono-num text-right text-green">↓</span>
      </div>
    </section>
  );
}

function TrendArrow({ trend }: { trend: string }) {
  if (trend === "up") return <span className="font-mono text-[12px] text-amber">↑</span>;
  if (trend === "down") return <span className="font-mono text-[12px] text-green">↓</span>;
  return <span className="font-mono text-[12px] text-fg-dim">→</span>;
}

/* =========================================================================
   AI GATEWAY EMISSIONS CARD
   ========================================================================= */

function AiGatewayCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-br from-purple/[0.04] to-surface px-5 py-4">
      <div className="flex flex-wrap items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-md border border-purple/40 bg-purple/[0.08] font-mono text-[14px] text-purple">AI</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[14px] font-semibold tracking-tight text-fg">AI gateway emissions</h3>
            <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-purple">
              biggest contributor
            </span>
          </div>
          <p className="mt-2 text-[12px] leading-relaxed text-fg-muted">
            AI inference is <strong className="font-mono text-purple">14%</strong> of footprint (588 kg CO2e/mo).{" "}
            Of that, <strong className="text-fg">62%</strong> goes to large frontier models. Routing more requests to smaller distilled models with comparable quality could save{" "}
            <strong className="font-mono text-green">412 kg CO2e/mo</strong> — equivalent to{" "}
            <strong className="font-mono text-fg">$84/mo</strong> in compute and{" "}
            <strong className="font-mono text-fg">~9.6%</strong> total footprint reduction.
          </p>
        </div>
        <Link to="/app/ai" className="rounded-md border border-purple/30 bg-purple/[0.06] px-3 py-2 font-mono text-[11px] text-purple hover:bg-purple/10">
          configure routing →
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded border border-line bg-line md:grid-cols-3">
        <div className="bg-surface p-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">large models · gpt-5, claude-opus</div>
          <div className="mono-num mt-1 text-[16px] font-semibold text-fg">364 kg</div>
          <div className="mono-num text-[10px] text-fg-muted">62% of AI emissions</div>
        </div>
        <div className="bg-surface p-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">medium · sonnet, gpt-5-mini</div>
          <div className="mono-num mt-1 text-[16px] font-semibold text-fg">168 kg</div>
          <div className="mono-num text-[10px] text-fg-muted">28% of AI emissions</div>
        </div>
        <div className="bg-surface p-3">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">small · haiku, gpt-5-nano</div>
          <div className="mono-num mt-1 text-[16px] font-semibold text-green">56 kg</div>
          <div className="mono-num text-[10px] text-green">10% · target 40%</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CUSTOMER CARBON RECEIPTS CARD
   ========================================================================= */

function CustomerReceiptsCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-start gap-4 px-5 py-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-md border border-cyan/40 bg-cyan/[0.06] font-mono text-[14px] text-cyan">📜</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-semibold tracking-tight text-fg">Customer carbon receipts</h3>
          <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
            Each customer can see their <strong className="text-fg">carbon-per-million-requests</strong> in their{" "}
            <Link to="/app/customer" className="text-fg underline-offset-2 hover:underline">customer dashboard</Link>.{" "}
            <strong className="font-mono text-fg">12 enterprise customers</strong> actively report this metric in their ESG reports.{" "}
            Receipts are signed and audit-traceable to grid-mix data.
          </p>
        </div>
        <Link to="/app/customer" className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] hover:bg-surface-2">
          preview customer view →
        </Link>
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-3">
        <div className="flex flex-wrap gap-2 font-mono text-[10px] text-fg-muted">
          <span className="text-fg-dim">reporting customers:</span>
          {["fireworks-ai", "cal.com", "mintlify", "midday", "dub", "trigger.dev", "polar.sh", "openstatus", "resend.com", "papermark", "tier.run", "morph-ai"].map((c) => (
            <Link key={c} to="/app/customer" className="rounded border border-line-strong bg-surface px-1.5 py-px text-fg hover:bg-line">
              {c}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   OFFSETS CARD
   ========================================================================= */

function OffsetsCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-green/30 bg-gradient-to-br from-green/[0.04] to-surface">
      <div className="flex flex-wrap items-center gap-4 px-5 py-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-md border border-green/40 bg-green/[0.08] font-mono text-[14px] text-green">🌱</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[14px] font-semibold tracking-tight text-fg">Offsets purchased this month</h3>
          <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
            Purchased <strong className="font-mono text-fg">4.2 t</strong> of carbon-removal credits via{" "}
            <strong className="text-fg">Climeworks</strong> (direct-air capture) and{" "}
            <strong className="text-fg">Pachama</strong> (verified forestry) for{" "}
            <strong className="font-mono text-fg">$412</strong> this month. All credits are{" "}
            <strong className="text-green">Verra-certified</strong> and registered to retirement.
          </p>
        </div>
        <a href="#" className="rounded-md border border-green/30 bg-green/[0.06] px-3 py-2 font-mono text-[11px] text-green hover:bg-green/10">
          download retirement certificate →
        </a>
      </div>
      <div className="grid grid-cols-1 gap-px border-t border-line bg-line md:grid-cols-2">
        <div className="bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Climeworks · DAC</span>
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] text-green">
              permanent · 1000+ yr
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="mono-num text-[18px] font-semibold tracking-tighter">2.1 t</span>
            <span className="font-mono text-[10px] text-fg-muted">$284 · $135 / t</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">retired serial CW-2026-04-218</div>
        </div>
        <div className="bg-surface p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Pachama · Forestry</span>
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[9px] text-green">
              verified · satellite-monitored
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="mono-num text-[18px] font-semibold tracking-tighter">2.1 t</span>
            <span className="font-mono text-[10px] text-fg-muted">$128 · $61 / t</span>
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-dim">retired serial PCH-2026-04-184</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ETHICAL COMPUTE
   ========================================================================= */

const COMMITMENTS = [
  { title: "No fossil-fuel-only regions", body: "We won't deploy compute to regions whose grid is >70% coal/oil/gas without renewable PPA coverage." },
  { title: "No extractive-industries clients", body: "We don't onboard customers whose primary revenue is fossil-fuel extraction or carbon-intensive logistics." },
  { title: "Climate-aware training annually", body: "All employees complete a 4-hour climate literacy and sustainable-engineering training each year." },
  { title: "1% for the Planet pledge", body: "1% of annual revenue is donated to verified climate-tech and ecosystem-restoration nonprofits." },
];

function EthicalCompute() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[14px] font-semibold tracking-tight">Ethical compute commitments</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">4 public commitments · audited annually · published in our trust report</div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {COMMITMENTS.map((c, i) => (
          <div key={c.title} className="bg-surface p-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="mono-num grid size-5 place-items-center rounded border border-line-strong bg-surface-2 text-[10px] text-fg-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">commitment</span>
            </div>
            <h4 className="text-[13px] font-semibold tracking-tight text-fg">{c.title}</h4>
            <p className="mt-1 text-[11px] leading-relaxed text-fg-muted">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   REPORTING CARD
   ========================================================================= */

function ReportingCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Reporting & certifications</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">GHG-Protocol Scope 1/2/3 · annual report · third-party verified</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
          ✓ B-Corp certified
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
        <div className="bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Scope 1 · direct</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter">0.0 t</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">no owned facilities or fleet</div>
          <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-green" style={{ width: "0%" }} />
          </div>
        </div>
        <div className="bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Scope 2 · electricity</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter">3.6 t</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">grid-electricity for cloud workloads</div>
          <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "86%" }} />
          </div>
        </div>
        <div className="bg-surface p-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Scope 3 · indirect</div>
          <div className="mono-num mt-1 text-[20px] font-semibold tracking-tighter">0.6 t</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">vendors, travel, employee commute</div>
          <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-fg-muted" style={{ width: "14%" }} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 border-t border-line bg-surface-2/40 px-5 py-3 md:grid-cols-3">
        <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] hover:bg-line">
          <span><span className="text-fg-dim">⤓</span> 2025 annual report</span>
          <span className="text-fg-dim">PDF · 4.2 MB</span>
        </a>
        <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] hover:bg-line">
          <span><span className="text-fg-dim">⤓</span> CDP disclosure</span>
          <span className="text-fg-dim">JSON · API</span>
        </a>
        <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] hover:bg-line">
          <span><span className="text-fg-dim">↗</span> Watershed dashboard</span>
          <span className="text-fg-dim">live</span>
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   ROADMAP TIMELINE
   ========================================================================= */

const ROADMAP = [
  {
    year: "2024",
    state: "done",
    title: "Baseline measurement",
    body: "First full GHG inventory · 15 t CO2e/mo baseline · all regions audited · joined 1% for the Planet.",
  },
  {
    year: "2025",
    state: "done",
    title: "Renewable PPAs · lhr expansion",
    body: "Signed renewable PPA for lhr-1 (94% green) · 2× renewable capacity · decommissioned legacy DC compute · −60% YoY.",
  },
  {
    year: "2026",
    state: "active",
    title: "Decommission bom coal-grid · AI right-sizing",
    body: "Migrate compute-bound workloads from bom (53% coal) to lhr · default AI gateway routing to smaller models · Pachama+Climeworks for residual.",
  },
  {
    year: "2027",
    state: "future",
    title: "Full DAC offset · net-zero achieved",
    body: "100% renewable-powered regions · all residual emissions removed via direct-air-capture · Verra & SBTi-verified net-zero claim.",
  },
];

function RoadmapTimeline() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Path to net-zero · roadmap</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4-year plan · approved by board · public commitment</div>
        </div>
        <div className="flex items-center gap-1.5">
          <img src={A.chronark} alt="" className="!size-5" />
          <img src={A.perkinsjr} alt="" className="!size-5" />
          <span className="font-mono text-[10px] text-fg-muted">2 owners</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-4">
        {ROADMAP.map((r, i) => {
          const tone =
            r.state === "done"
              ? "bg-green/[0.02]"
              : r.state === "active"
                ? "bg-cyan/[0.03] ring-1 ring-inset ring-cyan/20"
                : "bg-surface";
          return (
            <div key={r.year} className={`relative ${tone} p-5`}>
              <div className="mb-2 flex items-center justify-between">
                <span className="mono-num text-[20px] font-semibold tracking-tighter text-fg">{r.year}</span>
                <RoadmapState state={r.state} />
              </div>
              <h4 className="text-[13px] font-semibold tracking-tight text-fg">{r.title}</h4>
              <p className="mt-1.5 text-[11px] leading-relaxed text-fg-muted">{r.body}</p>
              <div className="mt-3 flex items-center gap-1 font-mono text-[10px] text-fg-dim">
                <span>milestone {i + 1} of 4</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function RoadmapState({ state }: { state: string }) {
  if (state === "done") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-green/40 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
        ✓ done
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
        </span>
        active
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-line-strong bg-surface px-2 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
      future
    </span>
  );
}
