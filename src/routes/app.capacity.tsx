import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/capacity")({
  component: CapacityPage,
});

function CapacityPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ForecastChart />
      <LoadSimulator />
      <SaturationGrid />
      <CostForecast />
      <WhatIfLibrary />
      <Recommendations />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Capacity planner</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Capacity planner</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            forecast
          </span>
        </div>
        <div className="mt-2 text-xs text-fg-muted">
          Simulate load and forecast with confidence bands · plan ahead before traffic events
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Export forecast PDF
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas">
          + New scenario
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ l: string; v: string; unit?: string; sub: string; tone?: "green" | "amber" | "red" | "cyan"; spark: string }> = [
    { l: "Current peak load", v: "4,213", unit: "rps", sub: "today 10:42 UTC", spark: "M0,18 L20,17 L40,15 L60,13 L80,8" },
    { l: "Headroom", v: "4×", sub: "before scaling required", tone: "green", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
    { l: "Forecast peak (30d)", v: "6,142", unit: "rps", sub: "+45% projected", tone: "cyan", spark: "M0,18 L20,17 L40,14 L60,9 L80,4" },
    { l: "Auto-scale events 24h", v: "12", sub: "8 up · 4 down", spark: "M0,17 L20,15 L40,18 L60,14 L80,16" },
    { l: "Cost forecast 30d", v: "$2,841", sub: "+11% vs current", tone: "amber", spark: "M0,17 L20,15 L40,12 L60,9 L80,6" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.l} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.l}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
              x.tone === "green" ? "text-green" : x.tone === "amber" ? "text-amber" : x.tone === "red" ? "text-red" : x.tone === "cyan" ? "text-cyan" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className="font-mono text-[11px] text-fg-muted">{x.sub}</span>
          <svg className="absolute bottom-2.5 right-3 h-7 w-20" viewBox="0 0 80 22">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.tone === "green"
                  ? "var(--color-green)"
                  : x.tone === "amber"
                  ? "var(--color-amber)"
                  : x.tone === "red"
                  ? "var(--color-red)"
                  : x.tone === "cyan"
                  ? "var(--color-cyan)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FORECAST CHART
   ========================================================================= */

function ForecastChart() {
  // 60 historical points + 30 forecast points
  const points = Array.from({ length: 60 }).map((_, i) => 2200 + Math.sin(i * 0.4) * 400 + i * 18 + (Math.random() - 0.5) * 200);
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
  const forecastPath = forecast.map((v, i) => `${i === 0 ? "M" : "L"}${xH(forecastStart + i)},${yH(v)}`).join(" ");
  const bandTop = upperBand.map((v, i) => `${i === 0 ? "M" : "L"}${xH(forecastStart + i)},${yH(v)}`).join(" ");
  const bandBot = lowerBand
    .slice()
    .reverse()
    .map((v, i) => `L${xH(forecastStart + (lowerBand.length - 1 - i))},${yH(v)}`)
    .join(" ");

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Throughput forecast</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Historical req/s + forecast cone · 30-day projection · 90% confidence band
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[
            ["current trajectory", true],
            ["+50% growth", false],
            ["+10× event spike", false],
          ].map(([l, on]) => (
            <button
              key={l as string}
              className={`rounded px-2 py-0.5 ${on ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-5">
        <svg viewBox={`0 0 ${W} ${H + 40}`} className="block w-full">
          {/* axis grid */}
          <g stroke="var(--color-line)" strokeWidth="1">
            {[0, 0.25, 0.5, 0.75, 1].map((p) => (
              <line key={p} x1="0" x2={W} y1={H * p} y2={H * p} />
            ))}
          </g>
          <g className="fill-fg-dim font-mono" fontSize="9">
            {[2000, 4000, 6000, 8000].map((v) => (
              <text key={v} x={4} y={yH(v) - 2}>
                {v}
              </text>
            ))}
          </g>

          {/* forecast band (cyan) */}
          <path d={`${bandTop} ${bandBot} Z`} fill="var(--color-cyan)" fillOpacity="0.1" />

          {/* historical line */}
          <path d={histPath} fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
          {/* forecast line (dashed) */}
          <path d={forecastPath} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeDasharray="4 4" />

          {/* divider between hist and forecast */}
          <line x1={xH(forecastStart)} x2={xH(forecastStart)} y1="0" y2={H} stroke="var(--color-cyan)" strokeWidth="0.5" strokeDasharray="2 4" opacity="0.6" />
          <text x={xH(forecastStart) + 4} y="14" className="fill-cyan font-mono" fontSize="9">today →</text>

          {/* peak day annotation */}
          <g>
            <circle cx={xH(forecastStart + 22)} cy={yH(forecast[22]!)} r="3.5" fill="var(--color-amber)" />
            <line x1={xH(forecastStart + 22)} x2={xH(forecastStart + 22)} y1={yH(forecast[22]!)} y2={yH(forecast[22]!) - 30} stroke="var(--color-amber)" strokeWidth="0.6" strokeDasharray="2 2" />
            <text x={xH(forecastStart + 22)} y={yH(forecast[22]!) - 36} textAnchor="middle" className="fill-amber font-mono" fontSize="9">
              expected peak · May 23
            </text>
          </g>

          {/* x-axis date labels */}
          <g className="fill-fg-dim font-mono" fontSize="9" y={H + 18}>
            <text x="0" y={H + 18}>−60d</text>
            <text x={W * 0.33} y={H + 18}>−30d</text>
            <text x={xH(forecastStart) - 14} y={H + 18}>today</text>
            <text x={W * 0.85} y={H + 18}>+30d</text>
          </g>
        </svg>

        {/* legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-[11px] text-fg-muted">
          <span><span className="mr-1.5 inline-block h-px w-6 bg-fg" />historical req/s</span>
          <span>
            <span className="mr-1.5 inline-block h-px w-6 bg-cyan" style={{ borderTop: "1px dashed", height: 0 }} />
            forecast · trajectory
          </span>
          <span><span className="mr-1.5 inline-block size-2 bg-cyan/10 ring-1 ring-cyan/30" />90% confidence band</span>
          <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-amber" />expected peak</span>
          <span className="ml-auto text-fg-dim">
            model: prophet+anomaly · last trained 14h ago
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LOAD SIMULATOR — the killer feature
   ========================================================================= */

function LoadSimulator() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/20 px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium text-cyan">Load simulator</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Simulate "what if traffic 10×" · find break-points before traffic does</div>
        </div>
        <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
          simulation · safe
        </span>
      </div>

      <div className="grid grid-cols-1 gap-px bg-cyan/[0.08] lg:grid-cols-[360px_1fr]">
        {/* CONFIG */}
        <div className="bg-surface px-5 py-5">
          <div className="mb-4">
            <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-muted">target service</label>
            <div className="flex w-full items-center justify-between rounded-md border border-line-strong bg-surface-2/50 px-3 py-2 font-mono text-[12px]">
              <span className="text-fg">auth-api</span>
              <span className="text-fg-dim">▾</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">traffic multiplier</span>
              <span className="mono-num font-mono text-[14px] font-semibold text-cyan">10×</span>
            </div>
            {/* slider track */}
            <div className="relative h-2 rounded-full bg-surface-2">
              <div className="absolute inset-y-0 left-0 w-[88%] rounded-full bg-gradient-to-r from-cyan/40 to-cyan" />
              <div className="absolute left-[88%] top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan bg-canvas ring-2 ring-cyan/30" />
            </div>
            <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
              <span>1×</span>
              <span>2×</span>
              <span>5×</span>
              <span className="text-cyan">10×</span>
              <span>20×</span>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-3 gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
            {[
              ["5m", false],
              ["30m", true],
              ["sustained", false],
            ].map(([l, on]) => (
              <button
                key={l as string}
                className={`rounded py-1 ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
              </button>
            ))}
          </div>

          <div className="mb-4">
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">traffic pattern</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { l: "steady", path: "M0,12 L80,12" },
                { l: "burst", path: "M0,18 L20,18 L25,4 L35,4 L40,18 L80,18", on: true },
                { l: "ramp", path: "M0,18 L80,4" },
              ].map((p) => (
                <button
                  key={p.l}
                  className={`flex flex-col items-center gap-1 rounded-md border px-2 py-2 ${
                    p.on ? "border-cyan/40 bg-cyan/[0.06]" : "border-line-strong bg-surface hover:bg-surface-2"
                  }`}
                >
                  <svg viewBox="0 0 80 22" className="h-5 w-full">
                    <path d={p.path} fill="none" stroke={p.on ? "var(--color-cyan)" : "var(--color-fg-muted)"} strokeWidth="1.4" />
                  </svg>
                  <span className={`font-mono text-[10px] ${p.on ? "text-cyan" : "text-fg-muted"}`}>{p.l}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">region distribution</div>
            <div className="space-y-1.5">
              {[
                ["iad1", 40],
                ["lhr1", 25],
                ["bom1", 18],
                ["sin1", 10],
                ["cdg1", 5],
                ["gru1", 2],
              ].map(([id, pct]) => (
                <div key={id as string} className="grid grid-cols-[60px_1fr_36px] items-center gap-2">
                  <span className="font-mono text-[10px] uppercase text-fg-muted">{id as string}</span>
                  <span className="h-1 overflow-hidden rounded bg-surface-2">
                    <span className="block h-full bg-cyan" style={{ width: `${pct as number}%` }} />
                  </span>
                  <span className="mono-num text-right font-mono text-[10px] text-fg">{pct as number}%</span>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full rounded-md border border-cyan/50 bg-cyan/[0.08] px-4 py-2.5 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
            Run simulation →
          </button>
        </div>

        {/* RESULT */}
        <div className="bg-surface px-5 py-5">
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
            simulation result · sim_2pLwSm9 · 14s ago
          </div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line lg:grid-cols-4">
            {[
              { l: "predicted req/s", v: "42,130", tone: "cyan" as const },
              { l: "instances needed", v: "+18", sub: "auto-scale fc", tone: "amber" as const },
              { l: "predicted p99", v: "248ms", sub: "vs current 82ms", tone: "amber" as const },
              { l: "cost delta", v: "+$1,420", sub: "/ month", tone: "amber" as const },
            ].map((r) => (
              <div key={r.l} className="bg-surface px-3.5 py-3.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{r.l}</div>
                <div
                  className={`mono-num mt-1 text-[20px] font-semibold tracking-tighter ${
                    r.tone === "cyan" ? "text-cyan" : r.tone === "amber" ? "text-amber" : "text-fg"
                  }`}
                >
                  {r.v}
                </div>
                {r.sub && <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{r.sub}</div>}
              </div>
            ))}
          </div>

          {/* what would break */}
          <div className="mt-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">what would break</div>
            <div className="space-y-1.5">
              {[
                { sev: "red", lbl: "DB connection pool", at: "saturates at 8× (we'd be at 10×)", action: "increase 200→500" },
                { sev: "amber", lbl: "Region bom1", at: "saturates first · CPU 92% projected", action: "pre-warm 3 instances" },
                { sev: "amber", lbl: "Cache hit rate", at: "drops 87% → 64%", action: "increase memory by 8GB" },
                { sev: "amber", lbl: "Webhook outbound queue", at: "grows to 12k items · 14m drain", action: "scale dispatcher 2→4" },
                { sev: "green", lbl: "Auth-api itself", at: "linear scale · within budget", action: "no action" },
              ].map((b) => (
                <div
                  key={b.lbl}
                  className={`grid grid-cols-[8px_180px_1fr_180px] items-center gap-3 rounded-md border px-3 py-2 ${
                    b.sev === "red"
                      ? "border-red/30 bg-red/[0.04]"
                      : b.sev === "amber"
                      ? "border-amber/30 bg-amber/[0.04]"
                      : "border-green/30 bg-green/[0.04]"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      b.sev === "red" ? "bg-red" : b.sev === "amber" ? "bg-amber" : "bg-green"
                    }`}
                  />
                  <span className="font-mono text-[12px] text-fg">{b.lbl}</span>
                  <span className="text-[11px] text-fg-muted">{b.at}</span>
                  <span
                    className={`text-right font-mono text-[10px] ${
                      b.sev === "red" ? "text-red" : b.sev === "amber" ? "text-amber" : "text-green"
                    }`}
                  >
                    fix · {b.action}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* recommendations callout */}
          <div className="mt-4 rounded-md border border-cyan/30 bg-cyan/[0.04] px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-cyan">recommendation</div>
            <div className="mt-1 text-[12px] text-fg">
              Add <strong className="font-mono text-cyan">3 instances</strong> to billing-worker before this campaign launches · capacity will tighten T+22m otherwise.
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Resource saturation forecast</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 services × 4 resources · projected 30 days at current trajectory</div>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-green" />ok</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-amber" />warn</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-sm bg-red" />break</span>
        </div>
      </div>

      <div className="grid grid-cols-[180px_repeat(4,1fr)] border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>service</span>
        {headers.map((h) => <span key={h} className="text-center">{h}</span>)}
      </div>
      {services.map((s) => (
        <div key={s.id} className="grid grid-cols-[180px_repeat(4,1fr)] items-center border-t border-line px-5 py-2 hover:bg-surface-2">
          <span className="font-mono text-[12px] text-fg">{s.id}</span>
          {s.cells.map((v, i) => {
            const tone = v > 85 ? "red" : v > 65 ? "amber" : "green";
            const bg = tone === "red" ? "bg-red/15 text-red border-red/40" : tone === "amber" ? "bg-amber/10 text-amber border-amber/30" : "bg-green/8 text-green border-green/30";
            return (
              <div key={i} className="px-1.5 py-1">
                <div className={`flex items-center justify-between rounded-md border px-2 py-1.5 ${bg}`}>
                  <span className="mono-num text-[12px] font-semibold">{v}%</span>
                  <span className="h-1 w-12 overflow-hidden rounded bg-canvas/50">
                    <span
                      className={`block h-full ${tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-green"}`}
                      style={{ width: `${v}%` }}
                    />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <span className="text-amber">●</span> billing-worker memory and connections will breach in <strong className="text-fg">~14 days</strong> at current trajectory · suggested action below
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Cost forecast</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6-month projection · monthly · breakdown by feature</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span>this month <strong className="text-fg mono-num">$2,841</strong></span>
          <span>·</span>
          <span>6m total <strong className="text-fg mono-num">$19,338</strong></span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 px-5 py-4 lg:grid-cols-[1fr_220px]">
        <svg viewBox={`0 0 ${W} ${H + 30}`} className="block w-full">
          {/* axis */}
          <g stroke="var(--color-line)" strokeWidth="1">
            {[0, 0.25, 0.5, 0.75, 1].map((p) => (
              <line key={p} x1="40" x2={W} y1={H * p + 10} y2={H * p + 10} />
            ))}
          </g>
          <g className="fill-fg-dim font-mono" fontSize="9">
            {[1000, 2000, 3000, 4000].map((v) => (
              <text key={v} x={4} y={H + 10 - (v / max) * H + 3}>${(v / 1000).toFixed(0)}k</text>
            ))}
          </g>

          {/* stacked bars */}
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
                  return <rect key={layer.l} x={xBar} y={yAcc} width={w} height={partH} fill={layer.color} opacity="0.85" />;
                })}
                {/* total above */}
                <text x={xBar + w / 2} y={H + 10 - (total / max) * H - 6} textAnchor="middle" className="fill-fg-muted font-mono" fontSize="9">
                  ${(total / 1000).toFixed(2)}k
                </text>
                <text x={xBar + w / 2} y={H + 26} textAnchor="middle" className="fill-fg-dim font-mono" fontSize="9">{m}</text>
              </g>
            );
          })}

          {/* trend line over totals */}
          <path
            d={months
              .map((_, i) => {
                const xBar = 60 + i * ((W - 80) / months.length) + ((W - 80) / months.length) * 0.3;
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

        {/* legend */}
        <div className="space-y-2">
          {layers.map((l) => (
            <div key={l.l} className="flex items-center gap-2 font-mono text-[11px]">
              <span className="size-2 rounded-sm" style={{ background: l.color }} />
              <span className="capitalize text-fg-muted">{l.l}</span>
              <span className="ml-auto text-fg">${((totals[totals.length - 1]! * l.base) / 1000).toFixed(2)}k</span>
            </div>
          ))}
          <div className="mt-2 border-t border-line pt-2 text-[10px] text-fg-muted">
            <div>annual run rate <strong className="text-fg mono-num">$45,738</strong></div>
            <div className="mt-1 text-fg-dim">
              <span className="text-amber">●</span> dashed line projects total · 90% confidence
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">What-if scenarios</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5 saved · click to load into simulator above</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          + save current
        </button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-5">
        {scenarios.map((s) => (
          <button key={s.id} className="bg-surface px-4 py-4 text-left hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  s.tone === "red" ? "bg-red" : s.tone === "amber" ? "bg-amber" : "bg-cyan"
                }`}
              />
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{s.id}</span>
            </div>
            <div className="mt-1.5 text-[12px] font-medium text-fg">{s.title}</div>
            <div className="mt-1 text-[11px] text-fg-muted">{s.desc}</div>
            <div
              className={`mt-2 font-mono text-[10px] ${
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recommendations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5 actions · prioritized · derived from forecast + saturation grid</div>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-red">1</strong> high</span>
          <span><strong className="text-amber">2</strong> med</span>
          <span><strong className="text-fg-muted">2</strong> low</span>
        </div>
      </div>
      {recs.map((r, i) => {
        const tone = r.pri === "high" ? "red" : r.pri === "med" ? "amber" : "fg-muted";
        return (
          <div key={i} className="grid grid-cols-[60px_1fr_140px_120px] items-start gap-4 border-t border-line px-5 py-3.5 hover:bg-surface-2">
            <span
              className={`mt-0.5 inline-flex justify-center rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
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
              <div className="text-[13px] font-medium text-fg">{r.title}</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{r.why}</div>
              <div className="mt-1 font-mono text-[10px] text-fg-dim">
                target · {r.time} · effort {r.effort}
              </div>
            </div>
            <span className="mono-num pt-0.5 font-mono text-[12px] text-fg">{r.cost}</span>
            <div className="flex items-center justify-end gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
                Snooze
              </button>
              <button className="rounded-md border border-fg bg-fg px-2.5 py-1 font-mono text-[11px] font-semibold text-canvas">
                Apply
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
