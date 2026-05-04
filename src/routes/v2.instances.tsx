import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/instances")({
  component: InstancesPage,
});

function InstancesPage() {
  return (
    <div className="flex flex-col gap-14 pb-16">
      <Header />
      <Hero />
      <FleetAtAGlance />
      <RolloutSection />
      <GlobeSection />
      <RegionsSection />
      <InstancesTableSection />
      <SelectedInstanceSection />
      <CrossRegionSection />
      <ContextSection />
    </div>
  );
}

/* =========================================================================
   Tiny helpers (kept local to this page)
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
      {children}
    </span>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[22px] font-medium tracking-tight text-fg">{title}</h2>
        {sub && <p className="max-w-2xl text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6 border-b border-line pb-8">
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg-muted">chronark</span>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/deploys">Deployments</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Instances</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <Eyebrow>Live · auth-api · v2.0.131</Eyebrow>
          </div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Instances</h1>
          <p className="max-w-xl text-[15px] leading-relaxed text-fg-muted">
            Every running replica of <span className="text-fg">auth-api</span> across four regions, serving live traffic right now.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/v2/deploy"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
          >
            Deploy
          </Link>
          <Link
            to="/v2/build"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2"
          >
            Build
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Drain region
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3.5 py-2 text-[13px] font-semibold text-red hover:bg-red/[0.12]">
            Restart all
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-8">
      <div className="flex flex-wrap items-start justify-between gap-10">
        <div className="flex min-w-0 flex-col gap-5">
          <Eyebrow>Fleet status</Eyebrow>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-fg">28</span>
            <span className="text-[18px] text-fg-muted">instances live</span>
          </div>
          <p className="max-w-lg text-[15px] leading-relaxed text-fg-muted">
            <span className="text-green">24 healthy</span> across four regions.
            <span className="text-amber"> 3 are draining</span> as we roll out v2.0.131, and
            <span className="text-red"> 1 in bom1 is unhealthy</span> — failover routing is sending its traffic to gru1.
          </p>
        </div>

        <div className="flex min-w-[260px] flex-col gap-4">
          <Eyebrow>Now serving</Eyebrow>
          <div className="flex items-baseline gap-2">
            <span className="mono-num text-[34px] font-semibold leading-none tracking-tight text-fg">4,213</span>
            <span className="text-[14px] text-fg-muted">req/s</span>
          </div>
          <div className="flex flex-col gap-1.5 text-[13px] text-fg-muted">
            <div className="flex items-center justify-between gap-6">
              <span>Fleet p99</span>
              <span className="mono-num text-fg">87 ms</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>Cross-region · 24h</span>
              <span className="mono-num text-fg">412 GB</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span>Egress cost · 24h</span>
              <span className="mono-num text-fg">$58.20</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FLEET AT A GLANCE — 3 large stats replacing the 7-column strip
   ========================================================================= */

