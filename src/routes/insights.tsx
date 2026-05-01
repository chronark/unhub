import { createFileRoute, Link } from "@tanstack/react-router";
import { RepoHeader } from "~/components/RepoHeader";
import { TabStrip } from "~/components/TabStrip";

export const Route = createFileRoute("/insights")({
  component: InsightsPage,
});

const SUBTABS = ["Pulse", "Traffic", "Latency", "Errors", "Deploys", "Builds", "Gateway", "Routes", "Consumers", "Code activity"];

function InsightsPage() {
  return (
    <>
      <RepoHeader />
      <TabStrip active="insights" />

      {/* subtab pills */}
      <nav className="mb-4 flex w-max items-center gap-1 overflow-x-auto rounded-lg border border-line-strong bg-surface p-[3px]">
        {SUBTABS.map((s, i) => (
          <a
            key={s}
            href="#"
            className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${
              i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {s}
          </a>
        ))}
      </nav>

      <Toolbar />
      <KpiStrip />
      <Dora />
      <ProductionTraffic />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LatencyPercentiles />
        <Errors />
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <DeployFrequency />
        <LeadTimeWaterfall />
      </div>

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TopRoutesByTraffic />
        <SlowestRoutes />
      </div>

      <RegionHealth />
      <GatewayEvents />
      <TopConsumers />

      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <BuildPerformance />
        <ResourceUsage />
      </div>

      <CodeActivityStrip />
    </>
  );
}

function Toolbar() {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-xs text-fg">
          Last 30 days
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
            <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
          </svg>
        </button>
        <span className="font-mono text-xs text-fg-muted mono-num">
          <strong className="font-medium text-fg">Apr 1, 2026</strong> — <strong className="font-medium text-fg">May 1, 2026</strong>
        </span>
        <span className="font-mono text-[11px] text-fg-dim">env: production</span>
      </div>
      <div className="flex gap-1.5">
        {["Compare", "Export CSV", "Permalink"].map((s) => (
          <a key={s} href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">{s}</a>
        ))}
      </div>
    </div>
  );
}

