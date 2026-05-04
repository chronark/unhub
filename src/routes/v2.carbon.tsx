import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/carbon")({
  component: CarbonPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function CarbonPage() {
  return (
    <div className="space-y-16">
      <Header />
      <Hero />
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
    </div>
  );
}

/* =========================================================================
   SECTION SHELL — uppercase eyebrow + title
   ========================================================================= */

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div className="min-w-0">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="mt-2 text-[20px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {sub && <p className="mt-1.5 text-[13px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Carbon footprint</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0 max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Carbon footprint
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Compute, network, and storage emissions across every region — on track for net-zero by 2027.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Annual report
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            GHG-Protocol export
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Purchase offsets
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single primary insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">This month</div>
      <div className="mt-4 flex flex-wrap items-end gap-x-10 gap-y-6">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[72px] font-semibold leading-none tracking-tighter text-fg">
              4.2
            </span>
            <span className="text-[18px] text-fg-muted">tCO2e</span>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-[13px]">
            <span className="text-green">−28% year over year</span>
            <span className="text-fg-dim">·</span>
            <span className="text-fg-muted">−72% since 2024 baseline</span>
          </div>
        </div>
        <div className="h-16 w-px bg-line hidden md:block" />
        <div className="max-w-md text-[14px] leading-relaxed text-fg-muted">
          Verified by <span className="text-fg">Watershed</span>. 84% of compute runs on renewable-powered grids;
          remaining 16% covered by retired offsets. Scope 2 fully covered.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — reduced to 3 large stats
   ========================================================================= */

function KpiStrip() {
  return (
    <section>
      <SectionHead
        eyebrow="At a glance"
        title="Trajectory"
        sub="The numbers we report to customers and to the board."
      />
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-3">
        <Stat
          label="Per million requests"
          value="12"
          unit="g CO2e"
          note="↓ 34% YoY"
          tone="green"
        />
        <Stat
          label="Renewable share"
          value="84"
          unit="%"
          note="solar · wind · hydro"
        />
        <Stat
          label="Offsets purchased"
          value="$412"
          note="DAC + verified forestry"
        />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  note,
  tone = "fg",
}: {
  label: string;
  value: string;
  unit?: string;
  note?: string;
  tone?: "fg" | "green";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="mt-3 flex items-baseline gap-2">
        <span
          className={`mono-num text-[36px] font-semibold leading-none tracking-tighter ${
            tone === "green" ? "text-green" : "text-fg"
          }`}
        >
          {value}
        </span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      {note && (
        <div className={`mt-3 text-[12px] ${tone === "green" ? "text-green" : "text-fg-muted"}`}>{note}</div>
      )}
    </div>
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

const EM_STACK: number[][] = [
  [3200, 1400, 920, 380],
  [3100, 1380, 890, 360],
  [2980, 1360, 860, 340],
  [2820, 1320, 820, 320],
  [2680, 1280, 780, 300],
  [2540, 1240, 740, 280],
  [2420, 1200, 700, 260],
  [2280, 1180, 680, 240],
  [2180, 1140, 640, 220],
  [2080, 1100, 600, 200],
  [1980, 1060, 580, 180],
  [1880, 1020, 540, 160],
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
    <section>
      <SectionHead
        eyebrow="Trend"
        title="Emissions over the last 12 months"
        sub="Stacked by category · grid-electricity intensity from local TSO data."
        right={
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
        }
      />

      <div className="mb-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <div className="flex items-baseline gap-2">
          <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">3,600</span>
          <span className="text-[14px] text-fg-muted">kg CO2e · April 2026</span>
        </div>
        <span className="text-[12px] text-green">−28% YoY</span>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[300px] w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
              <text x={PADX - 6} y={yy + 3} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
                {Math.round((max * p) / 1000)}t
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

        <line x1={PADX} y1={y(max * 0.05)} x2={W - 12} y2={y(max * 0.05)} stroke="var(--color-cyan)" strokeWidth="1" strokeDasharray="3 3" />
        <text x={W - 14} y={y(max * 0.05) - 4} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-cyan)">
          2027 target
        </text>
      </svg>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
        {layers.map((l) => (
          <span key={l.key} className="inline-flex items-center gap-2">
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
  intensity: number;
  monthly: number;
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
    <section>
      <SectionHead
        eyebrow="By region"
        title="Where emissions come from"
        sub="Four regions — two run on largely renewable grids, two need attention."
      />

      <div className="grid grid-cols-1 gap-y-6 gap-x-8 md:grid-cols-2">
        {REGIONS.map((r) => (
          <div key={r.code} className="border-t border-line pt-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className={`size-2 rounded-full ${r.amber ? "bg-amber" : "bg-green"}`} />
                <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-fg">{r.code}</span>
                <span className="text-[12px] text-fg-muted">{r.name}</span>
              </div>
              <span
                className={`font-mono text-[10px] uppercase tracking-wider ${
                  r.amber ? "text-amber" : "text-green"
                }`}
              >
                {r.amber ? "high-carbon" : "low-carbon"}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">
                {r.monthly}
              </span>
              <span className="text-[12px] text-fg-muted">kg CO2e / mo</span>
              <span className="ml-auto font-mono text-[11px] text-fg-dim">
                {r.intensity} g / kWh
              </span>
            </div>

            <div className="mt-5 flex h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <span style={{ width: `${r.green}%`, background: "var(--color-green)" }} />
              <span style={{ width: `${r.gas}%`, background: "var(--color-amber)" }} />
              <span style={{ width: `${r.nuclear}%`, background: "var(--color-cyan)" }} />
              <span style={{ width: `${r.coal}%`, background: "var(--color-red)" }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-fg-muted">
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-green" />green {r.green}%</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-amber" />gas {r.gas}%</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-cyan" />nuclear {r.nuclear}%</span>
              <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-sm bg-red" />coal {r.coal}%</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-lg border border-line bg-surface px-5 py-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Recommendation</div>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-2xl text-[13px] leading-relaxed text-fg-muted">
            Migrate compute-bound workloads from <span className="font-mono text-fg">bom</span> to{" "}
            <span className="font-mono text-fg">lhr</span> to save{" "}
            <span className="mono-num text-green">412 kg CO2e/mo</span>. Latency cost: +84ms p99 to APAC users.
          </p>
          <a
            href="#"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] hover:bg-surface-2"
          >
            apply via /app/iac →
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PER-FEATURE TABLE — fewer columns, more padding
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
    <section>
      <SectionHead
        eyebrow="By feature"
        title="Per-feature emissions"
        sub="Twelve features ranked by monthly CO2e."
        right={
          <div className="flex gap-3 font-mono text-[11px]">
            <a href="#" className="text-fg-muted hover:text-fg">CSV ↓</a>
            <a href="#" className="text-fg-muted hover:text-fg">JSON ↓</a>
          </div>
        }
      />

      <div className="grid grid-cols-[1.6fr_2fr_120px_70px] items-center gap-4 border-b border-line px-1 pb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
        <span>feature</span>
        <span>relative</span>
        <span className="text-right">kg CO2e/mo</span>
        <span className="text-right">trend</span>
      </div>

      {FEATURES.map((f) => {
        const w = (f.co2 / max) * 100;
        return (
          <div
            key={f.name}
            className="grid grid-cols-[1.6fr_2fr_120px_70px] items-center gap-4 border-b border-line px-1 py-4 text-[13px]"
          >
            <div className="min-w-0">
              <div className="font-mono text-[13px] text-fg">{f.name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
                {f.share.toFixed(1)}% · {f.intensity.toFixed(1)} g / req
              </div>
            </div>
            <span className="block h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span
                className={`block h-full ${f.name === "ai-inference" ? "bg-purple" : "bg-fg-muted"}`}
                style={{ width: `${w}%` }}
              />
            </span>
            <span className="mono-num text-right text-fg">{f.co2}</span>
            <span className="text-right">
              <TrendArrow trend={f.trend} />
            </span>
          </div>
        );
      })}

      <div className="grid grid-cols-[1.6fr_2fr_120px_70px] items-center gap-4 border-b border-line-strong px-1 py-4 text-[13px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Total · monthly</span>
        <span />
        <span className="mono-num text-right text-[15px] font-semibold text-fg">3,822</span>
        <span className="text-right">
          <TrendArrow trend="down" />
        </span>
      </div>
    </section>
  );
}

function TrendArrow({ trend }: { trend: string }) {
  if (trend === "up") return <span className="font-mono text-[13px] text-amber">↑</span>;
  if (trend === "down") return <span className="font-mono text-[13px] text-green">↓</span>;
  return <span className="font-mono text-[13px] text-fg-dim">→</span>;
}

/* =========================================================================
   AI GATEWAY EMISSIONS CARD
   ========================================================================= */

function AiGatewayCard() {
  return (
    <section>
      <SectionHead
        eyebrow="Biggest contributor"
        title="AI inference is 14% of footprint"
        sub="Routing more requests to smaller distilled models could save 412 kg CO2e/mo with comparable quality."
        right={
          <Link
            to="/v2/ai"
            className="rounded-md border border-purple/40 bg-purple/[0.06] px-3 py-2 font-mono text-[12px] text-purple hover:bg-purple/10"
          >
            configure routing →
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-y-6 gap-x-10 border-t border-line pt-8 md:grid-cols-3">
        <AiTier
          tier="Large frontier"
          models="gpt-5 · claude-opus"
          value="364"
          unit="kg"
          note="62% of AI emissions"
          tone="purple"
        />
        <AiTier
          tier="Medium"
          models="sonnet · gpt-5-mini"
          value="168"
          unit="kg"
          note="28% of AI emissions"
        />
        <AiTier
          tier="Small distilled"
          models="haiku · gpt-5-nano"
          value="56"
          unit="kg"
          note="10% · target 40%"
          tone="green"
        />
      </div>
    </section>
  );
}

function AiTier({
  tier,
  models,
  value,
  unit,
  note,
  tone = "fg",
}: {
  tier: string;
  models: string;
  value: string;
  unit: string;
  note: string;
  tone?: "fg" | "green" | "purple";
}) {
  const valueColor = tone === "green" ? "text-green" : tone === "purple" ? "text-purple" : "text-fg";
  const noteColor = tone === "green" ? "text-green" : tone === "purple" ? "text-purple" : "text-fg-muted";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{tier}</div>
      <div className="mt-2 font-mono text-[11px] text-fg-muted">{models}</div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className={`mono-num text-[28px] font-semibold leading-none tracking-tighter ${valueColor}`}>
          {value}
        </span>
        <span className="text-[13px] text-fg-muted">{unit}</span>
      </div>
      <div className={`mt-3 text-[12px] ${noteColor}`}>{note}</div>
    </div>
  );
}

/* =========================================================================
   CUSTOMER CARBON RECEIPTS CARD
   ========================================================================= */

const RECEIPT_CUSTOMERS = [
  "fireworks-ai", "cal.com", "mintlify", "midday", "dub", "trigger.dev",
  "polar.sh", "openstatus", "resend.com", "papermark", "tier.run", "morph-ai",
];

function CustomerReceiptsCard() {
  return (
    <section>
      <SectionHead
        eyebrow="Pass-through"
        title="Customer carbon receipts"
        sub="Each customer sees their own carbon-per-million-requests in their dashboard. Receipts are signed and audit-traceable to grid-mix data."
        right={
          <Link
            to="/v2/customer"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] hover:bg-surface-2"
          >
            preview customer view →
          </Link>
        }
      />

      <div className="border-t border-line pt-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          12 enterprise customers actively reporting in their ESG filings
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {RECEIPT_CUSTOMERS.map((c) => (
            <Link
              key={c}
              to="/v2/customer"
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[12px] text-fg hover:bg-surface-2"
            >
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
    <section>
      <SectionHead
        eyebrow="Offsets"
        title="4.2 t purchased this month"
        sub="Verra-certified credits via Climeworks (DAC) and Pachama (forestry), retired to registry — $412 total."
        right={
          <a
            href="#"
            className="rounded-md border border-green/40 bg-green/[0.06] px-3 py-2 font-mono text-[12px] text-green hover:bg-green/10"
          >
            retirement certificate →
          </a>
        }
      />

      <div className="grid grid-cols-1 gap-y-6 gap-x-10 border-t border-line pt-8 md:grid-cols-2">
        <Offset
          label="Climeworks · DAC"
          tag="permanent · 1000+ yr"
          tons="2.1"
          cost="$284"
          rate="$135 / t"
          serial="CW-2026-04-218"
        />
        <Offset
          label="Pachama · Forestry"
          tag="verified · satellite-monitored"
          tons="2.1"
          cost="$128"
          rate="$61 / t"
          serial="PCH-2026-04-184"
        />
      </div>
    </section>
  );
}

function Offset({
  label,
  tag,
  tons,
  cost,
  rate,
  serial,
}: {
  label: string;
  tag: string;
  tons: string;
  cost: string;
  rate: string;
  serial: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-green">{tag}</span>
      </div>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">{tons}</span>
        <span className="text-[13px] text-fg-muted">tCO2e</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-[12px] text-fg-muted">
        <span className="text-fg">{cost}</span>
        <span className="text-fg-dim">·</span>
        <span>{rate}</span>
      </div>
      <div className="mt-2 font-mono text-[11px] text-fg-dim">retired serial {serial}</div>
    </div>
  );
}

/* =========================================================================
   ETHICAL COMPUTE
   ========================================================================= */

const COMMITMENTS = [
  {
    title: "No fossil-fuel-only regions",
    body: "We won't deploy compute to regions whose grid is >70% coal/oil/gas without renewable PPA coverage.",
  },
  {
    title: "No extractive-industries clients",
    body: "We don't onboard customers whose primary revenue is fossil-fuel extraction or carbon-intensive logistics.",
  },
  {
    title: "Climate-aware training annually",
    body: "All employees complete a 4-hour climate literacy and sustainable-engineering training each year.",
  },
  {
    title: "1% for the Planet pledge",
    body: "1% of annual revenue is donated to verified climate-tech and ecosystem-restoration nonprofits.",
  },
];

function EthicalCompute() {
  return (
    <section>
      <SectionHead
        eyebrow="Principles"
        title="Ethical compute commitments"
        sub="Four public commitments, audited annually and published in our trust report."
      />
      <div className="grid grid-cols-1 gap-y-8 gap-x-10 border-t border-line pt-8 md:grid-cols-2">
        {COMMITMENTS.map((c, i) => (
          <div key={c.title}>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              {String(i + 1).padStart(2, "0")} · commitment
            </div>
            <h4 className="mt-3 text-[16px] font-semibold tracking-tight text-fg">{c.title}</h4>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{c.body}</p>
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
    <section>
      <SectionHead
        eyebrow="Reporting"
        title="Certifications and disclosures"
        sub="GHG-Protocol Scope 1/2/3, third-party verified. B-Corp recertification due Q3 2026."
        right={
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan">
            B-Corp certified
          </span>
        }
      />

      <div className="grid grid-cols-1 gap-y-8 gap-x-10 border-t border-line pt-8 md:grid-cols-3">
        <Scope label="Scope 1 · direct" value="0.0" note="no owned facilities or fleet" pct={0} barColor="bg-green" />
        <Scope label="Scope 2 · electricity" value="3.6" note="grid-electricity for cloud workloads" pct={86} barColor="bg-amber" />
        <Scope label="Scope 3 · indirect" value="0.6" note="vendors, travel, employee commute" pct={14} barColor="bg-fg-muted" />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-2 md:grid-cols-3">
        <a href="#" className="flex items-center justify-between rounded-md border border-line bg-surface px-4 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="text-fg">2025 annual report</span>
          <span className="text-fg-dim">PDF · 4.2 MB</span>
        </a>
        <a href="#" className="flex items-center justify-between rounded-md border border-line bg-surface px-4 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="text-fg">CDP disclosure</span>
          <span className="text-fg-dim">JSON · API</span>
        </a>
        <a href="#" className="flex items-center justify-between rounded-md border border-line bg-surface px-4 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="text-fg">Watershed dashboard</span>
          <span className="text-fg-dim">live</span>
        </a>
      </div>
    </section>
  );
}

function Scope({
  label,
  value,
  note,
  pct,
  barColor,
}: {
  label: string;
  value: string;
  note: string;
  pct: number;
  barColor: string;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">{value}</span>
        <span className="text-[13px] text-fg-muted">tCO2e</span>
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-surface-2">
        <span className={`block h-full ${barColor}`} style={{ width: `${pct}%` }} />
      </div>
      <div className="mt-2 font-mono text-[11px] text-fg-muted">{note}</div>
    </div>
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
    <section>
      <SectionHead
        eyebrow="Roadmap"
        title="Path to net-zero"
        sub="Four-year plan, board-approved and publicly committed."
        right={
          <div className="flex items-center gap-2">
            <img src={A.chronark} alt="" className="!size-5 rounded-full" />
            <img src={A.perkinsjr} alt="" className="!size-5 rounded-full" />
            <span className="font-mono text-[11px] text-fg-muted">2 owners</span>
          </div>
        }
      />

      <div className="border-t border-line">
        {ROADMAP.map((r, i) => (
          <div
            key={r.year}
            className="grid grid-cols-[120px_1fr_120px] items-start gap-6 border-b border-line py-6"
          >
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">{r.year}</div>
            <div>
              <h4 className="text-[16px] font-semibold tracking-tight text-fg">{r.title}</h4>
              <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-fg-muted">{r.body}</p>
              <div className="mt-3 font-mono text-[11px] text-fg-dim">milestone {i + 1} of 4</div>
            </div>
            <div className="flex justify-end">
              <RoadmapState state={r.state} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoadmapState({ state }: { state: string }) {
  if (state === "done") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-green/40 bg-green/[0.06] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-green">
        done
      </span>
    );
  }
  if (state === "active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
        </span>
        active
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
      future
    </span>
  );
}