function FleetAtAGlance() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Health"
        title="Most replicas are passing every check"
        sub="Three signals tell you whether the fleet is healthy at this moment."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <BigStat label="Healthy" value="24" unit="of 28" tone="green" sub="Passing health checks · all four regions" />
        <BigStat label="Draining" value="3" unit="instances" tone="amber" sub="Rolling off v2.0.130 cleanly" />
        <BigStat label="Unhealthy" value="1" unit="in bom1" tone="red" sub="3 consecutive HC fails · auto-replace queued" />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  sub,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  sub: string;
  tone: "green" | "amber" | "red" | "muted";
}) {
  const valueCls =
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" :
    tone === "red"   ? "text-red"   :
    "text-fg";
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-5 flex items-baseline gap-2">
        <span className={`mono-num text-[36px] font-semibold leading-none tracking-tight ${valueCls}`}>{value}</span>
        <span className="text-[14px] text-fg-muted">{unit}</span>
      </div>
      <div className="mt-4 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   ROLLOUT
   ========================================================================= */

function RolloutSection() {
  const steps: Array<{ pct: number; ago: string; state: "done" | "current" | "next" }> = [
    { pct: 5,   ago: "12m ago", state: "done" },
    { pct: 25,  ago: "9m ago",  state: "done" },
    { pct: 50,  ago: "6m ago",  state: "done" },
    { pct: 85,  ago: "now",     state: "current" },
    { pct: 100, ago: "~4m",     state: "next" },
  ];
  const regions: Array<{ id: string; pct: number; label: string }> = [
    { id: "iad1", pct: 100, label: "8 of 8 on v2.0.131" },
    { id: "lhr1", pct: 100, label: "8 of 8 on v2.0.131" },
    { id: "bom1", pct: 83,  label: "5 of 6 · 1 needs replacement" },
    { id: "gru1", pct: 50,  label: "3 of 6 · 3 spinning up" },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Rollout"
        title="v2.0.130 to v2.0.131 · 85% complete"
        sub="Step 4 of 6. Holding for one minute, then auto-promote to 100%."
        action={
          <div className="flex flex-wrap gap-2">
            <Link
              to="/v2/rollouts"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              Open rollout
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-surface-2">
              Pause
            </button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">
              Continue
            </button>
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-[12px] font-semibold text-red hover:bg-red/[0.12]">
              Rollback
            </button>
          </div>
        }
      />

      <div className="rounded-2xl border border-line bg-surface px-8 py-7">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[44px] font-semibold leading-none tracking-tight text-fg">85<span className="text-[20px] text-fg-muted">%</span></span>
            <span className="text-[13px] text-fg-muted">24 of 28 on v2.0.131</span>
          </div>
          <span className="font-mono text-[12px] text-fg-muted">ETA <span className="mono-num text-fg">4m</span></span>
        </div>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-cyan" style={{ width: "85%" }} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-4">
            <Eyebrow>By region</Eyebrow>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {regions.map((r) => (
                <div key={r.id} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between font-mono text-[12px]">
                    <span className="text-fg">{r.id}</span>
                    <span className={`mono-num ${r.pct === 100 ? "text-green" : r.pct < 60 ? "text-cyan" : "text-amber"}`}>{r.pct}%</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <div className={`h-full ${r.pct === 100 ? "bg-green" : r.pct < 60 ? "bg-cyan" : "bg-amber"}`} style={{ width: `${r.pct}%` }} />
                  </div>
                  <div className="text-[12px] text-fg-muted">{r.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <Eyebrow>Auto-promote gate</Eyebrow>
            <div className="text-[14px] text-fg">Holding at 85%</div>
            <div className="text-[12px] text-fg-muted">Canary error <span className="mono-num text-green">0.04%</span> · stable <span className="mono-num text-fg">0.05%</span></div>

            <ul className="mt-2 flex flex-col gap-2 text-[12px]">
              {steps.map((s) => {
                const dot =
                  s.state === "done"    ? "bg-green" :
                  s.state === "current" ? "bg-cyan" :
                                          "bg-fg-dim";
                const text =
                  s.state === "done"    ? "text-fg-muted" :
                  s.state === "current" ? "text-fg" :
                                          "text-fg-dim";
                return (
                  <li key={s.pct} className="flex items-center gap-2.5">
                    {s.state === "current" ? (
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                      </span>
                    ) : (
                      <span className={`size-1.5 rounded-full ${dot}`} />
                    )}
                    <span className={`font-mono ${text}`}>{s.pct}%</span>
                    <span className="ml-auto font-mono text-fg-dim">{s.ago}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GLOBE SECTION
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

function GlobeSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Map"
        title="Where the fleet runs right now"
        sub="Each dot is one instance. Arcs animate live cross-region traffic."
        action={
          <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
            <Link to="/v2/regions" className="hover:text-fg">Regions</Link>
            <Link to="/v2/topology" className="hover:text-fg">Topology</Link>
            <Link to="/v2/mesh" className="hover:text-fg">Mesh</Link>
          </div>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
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

            {/* customer-source arcs */}
            <g fill="none" opacity="0.4">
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
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r="44"
                    fill={warn ? "url(#i-hubglow-warn)" : scaling ? "url(#i-hubglow-cyan)" : "url(#i-hubglow)"}
                  />
                  <circle cx={h.x} cy={h.y} r="32" fill="none" stroke={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} strokeWidth="0.7" opacity="0.25" />
                  <circle cx={h.x} cy={h.y} r="16" fill="none" stroke={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} strokeWidth="1" opacity="0.4" />
                  <circle cx={h.x} cy={h.y} r="10" fill={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} fillOpacity="0.18" />
                  <circle cx={h.x} cy={h.y} r="5" fill={warn ? "var(--color-amber)" : scaling ? "var(--color-cyan)" : "var(--color-fg)"} />

                  {(warn || scaling) && (
                    <circle cx={h.x} cy={h.y} r="14" fill="none" stroke={warn ? "var(--color-amber)" : "var(--color-cyan)"} strokeWidth="1.5" opacity="0.55">
                      <animate attributeName="r" from="6" to="26" dur="1.8s" repeatCount="indefinite" />
                      <animate attributeName="opacity" from="0.7" to="0" dur="1.8s" repeatCount="indefinite" />
                    </circle>
                  )}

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
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-7 py-4 font-mono text-[11px] text-fg-muted">
          <Eyebrow>Legend</Eyebrow>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-green" /> healthy</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-amber" /> draining</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-red" /> unhealthy</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-cyan" /> new (≤60s)</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5"><span className="inline-block h-px w-6" style={{ background: "var(--color-cyan)" }} /> normal cross-region</span>
          <span className="inline-flex items-center gap-1.5"><span className="inline-block h-px w-6" style={{ background: "var(--color-amber)" }} /> elevated · failover</span>
          <span className="inline-flex items-center gap-1.5"><span className="inline-block h-px w-6" style={{ background: "var(--color-fg-muted)" }} /> customer → region</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REGIONS
   ========================================================================= */

type Region = {
  id: string;
  city: string;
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
    count: 8,
    pods: ["green","green","green","green","green","green","amber","amber"],
    rps: 1684,
    p99: 84,
    errs: "0.02%",
    cpu: 47,
    mem: 58,
    status: "HEALTHY",
    note: "Primary · all checks pass",
  },
  {
    id: "lhr1",
    city: "EU-West · London",
    count: 8,
    pods: ["green","green","green","green","green","green","green","amber"],
    rps: 1420,
    p99: 92,
    errs: "0.04%",
    cpu: 41,
    mem: 54,
    status: "HEALTHY",
    note: "Secondary · BGP anycast",
  },
  {
    id: "bom1",
    city: "AP-South · Mumbai",
    count: 6,
    pods: ["green","green","green","green","green","red"],
    rps: 612,
    p99: 142,
    errs: "0.18%",
    cpu: 68,
    mem: 72,
    status: "DEGRADED",
    note: "1 unhealthy · failover routing 218 r/s to gru1",
  },
  {
    id: "gru1",
    city: "SA-East · São Paulo",
    count: 6,
    pods: ["green","green","green","new","new","new"],
    rps: 497,
    p99: 88,
    errs: "0.06%",
    cpu: 39,
    mem: 44,
    status: "SCALING",
    note: "Scaling up · 3 new instances absorbing failover",
  },
];

function RegionsSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Regions"
        title="Four regions, 28 instances"
        sub="bom1 is degraded with one bad instance. gru1 is scaling up to absorb its failover."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {REGIONS.map((r) => (
          <RegionCard key={r.id} r={r} />
        ))}
      </div>
    </section>
  );
}

function RegionCard({ r }: { r: Region }) {
  const statusTone =
    r.status === "HEALTHY"       ? "text-green" :
    r.status === "DEGRADED"      ? "text-amber" :
    r.status === "FAILOVER-MODE" ? "text-red"   :
                                   "text-cyan";

  const podColor: Record<"green"|"amber"|"red"|"new", string> = {
    green: "bg-green",
    amber: "bg-amber",
    red:   "bg-red",
    new:   "bg-cyan",
  };

  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[14px] text-fg">{r.id}</span>
            <span className={`font-mono text-[11px] uppercase tracking-[0.18em] ${statusTone}`}>{r.status}</span>
          </div>
          <span className="text-[12px] text-fg-muted">{r.city}</span>
        </div>
        <span className="mono-num text-[28px] font-semibold tracking-tight text-fg">{r.count}</span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-y-5">
        <div>
          <Eyebrow>req/s</Eyebrow>
          <div className="mono-num mt-1.5 text-[18px] text-fg">{r.rps.toLocaleString()}</div>
        </div>
        <div>
          <Eyebrow>p99</Eyebrow>
          <div className={`mono-num mt-1.5 text-[18px] ${r.p99 > 100 ? "text-amber" : "text-fg"}`}>{r.p99}<span className="ml-0.5 text-[13px] text-fg-muted">ms</span></div>
        </div>
        <div>
          <Eyebrow>errors</Eyebrow>
          <div className={`mono-num mt-1.5 text-[18px] ${parseFloat(r.errs) > 0.1 ? "text-amber" : "text-fg"}`}>{r.errs}</div>
        </div>
        <div>
          <Eyebrow>cpu</Eyebrow>
          <div className="mt-2 flex items-center gap-2">
            <span className="block h-1 w-20 overflow-hidden rounded-full bg-surface-2">
              <span className={`block h-full ${r.cpu > 70 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.cpu}%` }} />
            </span>
            <span className="mono-num text-[12px] text-fg-muted">{r.cpu}%</span>
          </div>
        </div>
        <div>
          <Eyebrow>memory</Eyebrow>
          <div className="mt-2 flex items-center gap-2">
            <span className="block h-1 w-20 overflow-hidden rounded-full bg-surface-2">
              <span className={`block h-full ${r.mem > 70 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.mem}%` }} />
            </span>
            <span className="mono-num text-[12px] text-fg-muted">{r.mem}%</span>
          </div>
        </div>
        <div>
          <Eyebrow>pods</Eyebrow>
          <div className="mt-2 flex flex-wrap gap-1">
            {r.pods.map((p, i) => (
              <span
                key={i}
                title={`inst_${r.id}_${(i + 1).toString().padStart(2, "0")}`}
                className={`size-2 rounded-full ${podColor[p]} ${p === "new" ? "animate-pulse" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>

      <p className="mt-6 text-[13px] text-fg-muted">{r.note}</p>

      <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px]">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">Add instance</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">Scale +5</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">Pin traffic</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 text-red hover:bg-red/[0.12]">Drain region</button>
      </div>
    </div>
  );
}

/* =========================================================================
   INSTANCES TABLE
   ========================================================================= */

type InstanceRow = {
  id: string;
  region: "iad1" | "lhr1" | "bom1" | "gru1";
  version: "v2.0.131" | "v2.0.130";
  status: "HEALTHY" | "DRAINING" | "UNHEALTHY" | "NEW";
  uptime: string;
  rps: number;
  p99: number;
  cpu: number;
  selected?: boolean;
};

const INSTANCES: InstanceRow[] = [
  // iad1
  { id: "inst_zk4Kx7nQ", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "12m 14s", rps: 218, p99: 84, cpu: 47, selected: true },
  { id: "inst_yY2vN8mR", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "12m 09s", rps: 211, p99: 81, cpu: 44 },
  { id: "inst_pC9wT2xK", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "12m 04s", rps: 207, p99: 86, cpu: 49 },
  { id: "inst_qH3jM7vF", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "11m 58s", rps: 224, p99: 88, cpu: 51 },
  { id: "inst_aB1nP4dS", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "11m 48s", rps: 198, p99: 79, cpu: 42 },
  { id: "inst_rE6kL9tQ", region: "iad1", version: "v2.0.131", status: "HEALTHY",  uptime: "11m 32s", rps: 215, p99: 83, cpu: 46 },
  { id: "inst_xK8q5pRb", region: "iad1", version: "v2.0.130", status: "DRAINING", uptime: "1h 02m",  rps:  84, p99: 82, cpu: 28 },
  { id: "inst_dV2sM3hP", region: "iad1", version: "v2.0.130", status: "DRAINING", uptime: "1h 01m",  rps:  91, p99: 84, cpu: 31 },
  // lhr1
  { id: "inst_gT4uA8wM", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "10m 22s", rps: 204, p99: 88, cpu: 43 },
  { id: "inst_hN7bF2rL", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "10m 14s", rps: 196, p99: 92, cpu: 41 },
  { id: "inst_oP3cR1xJ", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "10m 04s", rps: 188, p99: 94, cpu: 39 },
  { id: "inst_uS6dG9zW", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "9m 52s",  rps: 192, p99: 90, cpu: 40 },
  { id: "inst_iE2hY7nT", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "9m 41s",  rps: 178, p99: 91, cpu: 38 },
  { id: "inst_jW8mK4qV", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "9m 30s",  rps: 182, p99: 89, cpu: 39 },
  { id: "inst_lZ5fX3sB", region: "lhr1", version: "v2.0.131", status: "HEALTHY",  uptime: "9m 18s",  rps: 198, p99: 95, cpu: 42 },
  { id: "inst_mO9pV1yC", region: "lhr1", version: "v2.0.130", status: "DRAINING", uptime: "58m 14s", rps:  82, p99: 87, cpu: 26 },
  // bom1
  { id: "inst_nU1qZ8tD", region: "bom1", version: "v2.0.131", status: "HEALTHY",   uptime: "8m 32s",  rps: 138, p99: 132, cpu: 64 },
  { id: "inst_kI4xR6eN", region: "bom1", version: "v2.0.131", status: "HEALTHY",   uptime: "8m 21s",  rps: 142, p99: 136, cpu: 67 },
  { id: "inst_bA7cQ2gH", region: "bom1", version: "v2.0.131", status: "HEALTHY",   uptime: "8m 12s",  rps: 128, p99: 138, cpu: 62 },
  { id: "inst_fL3jH9pK", region: "bom1", version: "v2.0.131", status: "HEALTHY",   uptime: "7m 58s",  rps: 134, p99: 141, cpu: 66 },
  { id: "inst_eD5sN1mB", region: "bom1", version: "v2.0.131", status: "HEALTHY",   uptime: "7m 44s",  rps:  70, p99: 144, cpu: 71 },
  { id: "inst_wG2vT4lA", region: "bom1", version: "v2.0.131", status: "UNHEALTHY", uptime: "12m 08s", rps:   0, p99: 312, cpu: 92 },
  // gru1
  { id: "inst_cR8bP6qY", region: "gru1", version: "v2.0.131", status: "HEALTHY", uptime: "11m 02s", rps: 142, p99: 86, cpu: 44 },
  { id: "inst_tF1nW3kE", region: "gru1", version: "v2.0.131", status: "HEALTHY", uptime: "11m 14s", rps: 138, p99: 88, cpu: 41 },
  { id: "inst_sH4kY7uX", region: "gru1", version: "v2.0.131", status: "HEALTHY", uptime: "10m 48s", rps: 132, p99: 91, cpu: 40 },
  { id: "inst_vM6dQ2zB", region: "gru1", version: "v2.0.131", status: "NEW",     uptime: "0m 47s",  rps:  31, p99: 92, cpu: 22 },
  { id: "inst_pY9rS5oG", region: "gru1", version: "v2.0.131", status: "NEW",     uptime: "0m 32s",  rps:  18, p99: 88, cpu: 19 },
  { id: "inst_aL7eU8jW", region: "gru1", version: "v2.0.131", status: "NEW",     uptime: "0m 14s",  rps:   8, p99: 96, cpu: 14 },
];

function statusColor(s: InstanceRow["status"]) {
  return s === "HEALTHY"   ? "text-green" :
         s === "DRAINING"  ? "text-amber" :
         s === "UNHEALTHY" ? "text-red"   :
                             "text-cyan";
}

function statusDot(s: InstanceRow["status"]) {
  return s === "HEALTHY"   ? "bg-green" :
         s === "DRAINING"  ? "bg-amber" :
         s === "UNHEALTHY" ? "bg-red"   :
                             "bg-cyan";
}

function InstancesTableSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Instances"
        title="All 28 instances"
        sub="Sorted by region. Click any row to inspect, see logs, or replace."
        action={
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-canvas">All</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2">Healthy</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2">Draining</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2">Unhealthy</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2">New</button>
          </div>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-[13px]">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="px-7 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">Instance</th>
                <th className="px-5 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">Region</th>
                <th className="px-5 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">Status</th>
                <th className="px-5 py-4 text-right font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">req/s</th>
                <th className="px-5 py-4 text-right font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">p99</th>
                <th className="px-5 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">CPU</th>
                <th className="px-5 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">Uptime</th>
                <th className="px-7 py-4 text-right font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-fg-dim">Actions</th>
              </tr>
            </thead>
            <tbody>
              {INSTANCES.map((r) => (
                <tr
                  key={r.id}
                  className={`border-b border-line/60 last:border-b-0 hover:bg-surface-2 ${r.selected ? "bg-cyan/[0.04]" : ""}`}
                >
                  <td className="px-7 py-4">
                    <div className="flex items-center gap-2.5">
                      {r.selected && <span className="size-1.5 rounded-full bg-cyan" />}
                      <div className="flex flex-col gap-0.5">
                        <span className="font-mono text-fg">{r.id}</span>
                        <span className={`font-mono text-[11px] ${r.version === "v2.0.130" ? "text-amber" : "text-fg-dim"}`}>{r.version}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-mono text-[12px] text-fg-muted">{r.region}</span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${statusColor(r.status)}`}>
                      {r.status === "NEW" ? (
                        <span className="relative flex size-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
                          <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                        </span>
                      ) : (
                        <span className={`size-1.5 rounded-full ${statusDot(r.status)}`} />
                      )}
                      {r.status}
                    </span>
                  </td>
                  <td className="mono-num px-5 py-4 text-right text-fg">{r.rps}</td>
                  <td className={`mono-num px-5 py-4 text-right ${r.p99 > 200 ? "text-red" : r.p99 > 130 ? "text-amber" : "text-fg"}`}>{r.p99}<span className="ml-0.5 text-[11px] text-fg-muted">ms</span></td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className="block h-1 w-16 overflow-hidden rounded-full bg-surface-2">
                        <span className={`block h-full ${r.cpu > 80 ? "bg-red" : r.cpu > 60 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.cpu}%` }} />
                      </span>
                      <span className="mono-num text-[11px] text-fg-muted">{r.cpu}%</span>
                    </div>
                  </td>
                  <td className="mono-num px-5 py-4 text-fg-muted">{r.uptime}</td>
                  <td className="px-7 py-4 text-right">
                    <span className="inline-flex gap-3 font-mono text-[11px]">
                      <Link to="/v2/logs" className="text-fg-muted hover:text-fg">logs</Link>
                      <button className="text-fg-muted hover:text-fg">restart</button>
                      <button className="text-fg-muted hover:text-fg">replace</button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-line px-7 py-4 text-[12px] text-fg-muted">
          <span>Showing 28 of 28 · auto-refresh every 2s</span>
          <span className="font-mono text-fg-dim">selected <span className="text-fg">inst_zk4Kx7nQ</span></span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SELECTED INSTANCE
   ========================================================================= */

function SelectedInstanceSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Selected instance"
        title="inst_zk4Kx7nQ · iad1"
        sub="Pinned for inspection. Healthy, 12 minutes old, doing 218 req/s."
        action={
          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            <Link to="/v2/ssh" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">ssh</Link>
            <Link to="/v2/logs" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">logs</Link>
            <Link to="/v2/traces" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">traces</Link>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">restart</button>
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1.5 text-red hover:bg-red/[0.12]">force replace</button>
          </div>
        }
      />

      {/* Live metrics — 4 sparkline tiles */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {[
          { lbl: "CPU",        v: "47", unit: "%",  path: "M0,28 L20,26 L40,24 L60,22 L80,20 L100,22 L120,18 L140,20 L160,16 L180,18 L200,15", color: "var(--color-fg-muted)" },
          { lbl: "Memory",     v: "58", unit: "%",  path: "M0,22 L20,20 L40,21 L60,18 L80,19 L100,17 L120,16 L140,17 L160,15 L180,14 L200,12", color: "var(--color-fg-muted)" },
          { lbl: "req/s",      v: "218", unit: "",  path: "M0,25 L20,22 L40,20 L60,18 L80,15 L100,17 L120,13 L140,14 L160,11 L180,9 L200,7",   color: "var(--color-cyan)" },
          { lbl: "p99",        v: "84", unit: "ms", path: "M0,18 L20,17 L40,18 L60,16 L80,17 L100,15 L120,16 L140,14 L160,15 L180,13 L200,12",  color: "var(--color-cyan)" },
        ].map((m) => (
          <div key={m.lbl} className="rounded-2xl border border-line bg-surface px-6 py-5">
            <Eyebrow>{m.lbl} · 30m</Eyebrow>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">{m.v}</span>
              {m.unit && <span className="text-[13px] text-fg-muted">{m.unit}</span>}
            </div>
            <svg viewBox="0 0 200 32" className="mt-4 h-8 w-full">
              <path d={m.path} fill="none" stroke={m.color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>

      {/* Traffic flow */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <FlowPanel
          title="Inbound"
          rows={[
            { name: "lb-auth-api-prod", sub: "load-balancer · iad1", rps: 142, lat: 4 },
            { name: "inst_yY2vN8mR",    sub: "peer · iad1 (mesh)",   rps: 28,  lat: 12 },
            { name: "inst_pC9wT2xK",    sub: "peer · iad1 (mesh)",   rps: 24,  lat: 11 },
            { name: "edge · cf-iad",    sub: "external · 198.51.x",  rps: 14,  lat: 22 },
            { name: "inst_gT4uA8wM",    sub: "peer · lhr1 (xreg)",   rps: 8,   lat: 64 },
            { name: "internal-api-7c1", sub: "service · iad1",       rps: 2,   lat: 8 },
          ]}
        />
        <FlowPanel
          title="Outbound"
          rows={[
            { name: "postgres-primary", sub: "iad1 · cluster", rps: 184, lat: 6,   to: "/v2/clusters" },
            { name: "redis-primary",    sub: "iad1 · cache",   rps: 412, lat: 1,   to: "/v2/kv" },
            { name: "internal-api",     sub: "iad1 · service", rps:  78, lat: 12,  to: "/v2/api" },
            { name: "stripe.com",       sub: "external · API", rps:  14, lat: 142, to: "/v2/webhook" },
            { name: "datadog-agent",    sub: "iad1 · sidecar", rps:  64, lat: 2 },
            { name: "ai-gateway",       sub: "iad1 · service", rps:   8, lat: 312, to: "/v2/ai" },
          ]}
        />
        <FlowPanel
          title="Cross-region"
          rows={[
            { name: "→ lhr1", sub: "mesh · peer-to-peer", rps: 18, lat: 64,  bytes: "184 MB / 24h" },
            { name: "→ bom1", sub: "mesh · peer-to-peer", rps: 12, lat: 142, bytes: "98 MB / 24h" },
            { name: "→ gru1", sub: "mesh · peer-to-peer", rps:  8, lat: 88,  bytes: "62 MB / 24h" },
          ]}
        />
      </div>

      {/* Logs preview */}
      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-7 py-4">
          <Eyebrow>Recent logs</Eyebrow>
          <Link to="/v2/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">tail filtered →</Link>
        </div>
        <div className="px-7 py-5 font-mono text-[12px] leading-loose">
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
            <div key={i} className="flex items-baseline gap-3">
              <span className="text-fg-dim">{l.ts}</span>
              <span className={`w-12 ${l.lvl === "warn" ? "text-amber" : l.lvl === "debug" ? "text-fg-dim" : "text-fg-muted"}`}>{l.lvl}</span>
              <span className="text-fg">{l.msg}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Container & resources */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface px-7 py-6">
          <Eyebrow>Resource usage</Eyebrow>
          <div className="mt-5 flex flex-col gap-5">
            {[
              { l: "CPU",     pct: 47, cap: "8 vCPU",    note: "p99 78%"      },
              { l: "Memory",  pct: 58, cap: "32 GB",     note: "18.6 / 32 GB" },
              { l: "Disk IO", pct: 22, cap: "16K iops",  note: "p99 41%"      },
              { l: "Net IO",  pct: 38, cap: "10 Gbps",   note: "3.8 Gbps"     },
            ].map((r) => (
              <div key={r.l} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-fg-muted">{r.l}</span>
                  <span className="mono-num text-fg">{r.note}</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                  <span className={`block h-full ${r.pct > 80 ? "bg-red" : r.pct > 65 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${r.pct}%` }} />
                </div>
                <div className="font-mono text-[11px] text-fg-dim">cap {r.cap}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface px-7 py-6">
          <Eyebrow>Container & host</Eyebrow>
          <dl className="mt-5 grid grid-cols-[110px_1fr] gap-y-3 text-[13px]">
            <dt className="font-mono text-fg-dim">id</dt>
            <dd className="font-mono text-fg">inst_zk4Kx7nQ</dd>
            <dt className="font-mono text-fg-dim">image</dt>
            <dd className="font-mono text-fg">auth-api:v2.0.131</dd>
            <dt className="font-mono text-fg-dim">sha256</dt>
            <dd className="font-mono text-fg">c4f1e8a9b21d…3bd9</dd>
            <dt className="font-mono text-fg-dim">runtime</dt>
            <dd className="font-mono text-fg">Bun 1.1.42 · linux/x64</dd>
            <dt className="font-mono text-fg-dim">host</dt>
            <dd className="font-mono text-fg">m6i.2xlarge · az-1a</dd>
            <dt className="font-mono text-fg-dim">priv ip</dt>
            <dd className="font-mono text-fg">10.4.18.214</dd>
            <dt className="font-mono text-fg-dim">pub ip</dt>
            <dd className="font-mono text-fg">3.142.18.71</dd>
            <dt className="font-mono text-fg-dim">scheduler</dt>
            <dd className="font-mono text-fg">orchestrator-iad-3</dd>
            <dt className="font-mono text-fg-dim">started</dt>
            <dd className="font-mono text-fg">12:30:04 UTC · 12m ago</dd>
          </dl>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 font-mono text-[11px]">
            <Link to="/v2/healthchecks" className="text-fg-muted hover:text-fg">Healthchecks →</Link>
            <span className="text-fg-dim">·</span>
            <Link to="/v2/audit" className="text-fg-muted hover:text-fg">Audit trail →</Link>
          </div>
        </div>
      </div>

      {/* Capture diagnostics + linked deployment */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface px-7 py-6">
          <Eyebrow>Capture diagnostics</Eyebrow>
          <div className="mt-4 grid grid-cols-1 gap-2">
            {[
              { l: "CPU profile",     sub: "30s pprof" },
              { l: "Heap snapshot",   sub: "12.4 MB last" },
              { l: "Goroutine dump",  sub: "n/a · Bun" },
              { l: "Trace · 30s",     sub: "OTel export" },
              { l: "Core dump",       sub: "danger · pause" },
            ].map((d) => (
              <button
                key={d.l}
                className="grid grid-cols-[1fr_auto] items-center gap-3 rounded-md border border-line bg-surface px-4 py-3 text-left hover:border-line-strong hover:bg-surface-2"
              >
                <div>
                  <div className="text-[13px] text-fg">{d.l}</div>
                  <div className="font-mono text-[11px] text-fg-dim">{d.sub}</div>
                </div>
                <span className="text-fg-muted">⤓</span>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface px-7 py-6">
          <Eyebrow>Linked deployment</Eyebrow>
          <div className="mt-5 flex flex-col gap-3 text-[13px]">
            <Link to="/v2/deploy" className="flex items-center gap-2.5 hover:text-fg">
              <span className="size-2 rounded-full bg-green" />
              <span className="font-mono text-fg-muted">auth-api</span>
              <span className="font-mono text-fg">v2.0.131</span>
            </Link>
            <Link to="/v2/build" className="flex items-center gap-2.5 text-fg-muted hover:text-fg">
              <span className="font-mono text-[11px] text-fg-dim">build</span>
              <span className="font-mono">b_8f2c1a · 52s · success</span>
            </Link>
            <Link to="/v2/rollouts" className="flex items-center gap-2.5 text-fg-muted hover:text-fg">
              <span className="font-mono text-[11px] text-fg-dim">rollout</span>
              <span className="font-mono">r_3kx · 85% · ~4m left</span>
            </Link>
            <Link to="/v2/incidents" className="flex items-center gap-2.5 text-fg-muted hover:text-fg">
              <span className="font-mono text-[11px] text-fg-dim">incidents</span>
              <span className="font-mono">none open</span>
            </Link>
          </div>

          <div className="mt-7">
            <Eyebrow>Recent traces</Eyebrow>
            <div className="mt-4 flex flex-col gap-3">
              {[
                { id: "tr_4f8b2c1d", op: "POST /v1/keys.verify",  ms: 4.2,  status: "ok"  as const },
                { id: "tr_9a2e1f7c", op: "POST /v1/keys.verify",  ms: 3.8,  status: "ok"  as const },
                { id: "tr_b71c4e2a", op: "POST /v1/keys",         ms: 12.4, status: "ok"  as const },
                { id: "tr_d3f8a9b1", op: "POST /v1/keys.verify",  ms: 142,  status: "slow" as const },
                { id: "tr_6c2e87f4", op: "GET  /v1/api.list",     ms: 6.1,  status: "ok"  as const },
              ].map((t) => (
                <div key={t.id} className="flex items-center gap-3 font-mono text-[12px]">
                  <span className="text-fg-dim">{t.id}</span>
                  <span className="flex-1 truncate text-fg-muted">{t.op}</span>
                  <span className={`mono-num ${t.status === "slow" ? "text-amber" : "text-fg"}`}>{t.ms}ms</span>
                  <span className={`size-1.5 rounded-full ${t.status === "slow" ? "bg-amber" : "bg-green"}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowPanel({
  title,
  rows,
}: {
  title: string;
  rows: Array<{ name: string; sub: string; rps?: number; lat?: number; bytes?: string; to?: string }>;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <Eyebrow>{title}</Eyebrow>
      <div className="mt-4 flex flex-col">
        {rows.map((r, i) => {
          const inner = (
            <div className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-line/60 py-3 font-mono text-[12px] first:border-t-0 first:pt-0">
              <div className="min-w-0">
                <div className="truncate text-fg">{r.name}</div>
                <div className="truncate text-[11px] text-fg-dim">{r.sub}</div>
              </div>
              <div className="text-right">
                {r.rps !== undefined && <div className="mono-num text-fg">{r.rps} r/s</div>}
                {r.lat !== undefined && <div className={`mono-num text-[11px] ${r.lat > 100 ? "text-amber" : "text-fg-dim"}`}>{r.lat}ms p99</div>}
                {r.bytes && <div className="mono-num text-[11px] text-fg-dim">{r.bytes}</div>}
              </div>
            </div>
          );
          return r.to ? (
            <Link key={i} to={r.to} className="block hover:bg-surface-2/40">{inner}</Link>
          ) : (
            <div key={i}>{inner}</div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-REGION TRAFFIC + LOAD BALANCER
   ========================================================================= */

const MATRIX_REGIONS = ["iad1", "lhr1", "bom1", "gru1"] as const;
const MATRIX: number[][] = [
  [   1684,  184,   62,   42 ],
  [    142, 1420,   88,   31 ],
  [     38,   72,  612,  218 ],
  [     58,   24,   18,  497 ],
];

function CrossRegionSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Traffic"
        title="How traffic moves between regions"
        sub="Rows are origin, columns are destination. The amber cell is bom1 failover routing into gru1."
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <TrafficMatrix />
        <LoadBalancerCard />
      </div>
    </section>
  );
}

function TrafficMatrix() {
  const max = Math.max(...MATRIX.flat());
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <div className="flex items-center justify-between">
        <Eyebrow>4×4 matrix · req/s</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">live</span>
      </div>
      <div className="mt-5 grid grid-cols-[56px_repeat(4,1fr)] gap-1.5">
        <div />
        {MATRIX_REGIONS.map((c) => (
          <div key={c} className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">{c}</div>
        ))}
        {MATRIX_REGIONS.map((row, ri) => (
          <RowGroup key={row} row={row} cells={MATRIX[ri]!} max={max} />
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3 font-mono text-[11px] text-fg-muted">
        <span>scale</span>
        <div className="flex h-2 w-32 overflow-hidden rounded-full">
          {[0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((o, i) => (
            <span key={i} className="block flex-1" style={{ background: `rgba(34, 211, 238, ${o})` }} />
          ))}
        </div>
        <span className="ml-auto">iad1↔lhr1 high · <span className="text-amber">bom1↔gru1 failover</span></span>
      </div>
    </div>
  );
}

function RowGroup({ row, cells, max }: { row: string; cells: number[]; max: number }) {
  return (
    <>
      <div className="flex items-center font-mono text-[10px] uppercase tracking-[0.18em] text-fg-dim">{row}</div>
      {cells.map((v, i) => {
        const pct = v / max;
        const diag = MATRIX_REGIONS[i] === row;
        const failover = (row === "bom1" && MATRIX_REGIONS[i] === "gru1") || (row === "gru1" && MATRIX_REGIONS[i] === "bom1");
        return (
          <div
            key={i}
            className={`relative flex h-14 items-center justify-center rounded-md border ${
              diag ? "border-line text-fg-muted" :
              failover ? "border-amber/40" :
              "border-line"
            }`}
            style={{
              background: diag
                ? "var(--color-surface-2)"
                : failover
                  ? `rgba(251, 191, 36, ${0.08 + pct * 0.4})`
                  : `rgba(34, 211, 238, ${0.05 + pct * 0.5})`,
            }}
          >
            <span className={`mono-num text-[13px] ${diag ? "text-fg-muted" : failover ? "text-amber" : "text-fg"}`}>
              {v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}
            </span>
          </div>
        );
      })}
    </>
  );
}

function LoadBalancerCard() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Eyebrow>Load balancer</Eyebrow>
          <div className="font-mono text-[14px] text-fg">lb-auth-api-prod</div>
          <div className="text-[12px] text-fg-muted">Latency-based · geo bias · spillover at 90%</div>
        </div>
        <Link to="/v2/load-balancers" className="font-mono text-[11px] text-fg-muted hover:text-fg">open →</Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-y-5">
        <div>
          <Eyebrow>decisions/s</Eyebrow>
          <div className="mono-num mt-1.5 text-[20px] text-fg">4,287</div>
          <div className="font-mono text-[11px] text-fg-dim">↑ 12% vs 1h</div>
        </div>
        <div>
          <Eyebrow>origin pool</Eyebrow>
          <div className="mono-num mt-1.5 text-[20px] text-fg">28<span className="ml-1 text-[12px] text-fg-muted">enrolled</span></div>
          <div className="font-mono text-[11px] text-fg-dim">24 healthy · 3 draining · 1 unhealthy</div>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-5">
        <Eyebrow>Geographic bias</Eyebrow>
        <div className="mt-4 flex flex-col gap-2 text-[13px]">
          <div className="flex items-center justify-between"><span className="font-mono text-fg-muted">iad1</span><span className="mono-num text-fg">40%</span></div>
          <div className="flex items-center justify-between"><span className="font-mono text-fg-muted">lhr1</span><span className="mono-num text-fg">34%</span></div>
          <div className="flex items-center justify-between"><span className="font-mono text-fg-muted">bom1</span><span className="mono-num text-fg">14% <span className="text-amber">↓ failover</span></span></div>
          <div className="flex items-center justify-between"><span className="font-mono text-fg-muted">gru1</span><span className="mono-num text-fg">12% <span className="text-cyan">↑ scaling</span></span></div>
        </div>
      </div>

      <div className="mt-5 border-t border-line pt-4 font-mono text-[11px] text-fg-muted">
        Healthcheck · GET /health · 5s · 3 fails out · <Link to="/v2/healthchecks" className="hover:text-fg">probes →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CONTEXT — Service graph + Fleet events
   ========================================================================= */

type EvtTone = "cyan" | "green" | "amber" | "red" | "fg";

const FLEET_EVENTS: Array<{ msg: string; t: string; tone: EvtTone; ago: string; head?: boolean }> = [
  { msg: "inst_aL7eU8jW started in gru1 · health checks pending",                   t: "12:42:00", ago: "14s ago",  tone: "cyan", head: true },
  { msg: "inst_pY9rS5oG passed first health check in gru1",                          t: "12:41:47", ago: "27s ago",  tone: "green" },
  { msg: "inst_xK8q5pR drained in iad1 · v2.0.130 → out",                            t: "12:41:27", ago: "47s ago",  tone: "amber" },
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
  { msg: "Capacity planner: scale-up gru1 by 3 instances · failover absorption",     t: "12:32:14", ago: "10m ago",  tone: "fg"    },
];

function ContextSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Context"
        title="Where this fits and what just happened"
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.2fr]">
        <ServiceGraphMini />
        <FleetEvents />
      </div>
    </section>
  );
}

function ServiceGraphMini() {
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <Eyebrow>Service graph</Eyebrow>
        <Link to="/v2/topology" className="font-mono text-[11px] text-fg-muted hover:text-fg">open full →</Link>
      </div>
      <div className="bg-gradient-to-b from-surface-2/40 to-surface-2/10">
        <svg viewBox="0 0 360 220" className="block w-full">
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

          <g>
            <rect x="142" y="92" width="76" height="36" rx="6" fill="var(--color-surface)" stroke="var(--color-cyan)" strokeWidth="1.5" />
            <text x="180" y="106" textAnchor="middle" className="fill-fg font-mono" fontSize="10" fontWeight="600">auth-api</text>
            <text x="180" y="120" textAnchor="middle" className="fill-cyan font-mono" fontSize="8">v2.0.131 · 28 inst</text>
          </g>

          {[
            { x: 300, y: 40,  l: "postgres", sub: "primary" },
            { x: 300, y: 110, l: "redis",    sub: "cache" },
            { x: 300, y: 180, l: "mail-svc", sub: "downstream" },
          ].map((n) => (
            <g key={n.l}>
              <rect x={n.x - 36} y={n.y - 16} width="72" height="32" rx="4" fill="var(--color-surface)" stroke="var(--color-line-strong)" />
              <text x={n.x} y={n.y - 2} textAnchor="middle" className="fill-fg font-mono" fontSize="9">{n.l}</text>
              <text x={n.x} y={n.y + 9} textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">{n.sub}</text>
            </g>
          ))}

          <text x="60" y="218" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">upstream</text>
          <text x="300" y="218" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="7">downstream</text>
        </svg>
      </div>
      <div className="flex items-center justify-between border-t border-line px-7 py-3 font-mono text-[11px] text-fg-muted">
        <span>3 upstream · 3 downstream · 1 hop to db</span>
        <span className="text-fg-dim">node <span className="text-fg">svc:auth-api</span></span>
      </div>
    </div>
  );
}

function FleetEvents() {
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-7 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <Eyebrow>Fleet events · live tail</Eyebrow>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <Link to="/v2/audit" className="text-fg-muted hover:text-fg">audit →</Link>
          <Link to="/v2/incidents" className="text-fg-muted hover:text-fg">incidents →</Link>
        </div>
      </div>
      <div className="max-h-[460px] overflow-y-auto">
        {FLEET_EVENTS.map((e, i) => (
          <div
            key={i}
            className={`grid grid-cols-[64px_14px_1fr_60px] items-center gap-4 border-t border-line/60 px-7 py-3 font-mono text-[12px] hover:bg-surface-2 first:border-t-0 ${
              e.head ? "bg-cyan/[0.03]" : ""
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
      <div className="flex items-center justify-between border-t border-line px-7 py-3 text-[12px] text-fg-muted">
        <span>Showing last 14 of <span className="text-fg">8,422</span> events · last hour</span>
        <span className="font-mono text-fg-dim">tail follow ON</span>
      </div>
    </div>
  );
}
