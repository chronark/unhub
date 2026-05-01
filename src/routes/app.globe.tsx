import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/globe")({
  component: GlobePage,
});

function GlobePage() {
  return (
    <>
      <Header />
      <Toolbar />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr_260px]">
        <TopOrigins />
        <Centerpiece />
        <TopDestinations />
      </div>
      <CounterStrip />
      <HotPatterns />
      <BottomBar />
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
          <span className="text-fg">Live globe</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-green" />
          </span>
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Live globe</h1>
          <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">
            streaming
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Visualize requests in flight worldwide</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">4,213 req/s</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">87 active arcs</span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-fg-dim">tick #84,219</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Snapshot PNG
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Embed view
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas">
          Share live link
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   TOOLBAR
   ========================================================================= */

function Toolbar() {
  return (
    <section className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
      {/* speed */}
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

      {/* services filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">service</span>
        {[
          ["all", true],
          ["auth-api", false],
          ["billing", false],
          ["mail", false],
          ["webhooks", false],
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

      {/* regions */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">regions</span>
        {["iad1", "lhr1", "cdg1", "bom1", "sin1", "gru1"].map((r) => (
          <button
            key={r}
            className="inline-flex items-center gap-1 rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:bg-surface-2"
          >
            <span className="size-1 rounded-full bg-green" />
            {r}
          </button>
        ))}
      </div>

      <span className="h-6 w-px bg-line" />

      <label className="flex items-center gap-1.5 font-mono text-[10px] text-fg-muted hover:text-fg">
        <input type="checkbox" className="size-3 rounded border-line-strong" />
        only blocks
      </label>
      <label className="flex items-center gap-1.5 font-mono text-[10px] text-fg-muted hover:text-fg">
        <input type="checkbox" defaultChecked className="size-3 rounded border-line-strong" />
        show consumers
      </label>
      <label className="flex items-center gap-1.5 font-mono text-[10px] text-fg-muted hover:text-fg">
        <input type="checkbox" defaultChecked className="size-3 rounded border-line-strong" />
        ratelimit arcs
      </label>

      <span className="ml-auto font-mono text-[10px] text-fg-dim">last update <span className="text-fg-muted">just now</span></span>
    </section>
  );
}

/* =========================================================================
   THE GLOBE
   ========================================================================= */

// region hubs (lon/lat-ish in viewBox 0..800 x 0..600)
type Hub = { id: string; x: number; y: number; load: "ok" | "warn"; rps: number };
const HUBS: Hub[] = [
  { id: "iad1", x: 200, y: 220, load: "ok", rps: 1212 },
  { id: "lhr1", x: 380, y: 200, load: "ok", rps: 684 },
  { id: "cdg1", x: 405, y: 215, load: "ok", rps: 412 },
  { id: "bom1", x: 540, y: 280, load: "ok", rps: 618 },
  { id: "sin1", x: 615, y: 330, load: "ok", rps: 284 },
  { id: "gru1", x: 270, y: 420, load: "warn", rps: 208 },
];

// customer markers (24 cities)
type City = { x: number; y: number; name: string };
const CITIES: City[] = [
  { x: 145, y: 200, name: "san francisco" },
  { x: 160, y: 180, name: "seattle" },
  { x: 245, y: 215, name: "new york" },
  { x: 230, y: 195, name: "boston" },
  { x: 195, y: 260, name: "austin" },
  { x: 120, y: 270, name: "los angeles" },
  { x: 235, y: 245, name: "atlanta" },
  { x: 220, y: 380, name: "buenos aires" },
  { x: 295, y: 410, name: "rio" },
  { x: 360, y: 195, name: "dublin" },
  { x: 410, y: 180, name: "amsterdam" },
  { x: 425, y: 195, name: "berlin" },
  { x: 395, y: 235, name: "barcelona" },
  { x: 445, y: 220, name: "rome" },
  { x: 460, y: 250, name: "athens" },
  { x: 475, y: 200, name: "warsaw" },
  { x: 500, y: 240, name: "tehran" },
  { x: 540, y: 290, name: "mumbai" },
  { x: 575, y: 320, name: "bangkok" },
  { x: 595, y: 305, name: "hong kong" },
  { x: 615, y: 280, name: "tokyo" },
  { x: 670, y: 410, name: "sydney" },
  { x: 540, y: 240, name: "dubai" },
  { x: 460, y: 280, name: "cairo" },
];

function arc(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 - Math.abs(x2 - x1) * 0.3 - 12;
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

// 14 active arcs with colors
const ARC_DEFS: Array<{ city: number; color: string; opacity: number; dash?: string; speed: string }> = [
  { city: 0, color: "var(--color-fg)", opacity: 0.4, speed: "anim-flow-1" },
  { city: 2, color: "var(--color-fg-muted)", opacity: 0.5, speed: "anim-flow-2" },
  { city: 4, color: "var(--color-cyan)", opacity: 0.7, speed: "anim-flow-1" },
  { city: 5, color: "var(--color-fg-muted)", opacity: 0.4, speed: "anim-flow-3" },
  { city: 7, color: "var(--color-fg)", opacity: 0.4, speed: "anim-flow-2" },
  { city: 8, color: "var(--color-amber)", opacity: 0.6, speed: "anim-flow-2" },
  { city: 10, color: "var(--color-fg)", opacity: 0.5, speed: "anim-flow-1" },
  { city: 11, color: "var(--color-fg-muted)", opacity: 0.4, speed: "anim-flow-3" },
  { city: 13, color: "var(--color-cyan)", opacity: 0.7, speed: "anim-flow-2" },
  { city: 16, color: "var(--color-red)", opacity: 0.7, speed: "anim-flow-1" },
  { city: 17, color: "var(--color-fg)", opacity: 0.4, speed: "anim-flow-3" },
  { city: 19, color: "var(--color-fg-muted)", opacity: 0.4, speed: "anim-flow-2" },
  { city: 20, color: "var(--color-amber)", opacity: 0.6, speed: "anim-flow-1" },
  { city: 21, color: "var(--color-fg-muted)", opacity: 0.4, speed: "anim-flow-3" },
];

function Centerpiece() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h3 className="text-[13px] font-medium">Live request map</h3>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-cyan animate-pulse" />newly auth</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-amber" />ratelimited</span>
          <span><span className="mr-1 inline-block size-1.5 rounded-full bg-red" />blocked</span>
        </div>
      </div>

      <div className="relative bg-gradient-to-b from-surface-2/40 to-surface-2/10">
        {/* SVG GLOBE */}
        <svg viewBox="0 0 800 600" className="block w-full">
          <defs>
            {/* land mass dot grid */}
            <pattern id="dotgrid" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="var(--color-fg-dim)" opacity="0.55" />
            </pattern>
            <radialGradient id="hubglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.5" />
              <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="hubglow-warn" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--color-amber)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="var(--color-amber)" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* lat/lng grid lines (atmosphere feel) */}
          <g stroke="var(--color-line)" fill="none" strokeWidth="0.5" opacity="0.5">
            {[100, 180, 260, 340, 420, 500].map((y) => (
              <line key={y} x1="40" x2="760" y1={y} y2={y} />
            ))}
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <path key={x} d={`M${x},80 Q ${x + (x > 400 ? -50 : 50) * (1 - Math.abs(x - 400) / 400)},300 ${x},520`} />
            ))}
          </g>

          {/* approximate land masses as rounded blobs filled with dots */}
          <g opacity="0.85">
            {/* north america */}
            <path d="M 110 150 Q 100 250 180 290 L 260 280 Q 280 200 240 140 Q 180 110 110 150 Z" fill="url(#dotgrid)" />
            {/* south america */}
            <path d="M 220 320 Q 210 420 280 460 L 320 450 Q 320 360 290 320 Q 250 295 220 320 Z" fill="url(#dotgrid)" />
            {/* europe */}
            <path d="M 360 160 Q 350 230 430 240 L 470 220 Q 470 165 430 150 Q 380 145 360 160 Z" fill="url(#dotgrid)" />
            {/* africa */}
            <path d="M 410 250 Q 400 360 460 410 L 510 380 Q 510 290 480 250 Q 440 235 410 250 Z" fill="url(#dotgrid)" />
            {/* asia */}
            <path d="M 470 140 Q 460 250 540 290 L 660 280 Q 680 200 640 140 Q 540 110 470 140 Z" fill="url(#dotgrid)" />
            {/* australia */}
            <path d="M 620 380 Q 610 430 680 440 L 720 420 Q 720 380 690 370 Q 640 365 620 380 Z" fill="url(#dotgrid)" />
          </g>

          {/* arcs (request flows) — render under markers */}
          <g fill="none">
            {ARC_DEFS.map((a, i) => {
              const c = CITIES[a.city]!;
              const h = nearestHub(c);
              return (
                <g key={i}>
                  <path
                    d={arc(c.x, c.y, h.x, h.y)}
                    stroke={a.color}
                    strokeOpacity={a.opacity}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeDasharray="4 8"
                    className={a.speed}
                  />
                </g>
              );
            })}
          </g>

          {/* customer city markers */}
          <g>
            {CITIES.map((c, i) => (
              <g key={i}>
                <circle cx={c.x} cy={c.y} r="2" fill="var(--color-fg-muted)" opacity="0.85" />
                <circle cx={c.x} cy={c.y} r="4" fill="var(--color-fg-muted)" opacity="0.18" />
              </g>
            ))}
          </g>

          {/* region hubs — bigger, glowing */}
          {HUBS.map((h) => {
            const warn = h.load === "warn";
            return (
              <g key={h.id}>
                {/* outer glow */}
                <circle cx={h.x} cy={h.y} r="32" fill={warn ? "url(#hubglow-warn)" : "url(#hubglow)"} />
                {/* outer ring */}
                <circle
                  cx={h.x}
                  cy={h.y}
                  r="14"
                  fill="none"
                  stroke={warn ? "var(--color-amber)" : "var(--color-fg)"}
                  strokeWidth="1"
                  opacity="0.4"
                />
                {/* mid ring */}
                <circle
                  cx={h.x}
                  cy={h.y}
                  r="9"
                  fill={warn ? "var(--color-amber)" : "var(--color-fg)"}
                  fillOpacity="0.15"
                />
                {/* core */}
                <circle cx={h.x} cy={h.y} r="4.5" fill={warn ? "var(--color-amber)" : "var(--color-fg)"} />
                {warn && (
                  <circle cx={h.x} cy={h.y} r="14" fill="none" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6" className="anim-pulse-ring">
                    <animate attributeName="r" from="6" to="22" dur="1.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.7" to="0" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                )}
                <text
                  x={h.x}
                  y={h.y - 22}
                  textAnchor="middle"
                  className="fill-fg-muted font-mono"
                  fontSize="9"
                  letterSpacing="0.08em"
                >
                  {h.id.toUpperCase()}
                </text>
                <text
                  x={h.x}
                  y={h.y + 30}
                  textAnchor="middle"
                  className="fill-fg-dim font-mono"
                  fontSize="8"
                >
                  {h.rps} req/s
                </text>
              </g>
            );
          })}

          {/* SCAN compass at iad1 */}
          <g transform="translate(200,220)">
            <circle r="40" fill="none" stroke="var(--color-cyan)" strokeWidth="0.7" strokeDasharray="2 4" opacity="0.4" className="animate-spin" style={{ transformOrigin: "0 0", animationDuration: "8s" }} />
            <line x1="0" y1="0" x2="40" y2="0" stroke="var(--color-cyan)" strokeWidth="1.2" opacity="0.55" className="animate-spin" style={{ transformOrigin: "0 0", animationDuration: "4s" }} />
          </g>

          {/* coordinate watermark */}
          <text x="780" y="590" textAnchor="end" className="fill-fg-dim font-mono" fontSize="8">
            LAT-LNG · MERCATOR · 12:00 UTC
          </text>
        </svg>

        {/* CSS animations for arcs */}
        <style>{`
          @keyframes flow {
            from { stroke-dashoffset: 24; }
            to { stroke-dashoffset: 0; }
          }
          .anim-flow-1 { animation: flow 1.2s linear infinite; }
          .anim-flow-2 { animation: flow 1.8s linear infinite; }
          .anim-flow-3 { animation: flow 2.6s linear infinite; }
        `}</style>

        {/* corner overlays */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>tick <span className="text-fg-muted mono-num">#84,219</span></span>
          <span>jitter <span className="text-fg-muted">±2.4ms</span></span>
        </div>
        <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1.5 rounded-md border border-green/30 bg-green/[0.06] px-2 py-1 font-mono text-[10px] text-green">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
            <span className="relative inline-flex size-1.5 rounded-full bg-green" />
          </span>
          LIVE
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   COUNTER STRIP
   ========================================================================= */

function CounterStrip() {
  const spark = "M0,40 L30,38 L60,42 L90,38 L120,30 L150,32 L180,28 L210,30 L240,24 L270,28 L300,22 L330,18 L360,22 L390,12 L420,16 L450,8";
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* huge number with sparkline backdrop */}
        <div className="relative overflow-hidden border-b border-line px-6 py-5 lg:border-b-0 lg:border-r">
          <svg viewBox="0 0 450 50" className="absolute inset-x-0 bottom-0 h-full w-full opacity-30">
            <defs>
              <linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={spark + " L450,50 L0,50 Z"} fill="url(#sparkfill)" />
            <path d={spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1.5" />
          </svg>
          <div className="relative">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">total throughput</div>
            <div className="mono-num mt-2 text-[64px] font-semibold leading-none tracking-tighter text-fg">
              4,213
            </div>
            <div className="mt-1 flex items-center gap-2 font-mono text-[12px] text-fg-muted">
              <span>req/s</span>
              <span className="text-fg-dim">·</span>
              <span className="text-green">↑ 12% vs 1h</span>
              <span className="text-fg-dim">·</span>
              <span>peak today <span className="text-fg mono-num">4,841</span></span>
            </div>
          </div>
        </div>

        {[
          { l: "allowed", v: "2,887", pct: "68.5%", tone: "green", desc: "passed all checks" },
          { l: "challenged", v: "894", pct: "21.2%", tone: "amber", desc: "BotID interstitial" },
          { l: "blocked", v: "432", pct: "10.3%", tone: "red", desc: "firewall + policy" },
        ].map((c) => (
          <div key={c.l} className="flex flex-col justify-center border-b border-line px-5 py-5 lg:border-b-0 lg:border-r last:lg:border-r-0">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${
                    c.tone === "green" ? "bg-green" : c.tone === "amber" ? "bg-amber" : "bg-red"
                  }`}
                />
                <span
                  className={`relative inline-flex size-2 rounded-full ${
                    c.tone === "green" ? "bg-green" : c.tone === "amber" ? "bg-amber" : "bg-red"
                  }`}
                />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.l}</span>
            </div>
            <div
              className={`mono-num mt-1 text-[28px] font-semibold leading-none tracking-tighter ${
                c.tone === "green" ? "text-green" : c.tone === "amber" ? "text-amber" : "text-red"
              }`}
            >
              {c.v}
              <span className="ml-2 text-[12px] font-normal text-fg-muted tracking-tight">{c.pct}</span>
            </div>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">{c.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TOP ORIGINS (LEFT)
   ========================================================================= */

const ORIGINS = [
  { flag: "🇺🇸", city: "San Francisco", arcs: 14, rps: 412, dir: "up" as const, change: "+8%" },
  { flag: "🇺🇸", city: "New York", arcs: 12, rps: 384, dir: "up" as const, change: "+12%" },
  { flag: "🇬🇧", city: "London", arcs: 9, rps: 287, dir: "flat" as const, change: "0%" },
  { flag: "🇩🇪", city: "Berlin", arcs: 8, rps: 218, dir: "up" as const, change: "+4%" },
  { flag: "🇮🇳", city: "Mumbai", arcs: 7, rps: 192, dir: "up" as const, change: "+22%" },
  { flag: "🇯🇵", city: "Tokyo", arcs: 6, rps: 178, dir: "down" as const, change: "−3%" },
  { flag: "🇧🇷", city: "São Paulo", arcs: 5, rps: 124, dir: "up" as const, change: "+9%" },
  { flag: "🇦🇺", city: "Sydney", arcs: 4, rps: 92, dir: "flat" as const, change: "0%" },
];

function TopOrigins() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Top origins</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">where requests start</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">8 / 142</span>
      </div>
      {ORIGINS.map((o, i) => (
        <div key={i} className="grid grid-cols-[20px_1fr_40px] items-center gap-2 border-t border-line px-4 py-2.5 hover:bg-surface-2">
          <span className="text-base">{o.flag}</span>
          <div className="min-w-0">
            <div className="truncate text-[12px] text-fg">{o.city}</div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
              <span>{o.arcs} arcs</span>
              <span className="text-fg-dim">·</span>
              <span className="mono-num text-fg">{o.rps}</span>
              <span>r/s</span>
            </div>
          </div>
          <span
            className={`font-mono text-right text-[10px] ${
              o.dir === "up" ? "text-green" : o.dir === "down" ? "text-red" : "text-fg-muted"
            }`}
          >
            {o.dir === "up" ? "↑" : o.dir === "down" ? "↓" : "→"} {o.change}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   TOP DESTINATIONS (RIGHT)
   ========================================================================= */

function TopDestinations() {
  const dests = [
    { id: "iad1", city: "Washington", load: 64, p99: 78, instances: 12, warn: false },
    { id: "lhr1", city: "London", load: 48, p99: 84, instances: 8, warn: false },
    { id: "cdg1", city: "Paris", load: 42, p99: 91, instances: 6, warn: false },
    { id: "bom1", city: "Mumbai", load: 71, p99: 102, instances: 9, warn: false },
    { id: "sin1", city: "Singapore", load: 32, p99: 88, instances: 5, warn: false },
    { id: "gru1", city: "São Paulo", load: 88, p99: 142, instances: 4, warn: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Top destinations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">region hubs · current load</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">6 regions</span>
      </div>
      {dests.map((d) => (
        <div key={d.id} className="border-t border-line px-4 py-2.5 hover:bg-surface-2">
          <div className="flex items-center gap-2">
            <span className={`size-1.5 rounded-full ${d.warn ? "bg-amber" : "bg-green"}`} />
            <span className="font-mono text-[11px] uppercase text-fg">{d.id}</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim">{d.instances} inst</span>
          </div>
          <div className="mt-1 text-[10px] text-fg-muted">{d.city}</div>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${d.warn ? "bg-amber" : "bg-fg-muted"}`}
                style={{ width: `${d.load}%` }}
              />
            </span>
            <span className="mono-num font-mono text-[10px] text-fg">{d.load}%</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
            <span>p99 <span className={`mono-num ${d.warn ? "text-amber" : "text-fg"}`}>{d.p99}ms</span></span>
            <Link to="/app/deploy" className="text-fg-muted hover:text-fg">deploy →</Link>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   HOT PATTERNS
   ========================================================================= */

function HotPatterns() {
  const patterns = [
    {
      title: "scrape attempt",
      sub: "cdg cluster · 89 ips",
      tone: "red" as const,
      stat: "412/min",
      desc: "Distributed scrape on /v1/keys · ratelimited at edge",
      spark: "M0,18 L20,15 L40,11 L60,7 L80,3",
    },
    {
      title: "normal user traffic",
      sub: "global · 24h baseline",
      tone: "fg" as const,
      stat: "2.8k/s",
      desc: "Within 92% confidence band · steady",
      spark: "M0,16 L20,15 L40,17 L60,15 L80,16",
    },
    {
      title: "ai inference",
      sub: "fireworks-ai · iad+sin",
      tone: "cyan" as const,
      stat: "618 req/s",
      desc: "Bursty pattern · long tail latency · 2 instances added",
      spark: "M0,14 L20,16 L40,8 L60,18 L80,12",
    },
    {
      title: "webhook outbound",
      sub: "billing+mail · 14 dests",
      tone: "amber" as const,
      stat: "187/s",
      desc: "12 retries inflight · stripe.com latency 312ms",
      spark: "M0,16 L20,14 L40,17 L60,12 L80,10",
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Hot patterns</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-clustered request behaviors · last 5 min</div>
        </div>
        <span className="font-mono text-[10px] text-fg-dim">4 active</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {patterns.map((p) => (
          <div key={p.title} className="bg-surface px-4 py-4 hover:bg-surface-2">
            <div className="flex items-start gap-2">
              <span
                className={`mt-1 size-1.5 rounded-full ${
                  p.tone === "red" ? "bg-red" : p.tone === "amber" ? "bg-amber" : p.tone === "cyan" ? "bg-cyan" : "bg-fg-muted"
                } ${p.tone !== "fg" ? "animate-pulse" : ""}`}
              />
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-medium text-fg">{p.title}</div>
                <div className="font-mono text-[10px] text-fg-dim">{p.sub}</div>
              </div>
              <span
                className={`font-mono text-[11px] font-semibold ${
                  p.tone === "red" ? "text-red" : p.tone === "amber" ? "text-amber" : p.tone === "cyan" ? "text-cyan" : "text-fg"
                }`}
              >
                {p.stat}
              </span>
            </div>
            <div className="mt-2 text-[11px] text-fg-muted">{p.desc}</div>
            <svg className="mt-2 h-6 w-full" viewBox="0 0 80 22">
              <path
                d={p.spark}
                fill="none"
                stroke={
                  p.tone === "red"
                    ? "var(--color-red)"
                    : p.tone === "amber"
                    ? "var(--color-amber)"
                    : p.tone === "cyan"
                    ? "var(--color-cyan)"
                    : "var(--color-fg-muted)"
                }
                strokeWidth="1.4"
              />
            </svg>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BOTTOM
   ========================================================================= */

function BottomBar() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">arc legend</div>
        {[
          { c: "var(--color-fg)", l: "normal traffic" },
          { c: "var(--color-cyan)", l: "newly authenticated" },
          { c: "var(--color-amber)", l: "ratelimited" },
          { c: "var(--color-red)", l: "blocked" },
        ].map((l) => (
          <span key={l.l} className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
            <span className="inline-block h-px w-6" style={{ background: l.c }} />
            {l.l}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <label className="flex items-center gap-1.5 hover:text-fg">
            <input type="checkbox" className="size-3 rounded border-line-strong" /> render high quality (WebGL)
          </label>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:bg-surface-2 hover:text-fg">
            Embed this view
          </button>
        </span>
      </div>
    </section>
  );
}