function KpiStrip() {
  const items = [
    { lbl: "Live", v: "v2.0.132", small: true, delta: "deployed 14m ago", live: true, spark: "M0,22 L10,18 L20,16 L30,12 L40,15 L50,10 L60,8 L70,6 L80,4" },
    { lbl: "Throughput", v: "4,213", unit: " rps", delta: "↑ 8.2% vs prev 30d", up: true, spark: "M0,22 L8,20 L16,18 L24,21 L32,16 L40,18 L48,14 L56,12 L64,10 L72,8 L80,6" },
    { lbl: "p99 latency", v: "87", unit: "ms", delta: "↓ 4ms vs v2.0.131", up: true, spark: "M0,8 L10,9 L20,11 L30,10 L40,13 L50,12 L60,15 L70,14 L80,16" },
    { lbl: "Error rate", v: "0.02", unit: "%", delta: "2.8k errors / 14M req", spark: "M0,18 L10,17 L20,18 L30,16 L40,17 L50,18 L60,17 L70,18 L80,17" },
    { lbl: "Deploys", v: "342", delta: "11.4/day · 98.4% ok", up: true, spark: "M0,22 L10,20 L20,18 L30,16 L40,14 L50,11 L60,8 L70,6 L80,4" },
    { lbl: "Build time", v: "1m 56", unit: "s", delta: "↓ 12s · cache 91%", up: true, spark: "M0,12 L10,14 L20,12 L30,14 L40,11 L50,13 L60,10 L70,9 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {items.map((k) => (
        <div key={k.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {k.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/20" />}
            {k.lbl}
          </span>
          <span className={`mono-num ${k.small ? "text-lg" : "text-[26px]"} font-semibold leading-none tracking-tighter`}>
            {k.v}
            {k.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${k.up ? "text-green" : "text-fg-muted"}`}>{k.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path d={k.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function Dora() {
  const tiles = [
    { lbl: "Deploy frequency", v: "11.4", unit: "/day", delta: "↑ 24% · 342 over 30d", desc: <>Auto-deploy on merge to <code className="font-mono text-[11px] text-fg">main</code>.</> },
    { lbl: "Lead time for changes", v: "4h 12", unit: "m", delta: "↓ 18% week-on-week", desc: "CI 6m + review 2.4h + queue 0m + deploy 1m 42s." },
    { lbl: "Change failure rate", v: "1.6", unit: "%", delta: "↓ 0.4pp", desc: "5 of 342 production deploys needed a rollback or hotfix within 24h." },
    { lbl: "MTTR", v: "8m 24", unit: "s", delta: "↓ 2m vs prev period", desc: "Median detection-to-recovery. One-click rollback to last known good." },
  ];
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-semibold">Delivery performance</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">DORA metrics for the production environment · last 30 days</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Methodology →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.lbl} className="flex flex-col gap-2 bg-surface px-5 py-4">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{t.lbl}</span>
            <span className="mono-num text-[26px] font-semibold leading-none tracking-tighter">
              {t.v}<span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{t.unit}</span>
            </span>
            <span className="font-mono text-[11px] text-green">{t.delta}</span>
            <span className="text-[11px] leading-snug text-fg-muted">{t.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CardHead({ title, sub, legend, right }: { title: string; sub: string; legend?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h3 className="text-[13px] font-semibold">{title}</h3>
        <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{sub}</div>
      </div>
      {legend && <div className="flex items-center gap-3.5 font-mono text-[11px] text-fg-muted">{legend}</div>}
      {right}
    </div>
  );
}

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block size-2 rounded-sm" style={{ background: color }} />
      {label}
    </span>
  );
}

function ProductionTraffic() {
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Production traffic"
        sub="api.unkey.com · req/s by region · last 30 days"
        legend={
          <>
            <Swatch color="var(--color-fg)" label="us-east-1" />
            <Swatch color="#b8b8be" label="eu-west-1" />
            <Swatch color="var(--color-fg-muted)" label="ap-south-1" />
            <Swatch color="var(--color-fg-dim)" label="sa-east-1" />
          </>
        }
      />
      <svg className="h-[200px] w-full" viewBox="0 0 800 200" preserveAspectRatio="none">
        {[20, 65, 110, 155].map((y) => <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
        {[
          [24, "5k"], [69, "3.75k"], [114, "2.5k"], [159, "1.25k"],
        ].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[100, "Apr 1"], [240, "Apr 8"], [380, "Apr 15"], [520, "Apr 22"], [660, "Apr 29"], [780, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="186" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {/* sa-east-1 */}
        <path fill="rgba(82,82,91,0.55)" d="M40,165 L80,162 L120,160 L160,158 L200,156 L240,154 L280,150 L320,148 L360,145 L400,142 L440,138 L480,134 L520,130 L560,126 L600,123 L640,120 L680,118 L720,115 L760,112 L800,108 L800,170 L40,170 Z" />
        {/* ap-south-1 */}
        <path fill="rgba(161,161,170,0.45)" d="M40,150 L80,146 L120,142 L160,138 L200,134 L240,130 L280,124 L320,120 L360,116 L400,112 L440,106 L480,100 L520,94 L560,88 L600,84 L640,80 L680,76 L720,72 L760,68 L800,62 L800,108 L760,112 L720,115 L680,118 L640,120 L600,123 L560,126 L520,130 L480,134 L440,138 L400,142 L360,145 L320,148 L280,150 L240,154 L200,156 L160,158 L120,160 L80,162 L40,165 Z" />
        {/* eu-west-1 */}
        <path fill="rgba(184,184,190,0.4)" d="M40,125 L80,118 L120,112 L160,106 L200,100 L240,95 L280,88 L320,82 L360,76 L400,70 L440,62 L480,55 L520,48 L560,42 L600,38 L640,34 L680,30 L720,26 L760,22 L800,18 L800,62 L760,68 L720,72 L680,76 L640,80 L600,84 L560,88 L520,94 L480,100 L440,106 L400,112 L360,116 L320,120 L280,124 L240,130 L200,134 L160,138 L120,142 L80,146 L40,150 Z" />
        {/* us-east-1 */}
        <path fill="rgba(250,250,250,0.18)" d="M40,95 L80,88 L120,82 L160,75 L200,68 L240,62 L280,55 L320,48 L360,42 L400,36 L440,28 L480,22 L520,16 L560,12 L600,10 L640,8 L680,6 L720,5 L760,4 L800,3 L800,18 L760,22 L720,26 L680,30 L640,34 L600,38 L560,42 L520,48 L480,55 L440,62 L400,70 L360,76 L320,82 L280,88 L240,95 L200,100 L160,106 L120,112 L80,118 L40,125 Z" />
        <path fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round"
              d="M40,95 L80,88 L120,82 L160,75 L200,68 L240,62 L280,55 L320,48 L360,42 L400,36 L440,28 L480,22 L520,16 L560,12 L600,10 L640,8 L680,6 L720,5 L760,4 L800,3" />
      </svg>
      <div className="mt-3.5 grid grid-cols-2 gap-4 border-t border-line pt-3 lg:grid-cols-4">
        {[
          ["Total", "14.2", " M req"],
          ["Peak", "5,142", " rps · Apr 28"],
          ["Avg", "3,892", " rps"],
          ["Growth", "+38%", "", "text-green"],
        ].map(([lbl, val, suffix, cls]) => (
          <div key={lbl} className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <span className={`mono-num text-base font-semibold tracking-tight ${cls ?? ""}`}>
              {val}<span className="text-[11px] font-normal text-fg-muted">{suffix}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function LatencyPercentiles() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Latency percentiles"
        sub="p50 / p95 / p99 over 30 days · production · all regions"
        legend={
          <>
            <Swatch color="var(--color-fg-dim)" label="p50" />
            <Swatch color="var(--color-fg-muted)" label="p95" />
            <Swatch color="var(--color-fg)" label="p99" />
          </>
        }
      />
      <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
        {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
        {[[24, "100ms"], [64, "75"], [104, "50"], [144, "25"]].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[80, "Apr 1"], [220, "Apr 8"], [360, "Apr 15"], [500, "Apr 22"], [600, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="172" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        <path fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round"
              d="M40,40 L80,42 L120,38 L160,40 L200,42 L240,38 L280,40 L320,38 L360,42 L400,40 L440,38 L480,40 L520,42 L560,40 L600,38" />
        <path fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.6" strokeLinejoin="round"
              d="M40,80 L80,82 L120,80 L160,82 L200,80 L240,82 L280,80 L320,78 L360,80 L400,80 L440,78 L480,80 L520,82 L560,80 L600,78" />
        <path fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.6" strokeLinejoin="round"
              d="M40,130 L80,132 L120,128 L160,130 L200,132 L240,128 L280,130 L320,128 L360,130 L400,130 L440,128 L480,130 L520,132 L560,130 L600,128" />
      </svg>
      <div className="mt-3.5 grid grid-cols-4 gap-2.5 border-t border-line pt-3">
        {[["p50", "9", "ms"], ["p95", "52", "ms"], ["p99", "87", "ms"], ["target", "100", "ms"]].map(([lbl, val, unit]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className="mono-num text-base font-semibold">{val}<span className="text-[11px] font-normal text-fg-muted">{unit}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Errors() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Errors"
        sub="By status class · 4xx vs 5xx daily"
        legend={
          <>
            <Swatch color="var(--color-amber)" label="4xx" />
            <Swatch color="var(--color-red)" label="5xx" />
          </>
        }
      />
      <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
        {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
        {[[24, "2k"], [64, "1.5k"], [104, "1k"], [144, "500"]].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[80, "Apr 1"], [220, "Apr 8"], [360, "Apr 15"], [500, "Apr 22"], [600, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="172" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        <path fill="none" stroke="var(--color-amber)" strokeWidth="1.6" strokeLinejoin="round"
              d="M40,90 L80,85 L120,88 L160,80 L200,82 L240,75 L280,72 L320,78 L360,68 L400,70 L440,65 L480,72 L520,60 L560,65 L600,55" />
        <path fill="none" stroke="var(--color-red)" strokeWidth="1.6" strokeLinejoin="round"
              d="M40,158 L80,158 L120,158 L160,156 L200,158 L240,156 L280,140 L320,158 L360,158 L400,158 L440,158 L480,158 L520,156 L560,158 L600,158" />
      </svg>
      <div className="mt-3.5 grid grid-cols-3 gap-2.5 border-t border-line pt-3">
        {[["429 ratelimit", "28.4k", ""], ["401/403", "12.1k", ""], ["5xx", "2,847", "text-red"]].map(([lbl, val, cls]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className={`mono-num text-base font-semibold ${cls}`}>{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeployFrequency() {
  // 30 days of cells; deterministic level
  const cells = Array.from({ length: 30 }, (_, i) => {
    const day = i % 7;
    const weekend = day === 5 || day === 6;
    const r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    const score = (weekend ? 0.3 : 0.7) + r * 0.5;
    if (i === 11 || i === 23) return "fail" as const;
    if (score < 0.3) return 0;
    if (score < 0.6) return 1;
    if (score < 0.85) return 2;
    if (score < 1.05) return 3;
    return 4;
  });
  const cls = (l: typeof cells[number]) =>
    l === "fail"
      ? "bg-red/60 border-red"
      : l === 0
      ? "bg-surface-2"
      : l === 1
      ? "bg-[#1f1f23]"
      : l === 2
      ? "bg-[#2f2f33]"
      : l === 3
      ? "bg-[#4a4a52]"
      : "bg-fg-muted";
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Deploy frequency"
        sub="All deploys · 30 days · 342 total · 5 failed"
        legend={
          <>
            <Swatch color="var(--color-fg-muted)" label="succeeded" />
            <Swatch color="var(--color-red)" label="failed" />
          </>
        }
      />
      <div className="grid grid-cols-30 gap-0.5" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
        {cells.map((c, i) => (
          <div key={i} className={`aspect-square rounded-[2px] border border-white/[0.02] ${cls(c)}`} />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] text-fg-dim"><span>Apr 1</span><span>Apr 15</span><span>May 1</span></div>
      <div className="mt-3.5 grid grid-cols-3 gap-2.5 border-t border-line pt-3">
        {[["Production", "132"], ["staging", "38"], ["preview", "167"]].map(([lbl, val]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className="mono-num text-base font-semibold">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LeadTimeWaterfall() {
  const phases = [
    ["PR open → 1st CI", 0, 4, "14m"],
    ["CI run", 4, 18, "6m 41s"],
    ["Awaiting review", 22, 56, "2h 24m"],
    ["Merge → build", 78, 4, "8s"],
    ["Build", 82, 12, "1m 42s"],
    ["Rollout (4 regions)", 94, 6, "2.7s", "bg-fg"],
  ] as const;
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Lead time breakdown" sub="Median path from PR open → live in production · last 84 merges" />
      <div className="py-2">
        {phases.map(([lbl, left, width, val, color]) => (
          <div key={lbl} className="grid grid-cols-[130px_1fr_70px] items-center gap-3 py-1.5 text-xs">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</span>
            <span className="relative h-[18px] overflow-hidden rounded bg-surface-2">
              <span className={`absolute inset-y-0 rounded ${color || "bg-fg-muted"}`} style={{ left: `${left}%`, width: `${width}%` }} />
            </span>
            <span className="mono-num text-right text-[11px] text-fg">{val}</span>
          </div>
        ))}
        <div className="mt-1.5 grid grid-cols-[130px_1fr_70px] items-center gap-3 border-t border-line pt-3.5 text-xs">
          <span className="text-[11px] font-semibold text-fg">Total · median</span>
          <span></span>
          <span className="mono-num text-right text-[13px] font-semibold text-fg">4h 12m</span>
        </div>
      </div>
    </div>
  );
}

function RouteRow({ method, path, share, val, p99, amber }: { method: string; path: string; share: number; val: string; p99: string; amber?: boolean }) {
  return (
    <div className="grid grid-cols-[36px_1fr_1fr_70px_60px] items-center gap-3 border-t border-line py-2 text-xs first:border-t-0">
      <span className="rounded bg-surface-2 border border-line-strong py-0.5 text-center font-mono text-[9px] uppercase tracking-wider text-fg">{method}</span>
      <span className="truncate font-mono text-xs text-fg">{path}</span>
      <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className={`block h-full rounded ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${share}%` }} /></span>
      <span className={`mono-num text-right text-[11px] ${amber ? "text-amber" : "text-fg"}`}>{val}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{p99}</span>
    </div>
  );
}

function TopRoutesByTraffic() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Top routes by traffic" sub="Production · last 24 hours" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>} />
      <div className="grid grid-cols-[36px_1fr_1fr_70px_60px] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span /><span>route</span><span>share</span><span className="text-right">req/s</span><span className="text-right">p99</span>
      </div>
      <RouteRow method="GET" path="/v1/keys.verify" share={76} val="3,201" p99="12ms" />
      <RouteRow method="POST" path="/v1/keys" share={22} val="1,842" p99="47ms" />
      <RouteRow method="GET" path="/v1/ratelimit" share={19} val="1,624" p99="8ms" />
      <RouteRow method="GET" path="/v1/api.list" share={11} val="942" p99="18ms" />
      <RouteRow method="POST" path="/v1/ratelimit/limit" share={8} val="681" p99="14ms" />
      <RouteRow method="DEL" path="/v1/keys/:id" share={5} val="412" p99="22ms" />
      <RouteRow method="GET" path="/v1/analytics" share={4} val="324" p99="142ms" amber />
      <RouteRow method="POST" path="/v1/policies.dryRun" share={2} val="186" p99="52ms" />
    </div>
  );
}

function SlowestRoutes() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Slowest routes" sub="Sorted by p99 latency · ≥ 100 req/min" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>} />
      <div className="grid grid-cols-[36px_1fr_1fr_70px_60px] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span /><span>route</span><span>latency</span><span className="text-right">p99</span><span className="text-right">p50</span>
      </div>
      <RouteRow method="GET" path="/v1/analytics" share={90} val="142ms" p99="38ms" amber />
      <RouteRow method="POST" path="/v1/keys.bulk" share={62} val="98ms" p99="31ms" />
      <RouteRow method="GET" path="/v1/audit.logs" share={53} val="84ms" p99="22ms" />
      <RouteRow method="POST" path="/v1/policies.dryRun" share={33} val="52ms" p99="14ms" />
      <RouteRow method="POST" path="/v1/keys" share={30} val="47ms" p99="11ms" />
      <RouteRow method="DEL" path="/v1/keys/:id" share={14} val="22ms" p99="7ms" />
      <RouteRow method="GET" path="/v1/api.list" share={12} val="18ms" p99="5ms" />
      <RouteRow method="POST" path="/v1/ratelimit/limit" share={9} val="14ms" p99="4ms" />
    </div>
  );
}

function RegRow({ name, city, load, rps, p50, p95, p99, errs, cpu, mem, cold, amber }: { name: string; city: string; load: number; rps: string; p50: string; p95: string; p99: string; errs: string; cpu: string; mem: string; cold: string; amber?: boolean }) {
  const m = (cls?: string) => `mono-num text-right text-[11px] ${cls || "text-fg-muted"}`;
  return (
    <div className="grid grid-cols-[110px_100px_80px_70px_70px_70px_70px_70px_80px_70px] items-center gap-2.5 border-t border-line py-2 text-xs hover:bg-surface-2">
      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg">
        <span className={`size-1.5 rounded-full ${amber ? "bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.4)]" : "bg-fg-muted"}`} />
        {name} <span className="text-[10px] text-fg-dim">· {city}</span>
      </span>
      <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${load}%` }} /></span>
      <span className={m("text-fg")}>{rps}</span>
      <span className={m()}>{p50}</span>
      <span className={m()}>{p95}</span>
      <span className={m(amber ? "text-amber" : "text-fg")}>{p99}</span>
      <span className={m(amber ? "text-amber" : undefined)}>{errs}</span>
      <span className={m(amber ? "text-amber" : undefined)}>{cpu}</span>
      <span className={m()}>{mem}</span>
      <span className={m(amber ? "text-amber" : undefined)}>{cold}</span>
    </div>
  );
}

function RegionHealth() {
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Region health"
        sub="Live · production · last 1 hour"
        right={<Link to="/deployment" className="text-[11px] text-fg-muted hover:text-fg">Deployment detail →</Link>}
      />
      <div className="grid grid-cols-[110px_100px_80px_70px_70px_70px_70px_70px_80px_70px] gap-2.5 border-b border-line py-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim [&_*]:text-right [&_*:nth-child(-n+2)]:text-left">
        <span>region</span><span>load</span><span>req/s</span><span>p50</span><span>p95</span><span>p99</span><span>5xx</span><span>cpu</span><span>mem</span><span>cold</span>
      </div>
      <RegRow name="us-east-1" city="iad" load={78} rps="1,824" p50="8ms" p95="44" p99="71" errs="412" cpu="42%" mem="412 MB" cold="47ms" />
      <RegRow name="eu-west-1" city="lhr" load={48} rps="1,142" p50="9ms" p95="52" p99="82" errs="238" cpu="38%" mem="389 MB" cold="52ms" />
      <RegRow name="ap-south-1" city="bom" load={35} rps="812" p50="11ms" p95="62" p99="94" errs="141" cpu="31%" mem="331 MB" cold="64ms" />
      <RegRow name="sa-east-1" city="gru" load={21} rps="487" p50="18ms" p95="97" p99="147" errs="47" cpu="78%" mem="512 MB" cold="312ms" amber />
    </section>
  );
}

function GatewayEvents() {
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface p-5">
      <CardHead title="Gateway events" sub="Firewall blocks and ratelimit decisions · last 30 days" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">Manage rules →</a>} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
            {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
            {[[24, "2k"], [64, "1.5k"], [104, "1k"], [144, "500"]].map(([y, label]) => (
              <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            {[[80, "Apr 1"], [220, "Apr 8"], [360, "Apr 15"], [500, "Apr 22"], [600, "May 1"]].map(([x, label]) => (
              <text key={String(x)} x={x as number} y="172" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
            ))}
            <path d="M40,150 L60,148 L80,150 L100,146 L120,148 L140,144 L160,146 L180,142 L200,144 L220,140 L240,142 L260,138 L280,140 L300,135 L320,138 L340,132 L360,135 L380,128 L400,130 L420,118 L440,108 L460,95 L480,82 L500,68 L520,52 L540,38 L560,28 L580,22 L600,18 L600,160 L40,160 Z"
                  fill="rgba(248,113,113,0.1)" />
            <path d="M40,150 L60,148 L80,150 L100,146 L120,148 L140,144 L160,146 L180,142 L200,144 L220,140 L240,142 L260,138 L280,140 L300,135 L320,138 L340,132 L360,135 L380,128 L400,130 L420,118 L440,108 L460,95 L480,82 L500,68 L520,52 L540,38 L560,28 L580,22 L600,18"
                  fill="none" stroke="var(--color-red)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div className="mt-3.5 grid grid-cols-3 gap-2.5 border-t border-line pt-3">
            <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">blocks /h</span><div className="mono-num text-base font-semibold">1,432</div></div>
            <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">ratelimit /h</span><div className="mono-num text-base font-semibold">4,287</div></div>
            <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">trend</span><div className="mono-num text-base font-semibold text-red">↑ 22×</div></div>
          </div>
        </div>
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Top blocked patterns · last hour</div>
          {[
            ["/v1/keys.* · scrape", "cdg1", "847", "1m", true],
            ["x-forwarded-for=10.*", "all", "312", "42m"],
            ["/v1/keys/.. · path", "all", "186", "3h"],
            ["user-agent: empty", "all", "142", "8h"],
            ["post body > 4MB", "all", "38", "6h"],
          ].map(([pat, reg, count, ago, red]) => (
            <div key={String(pat)} className="grid grid-cols-[1fr_90px_90px_70px] items-center gap-3 border-t border-line py-2 text-xs first:border-t-0">
              <span className="truncate font-mono text-[11px] text-fg">{pat as string}</span>
              <span className="w-max rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">{reg}</span>
              <span className={`mono-num text-right text-[11px] ${red ? "text-red" : "text-fg"}`}>{count}</span>
              <span className="mono-num text-right text-[11px] text-fg-muted">{ago}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TopConsumers() {
  const rows = [
    [1, "unkey-dashboard", "internal · ws_dashboard", 92, "12.4 M", "—"],
    [2, "fireworks-ai", "ws_fireworks_xa3", 18, "2.13 M", "$483.21"],
    [3, "cal.com", "ws_calcom_92k", 16, "1.84 M", "$412.08"],
    [4, "mintlify", "ws_mintlify_pl", 11, "1.21 M", "$278.42"],
    [5, "midday", "ws_midday_q4n", 7, "842 k", "$194.80"],
    [6, "dub", "ws_dub_sf2", 5, "601 k", "$138.72"],
    [7, "papermark", "ws_papermark_88x", 3, "412 k", "$94.91"],
    [8, "formbricks", "ws_formbricks_72b", 2, "288 k", "$66.31"],
  ] as const;
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface p-5">
      <CardHead title="Top API consumers" sub="By request volume · last 30 days · production" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>} />
      <div className="grid grid-cols-[24px_1fr_1fr_100px_90px] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span /><span>customer</span><span>traffic share</span><span className="text-right">requests</span><span className="text-right">spend</span>
      </div>
      {rows.map(([rank, name, sub, share, req, spend]) => (
        <div key={rank} className="grid grid-cols-[24px_1fr_1fr_100px_90px] items-center gap-3 border-t border-line py-2 text-xs first:border-t-0 hover:bg-surface-2">
          <span className="mono-num text-right text-[10px] text-fg-dim">{rank}</span>
          <div>
            <div className="font-medium text-fg">{name}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{sub}</div>
          </div>
          <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${share}%` }} /></span>
          <span className="mono-num text-right text-[11px] text-fg">{req}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{spend}</span>
        </div>
      ))}
    </section>
  );
}

function BuildPerformance() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Build performance" sub="Median build time + cache hit rate · 342 builds" />
      <svg className="h-[130px] w-full" viewBox="0 0 400 130" preserveAspectRatio="none">
        {[15, 55, 95].map((y) => <line key={y} x1="40" y1={y} x2="400" y2={y} stroke="var(--color-line)" />)}
        <text x="32" y="19" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">3m</text>
        <text x="32" y="59" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">2m</text>
        <text x="32" y="99" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">1m</text>
        <path d="M40,55 L70,58 L100,52 L130,60 L160,50 L190,55 L220,48 L250,52 L280,42 L310,46 L340,38 L370,42 L400,35"
              fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M40,28 L70,32 L100,28 L130,38 L160,30 L190,35 L220,32 L250,38 L280,28 L310,32 L340,28 L370,32 L400,28"
              fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeDasharray="3 2" strokeLinejoin="round" />
        <text x="380" y="44" className="font-mono text-[9px]" fill="var(--color-fg-muted)">median</text>
        <text x="380" y="22" className="font-mono text-[9px]" fill="var(--color-fg-dim)">p99</text>
      </svg>
      <div className="mt-3.5 grid grid-cols-4 gap-2.5 border-t border-line pt-3">
        {[["median", "1m 56s"], ["p99", "3m 18s"], ["cache hit", "91%"], ["queue", "2s"]].map(([lbl, val]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className="mono-num text-sm font-semibold">{val}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResourceUsage() {
  const rows = [
    ["Active CPU seconds", "412.8 k", " / 30d"],
    ["Avg vCPU per instance", "42%", " of 8 cores"],
    ["Memory · provisioned", "8 GB", " per instance"],
    ["Memory · live RSS", "412 MB", " avg"],
    ["Egress bandwidth", "1.42 TB", " / 30d"],
    ["Spend", "$2,841", " ↓ 12% vs prev", "text-green"],
    ["Autoscaling events", "38", " 28 up · 10 down"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Resource usage" sub="Production CPU and memory · 7 instances across 4 regions" />
      <div>
        {rows.map(([k, v, suffix, cls]) => (
          <div key={k} className="flex items-baseline justify-between gap-3 border-t border-line py-2 text-xs first:border-t-0">
            <span className="text-fg-muted">{k}</span>
            <span className="mono-num font-medium text-fg">
              {v}<span className={`text-[11px] font-normal ${cls || "text-fg-muted"}`}>{suffix}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CodeActivityStrip() {
  return (
    <section className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-line bg-surface px-5 py-3 text-xs text-fg-muted">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Code activity</span>
      <span className="inline-flex items-baseline gap-1.5"><strong className="mono-num text-sm font-semibold text-fg">1,247</strong>commits</span>
      <span className="inline-flex items-baseline gap-1.5"><strong className="mono-num text-sm font-semibold text-fg">84</strong>PRs merged</span>
      <span className="inline-flex items-baseline gap-1.5"><strong className="mono-num text-sm font-semibold text-fg">132</strong>issues closed</span>
      <span className="inline-flex items-baseline gap-1.5"><strong className="mono-num text-sm font-semibold text-fg">18</strong>contributors</span>
      <span className="inline-flex items-baseline gap-1.5"><strong className="mono-num text-sm font-semibold text-fg">+38.4k / −12.1k</strong>lines</span>
      <a href="#" className="ml-auto text-[11px] text-fg-muted hover:text-fg">Code activity tab →</a>
    </section>
  );
}
