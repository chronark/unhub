import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/instances")({
  component: InstancesPage,
});

function InstancesPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <GlobeToolbar />
      <Centerpiece />
      <GlobeLegend />
      <RegionStrip />
      <RolloutCard />
      <InstancesTable />
      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <InstanceDetail />
        <RightRail />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <TrafficMatrix />
        <LoadBalancerCard />
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.4fr]">
        <ServiceGraphMini />
        <FleetEvents />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg-muted">chronark</span>
          <span className="text-fg-dim">/</span>
          <Link to="/app/deploys">Deployments</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Instances</span>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
          </span>
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Instances</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            live
          </span>
          <DeploymentPicker />
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Every running replica of</span>
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">auth-api</code>
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">v2.0.131</code>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">28</span>
          <span>instances</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">4</span>
          <span>regions</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">4,213</span>
          <span>req/s</span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-fg-dim">tick #128,471</span>
        </div>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <Link
          to="/app/deploy"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Open deploy →
        </Link>
        <Link
          to="/app/build"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Open build →
        </Link>
        <DrainRegionDropdown />
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[13px] font-semibold text-red hover:bg-red/[0.12]">
          ↻ Restart all
        </button>
      </div>
    </section>
  );
}

function DeploymentPicker() {
  const alts = ["billing-worker", "mail-service", "webhook-dispatcher", "gateway", "kv-controller", "ai-inference-worker"];
  return (
    <div className="relative ml-2 inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1.5">
      <span className="size-1.5 rounded-full bg-green" />
      <span className="font-mono text-[11px] text-fg-muted">deployment</span>
      <span className="font-mono text-[12px] text-fg">auth-api</span>
      <span className="text-fg-dim">·</span>
      <span className="font-mono text-[12px] text-fg">v2.0.131</span>
      <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted">
        <path d="M4.427 6.427a.75.75 0 0 1 1.06 0L8 8.94l2.513-2.513a.75.75 0 1 1 1.06 1.06l-3.043 3.044a.75.75 0 0 1-1.06 0L4.427 7.487a.75.75 0 0 1 0-1.06Z" />
      </svg>
      <span className="hidden font-mono text-[10px] text-fg-dim md:inline">{alts.length} alts</span>
    </div>
  );
}

