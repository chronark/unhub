import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/capacity")({
  component: CapacityPage,
});

function CapacityPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-2 pb-24">
      <Header />
      <Hero />
      <ForecastChart />
      <LoadSimulator />
      <SaturationGrid />
      <CostForecast />
      <WhatIfLibrary />
      <Recommendations />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-10 pb-12">
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Capacity planner</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
            Capacity planner
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Forecast load, simulate traffic events, and plan capacity before it bites.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export PDF
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas">
            New scenario
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO INSIGHT
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-16">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Headline forecast
      </div>
      <div className="rounded-2xl border border-line bg-surface px-8 py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Headroom before scaling required
            </div>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter text-green">
                4×
              </span>
              <span className="text-[14px] text-fg-muted">comfortable</span>
            </div>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-fg-muted">
              Current peak holds at <strong className="text-fg mono-num">4,213 rps</strong>.
              Forecast tops out near <strong className="text-fg mono-num">6,142 rps</strong> over
              the next 30 days &mdash; a projected <span className="text-cyan">+45%</span> climb,
              still inside budget.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {[
              { l: "Current peak", v: "4,213", unit: "rps", sub: "today 10:42 UTC" },
              { l: "Forecast peak 30d", v: "6,142", unit: "rps", sub: "+45% projected", tone: "cyan" },
              { l: "Auto-scale events 24h", v: "12", sub: "8 up · 4 down" },
              { l: "Cost forecast 30d", v: "$2,841", sub: "+11% vs current", tone: "amber" },
            ].map((x) => (
              <div key={x.l} className="bg-surface px-5 py-5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  {x.l}
                </div>
                <div
                  className={`mono-num mt-2 text-[22px] font-semibold leading-none tracking-tighter ${
                    x.tone === "cyan" ? "text-cyan" : x.tone === "amber" ? "text-amber" : "text-fg"
                  }`}
                >
                  {x.v}
                  {x.unit && (
                    <span className="ml-1 text-[12px] font-normal tracking-tight text-fg-muted">
                      {x.unit}
                    </span>
                  )}
                </div>
                <div className="mt-2 font-mono text-[11px] text-fg-muted">{x.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FORECAST CHART
   ========================================================================= */

function ForecastChart() {
  const points = Array.from({ length: 60 }).map(
    (_, i) => 2200 + Math.sin(i * 0.4) * 400 + i * 18 + (Math.random() - 0.5) * 200,
  );
  const forecast = Array.from({ length: 30 }).map((_, i) => 4200 + i * 65 + Math.sin(i * 0.4) * 220);
  const upperBand = forecast.map((f, i) => f + (i + 1) * 60);
  const lowerBand = forecast.map((f, i) => f - (i + 1) * 60);

  const W = 900;
  const H = 240;
  const max = 8000;
  const xH = (i: number) => (i / (points.length + forecast.length - 1)) * W;
  const yH = (v: number) => H - (v / max) * H;

  const histPath = points.map((v, i) => `${i === 0 ? "M" : "L"}${xH(i)},${yH(v)}`).join(" ");
  const forecastStart = points.length - 1;
  const forecastPath = forecast
    .map((v, i) => `${i === 0 ? "M" : "L"}${xH(forecastStart + i)},${yH(v)}`)
    .join(" ");
  const bandTop = upperBand
    .map((v, i) => `${i === 0 ? "M" : "L"}${xH(forecastStart + i)},${yH(v)}`)
    .join(" ");
  const bandBot = lowerBand
    .slice()
    .reverse()
    .map((v, i) => `L${xH(forecastStart + (lowerBand.length - 1 - i))},${yH(v)}`)
    .join(" ");

  return (
    <section className="mb-16">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Throughput forecast
      </div>
      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-7 py-5">
          <div>
            <h3 className="text-[18px] font-medium leading-tight">30-day projection</h3>
            <p className="mt-1 text-[13px] text-fg-muted">
              Historical req/s plus forecast cone with 90% confidence band.
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
            {[
              ["current trajectory", true],
              ["+50% growth", false],
              ["+10× event spike", false],
            ].map(([l, on]) => (
              <button
                key={l as string}
                className={`rounded px-2.5 py-1 ${
                  on ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"
                }`}
              >
                {l as string}
              </button>
            ))}
          </div>
        </div>

        <div className="px-7 py-7">
          <svg viewBox={`0 0 ${W} ${H + 40}`} className="block w-full">
            <g stroke="var(--color-line)" strokeWidth="1">
              {[0, 0.25, 0.5, 0.75, 1].map((p) => (
                <line key={p} x1="0" x2={W} y1={H * p} y2={H * p} />
              ))}
            </g>
            <g className="fill-fg-dim font-mono" fontSize="10">
              {[2000, 4000, 6000, 8000].map((v) => (
                <text key={v} x={4} y={yH(v) - 2}>
                  {v}
                </text>
              ))}
            </g>

            <path d={`${bandTop} ${bandBot} Z`} fill="var(--color-cyan)" fillOpacity="0.1" />
            <path d={histPath} fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
            <path
              d={forecastPath}
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.6"
              strokeDasharray="4 4"
            />

            <line
              x1={xH(forecastStart)}
              x2={xH(forecastStart)}
              y1="0"
              y2={H}
              stroke="var(--color-cyan)"
              strokeWidth="0.5"
              strokeDasharray="2 4"
              opacity="0.6"
            />
            <text x={xH(forecastStart) + 4} y="14" className="fill-cyan font-mono" fontSize="10">
              today →
            </text>

            <g>
              <circle
                cx={xH(forecastStart + 22)}
                cy={yH(forecast[22]!)}
                r="4"
                fill="var(--color-amber)"
              />
              <line
                x1={xH(forecastStart + 22)}
                x2={xH(forecastStart + 22)}
                y1={yH(forecast[22]!)}
                y2={yH(forecast[22]!) - 30}
                stroke="var(--color-amber)"
                strokeWidth="0.6"
                strokeDasharray="2 2"
              />
              <text
                x={xH(forecastStart + 22)}
                y={yH(forecast[22]!) - 36}
                textAnchor="middle"
                className="fill-amber font-mono"
                fontSize="10"
              >
                expected peak · May 23
              </text>
            </g>

            <g className="fill-fg-dim font-mono" fontSize="10">
              <text x="0" y={H + 22}>
                −60d
              </text>
              <text x={W * 0.33} y={H + 22}>
                −30d
              </text>
              <text x={xH(forecastStart) - 14} y={H + 22}>
                today
              </text>
              <text x={W * 0.85} y={H + 22}>
                +30d
              </text>
            </g>
          </svg>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
            <span>
              <span className="mr-2 inline-block h-px w-6 bg-fg align-middle" />
              historical req/s
            </span>
            <span>
              <span
                className="mr-2 inline-block h-px w-6 align-middle bg-cyan"
                style={{ borderTop: "1px dashed", height: 0 }}
              />
              forecast trajectory
            </span>
            <span>
              <span className="mr-2 inline-block size-2 align-middle bg-cyan/10 ring-1 ring-cyan/30" />
              90% confidence band
            </span>
            <span>
              <span className="mr-2 inline-block size-1.5 rounded-full bg-amber align-middle" />
              expected peak
            </span>
            <span className="ml-auto text-fg-dim">
              model: prophet+anomaly · last trained 14h ago
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LOAD SIMULATOR
   ========================================================================= */

function LoadSimulator() {
  return (
    <section className="mb-16">
      <div className="mb-3 flex items-center justify-between">
        <div className="font-mono text-[11px] uppercase tracking-wider text-cyan">
          Load simulator
        </div>
        <span className="font-mono text-[11px] text-fg-muted">
          sim_2pLwSm9 · 14s ago
        </span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
        <div className="border-b border-cyan/20 px-7 py-5">
          <h3 className="text-[18px] font-medium leading-tight">
            What if traffic 10×
          </h3>
          <p className="mt-1 max-w-xl text-[13px] text-fg-muted">
            Find break points before traffic does. Simulations are sandboxed and safe.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-cyan/[0.08] lg:grid-cols-[360px_1fr]">
          {/* CONFIG */}
          <div className="space-y-6 bg-surface px-7 py-7">
            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                Target service
              </div>
              <div className="flex w-full items-center justify-between rounded-md border border-line-strong bg-surface-2/50 px-3 py-2.5 font-mono text-[13px]">
                <span className="text-fg">auth-api</span>
                <span className="text-fg-dim">▾</span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Traffic multiplier
                </span>
                <span className="mono-num text-[18px] font-semibold tracking-tight text-cyan">
                  10×
                </span>
              </div>
              <div className="relative h-2 rounded-full bg-surface-2">
                <div className="absolute inset-y-0 left-0 w-[88%] rounded-full bg-gradient-to-r from-cyan/40 to-cyan" />
                <div className="absolute left-[88%] top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan bg-canvas ring-2 ring-cyan/30" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
                <span>1×</span>
                <span>2×</span>
                <span>5×</span>
                <span className="text-cyan">10×</span>
                <span>20×</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[12px]">
              {[
                ["5m", false],
                ["30m", true],
                ["sustained", false],
              ].map(([l, on]) => (
                <button
                  key={l as string}
                  className={`rounded py-1.5 ${
                    on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {l as string}
                </button>
              ))}
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                Traffic pattern
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { l: "steady", path: "M0,12 L80,12" },
                  { l: "burst", path: "M0,18 L20,18 L25,4 L35,4 L40,18 L80,18", on: true },
                  { l: "ramp", path: "M0,18 L80,4" },
                ].map((p) => (
                  <button
                    key={p.l}
                    className={`flex flex-col items-center gap-1.5 rounded-md border px-2 py-3 ${
                      p.on
                        ? "border-cyan/40 bg-cyan/[0.06]"
                        : "border-line-strong bg-surface hover:bg-surface-2"
                    }`}
                  >
                    <svg viewBox="0 0 80 22" className="h-5 w-full">
                      <path
                        d={p.path}
                        fill="none"
                        stroke={p.on ? "var(--color-cyan)" : "var(--color-fg-muted)"}
                        strokeWidth="1.4"
                      />
                    </svg>
                    <span className={`font-mono text-[11px] ${p.on ? "text-cyan" : "text-fg-muted"}`}>
                      {p.l}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                Region distribution
              </div>
              <div className="space-y-2">
                {[
                  ["iad1", 40],
                  ["lhr1", 25],
                  ["bom1", 18],
                  ["sin1", 10],
                  ["cdg1", 5],
                  ["gru1", 2],
                ].map(([id, pct]) => (
                  <div
                    key={id as string}
                    className="grid grid-cols-[60px_1fr_36px] items-center gap-2"
                  >
                    <span className="font-mono text-[11px] uppercase text-fg-muted">
                      {id as string}
                    </span>
                    <span className="h-1 overflow-hidden rounded bg-surface-2">
                      <span className="block h-full bg-cyan" style={{ width: `${pct as number}%` }} />
                    </span>
                    <span className="mono-num text-right font-mono text-[11px] text-fg">
                      {pct as number}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full rounded-md border border-cyan/50 bg-cyan/[0.08] px-4 py-3 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
              Run simulation
            </button>
          </div>

          {/* RESULT */}
          <div className="bg-surface px-7 py-7">
            <div className="mb-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
              Simulation result
            </div>

            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
              {[
                { l: "predicted req/s", v: "42,130", tone: "cyan" as const },
                { l: "instances needed", v: "+18", sub: "auto-scale fc", tone: "amber" as const },
                { l: "predicted p99", v: "248ms", sub: "vs current 82ms", tone: "amber" as const },
                { l: "cost delta", v: "+$1,420", sub: "/ month", tone: "amber" as const },
              ].map((r) => (
                <div key={r.l} className="bg-surface px-4 py-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                    {r.l}
                  </div>
                  <div
                    className={`mono-num mt-2 text-[24px] font-semibold leading-none tracking-tighter ${
                      r.tone === "cyan" ? "text-cyan" : r.tone === "amber" ? "text-amber" : "text-fg"
                    }`}
                  >
                    {r.v}
                  </div>
                  {r.sub && (
                    <div className="mt-2 font-mono text-[11px] text-fg-dim">{r.sub}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                What would break
              </div>
              <div className="space-y-2">
                {[
                  {
                    sev: "red",
                    lbl: "DB connection pool",
                    at: "saturates at 8× (we'd be at 10×)",
                    action: "increase 200→500",
                  },
                  {
                    sev: "amber",
                    lbl: "Region bom1",
                    at: "saturates first · CPU 92% projected",
                    action: "pre-warm 3 instances",
                  },
                  {
                    sev: "amber",
                    lbl: "Cache hit rate",
                    at: "drops 87% → 64%",
                    action: "increase memory by 8GB",
                  },
                  {
                    sev: "amber",
                    lbl: "Webhook outbound queue",
                    at: "grows to 12k items · 14m drain",
                    action: "scale dispatcher 2→4",
                  },
                  {
                    sev: "green",
                    lbl: "Auth-api itself",
                    at: "linear scale · within budget",
                    action: "no action",
                  },
                ].map((b) => (
                  <div
                    key={b.lbl}
                    className="grid grid-cols-[10px_180px_1fr_180px] items-center gap-4 rounded-md border border-line px-4 py-3 hover:bg-surface-2"
                  >
                    <span
                      className={`size-2 rounded-full ${
                        b.sev === "red" ? "bg-red" : b.sev === "amber" ? "bg-amber" : "bg-green"
                      }`}
                    />
                    <span className="font-mono text-[13px] text-fg">{b.lbl}</span>
                    <span className="text-[13px] text-fg-muted">{b.at}</span>
                    <span
                      className={`text-right font-mono text-[11px] ${
                        b.sev === "red" ? "text-red" : b.sev === "amber" ? "text-amber" : "text-green"
                      }`}
                    >
                      {b.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-cyan/30 bg-cyan/[0.04] px-5 py-4">
              <div className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                Recommendation
              </div>
              <div className="mt-2 text-[14px] leading-relaxed text-fg">
                Add <strong className="font-mono text-cyan">3 instances</strong> to billing-worker
                before this campaign launches. Capacity tightens at T+22m otherwise.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SATURATION GRID
   ========================================================================= */

function SaturationGrid() {
  const services = [
    { id: "auth-api", cells: [70, 64, 58, 22] as const },
    { id: "billing-worker", cells: [54, 88, 92, 18] as const },
    { id: "webhook-dispatcher", cells: [48, 71, 84, 32] as const },
    { id: "mail-service", cells: [38, 92, 41, 14] as const },
    { id: "ai-gateway", cells: [82, 58, 68, 71] as const },
    { id: "edge-config", cells: [22, 38, 18, 8] as const },
  ];
  const headers = ["cpu", "memory", "connections", "network"];

  return (
    <section className="mb-16">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Resource saturation
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-7 py-5">
          <div>
            <h3 className="text-[18px] font-medium leading-tight">30-day saturation forecast</h3>
            <p className="mt-1 text-[13px] text-fg-muted">
              Six services across four resource axes at current trajectory.
            </p>
          </div>
          <div className="flex gap-3 font-mono text-[11px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-sm bg-green" />
              ok
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-sm bg-amber" />
              warn
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-sm bg-red" />
              break
            </span>
          </div>
        </div>

        <div className="grid grid-cols-[200px_repeat(4,1fr)] border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>service</span>
          {headers.map((h) => (
            <span key={h} className="text-center">
              {h}
            </span>
          ))}
        </div>
        {services.map((s) => (
          <div
            key={s.id}
            className="grid grid-cols-[200px_repeat(4,1fr)] items-center border-t border-line px-7 py-4 hover:bg-surface-2"
          >
            <span className="font-mono text-[13px] text-fg">{s.id}</span>
            {s.cells.map((v, i) => {
              const tone = v > 85 ? "red" : v > 65 ? "amber" : "green";
              return (
                <div key={i} className="px-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`mono-num w-10 text-[13px] font-semibold ${
                        tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-green"
                      }`}
                    >
                      {v}%
                    </span>
                    <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                      <span
                        className={`block h-full ${
                          tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-green"
                        }`}
                        style={{ width: `${v}%` }}
                      />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}

        <div className="border-t border-line px-7 py-4 text-[13px] text-fg-muted">
          <span className="text-amber">●</span>{" "}
          <strong className="text-fg">billing-worker</strong> memory and connections will breach in
          ~14 days at current trajectory.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   COST FORECAST
   ========================================================================= */

function CostForecast() {
  const months = ["Apr", "May", "Jun", "Jul", "Aug", "Sep"];
  const totals = [2542, 2841, 3142, 3387, 3614, 3812];
  const layers = [
    { l: "compute", color: "var(--color-fg-muted)", base: 0.42 },
    { l: "egress", color: "var(--color-fg-dim)", base: 0.18 },
    { l: "storage", color: "var(--color-blue)", base: 0.14 },
    { l: "ai gateway", color: "var(--color-cyan)", base: 0.16 },
    { l: "support", color: "var(--color-purple)", base: 0.10 },
  ];
  const W = 800;
  const H = 200;
  const max = 4500;

  return (
    <section className="mb-16">
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Cost forecast
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line px-7 py-5">
          <div>
            <h3 className="text-[18px] font-medium leading-tight">Six-month projection</h3>
            <p className="mt-1 text-[13px] text-fg-muted">
              Monthly total with breakdown by feature.
            </p>
          </div>
          <div className="flex items-baseline gap-6 text-[13px]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                this month
              </div>
              <div className="mono-num mt-1 text-[18px] font-semibold tracking-tight text-fg">
                $2,841
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                6m total
              </div>
              <div className="mono-num mt-1 text-[18px] font-semibold tracking-tight text-fg">
                $19,338
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 px-7 py-7 lg:grid-cols-[1fr_220px]">
          <svg viewBox={`0 0 ${W} ${H + 30}`} className="block w-full">
            <g stroke="var(--color-line)" strokeWidth="1">
              {[0, 0.25, 0.5, 0.75, 1].map((p) => (
                <line key={p} x1="40" x2={W} y1={H * p + 10} y2={H * p + 10} />
              ))}
            </g>
            <g className="fill-fg-dim font-mono" fontSize="10">
              {[1000, 2000, 3000, 4000].map((v) => (
                <text key={v} x={4} y={H + 10 - (v / max) * H + 3}>
                  ${(v / 1000).toFixed(0)}k
                </text>
              ))}
            </g>

            {months.map((m, i) => {
              const xBar = 60 + i * ((W - 80) / months.length);
              const w = ((W - 80) / months.length) * 0.6;
              const total = totals[i]!;
              let yAcc = H + 10;
              return (
                <g key={m}>
                  {layers.map((layer) => {
                    const part = total * layer.base;
                    const partH = (part / max) * H;
                    yAcc -= partH;
                    return (
                      <rect
                        key={layer.l}
                        x={xBar}
                        y={yAcc}
                        width={w}
                        height={partH}
                        fill={layer.color}
                        opacity="0.85"
                      />
                    );
                  })}
                  <text
                    x={xBar + w / 2}
                    y={H + 10 - (total / max) * H - 8}
                    textAnchor="middle"
                    className="fill-fg-muted font-mono"
                    fontSize="10"
                  >
                    ${(total / 1000).toFixed(2)}k
                  </text>
                  <text
                    x={xBar + w / 2}
                    y={H + 28}
                    textAnchor="middle"
                    className="fill-fg-dim font-mono"
                    fontSize="10"
                  >
                    {m}
                  </text>
                </g>
              );
            })}

            <path
              d={months
                .map((_, i) => {
                  const xBar =
                    60 + i * ((W - 80) / months.length) + ((W - 80) / months.length) * 0.3;
                  const yT = H + 10 - (totals[i]! / max) * H;
                  return `${i === 0 ? "M" : "L"}${xBar},${yT}`;
                })
                .join(" ")}
              fill="none"
              stroke="var(--color-amber)"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              opacity="0.7"
            />
          </svg>

          <div className="space-y-3">
            {layers.map((l) => (
              <div key={l.l} className="flex items-center gap-2 font-mono text-[12px]">
                <span className="size-2 rounded-sm" style={{ background: l.color }} />
                <span className="capitalize text-fg-muted">{l.l}</span>
                <span className="ml-auto mono-num text-fg">
                  ${((totals[totals.length - 1]! * l.base) / 1000).toFixed(2)}k
                </span>
              </div>
            ))}
            <div className="mt-4 border-t border-line pt-3 text-[12px] text-fg-muted">
              <div>
                annual run rate{" "}
                <strong className="mono-num text-fg">$45,738</strong>
              </div>
              <div className="mt-1.5 font-mono text-[11px] text-fg-dim">
                <span className="text-amber">●</span> dashed line projects total · 90% confidence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   WHAT-IF SCENARIO LIBRARY
   ========================================================================= */

function WhatIfLibrary() {
  const scenarios = [
    {
      id: "bf",
      title: "Black Friday traffic",
      desc: "Sustained +18× over 4h, then ramp-down 24h. EU/US peak.",
      impact: "+$8,140 cost · +24 instances",
      tone: "amber" as const,
    },
    {
      id: "ap-out",
      title: "Lose ap-south-1 region",
      desc: "Full failover to sin1 + iad1. Tests cross-region capacity.",
      impact: "p99 +24ms · +12% cost (egress)",
      tone: "red" as const,
    },
    {
      id: "growth-q3",
      title: "+50% organic growth Q3",
      desc: "Linear ramp over 90 days. Org-typical pattern.",
      impact: "+$1,840/mo · 6 new instances",
      tone: "cyan" as const,
    },
    {
      id: "ai-out",
      title: "AI gateway provider outage",
      desc: "Primary provider down 30min. Fallback via gateway.",
      impact: "p99 +180ms · +$420 (fallback rates)",
      tone: "red" as const,
    },
    {
      id: "db-failover",
      title: "DB failover during peak",
      desc: "Promote read-replica during 4× peak load.",
      impact: "RTO 47s · 0.4% req lost",
      tone: "amber" as const,
    },
  ];

  return (
    <section className="mb-16">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          What-if library
        </span>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          + save current
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((s) => (
          <button
            key={s.id}
            className="rounded-2xl border border-line bg-surface px-6 py-6 text-left hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  s.tone === "red" ? "bg-red" : s.tone === "amber" ? "bg-amber" : "bg-cyan"
                }`}
              />
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                {s.id}
              </span>
            </div>
            <div className="mt-3 text-[16px] font-medium leading-snug text-fg">{s.title}</div>
            <div className="mt-2 text-[13px] leading-relaxed text-fg-muted">{s.desc}</div>
            <div
              className={`mt-4 font-mono text-[11px] ${
                s.tone === "red" ? "text-red" : s.tone === "amber" ? "text-amber" : "text-cyan"
              }`}
            >
              impact · {s.impact}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECOMMENDATIONS
   ========================================================================= */

function Recommendations() {
  const recs = [
    {
      pri: "high",
      title: "Increase postgres connection pool from 200 → 500",
      time: "before next month",
      why: "DB pool will saturate at 8× projected by May 24. Currently a hard ceiling on growth.",
      effort: "1h",
      cost: "+$0",
    },
    {
      pri: "med",
      title: "Pre-warm 3 mail-service instances",
      time: "before May 12 GameDay",
      why: "Cold start during traffic spike adds 4s p99. Pre-warm trades $84/mo for safety.",
      effort: "15m",
      cost: "+$84/mo",
    },
    {
      pri: "med",
      title: "Reduce KV namespace `session-cache` TTL to free memory",
      time: "this week",
      why: "60% of cached entries unused for > 30min. Lowering TTL frees ~12GB memory headroom.",
      effort: "5m",
      cost: "−$140/mo",
    },
    {
      pri: "low",
      title: "Migrate billing-worker to memory-optimized instances",
      time: "next quarter",
      why: "Memory is the constraint, not CPU. Memory-optimized is 18% cheaper for this workload.",
      effort: "4h",
      cost: "−$210/mo",
    },
    {
      pri: "low",
      title: "Enable read-replica auto-promotion",
      time: "next quarter",
      why: "Reduces RTO from 47s → 12s on DB failover. Already validated by chaos run.",
      effort: "30m",
      cost: "+$0",
    },
  ];

  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          Recommendations
        </span>
        <div className="flex gap-3 font-mono text-[11px] text-fg-muted">
          <span>
            <strong className="text-red">1</strong> high
          </span>
          <span>
            <strong className="text-amber">2</strong> med
          </span>
          <span>
            <strong>2</strong> low
          </span>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {recs.map((r, i) => {
          const tone = r.pri === "high" ? "red" : r.pri === "med" ? "amber" : "fg-muted";
          return (
            <div
              key={i}
              className={`grid grid-cols-[80px_1fr_120px_180px] items-start gap-6 px-7 py-6 hover:bg-surface-2 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span
                className={`mt-1 inline-flex w-fit justify-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                  tone === "red"
                    ? "border-red/30 bg-red/[0.06] text-red"
                    : tone === "amber"
                      ? "border-amber/30 bg-amber/[0.06] text-amber"
                      : "border-line-strong bg-surface-2 text-fg-muted"
                }`}
              >
                {r.pri}
              </span>
              <div>
                <div className="text-[15px] font-medium leading-snug text-fg">{r.title}</div>
                <div className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{r.why}</div>
                <div className="mt-2 font-mono text-[11px] text-fg-dim">
                  target · {r.time} · effort {r.effort}
                </div>
              </div>
              <span className="mono-num pt-1 text-[14px] font-medium text-fg">{r.cost}</span>
              <div className="flex items-center justify-end gap-2">
                <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                  Snooze
                </button>
                <button className="rounded-md border border-fg bg-fg px-3 py-1.5 font-mono text-[11px] font-semibold text-canvas">
                  Apply
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