function DrainRegionDropdown() {
  return (
    <div className="inline-flex items-center gap-1 rounded-md border border-line-strong bg-surface">
      <button className="px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">Drain region</button>
      <span className="h-6 w-px bg-line" />
      <button className="px-2.5 py-2 text-fg-muted hover:text-fg">
        <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
          <path d="M4.427 6.427a.75.75 0 0 1 1.06 0L8 8.94l2.513-2.513a.75.75 0 1 1 1.06 1.06l-3.043 3.044a.75.75 0 0 1-1.06 0L4.427 7.487a.75.75 0 0 1 0-1.06Z" />
        </svg>
      </button>
    </div>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{
    lbl: string;
    v: string;
    unit?: string;
    sub: string;
    tone?: "cyan" | "green" | "amber" | "red";
    pulse?: boolean;
    spark?: string;
  }> = [
    { lbl: "Instances running", v: "28", sub: "across 4 regions", tone: "cyan", pulse: true },
    { lbl: "Healthy", v: "24", sub: "passing health checks", tone: "green" },
    { lbl: "Draining", v: "3", sub: "rolling off v2.0.130", tone: "amber" },
    { lbl: "Unhealthy", v: "1", sub: "bom1 · 3 HC fails", tone: "red" },
    { lbl: "Total req/s", v: "4,213", sub: "↑ 12% vs 1h", spark: "M0,18 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,7 L80,5" },
    { lbl: "Fleet p99", v: "87", unit: "ms", sub: "min 64 · max 142" },
    { lbl: "Cross-region · 24h", v: "412", unit: "GB", sub: "$58.20 egress" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4 lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <div className="flex items-center gap-1.5">
            {x.pulse && (
              <span className="relative flex size-1.5">
                <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 ${
                  x.tone === "cyan" ? "bg-cyan" : x.tone === "green" ? "bg-green" : x.tone === "amber" ? "bg-amber" : x.tone === "red" ? "bg-red" : "bg-fg-muted"
                }`} />
                <span className={`relative inline-flex size-1.5 rounded-full ${
                  x.tone === "cyan" ? "bg-cyan" : x.tone === "green" ? "bg-green" : x.tone === "amber" ? "bg-amber" : x.tone === "red" ? "bg-red" : "bg-fg-muted"
                }`} />
              </span>
            )}
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          </div>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.tone === "cyan" ? "text-cyan" :
              x.tone === "green" ? "text-green" :
              x.tone === "amber" ? "text-amber" :
              x.tone === "red" ? "text-red" :
              "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className="mono-num text-[11px] text-fg-muted">{x.sub}</span>
          {x.spark && (
            <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
              <path d={x.spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          )}
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   GLOBE TOOLBAR
   ========================================================================= */

function GlobeToolbar() {
  return (
    <section className="mb-3 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">time</span>
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px] font-mono text-[11px]">
          {[
            ["live", true, true],
            ["5m", false, false],
            ["15m", false, false],
            ["1h", false, false],
          ].map(([l, active, pulse]) => (
            <button
              key={l as string}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 ${active ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}
            >
              {pulse && (
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                </span>
              )}
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <span className="h-6 w-px bg-line" />

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">show</span>
        {[
          ["all", true],
          ["unhealthy", false],
          ["draining", false],
          ["hot-spots", false],
        ].map(([l, on]) => (
          <button
            key={l as string}
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] ${
              on ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
            }`}
          >
            {l as string}
          </button>
        ))}
      </div>

      <span className="h-6 w-px bg-line" />

      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">speed</span>
        <div className="flex items-center gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px] font-mono text-[11px]">
          {[
            ["1×", false],
            ["4×", true],
            ["16×", false],
            ["⏸", false],
          ].map(([l, active]) => (
            <button
              key={l as string}
              className={`rounded px-2.5 py-0.5 ${active ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <span className="h-6 w-px bg-line" />

      <Link to="/app/regions" className="font-mono text-[10px] text-fg-muted hover:text-fg">
        regions →
      </Link>
      <Link to="/app/topology" className="font-mono text-[10px] text-fg-muted hover:text-fg">
        topology →
      </Link>
      <Link to="/app/mesh" className="font-mono text-[10px] text-fg-muted hover:text-fg">
        mesh →
      </Link>

      <span className="ml-auto font-mono text-[10px] text-fg-dim">
        last tick <span className="text-fg-muted">just now · 240ms ago</span>
      </span>
    </section>
  );
}

/* =========================================================================
   CENTERPIECE GLOBE
   ========================================================================= */

type Hub = {
  id: string;
  city: string;
  x: number;
  y: number;
  instances: number;
  health: "ok" | "warn" | "scaling";
  rps: number;
};

const HUBS: Hub[] = [
  { id: "iad1", city: "Ashburn",     x: 220, y: 220, instances: 8, health: "ok",      rps: 1684 },
  { id: "lhr1", city: "London",      x: 400, y: 200, instances: 8, health: "ok",      rps: 1420 },
  { id: "bom1", city: "Mumbai",      x: 555, y: 280, instances: 6, health: "warn",    rps:  612 },
  { id: "gru1", city: "São Paulo",   x: 290, y: 420, instances: 6, health: "scaling", rps:  497 },
];

type City = { x: number; y: number };
const CUSTOMER_CITIES: City[] = [
  { x: 145, y: 200 }, { x: 160, y: 180 }, { x: 245, y: 215 }, { x: 230, y: 195 },
  { x: 195, y: 260 }, { x: 120, y: 270 }, { x: 235, y: 245 }, { x: 220, y: 380 },
  { x: 295, y: 410 }, { x: 360, y: 195 }, { x: 410, y: 180 }, { x: 425, y: 195 },
  { x: 395, y: 235 }, { x: 445, y: 220 }, { x: 460, y: 250 }, { x: 475, y: 200 },
  { x: 500, y: 240 }, { x: 540, y: 290 }, { x: 575, y: 320 }, { x: 595, y: 305 },
  { x: 615, y: 280 }, { x: 670, y: 410 }, { x: 540, y: 240 }, { x: 460, y: 280 },
];

function arc(x1: number, y1: number, x2: number, y2: number, lift = 0.32) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.abs(x2 - x1) * lift - 12;
  return `M${x1},${y1} Q ${mx},${my} ${x2},${y2}`;
}

function nearestHub(c: City): Hub {
  let best = HUBS[0]!;
  let bd = Infinity;
  for (const h of HUBS) {
    const d = (h.x - c.x) ** 2 + (h.y - c.y) ** 2;
    if (d < bd) {
      bd = d;
      best = h;
    }
  }
  return best;
}

// instance dots laid in a constellation around each hub
type InstDot = { angle: number; r: number; tone: "green" | "amber" | "red" | "new" };
const HUB_DOTS: Record<string, InstDot[]> = {
  iad1: [
    { angle:   0, r: 22, tone: "green" }, { angle:  45, r: 24, tone: "green" },
    { angle:  90, r: 20, tone: "green" }, { angle: 135, r: 25, tone: "green" },
    { angle: 180, r: 22, tone: "green" }, { angle: 225, r: 24, tone: "green" },
    { angle: 270, r: 21, tone: "amber" }, { angle: 315, r: 25, tone: "amber" },
  ],
  lhr1: [
    { angle:  10, r: 22, tone: "green" }, { angle:  60, r: 25, tone: "green" },
    { angle: 100, r: 20, tone: "green" }, { angle: 145, r: 24, tone: "green" },
    { angle: 190, r: 22, tone: "green" }, { angle: 235, r: 25, tone: "green" },
    { angle: 280, r: 21, tone: "green" }, { angle: 320, r: 23, tone: "amber" },
  ],
  bom1: [
    { angle:   0, r: 21, tone: "green" }, { angle:  60, r: 23, tone: "green" },
    { angle: 120, r: 21, tone: "green" }, { angle: 180, r: 24, tone: "green" },
    { angle: 240, r: 22, tone: "green" }, { angle: 300, r: 24, tone: "red"   },
  ],
  gru1: [
    { angle:   0, r: 22, tone: "green" }, { angle:  60, r: 24, tone: "green" },
    { angle: 120, r: 22, tone: "green" }, { angle: 180, r: 21, tone: "new"   },
    { angle: 240, r: 24, tone: "new"   }, { angle: 300, r: 22, tone: "new"   },
  ],
};

const dotColor: Record<InstDot["tone"], string> = {
  green: "var(--color-green)",
  amber: "var(--color-amber)",
  red:   "var(--color-red)",
  new:   "var(--color-cyan)",
};

// inter-region traffic arcs
type InterArc = { from: string; to: string; w: number; tone: "cyan" | "amber" | "red" | "fg"; speed: string };
const INTER_ARCS: InterArc[] = [
  { from: "iad1", to: "lhr1", w: 3.6, tone: "cyan",  speed: "anim-flow-1" },
  { from: "lhr1", to: "iad1", w: 3.0, tone: "fg",    speed: "anim-flow-2" },
  { from: "iad1", to: "gru1", w: 2.4, tone: "cyan",  speed: "anim-flow-2" },
  { from: "lhr1", to: "bom1", w: 2.0, tone: "cyan",  speed: "anim-flow-3" },
  { from: "bom1", to: "lhr1", w: 1.6, tone: "fg",    speed: "anim-flow-1" },
  { from: "iad1", to: "bom1", w: 1.4, tone: "fg",    speed: "anim-flow-3" },
  { from: "bom1", to: "gru1", w: 2.2, tone: "amber", speed: "anim-flow-1" },
  { from: "gru1", to: "iad1", w: 1.8, tone: "fg",    speed: "anim-flow-2" },
  { from: "lhr1", to: "gru1", w: 1.2, tone: "fg",    speed: "anim-flow-3" },
  { from: "iad1", to: "lhr1", w: 0.8, tone: "amber", speed: "anim-flow-2" },
];

const arcColor: Record<InterArc["tone"], string> = {
  cyan:  "var(--color-cyan)",
  amber: "var(--color-amber)",
  red:   "var(--color-red)",
  fg:    "var(--color-fg-muted)",
};

function hubById(id: string): Hub {
  return HUBS.find((h) => h.id === id)!;
}

function Centerpiece() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Live instance map · auth-api · v2.0.131</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">28 instances · 4 regions · animated traffic flow</div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-green" />healthy</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-amber" />draining</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-red animate-pulse" />unhealthy</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-cyan animate-pulse" />new</span>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-surface-2/40 to-surface-2/10">
        <svg viewBox="0 0 800 600" className="block w-full">
          <defs>
            <pattern id="i-dotgrid" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--color-fg-dim)" opacity="0.55" />
            </pattern>
            <radialGradient id="i-hubglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="i-hubglow-warn" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-amber)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--color-amber)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="i-hubglow-cyan" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.55" />
              <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* lat/lng grid */}
          <g stroke="var(--color-line)" fill="none" strokeWidth="0.5" opacity="0.5">
            {[100, 180, 260, 340, 420, 500].map((y) => (
              <line key={y} x1="40" x2="760" y1={y} y2={y} />
            ))}
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <path key={x} d={`M${x},80 Q ${x + (x > 400 ? -50 : 50) * (1 - Math.abs(x - 400) / 400)},300 ${x},520`} />
            ))}
          </g>

          {/* land masses */}
          <g opacity="0.85">
            <path d="M 110 150 Q 100 250 180 290 L 260 280 Q 280 200 240 140 Q 180 110 110 150 Z" fill="url(#i-dotgrid)" />
            <path d="M 220 320 Q 210 420 280 460 L 320 450 Q 320 360 290 320 Q 250 295 220 320 Z" fill="url(#i-dotgrid)" />
            <path d="M 360 160 Q 350 230 430 240 L 470 220 Q 470 165 430 150 Q 380 145 360 160 Z" fill="url(#i-dotgrid)" />
            <path d="M 410 250 Q 400 360 460 410 L 510 380 Q 510 290 480 250 Q 440 235 410 250 Z" fill="url(#i-dotgrid)" />
            <path d="M 470 140 Q 460 250 540 290 L 660 280 Q 680 200 640 140 Q 540 110 470 140 Z" fill="url(#i-dotgrid)" />
            <path d="M 620 380 Q 610 430 680 440 L 720 420 Q 720 380 690 370 Q 640 365 620 380 Z" fill="url(#i-dotgrid)" />
          </g>

          {/* customer-source arcs (from cities to nearest hub) */}
          <g fill="none" opacity="0.45">
            {CUSTOMER_CITIES.map((c, i) => {
              const h = nearestHub(c);
              const speed = ["anim-flow-1", "anim-flow-2", "anim-flow-3"][i % 3];
              return (
                <path
                  key={i}
                  d={arc(c.x, c.y, h.x, h.y, 0.25)}
                  stroke="var(--color-fg-muted)"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                  strokeDasharray="3 7"
                  className={speed}
                />
              );
            })}
          </g>

          {/* inter-region traffic arcs */}
          <g fill="none">
            {INTER_ARCS.map((a, i) => {
              const f = hubById(a.from);
              const t = hubById(a.to);
              return (
                <path
                  key={i}
                  d={arc(f.x, f.y, t.x, t.y, 0.4)}
                  stroke={arcColor[a.tone]}
                  strokeOpacity={a.tone === "cyan" ? 0.8 : a.tone === "amber" ? 0.75 : 0.55}
                  strokeWidth={a.w}
                  strokeLinecap="round"
                  strokeDasharray="6 10"
                  className={a.speed}
                />
              );
            })}
          </g>

          {/* customer dots */}
          <g>
            {CUSTOMER_CITIES.map((c, i) => (
              <g key={i}>
                <circle cx={c.x} cy={c.y} r="2" fill="var(--color-fg-muted)" opacity="0.8" />
                <circle cx={c.x} cy={c.y} r="4" fill="var(--color-fg-muted)" opacity="0.18" />
              </g>
            ))}
          </g>

          {/* region hubs + instance constellations */}
          {HUBS.map((h) => {
            const warn = h.health === "warn";
            const scaling = h.health === "scaling";
            const dots = HUB_DOTS[h.id]!;
            return (
              <g key={h.id}>
                {/* outer glow */}
                <circle
                  cx={h.x}
                  cy={h.y}
                  r="44"
                  fill={warn ? "url(#i-hubglow-warn)" : scaling ? "url(#i-hubglow-cyan)" : "url(#i-hubglow)"}
                />
                {/* concentric rings */}
                <circle cx={h.x} cy={h.y} r="32" fill="none" stroke={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} strokeWidth="0.7" opacity="0.25" />
                <circle cx={h.x} cy={h.y} r="16" fill="none" stroke={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} strokeWidth="1" opacity="0.4" />
                <circle cx={h.x} cy={h.y} r="10" fill={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} fillOpacity="0.18" />
                <circle cx={h.x} cy={h.y} r="5" fill={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} />

                {/* pulse for warn/scaling */}
                {(warn || scaling) && (
                  <circle cx={h.x} cy={h.y} r="14" fill="none" stroke={warn ? "var(--color-amber)" : "var(--color-cyan)"} strokeWidth="1.5" opacity="0.55">
                    <animate attributeName="r" from="6" to="26" dur="1.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.7" to="0" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}

                {/* individual instance dots in a constellation */}
                {dots.map((d, di) => {
                  const rad = (d.angle * Math.PI) / 180;
                  const ix = h.x + Math.cos(rad) * d.r;
                  const iy = h.y + Math.sin(rad) * d.r;
                  return (
                    <g key={di}>
                      {d.tone === "new" && (
                        <circle cx={ix} cy={iy} r="4.5" fill="none" stroke="var(--color-cyan)" strokeWidth="1" opacity="0.7">
                          <animate attributeName="r" from="3" to="7" dur="1.2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.7" to="0" dur="1.2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      {d.tone === "red" && (
                        <circle cx={ix} cy={iy} r="4.5" fill="none" stroke="var(--color-red)" strokeWidth="1" opacity="0.6">
                          <animate attributeName="r" from="2.5" to="6.5" dur="1.4s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.7" to="0" dur="1.4s" repeatCount="indefinite" />
                        </circle>
                      )}
                      <circle cx={ix} cy={iy} r="2.4" fill={dotColor[d.tone]} />
                    </g>
                  );
                })}

                {/* labels */}
                <text x={h.x} y={h.y - 36} textAnchor="middle" className="fill-fg font-mono" fontSize="10" letterSpacing="0.1em">
                  {h.id.toUpperCase()}
                </text>
                <text x={h.x} y={h.y - 24} textAnchor="middle" className="fill-fg-muted font-mono" fontSize="8">
                  {h.city}
                </text>
                <text x={h.x} y={h.y + 44} textAnchor="middle" className="fill-fg font-mono" fontSize="9">
                  {h.instances} inst · {h.rps} r/s
                </text>
              </g>
            );
          })}

          {/* SCAN compass at iad1 */}
          <g transform="translate(220,220)">
            <circle r="56" fill="none" stroke="var(--color-cyan)" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.4" className="animate-spin" style={{ transformOrigin: "0 0", animationDuration: "12s" }} />
            <line x1="0" y1="0" x2="56" y2="0" stroke="var(--color-cyan)" strokeWidth="1.2" opacity="0.55" className="animate-spin" style={{ transformOrigin: "0 0", animationDuration: "5s" }} />
          </g>

          {/* watermark */}
          <text x="780" y="590" textAnchor="end" className="fill-fg-dim font-mono" fontSize="8">
            FLEET · v2.0.131 · MERCATOR · 12:42 UTC
          </text>
        </svg>

        <style>{`
          @keyframes flow {
            from { stroke-dashoffset: 32; }
            to { stroke-dashoffset: 0; }
          }
          .anim-flow-1 { animation: flow 1.2s linear infinite; }
          .anim-flow-2 { animation: flow 1.8s linear infinite; }
          .anim-flow-3 { animation: flow 2.6s linear infinite; }
        `}</style>

        {/* corner overlays */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>tick <span className="mono-num text-fg-muted">#128,471</span></span>
          <span>jitter <span className="text-fg-muted">±2.4ms</span></span>
          <span>view <span className="text-fg-muted">live · 4×</span></span>
        </div>
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-cyan/30 bg-cyan/[0.06] px-2 py-1 font-mono text-[10px] text-cyan">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          LIVE FLEET
        </div>
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-line-strong bg-surface/80 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted backdrop-blur">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-cyan" />
            <span>peering · iad1↔lhr1 · <span className="mono-num text-fg">3.6 Gbps</span></span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-amber" />
            <span>failover · bom1→gru1 · <span className="mono-num text-fg">218 r/s</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GlobeLegend() {
  return (
    <section className="mb-8 mt-3 overflow-hidden rounded-xl border border-line bg-surface px-5 py-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">legend</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-green" /> healthy instance
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-amber" /> draining (rolling out)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-red" /> unhealthy
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-cyan" /> new (≤60s)
        </span>
        <span className="text-fg-dim">·</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-px w-6" style={{ background: "var(--color-cyan)" }} /> normal cross-region
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-px w-6" style={{ background: "var(--color-amber)" }} /> elevated (failover)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-px w-6" style={{ background: "var(--color-fg-muted)" }} /> customer → region
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-3 rounded-full border border-fg/40" /> region hub (concentric)
        </span>
      </div>
    </section>
  );
}

/* =========================================================================
   REGION STRIP
   ========================================================================= */

type Region = {
  id: string;
  city: string;
  flag: string;
  count: number;
  pods: Array<"green" | "amber" | "red" | "new">;
  rps: number;
  p99: number;
  errs: string;
  cpu: number;
  mem: number;
  status: "HEALTHY" | "DEGRADED" | "FAILOVER-MODE" | "SCALING";
  note: string;
};

const REGIONS: Region[] = [
  {
    id: "iad1",
    city: "US-East · Ashburn",
    flag: "🇺🇸",
    count: 8,
    pods: ["green","green","green","green","green","green","amber","amber"],
    rps: 1684,
    p99: 84,
    errs: "0.02%",
    cpu: 47,
    mem: 58,
    status: "HEALTHY",
    note: "primary · all checks pass",
  },
  {
    id: "lhr1",
    city: "EU-West · London",
    flag: "🇬🇧",
    count: 8,
    pods: ["green","green","green","green","green","green","green","amber"],
    rps: 1420,
    p99: 92,
    errs: "0.04%",
    cpu: 41,
    mem: 54,
    status: "HEALTHY",
    note: "secondary · BGP anycast",
  },
  {
    id: "bom1",
    city: "AP-South · Mumbai",
    flag: "🇮🇳",
    count: 6,
    pods: ["green","green","green","green","green","red"],
    rps: 612,
    p99: 142,
    errs: "0.18%",
    cpu: 68,
    mem: 72,
    status: "DEGRADED",
    note: "1 unhealthy · failover routing 218 r/s → gru1",
  },
  {
    id: "gru1",
    city: "SA-East · São Paulo",
    flag: "🇧🇷",
    count: 6,
    pods: ["green","green","green","new","new","new"],
    rps: 497,
    p99: 88,
    errs: "0.06%",
    cpu: 39,
    mem: 44,
    status: "SCALING",
    note: "scaling-up · 3 new instances absorbing failover",
  },
];

const podClass: Record<"green"|"amber"|"red"|"new", string> = {
  green: "bg-green/15 border-green/40 text-green",
  amber: "bg-amber/15 border-amber/40 text-amber",
  red:   "bg-red/15 border-red/40 text-red",
  new:   "bg-cyan/15 border-cyan/40 text-cyan",
};

function RegionStrip() {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-center gap-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        <span>region breakdown</span>
        <span className="h-px flex-1 bg-line" />
        <span className="text-fg-dim">4 regions · 28 instances</span>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-4">
        {REGIONS.map((r) => (
          <RegionCard key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
}

function RegionCard({ r }: { r: Region }) {
  const statusTone =
    r.status === "HEALTHY" ? "border-green/30 bg-green/[0.06] text-green" :
    r.status === "DEGRADED" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    r.status === "FAILOVER-MODE" ? "border-red/30 bg-red/[0.06] text-red" :
    "border-cyan/30 bg-cyan/[0.06] text-cyan";

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="text-base">{r.flag}</span>
          <span className="font-mono text-[12px] font-medium text-fg">{r.id}</span>
          <span className="text-[11px] text-fg-muted">{r.city}</span>
        </div>
        <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${statusTone}`}>
          {r.status === "DEGRADED" && (
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-amber" />
            </span>
          )}
          {r.status === "SCALING" && (
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
          )}
          {r.status}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-px bg-line">
        <Metric lbl="req/s" v={r.rps.toLocaleString()} />
        <Metric lbl="p99" v={`${r.p99}ms`} tone={r.p99 > 100 ? "amber" : undefined} />
        <Metric lbl="errors" v={r.errs} tone={parseFloat(r.errs) > 0.1 ? "amber" : undefined} />
        <Metric lbl="cpu" v={`${r.cpu}%`} bar={r.cpu} />
        <Metric lbl="mem" v={`${r.mem}%`} bar={r.mem} />
        <Metric lbl="instances" v={String(r.count)} />
      </div>

      <div className="border-t border-line px-4 py-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>pod strip</span>
          <span className="text-fg-dim">hover for ID</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {r.pods.map((p, i) => (
            <span
              key={i}
              title={`inst_${r.id}_${(i + 1).toString().padStart(2, "0")}`}
              className={`inline-flex h-6 min-w-[40px] items-center justify-center rounded border px-2 font-mono text-[10px] ${podClass[p]} ${p === "new" ? "animate-pulse" : ""}`}
            >
              {p === "green" ? "✓" : p === "amber" ? "⇩" : p === "red" ? "✕" : "+"}
              <span className="ml-1 mono-num">{(i + 1).toString().padStart(2, "0")}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line bg-surface-2/40 px-4 py-2.5 text-[11px]">
        <span className="text-fg-muted">{r.note}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-2.5">
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">+ Add instance</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">↑ Scale +5</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">⚓ Pin traffic</button>
        <button className="rounded border border-red/40 bg-red/[0.06] px-2 py-1 font-mono text-[10px] text-red hover:bg-red/[0.12]">⇩ Drain region</button>
      </div>
    </div>
  );
}

function Metric({ lbl, v, tone, bar }: { lbl: string; v: string; tone?: "amber" | "red"; bar?: number }) {
  return (
    <div className="bg-surface px-3 py-2.5">
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{lbl}</div>
      <div className={`mono-num text-[14px] font-medium ${tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg"}`}>
        {v}
      </div>
      {bar !== undefined && (
        <span className="mt-1 block h-1 overflow-hidden rounded bg-surface-2">
          <span className={`block h-full ${bar > 70 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${bar}%` }} />
        </span>
      )}
    </div>
  );
}

/* =========================================================================
   ROLLOUT CARD
   ========================================================================= */

function RolloutCard() {
  return (
    <section className="mb-8 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan">rollout in progress</span>
        <span className="font-mono text-[12px] text-fg">v2.0.130 → v2.0.131</span>
        <span className="text-fg-dim">·</span>
        <span className="text-[12px] text-fg-muted">step 4 of 6 · 85%</span>
        <span className="text-fg-dim">·</span>
        <span className="text-[12px] text-fg-muted">ETA <span className="mono-num text-fg">4m</span></span>
        <div className="ml-auto flex flex-wrap gap-2">
          <Link to="/app/rollouts" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Open rollout →
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">⏸ Pause</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1.5 text-[12px] font-semibold text-canvas">Continue ▸</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1.5 text-[12px] font-semibold text-red hover:bg-red/[0.12]">↶ Rollback</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.5fr_1fr_1fr]">
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">overall progress</div>
          <div className="mt-2 flex items-center gap-2">
            <span className="mono-num text-[28px] font-semibold tracking-tighter text-fg">85<span className="text-[14px] text-fg-muted">%</span></span>
            <span className="text-[11px] text-fg-muted">24 of 28 on v2.0.131</span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded bg-surface-2">
            <div className="h-full rounded bg-gradient-to-r from-cyan/80 to-cyan" style={{ width: "85%" }} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { id: "iad1", pct: 100, label: "8/8 new" },
              { id: "lhr1", pct: 100, label: "8/8 new" },
              { id: "bom1", pct: 83, label: "5/6 · 1 needs replacement" },
              { id: "gru1", pct: 50, label: "3/6 · 3 spinning up" },
            ].map((p) => (
              <div key={p.id}>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-fg">{p.id}</span>
                  <span className={`mono-num ${p.pct === 100 ? "text-green" : p.pct < 60 ? "text-cyan" : "text-amber"}`}>{p.pct}%</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                  <div className={`h-full ${p.pct === 100 ? "bg-green" : p.pct < 60 ? "bg-cyan" : "bg-amber"}`} style={{ width: `${p.pct}%` }} />
                </div>
                <div className="mt-1 font-mono text-[10px] text-fg-dim">{p.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">canary vs stable · error rate</div>
          <svg viewBox="0 0 200 80" className="mt-2 h-24 w-full">
            <path d="M0,60 L20,58 L40,55 L60,57 L80,52 L100,54 L120,49 L140,50 L160,46 L180,45 L200,42" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
            <path d="M0,62 L20,60 L40,58 L60,60 L80,55 L100,57 L120,52 L140,54 L160,49 L180,48 L200,44" fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" strokeDasharray="3 3" />
            <text x="2" y="76" className="fill-fg-dim font-mono" fontSize="7">−15m</text>
            <text x="200" y="76" textAnchor="end" className="fill-fg-dim font-mono" fontSize="7">now</text>
          </svg>
          <div className="mt-1 flex items-center gap-3 font-mono text-[10px]">
            <span className="text-fg-muted"><span className="mr-1 inline-block h-px w-3 bg-fg-muted align-middle" /> stable v2.0.130</span>
            <span className="text-cyan"><span className="mr-1 inline-block h-px w-3 bg-cyan align-middle" /> canary v2.0.131</span>
          </div>
          <div className="mt-2 text-[11px] text-fg-muted">canary error <span className="mono-num text-green">0.04%</span> · stable <span className="mono-num text-fg">0.05%</span></div>
        </div>

        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">auto-promote gate</div>
          <div className="mt-2 text-[12px] text-fg">Holding at 85%</div>
          <div className="mt-1 text-[11px] text-fg-muted">1 min remaining before next ramp step</div>

          <div className="mt-3 space-y-1.5 font-mono text-[11px]">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="text-fg-muted">step 1 · 5%</span>
              <span className="ml-auto text-fg-dim">12m ago</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="text-fg-muted">step 2 · 25%</span>
              <span className="ml-auto text-fg-dim">9m ago</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span className="text-fg-muted">step 3 · 50%</span>
              <span className="ml-auto text-fg-dim">6m ago</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              <span className="text-fg">step 4 · 85% (current)</span>
              <span className="ml-auto text-fg-dim">now</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-fg-dim" />
              <span className="text-fg-dim">step 5 · 100%</span>
              <span className="ml-auto text-fg-dim">~4m</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-fg-dim" />
              <span className="text-fg-dim">step 6 · auto-promote</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   INSTANCES TABLE
   ========================================================================= */

type InstanceRow = {
  id: string;
  region: "iad1" | "lhr1" | "bom1" | "gru1";
  pod: string;
  version: "v2.0.131" | "v2.0.130";
  status: "HEALTHY" | "DRAINING" | "UNHEALTHY" | "NEW";
  started: string;
  uptime: string;
  rps: number;
  p99: number;
  cpu: number;
  mem: number;
  conns: number;
  hc: "ok" | "fail" | "pending";
  selected?: boolean;
};

const REGION_FLAG: Record<InstanceRow["region"], string> = {
  iad1: "🇺🇸",
  lhr1: "🇬🇧",
  bom1: "🇮🇳",
  gru1: "🇧🇷",
};

const INSTANCES: InstanceRow[] = [
  // iad1 (8) — 6 healthy + 2 draining v2.0.130
  { id: "inst_zk4Kx7nQ", region: "iad1", pod: "auth-api-7d8f-zk4Kx7", version: "v2.0.131", status: "HEALTHY",  started: "12m ago",  uptime: "12m 14s", rps: 218, p99: 84, cpu: 47, mem: 58, conns: 1284, hc: "ok",      selected: true },
  { id: "inst_yY2vN8mR", region: "iad1", pod: "auth-api-7d8f-yY2vN8", version: "v2.0.131", status: "HEALTHY",  started: "12m ago",  uptime: "12m 09s", rps: 211, p99: 81, cpu: 44, mem: 56, conns: 1212, hc: "ok" },
  { id: "inst_pC9wT2xK", region: "iad1", pod: "auth-api-7d8f-pC9wT2", version: "v2.0.131", status: "HEALTHY",  started: "12m ago",  uptime: "12m 04s", rps: 207, p99: 86, cpu: 49, mem: 60, conns: 1188, hc: "ok" },
  { id: "inst_qH3jM7vF", region: "iad1", pod: "auth-api-7d8f-qH3jM7", version: "v2.0.131", status: "HEALTHY",  started: "11m ago",  uptime: "11m 58s", rps: 224, p99: 88, cpu: 51, mem: 62, conns: 1320, hc: "ok" },
  { id: "inst_aB1nP4dS", region: "iad1", pod: "auth-api-7d8f-aB1nP4", version: "v2.0.131", status: "HEALTHY",  started: "11m ago",  uptime: "11m 48s", rps: 198, p99: 79, cpu: 42, mem: 54, conns: 1144, hc: "ok" },
  { id: "inst_rE6kL9tQ", region: "iad1", pod: "auth-api-7d8f-rE6kL9", version: "v2.0.131", status: "HEALTHY",  started: "11m ago",  uptime: "11m 32s", rps: 215, p99: 83, cpu: 46, mem: 57, conns: 1240, hc: "ok" },
  { id: "inst_xK8q5pRb", region: "iad1", pod: "auth-api-6c4a-xK8q5p", version: "v2.0.130", status: "DRAINING", started: "1h ago",   uptime: "1h 02m",  rps:  84, p99: 82, cpu: 28, mem: 48, conns:  412, hc: "ok" },
  { id: "inst_dV2sM3hP", region: "iad1", pod: "auth-api-6c4a-dV2sM3", version: "v2.0.130", status: "DRAINING", started: "1h ago",   uptime: "1h 01m",  rps:  91, p99: 84, cpu: 31, mem: 49, conns:  448, hc: "ok" },

  // lhr1 (8) — 7 healthy + 1 draining
  { id: "inst_gT4uA8wM", region: "lhr1", pod: "auth-api-7d8f-gT4uA8", version: "v2.0.131", status: "HEALTHY",  started: "10m ago",  uptime: "10m 22s", rps: 204, p99: 88, cpu: 43, mem: 55, conns: 1156, hc: "ok" },
  { id: "inst_hN7bF2rL", region: "lhr1", pod: "auth-api-7d8f-hN7bF2", version: "v2.0.131", status: "HEALTHY",  started: "10m ago",  uptime: "10m 14s", rps: 196, p99: 92, cpu: 41, mem: 53, conns: 1112, hc: "ok" },
  { id: "inst_oP3cR1xJ", region: "lhr1", pod: "auth-api-7d8f-oP3cR1", version: "v2.0.131", status: "HEALTHY",  started: "10m ago",  uptime: "10m 04s", rps: 188, p99: 94, cpu: 39, mem: 51, conns: 1080, hc: "ok" },
  { id: "inst_uS6dG9zW", region: "lhr1", pod: "auth-api-7d8f-uS6dG9", version: "v2.0.131", status: "HEALTHY",  started: "9m ago",   uptime: "9m 52s",  rps: 192, p99: 90, cpu: 40, mem: 52, conns: 1098, hc: "ok" },
  { id: "inst_iE2hY7nT", region: "lhr1", pod: "auth-api-7d8f-iE2hY7", version: "v2.0.131", status: "HEALTHY",  started: "9m ago",   uptime: "9m 41s",  rps: 178, p99: 91, cpu: 38, mem: 50, conns: 1024, hc: "ok" },
  { id: "inst_jW8mK4qV", region: "lhr1", pod: "auth-api-7d8f-jW8mK4", version: "v2.0.131", status: "HEALTHY",  started: "9m ago",   uptime: "9m 30s",  rps: 182, p99: 89, cpu: 39, mem: 51, conns: 1052, hc: "ok" },
  { id: "inst_lZ5fX3sB", region: "lhr1", pod: "auth-api-7d8f-lZ5fX3", version: "v2.0.131", status: "HEALTHY",  started: "9m ago",   uptime: "9m 18s",  rps: 198, p99: 95, cpu: 42, mem: 53, conns: 1124, hc: "ok" },
  { id: "inst_mO9pV1yC", region: "lhr1", pod: "auth-api-6c4a-mO9pV1", version: "v2.0.130", status: "DRAINING", started: "58m ago",  uptime: "58m 14s", rps:  82, p99: 87, cpu: 26, mem: 47, conns:  394, hc: "ok" },

  // bom1 (6) — 5 healthy + 1 unhealthy
  { id: "inst_nU1qZ8tD", region: "bom1", pod: "auth-api-7d8f-nU1qZ8", version: "v2.0.131", status: "HEALTHY",   started: "8m ago",   uptime: "8m 32s",  rps: 138, p99: 132, cpu: 64, mem: 70, conns: 798, hc: "ok" },
  { id: "inst_kI4xR6eN", region: "bom1", pod: "auth-api-7d8f-kI4xR6", version: "v2.0.131", status: "HEALTHY",   started: "8m ago",   uptime: "8m 21s",  rps: 142, p99: 136, cpu: 67, mem: 71, conns: 814, hc: "ok" },
  { id: "inst_bA7cQ2gH", region: "bom1", pod: "auth-api-7d8f-bA7cQ2", version: "v2.0.131", status: "HEALTHY",   started: "8m ago",   uptime: "8m 12s",  rps: 128, p99: 138, cpu: 62, mem: 68, conns: 754, hc: "ok" },
  { id: "inst_fL3jH9pK", region: "bom1", pod: "auth-api-7d8f-fL3jH9", version: "v2.0.131", status: "HEALTHY",   started: "7m ago",   uptime: "7m 58s",  rps: 134, p99: 141, cpu: 66, mem: 70, conns: 778, hc: "ok" },
  { id: "inst_eD5sN1mB", region: "bom1", pod: "auth-api-7d8f-eD5sN1", version: "v2.0.131", status: "HEALTHY",   started: "7m ago",   uptime: "7m 44s",  rps:  70, p99: 144, cpu: 71, mem: 73, conns: 412, hc: "ok" },
  { id: "inst_wG2vT4lA", region: "bom1", pod: "auth-api-7d8f-wG2vT4", version: "v2.0.131", status: "UNHEALTHY", started: "12m ago",  uptime: "12m 08s", rps:   0, p99: 312, cpu: 92, mem: 88, conns:   4, hc: "fail" },

  // gru1 (6) — 3 healthy + 3 new
  { id: "inst_cR8bP6qY", region: "gru1", pod: "auth-api-7d8f-cR8bP6", version: "v2.0.131", status: "HEALTHY", started: "11m ago", uptime: "11m 02s", rps: 142, p99: 86, cpu: 44, mem: 50, conns: 798, hc: "ok" },
  { id: "inst_tF1nW3kE", region: "gru1", pod: "auth-api-7d8f-tF1nW3", version: "v2.0.131", status: "HEALTHY", started: "11m ago", uptime: "11m 14s", rps: 138, p99: 88, cpu: 41, mem: 49, conns: 778, hc: "ok" },
  { id: "inst_sH4kY7uX", region: "gru1", pod: "auth-api-7d8f-sH4kY7", version: "v2.0.131", status: "HEALTHY", started: "10m ago", uptime: "10m 48s", rps: 132, p99: 91, cpu: 40, mem: 47, conns: 758, hc: "ok" },
  { id: "inst_vM6dQ2zB", region: "gru1", pod: "auth-api-7d8f-vM6dQ2", version: "v2.0.131", status: "NEW",     started: "47s ago", uptime: "0m 47s",  rps:  31, p99: 92, cpu: 22, mem: 28, conns: 184, hc: "pending" },
  { id: "inst_pY9rS5oG", region: "gru1", pod: "auth-api-7d8f-pY9rS5", version: "v2.0.131", status: "NEW",     started: "32s ago", uptime: "0m 32s",  rps:  18, p99: 88, cpu: 19, mem: 26, conns: 124, hc: "pending" },
  { id: "inst_aL7eU8jW", region: "gru1", pod: "auth-api-7d8f-aL7eU8", version: "v2.0.131", status: "NEW",     started: "14s ago", uptime: "0m 14s",  rps:   8, p99: 96, cpu: 14, mem: 22, conns:  72, hc: "pending" },
];

function statusPill(s: InstanceRow["status"]) {
  const cls =
    s === "HEALTHY"   ? "border-green/30 bg-green/[0.06] text-green" :
    s === "DRAINING"  ? "border-amber/30 bg-amber/[0.06] text-amber" :
    s === "UNHEALTHY" ? "border-red/30 bg-red/[0.06] text-red" :
                        "border-cyan/30 bg-cyan/[0.06] text-cyan";
  return cls;
}

function InstancesTable() {
  return (
    <section className="mb-8 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Instances</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">28 rows · click any row to see live detail · sorted by region</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-fg-dim">filter:</span>
          <button className="rounded border border-fg bg-fg px-2 py-0.5 text-canvas">all</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:bg-surface-2">healthy</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:bg-surface-2">draining</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:bg-surface-2">unhealthy</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:bg-surface-2">new</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[1280px] border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-line bg-surface-2/40 text-left font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              <th className="px-3 py-2 font-medium">Instance</th>
              <th className="px-3 py-2 font-medium">Region</th>
              <th className="px-3 py-2 font-medium">Pod / Machine</th>
              <th className="px-3 py-2 font-medium">Version</th>
              <th className="px-3 py-2 font-medium">Status</th>
              <th className="px-3 py-2 font-medium">Started</th>
              <th className="px-3 py-2 font-medium text-right">req/s</th>
              <th className="px-3 py-2 font-medium text-right">p99</th>
              <th className="px-3 py-2 font-medium">CPU</th>
              <th className="px-3 py-2 font-medium">Mem</th>
              <th className="px-3 py-2 font-medium text-right">Conns</th>
              <th className="px-3 py-2 font-medium">HC</th>
              <th className="px-3 py-2 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {INSTANCES.map((r) => (
              <tr
                key={r.id}
                className={`border-b border-line/60 hover:bg-surface-2 ${r.selected ? "bg-cyan/[0.04]" : ""}`}
              >
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    {r.selected && <span className="size-1 rounded-full bg-cyan" />}
                    <span className="font-mono text-[11px] text-fg">{r.id}</span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <span className="inline-flex items-center gap-1.5 rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
                    <span>{REGION_FLAG[r.region]}</span>
                    {r.region}
                  </span>
                </td>
                <td className="px-3 py-2"><span className="font-mono text-[11px] text-fg-muted">{r.pod}</span></td>
                <td className="px-3 py-2">
                  <span className={`font-mono text-[11px] ${r.version === "v2.0.130" ? "text-amber" : "text-fg"}`}>{r.version}</span>
                </td>
                <td className="px-3 py-2">
                  <span className={`inline-flex items-center gap-1 rounded border px-1.5 py-px font-mono text-[10px] ${statusPill(r.status)}`}>
                    {r.status === "NEW" && (
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                      </span>
                    )}
                    {r.status === "UNHEALTHY" && <span className="size-1.5 rounded-full bg-red animate-pulse" />}
                    {r.status}
                  </span>
                </td>
                <td className="px-3 py-2 font-mono text-[11px] text-fg-muted">
                  {r.started}
                  <div className="mono-num text-[10px] text-fg-dim">{r.uptime}</div>
                </td>
                <td className="px-3 py-2 text-right mono-num text-fg">{r.rps}</td>
                <td className={`px-3 py-2 text-right mono-num ${r.p99 > 200 ? "text-red" : r.p99 > 130 ? "text-amber" : "text-fg"}`}>{r.p99}ms</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="block h-1 w-12 overflow-hidden rounded bg-surface-2">
                      <span className={`block h-full ${r.cpu > 80 ? "bg-red" : r.cpu > 60 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.cpu}%` }} />
                    </span>
                    <span className="mono-num text-[10px] text-fg-muted">{r.cpu}%</span>
                  </div>
                </td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-1.5">
                    <span className="block h-1 w-12 overflow-hidden rounded bg-surface-2">
                      <span className={`block h-full ${r.mem > 80 ? "bg-red" : r.mem > 65 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.mem}%` }} />
                    </span>
                    <span className="mono-num text-[10px] text-fg-muted">{r.mem}%</span>
                  </div>
                </td>
                <td className="px-3 py-2 text-right mono-num text-fg-muted">{r.conns.toLocaleString()}</td>
                <td className="px-3 py-2">
                  {r.hc === "ok" && <span className="font-mono text-[12px] text-green">✓</span>}
                  {r.hc === "fail" && <span className="font-mono text-[12px] text-red animate-pulse">✕</span>}
                  {r.hc === "pending" && <span className="font-mono text-[12px] text-cyan">?</span>}
                </td>
                <td className="px-3 py-2 text-right">
                  <span className="inline-flex gap-1.5 font-mono text-[10px]">
                    <Link to="/app/logs" className="text-fg-muted hover:text-fg">logs</Link>
                    <span className="text-fg-dim">·</span>
                    <button className="text-fg-muted hover:text-fg">restart</button>
                    <span className="text-fg-dim">·</span>
                    <button className="text-fg-muted hover:text-fg">cordon</button>
                    <span className="text-fg-dim">·</span>
                    <button className="text-fg-muted hover:text-fg">replace</button>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-line bg-surface-2/40 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 28 of <strong className="text-fg">28</strong> instances · live · auto-refresh 2s</span>
        <span className="font-mono text-fg-dim">selected: <span className="text-fg">inst_zk4Kx7nQ</span></span>
      </div>
    </section>
  );
}

/* =========================================================================
   INSTANCE DETAIL (left/main of bottom row)
   ========================================================================= */

function InstanceDetail() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <h3 className="text-[13px] font-medium">Instance detail</h3>
          <span className="font-mono text-[12px] text-fg">inst_zk4Kx7nQ</span>
          <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">healthy</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">iad1 · 🇺🇸</span>
        </div>
        <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
          <Link to="/app/ssh" className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">ssh</Link>
          <Link to="/app/logs" className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">logs</Link>
          <Link to="/app/traces" className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">traces</Link>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">restart</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">cordon</button>
          <button className="rounded border border-red/40 bg-red/[0.06] px-2 py-1 text-red hover:bg-red/[0.12]">force replace</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">pod</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg">auth-api-7d8f-zk4Kx7</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">started</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg">12m 14s ago</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">host</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg">m6i.2xlarge · az-1a</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">image</div>
          <div className="mt-0.5 font-mono text-[11px] text-fg">sha256:c4f1e8…3bd9</div>
        </div>
      </div>

      {/* sparkline grid */}
      <div className="grid grid-cols-2 gap-px border-b border-line bg-line md:grid-cols-4">
        {[
          { lbl: "CPU", v: "47", unit: "%", path: "M0,28 L20,26 L40,24 L60,22 L80,20 L100,22 L120,18 L140,20 L160,16 L180,18 L200,15", color: "var(--color-fg-muted)" },
          { lbl: "Memory", v: "58", unit: "%", path: "M0,22 L20,20 L40,21 L60,18 L80,19 L100,17 L120,16 L140,17 L160,15 L180,14 L200,12", color: "var(--color-fg-muted)" },
          { lbl: "req/s", v: "218", unit: "", path: "M0,25 L20,22 L40,20 L60,18 L80,15 L100,17 L120,13 L140,14 L160,11 L180,9 L200,7", color: "var(--color-cyan)" },
          { lbl: "p99 latency", v: "84", unit: "ms", path: "M0,18 L20,17 L40,18 L60,16 L80,17 L100,15 L120,16 L140,14 L160,15 L180,13 L200,12", color: "var(--color-cyan)" },
        ].map((m) => (
          <div key={m.lbl} className="bg-surface px-4 py-3">
            <div className="flex items-baseline gap-1.5">
              <span className="mono-num text-[20px] font-semibold tracking-tighter text-fg">{m.v}</span>
              {m.unit && <span className="text-[11px] text-fg-muted">{m.unit}</span>}
            </div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{m.lbl} · 30m</div>
            <svg viewBox="0 0 200 32" className="mt-1 h-7 w-full">
              <path d={m.path} fill="none" stroke={m.color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>

      {/* traffic flow: inbound / outbound / cross-region */}
      <div className="grid grid-cols-1 gap-px border-b border-line bg-line lg:grid-cols-3">
        <FlowPanel
          title="Inbound · top 6"
          rows={[
            { name: "lb-auth-api-prod",     sub: "load-balancer · iad1", rps: 142, lat: 4 },
            { name: "inst_yY2vN8mR",         sub: "peer · iad1 (mesh)",   rps: 28,  lat: 12 },
            { name: "inst_pC9wT2xK",         sub: "peer · iad1 (mesh)",   rps: 24,  lat: 11 },
            { name: "edge · cf-iad",         sub: "external · 198.51.x",  rps: 14,  lat: 22 },
            { name: "inst_gT4uA8wM",         sub: "peer · lhr1 (xreg)",   rps: 8,   lat: 64 },
            { name: "internal-api-7c1",      sub: "service · iad1",       rps: 2,   lat: 8 },
          ]}
          mode="in"
        />
        <FlowPanel
          title="Outbound · top 6"
          rows={[
            { name: "postgres-primary",  sub: "iad1 · cluster", rps: 184, lat: 6,   to: "/app/clusters" },
            { name: "redis-primary",     sub: "iad1 · cache",   rps: 412, lat: 1,   to: "/app/kv" },
            { name: "internal-api",      sub: "iad1 · service", rps:  78, lat: 12,  to: "/app/api" },
            { name: "stripe.com",        sub: "external · API", rps:  14, lat: 142, to: "/app/webhook" },
            { name: "datadog-agent",     sub: "iad1 · sidecar", rps:  64, lat: 2 },
            { name: "ai-gateway",        sub: "iad1 · service", rps:   8, lat: 312, to: "/app/ai" },
          ]}
          mode="out"
        />
        <FlowPanel
          title="Cross-region egress"
          rows={[
            { name: "→ lhr1",  sub: "mesh · peer-to-peer", rps:  18, lat: 64,  bytes: "184 MB / 24h" },
            { name: "→ bom1",  sub: "mesh · peer-to-peer", rps:  12, lat: 142, bytes: "98 MB / 24h" },
            { name: "→ gru1",  sub: "mesh · peer-to-peer", rps:   8, lat: 88,  bytes: "62 MB / 24h" },
          ]}
          mode="xr"
        />
      </div>

      {/* logs preview */}
      <div className="border-b border-line">
        <div className="flex items-center justify-between border-b border-line px-5 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent logs</span>
          <Link to="/app/logs" className="font-mono text-[10px] text-fg-muted hover:text-fg">tail filtered → /app/logs</Link>
        </div>
        <div className="bg-surface-2/40 px-5 py-3 font-mono text-[11px] leading-relaxed">
          {[
            { ts: "12:42:18.214", lvl: "info",  msg: 'jwt.verified iss=org_3kx user=usr_4f2 took=2.1ms' },
            { ts: "12:42:18.198", lvl: "info",  msg: 'pg.query p="SELECT 1" took=0.8ms' },
            { ts: "12:42:18.182", lvl: "info",  msg: 'redis.get key="rl:k_2pLwSm" hit=true took=0.4ms' },
            { ts: "12:42:18.171", lvl: "warn",  msg: 'rl.bucket k_2pLwSm 87/100 · soft-warn' },
            { ts: "12:42:18.154", lvl: "info",  msg: 'http GET /v1/keys.verify 200 4.2ms' },
            { ts: "12:42:18.142", lvl: "info",  msg: 'jwt.verified iss=org_3kx user=usr_8a1 took=1.9ms' },
            { ts: "12:42:18.118", lvl: "debug", msg: 'mesh.peer recv from=inst_gT4uA8wM bytes=412' },
            { ts: "12:42:18.103", lvl: "info",  msg: 'http POST /v1/keys 201 12.4ms' },
          ].map((l, i) => (
            <div key={i} className="flex items-baseline gap-2.5">
              <span className="text-fg-dim">{l.ts}</span>
              <span className={`w-12 ${l.lvl === "warn" ? "text-amber" : l.lvl === "debug" ? "text-fg-dim" : "text-fg-muted"}`}>{l.lvl}</span>
              <span className="text-fg">{l.msg}</span>
            </div>
          ))}
        </div>
      </div>

      {/* recent traces + connections */}
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent traces</span>
            <Link to="/app/traces" className="font-mono text-[10px] text-fg-muted hover:text-fg">all →</Link>
          </div>
          {[
            { id: "tr_4f8b2c1d", op: "POST /v1/keys.verify",  ms: 4.2,  status: "ok"  as const },
            { id: "tr_9a2e1f7c", op: "POST /v1/keys.verify",  ms: 3.8,  status: "ok"  as const },
            { id: "tr_b71c4e2a", op: "POST /v1/keys",         ms: 12.4, status: "ok"  as const },
            { id: "tr_d3f8a9b1", op: "POST /v1/keys.verify",  ms: 142,  status: "slow" as const },
            { id: "tr_6c2e87f4", op: "GET  /v1/api.list",     ms: 6.1,  status: "ok"  as const },
          ].map((t) => (
            <div key={t.id} className="flex items-center gap-2 border-t border-line py-1.5 font-mono text-[11px]">
              <span className="text-fg-dim">{t.id}</span>
              <span className="flex-1 truncate text-fg-muted">{t.op}</span>
              <span className={`mono-num ${t.status === "slow" ? "text-amber" : "text-fg"}`}>{t.ms}ms</span>
              <span className={`size-1.5 rounded-full ${t.status === "slow" ? "bg-amber" : "bg-green"}`} />
            </div>
          ))}
        </div>

        <div className="bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">active connections</span>
            <span className="font-mono text-[10px] text-fg-dim">1,284</span>
          </div>
          {[
            { ip: "10.4.18.42",  svc: "lb-auth-api-prod", est: "12m",  io: "184MB / 92MB" },
            { ip: "10.4.18.61",  svc: "inst_yY2vN8mR",    est: "12m",  io: "84MB / 41MB" },
            { ip: "10.4.18.83",  svc: "inst_pC9wT2xK",    est: "12m",  io: "72MB / 38MB" },
            { ip: "10.6.22.14",  svc: "postgres-primary", est: "12m",  io: "412MB / 298MB" },
            { ip: "10.6.22.18",  svc: "redis-primary",    est: "12m",  io: "1.2GB / 224MB" },
            { ip: "172.18.4.7",  svc: "datadog-agent",    est: "12m",  io: "—" },
            { ip: "10.4.41.92",  svc: "inst_gT4uA8wM",    est: "10m",  io: "18MB / 8MB · xreg" },
            { ip: "10.4.41.94",  svc: "inst_hN7bF2rL",    est: "10m",  io: "14MB / 6MB · xreg" },
          ].map((c, i) => (
            <div key={i} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2 border-t border-line py-1.5 font-mono text-[11px]">
              <span className="text-fg-muted">{c.ip}</span>
              <span className="truncate text-fg">{c.svc}</span>
              <span className="text-fg-dim">{c.io}</span>
            </div>
          ))}
        </div>
      </div>

      {/* resource + container info */}
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">resource usage</div>
          <div className="space-y-2.5">
            {[
              { l: "CPU",    pct: 47, cap: "8 vCPU", note: "p99 78%"  },
              { l: "Memory", pct: 58, cap: "32 GB",  note: "18.6 / 32 GB" },
              { l: "Disk IO", pct: 22, cap: "16K iops", note: "p99 41%" },
              { l: "Net IO",  pct: 38, cap: "10 Gbps", note: "3.8 Gbps" },
            ].map((r) => (
              <div key={r.l}>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-fg-muted">{r.l}</span>
                  <span className="text-fg">{r.note}</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${r.pct > 80 ? "bg-red" : r.pct > 65 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.pct}%` }} />
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">cap {r.cap}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface px-5 py-4">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">container info</div>
          <dl className="grid grid-cols-[120px_1fr] gap-y-1.5 font-mono text-[11px]">
            <dt className="text-fg-dim">image</dt>
            <dd className="text-fg">auth-api:v2.0.131</dd>
            <dt className="text-fg-dim">sha256</dt>
            <dd className="text-fg">c4f1e8a9b21d…3bd9</dd>
            <dt className="text-fg-dim">runtime</dt>
            <dd className="text-fg">Bun 1.1.42 (linux/x64)</dd>
            <dt className="text-fg-dim">entrypoint</dt>
            <dd className="text-fg">bun run dist/server.js</dd>
            <dt className="text-fg-dim">env vars</dt>
            <dd className="text-fg">38 set · 4 secrets</dd>
            <dt className="text-fg-dim">volumes</dt>
            <dd className="text-fg">/var/data (8GB) · /tmp</dd>
            <dt className="text-fg-dim">host</dt>
            <dd className="text-fg">m6i.2xlarge · az-1a</dd>
            <dt className="text-fg-dim">kernel</dt>
            <dd className="text-fg">linux/6.8.0-aws</dd>
            <dt className="text-fg-dim">cgroup</dt>
            <dd className="text-fg">cpu=8 mem=32G</dd>
          </dl>
        </div>
      </div>
    </div>
  );
}

function FlowPanel({
  title,
  rows,
  mode,
}: {
  title: string;
  rows: Array<{ name: string; sub: string; rps?: number; lat?: number; bytes?: string; to?: string }>;
  mode: "in" | "out" | "xr";
}) {
  const tone = mode === "in" ? "text-cyan" : mode === "out" ? "text-fg" : "text-amber";
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center gap-2">
        <span className={`font-mono text-[10px] uppercase tracking-wider ${tone}`}>{title}</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">{mode === "in" ? "↘ in" : mode === "out" ? "↗ out" : "↔ xreg"}</span>
      </div>
      <div className="space-y-1">
        {rows.map((r, i) => {
          const inner = (
            <div className="grid grid-cols-[1fr_auto] items-center gap-2 border-t border-line py-1.5 font-mono text-[11px]">
              <div className="min-w-0">
                <div className="truncate text-fg">{r.name}</div>
                <div className="truncate text-[10px] text-fg-dim">{r.sub}</div>
              </div>
              <div className="text-right">
                {r.rps !== undefined && <div className="mono-num text-fg">{r.rps} r/s</div>}
                {r.lat !== undefined && <div className={`mono-num text-[10px] ${r.lat > 100 ? "text-amber" : "text-fg-dim"}`}>{r.lat}ms p99</div>}
                {r.bytes && <div className="mono-num text-[10px] text-fg-dim">{r.bytes}</div>}
              </div>
            </div>
          );
          return r.to ? (
            <Link key={i} to={r.to} className="block hover:bg-surface-2/60">{inner}</Link>
          ) : (
            <div key={i}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT RAIL — small cards next to instance detail
   ========================================================================= */

function RightRail() {
  return (
    <aside className="flex flex-col gap-4">
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-3">
          <div className="text-[13px] font-medium">Sticky details</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">selected instance · pinned</div>
        </div>
        <dl className="grid grid-cols-[110px_1fr] gap-y-2 px-4 py-3 font-mono text-[11px]">
          <dt className="text-fg-dim">id</dt>
          <dd className="text-fg">inst_zk4Kx7nQ</dd>
          <dt className="text-fg-dim">priv ip</dt>
          <dd className="text-fg">10.4.18.214</dd>
          <dt className="text-fg-dim">pub ip</dt>
          <dd className="text-fg">3.142.18.71</dd>
          <dt className="text-fg-dim">hostname</dt>
          <dd className="text-fg">ip-10-4-18-214.iad1.local</dd>
          <dt className="text-fg-dim">started</dt>
          <dd className="text-fg">12:30:04 UTC</dd>
          <dt className="text-fg-dim">scheduler</dt>
          <dd className="text-fg">orchestrator-iad-3</dd>
          <dt className="text-fg-dim">restart</dt>
          <dd className="text-fg">0 (since boot)</dd>
          <dt className="text-fg-dim">pinned at</dt>
          <dd className="text-fg">12:42:14 UTC</dd>
        </dl>
        <div className="flex items-center gap-2 border-t border-line bg-surface-2/40 px-4 py-2.5 font-mono text-[10px]">
          <Link to="/app/healthchecks" className="text-fg-muted hover:text-fg">healthchecks →</Link>
          <span className="text-fg-dim">·</span>
          <Link to="/app/audit" className="text-fg-muted hover:text-fg">audit trail →</Link>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-3 text-[13px] font-medium">Capture diagnostics</div>
        <div className="space-y-1.5 px-4 py-3 font-mono text-[11px]">
          {[
            { l: "CPU profile", sub: "30s pprof" },
            { l: "Heap snapshot", sub: "12.4 MB last" },
            { l: "Goroutine dump", sub: "n/a · Bun" },
            { l: "Trace · 30s", sub: "OTel export" },
            { l: "Core dump", sub: "danger · pause" },
          ].map((d) => (
            <button key={d.l} className="grid w-full grid-cols-[1fr_auto] items-center gap-2 rounded border border-line bg-surface-2/30 px-2.5 py-1.5 text-left hover:border-line-strong hover:bg-surface-2">
              <div>
                <div className="text-fg">{d.l}</div>
                <div className="text-[10px] text-fg-dim">{d.sub}</div>
              </div>
              <span className="text-fg-muted">⤓</span>
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-4 py-3 text-[13px] font-medium">Linked deployment</div>
        <div className="space-y-2 px-4 py-3 text-[12px]">
          <Link to="/app/deploy" className="flex items-center gap-2 hover:text-fg">
            <span className="size-1.5 rounded-full bg-green" />
            <span className="font-mono text-fg-muted">auth-api</span>
            <span className="font-mono text-fg">v2.0.131</span>
          </Link>
          <Link to="/app/build" className="flex items-center gap-2 text-fg-muted hover:text-fg">
            <span className="font-mono text-[11px] text-fg-dim">build</span>
            <span className="font-mono text-[11px]">b_8f2c1a · 52s · success</span>
          </Link>
          <Link to="/app/rollouts" className="flex items-center gap-2 text-fg-muted hover:text-fg">
            <span className="font-mono text-[11px] text-fg-dim">rollout</span>
            <span className="font-mono text-[11px]">r_3kx · 85% · ~4m left</span>
          </Link>
          <Link to="/app/incidents" className="flex items-center gap-2 text-fg-muted hover:text-fg">
            <span className="font-mono text-[11px] text-fg-dim">incidents</span>
            <span className="font-mono text-[11px]">none open</span>
          </Link>
        </div>
      </div>
    </aside>
  );
}

/* =========================================================================
   TRAFFIC MATRIX
   ========================================================================= */

const MATRIX_REGIONS = ["iad1", "lhr1", "bom1", "gru1"] as const;
const MATRIX: number[][] = [
  // rows = from, cols = to
  // iad1   lhr1  bom1  gru1
  [   1684,  184,   62,   42 ],
  [    142, 1420,   88,   31 ],
  [     38,   72,  612,  218 ],  // bom1 → gru1 elevated (failover)
  [     58,   24,   18,  497 ],
];

function TrafficMatrix() {
  const max = Math.max(...MATRIX.flat());
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Cross-region traffic matrix</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">req/s flowing from row → column · 4×4</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">live</span>
      </div>
      <div className="px-4 py-4">
        <div className="grid grid-cols-[60px_repeat(4,1fr)] gap-1">
          <div />
          {MATRIX_REGIONS.map((c) => (
            <div key={c} className="text-center font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c}</div>
          ))}
          {MATRIX_REGIONS.map((row, ri) => (
            <RowGroup key={row} row={row} cells={MATRIX[ri]!} max={max} />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span>scale</span>
          <div className="flex h-2 w-32 overflow-hidden rounded">
            {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((o, i) => (
              <span key={i} className="block flex-1" style={{ background: `rgba(34, 211, 238, ${o})` }} />
            ))}
          </div>
          <span>0</span>
          <span className="ml-auto">{max} max · iad1↔lhr1 high · <span className="text-amber">bom1↔gru1 failover</span></span>
        </div>
      </div>
    </div>
  );
}

function RowGroup({ row, cells, max }: { row: string; cells: number[]; max: number }) {
  return (
    <>
      <div className="flex items-center font-mono text-[10px] uppercase tracking-wider text-fg-muted">{row}</div>
      {cells.map((v, i) => {
        const pct = v / max;
        const diag = MATRIX_REGIONS[i] === row;
        const failover = (row === "bom1" && MATRIX_REGIONS[i] === "gru1") || (row === "gru1" && MATRIX_REGIONS[i] === "bom1");
        const high = !diag && !failover && v > 100;
        return (
          <div
            key={i}
            className={`relative flex h-14 items-center justify-center rounded border ${
              diag ? "border-line bg-surface-2/40 text-fg-muted" :
              failover ? "border-amber/40" :
              high ? "border-cyan/30" :
              "border-line"
            }`}
            style={{
              background: diag
                ? "var(--color-surface-2)"
                : failover
                  ? `rgba(251, 191, 36, ${0.1 + pct * 0.4})`
                  : `rgba(34, 211, 238, ${0.05 + pct * 0.55})`,
            }}
          >
            <span className={`mono-num text-[12px] ${diag ? "text-fg-muted" : failover ? "text-amber" : "text-fg"}`}>
              {v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
            </span>
            {failover && <span className="absolute right-1 top-1 font-mono text-[8px] uppercase tracking-wider text-amber">fo</span>}
            {diag && <span className="absolute right-1 top-1 font-mono text-[8px] uppercase tracking-wider text-fg-dim">in</span>}
          </div>
        );
      })}
    </>
  );
}

/* =========================================================================
   LOAD BALANCER CARD
   ========================================================================= */

function LoadBalancerCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Load balancer</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">sitting in front of these instances</div>
        </div>
        <Link to="/app/load-balancers" className="font-mono text-[11px] text-fg-muted hover:text-fg">open →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">name</div>
          <div className="mt-1 font-mono text-[12px] text-fg">lb-auth-api-prod</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">created 14d ago · global anycast</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">strategy</div>
          <div className="mt-1 text-[12px] text-fg">Latency-based · geo bias</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">spillover after 90% origin</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">decisions/s</div>
          <div className="mono-num mt-1 text-[18px] font-semibold text-fg">4,287</div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">↑ 12% vs 1h</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">origin pool</div>
          <div className="mono-num mt-1 text-[18px] font-semibold text-fg">28<span className="ml-1 text-[11px] text-fg-muted font-normal">enrolled</span></div>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">24 healthy · 3 draining · 1 unhealthy</div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">healthcheck binding</div>
          <div className="mt-1 font-mono text-[11px] text-fg">GET /health · 5s · 3 fails → out</div>
          <Link to="/app/healthchecks" className="mt-1 inline-block font-mono text-[10px] text-fg-muted hover:text-fg">probes →</Link>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">geographic bias</div>
          <div className="mt-1 space-y-1 font-mono text-[11px]">
            <div className="flex items-center justify-between"><span className="text-fg-muted">iad1</span><span className="text-fg">40%</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">lhr1</span><span className="text-fg">34%</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">bom1</span><span className="text-fg">14% <span className="text-amber">↓ failover</span></span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">gru1</span><span className="text-fg">12% <span className="text-cyan">↑ scaling</span></span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SERVICE GRAPH MINI
   ========================================================================= */

function ServiceGraphMini() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Service graph · context</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">where this deployment sits</div>
        </div>
        <Link to="/app/topology" className="font-mono text-[11px] text-fg-muted hover:text-fg">open full →</Link>
      </div>
      <div className="bg-gradient-to-b from-surface-2/40 to-surface-2/10">
        <svg viewBox="0 0 360 220" className="block w-full">
          {/* edges */}
          <g stroke="var(--color-line-strong)" fill="none" strokeWidth="1.2">
            <path d="M180,110 L60,40" />
            <path d="M180,110 L60,110" />
            <path d="M180,110 L60,180" />
            <path d="M180,110 L300,40" />
            <path d="M180,110 L300,110" />
            <path d="M180,110 L300,180" />
          </g>
          <g stroke="var(--color-cyan)" fill="none" strokeWidth="1.4" strokeDasharray="3 5" opacity="0.7">
            <path d="M180,110 L300,40" className="anim-flow-1" />
            <path d="M180,110 L300,110" className="anim-flow-2" />
          </g>

          {/* upstream nodes (left) */}
          {[
            { x: 60, y: 40,  l: "edge-gateway", sub: "anycast" },
            { x: 60, y: 110, l: "lb-auth-api",  sub: "load-balancer" },
            { x: 60, y: 180, l: "internal-api", sub: "service" },
          ].map((n) => (
            <g key={n.l}>
              <rect x={n.x - 36} y={n.y - 16} width="72" height="32" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" className="fill-fg font-mono" fontSize="9">{n.l}</text>
              <text x={n.x} y={n.y + 9} textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">{n.sub}</text>
            </g>
          ))}

          {/* center: this deployment */}
          <g>
            <rect x="142" y="92" width="76" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-cyan)" strokeWidth="1.5" />
            <text x="180" y="106" textAnchor="middle" className="fill-fg font-mono" fontSize="10" fontWeight="600">auth-api</text>
            <text x="180" y="120" textAnchor="middle" className="fill-cyan font-mono" fontSize="8">v2.0.131 · 28 inst</text>
          </g>

          {/* downstream nodes (right) */}
          {[
            { x: 300, y: 40,  l: "postgres",   sub: "primary" },
            { x: 300, y: 110, l: "redis",      sub: "cache" },
            { x: 300, y: 180, l: "mail-svc",   sub: "downstream" },
          ].map((n) => (
            <g key={n.l}>
              <rect x={n.x - 36} y={n.y - 16} width="72" height="32" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" className="fill-fg font-mono" fontSize="9">{n.l}</text>
              <text x={n.x} y={n.y + 9} textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">{n.sub}</text>
            </g>
          ))}

          {/* labels */}
          <text x="60" y="218" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">upstream</text>
          <text x="300" y="218" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">downstream</text>
        </svg>
      </div>
      <div className="flex items-center gap-3 border-t border-line bg-surface-2/40 px-4 py-2 font-mono text-[10px] text-fg-muted">
        <span>3 upstream · 3 downstream · 1 hop to db</span>
        <span className="ml-auto">graph node <span className="text-fg">svc:auth-api</span></span>
      </div>
    </div>
  );
}

/* =========================================================================
   FLEET EVENTS FEED
   ========================================================================= */

type EvtTone = "cyan" | "green" | "amber" | "red" | "fg";

const FLEET_EVENTS: Array<{ msg: string; t: string; tone: EvtTone; ago: string; head?: boolean }> = [
  { msg: "inst_aL7eU8jW started in gru1 · health checks pending",                   t: "12:42:00", ago: "14s ago",  tone: "cyan", head: true },
  { msg: "inst_pY9rS5oG passed first health check in gru1",                          t: "12:41:47", ago: "27s ago",  tone: "green" },
  { msg: "inst_xK8q5pR drained in iad1 · completed · v2.0.130 → out",                t: "12:41:27", ago: "47s ago",  tone: "amber" },
  { msg: "inst_pY9rS5oG started in gru1",                                            t: "12:41:42", ago: "32s ago",  tone: "cyan" },
  { msg: "inst_vM6dQ2zB started in gru1",                                            t: "12:41:27", ago: "47s ago",  tone: "cyan" },
  { msg: "inst_wG2vT4lA marked unhealthy in bom1 · 3 consecutive HC failures",       t: "12:40:14", ago: "2m ago",   tone: "red"   },
  { msg: "Auto-replace triggered for inst_xK8q5pR · scheduling in iad1",             t: "12:38:14", ago: "4m ago",   tone: "amber" },
  { msg: "Failover routing engaged: bom1 → gru1 · 218 r/s shifted",                  t: "12:38:02", ago: "4m ago",   tone: "amber" },
  { msg: "Rollout step 4 of 6 reached · 85% on v2.0.131",                            t: "12:37:14", ago: "5m ago",   tone: "cyan"  },
  { msg: "inst_yY2vN8m completed health check in iad1",                              t: "12:36:14", ago: "6m ago",   tone: "green" },
  { msg: "inst_dV2sM3hP began draining in iad1 · v2.0.130 phasing out",              t: "12:35:14", ago: "7m ago",   tone: "amber" },
  { msg: "Health-check timeout from probe-iad1 · investigating",                     t: "12:34:14", ago: "8m ago",   tone: "amber" },
  { msg: "Rollout step 3 of 6 reached · 50% on v2.0.131",                            t: "12:33:14", ago: "9m ago",   tone: "cyan"  },
  { msg: "Capacity planner: scale-up gru1 by 3 instances (failover absorption)",     t: "12:32:14", ago: "10m ago",  tone: "fg"    },
];

function FleetEvents() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <h3 className="text-[13px] font-medium">Fleet events</h3>
          <span className="font-mono text-[11px] text-fg-muted">live tail · 14 events</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <Link to="/app/audit" className="text-fg-muted hover:text-fg">audit log →</Link>
          <span className="text-fg-dim">·</span>
          <Link to="/app/incidents" className="text-fg-muted hover:text-fg">incidents →</Link>
        </div>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {FLEET_EVENTS.map((e, i) => (
          <div
            key={i}
            className={`grid grid-cols-[64px_16px_1fr_60px] items-center gap-3 border-t border-line/60 px-4 py-2 font-mono text-[11px] hover:bg-surface-2 ${
              e.head ? "bg-cyan/[0.03] animate-pulse" : ""
            }`}
          >
            <span className="text-fg-dim mono-num">{e.t}</span>
            <span
              className={`size-1.5 rounded-full ${
                e.tone === "cyan"  ? "bg-cyan" :
                e.tone === "green" ? "bg-green" :
                e.tone === "amber" ? "bg-amber" :
                e.tone === "red"   ? "bg-red" : "bg-fg-muted"
              }`}
            />
            <span className="truncate text-fg">{e.msg}</span>
            <span className="text-right text-fg-dim">{e.ago}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2/40 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing last 14 of <strong className="text-fg">8,422</strong> events · last hour</span>
        <span className="font-mono text-fg-dim">tail follow ON</span>
      </div>
    </div>
  );
}
