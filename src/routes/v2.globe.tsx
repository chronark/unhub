import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/globe")({
  component: GlobePage,
});

function GlobePage() {
  return (
    <div className="mx-auto max-w-[1180px]">
      <Header />
      <Hero />
      <GlobeSection />
      <FlowSection />
      <PatternSection />
      <Footer />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="mb-14 pt-2">
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Live globe</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            Streaming live
          </div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Live globe
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Watch every authenticated request travel from origin to region in real time.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Snapshot
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Embed
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-medium text-canvas">
            Share live link
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO STAT
   ========================================================================= */

function Hero() {
  const spark =
    "M0,40 L30,38 L60,42 L90,38 L120,30 L150,32 L180,28 L210,30 L240,24 L270,28 L300,22 L330,18 L360,22 L390,12 L420,16 L450,8";
  return (
    <section className="mb-14">
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Right now
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-8 py-10">
        <svg viewBox="0 0 450 50" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-32 w-full opacity-30">
          <defs>
            <linearGradient id="sparkfill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.35" />
              <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={spark + " L450,50 L0,50 Z"} fill="url(#sparkfill)" />
          <path d={spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1.2" />
        </svg>

        <div className="relative grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="mono-num text-[72px] font-semibold leading-[0.95] tracking-tighter text-fg">
              4,213
              <span className="ml-3 text-[18px] font-normal text-fg-muted">req/s</span>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-fg-muted">
              <span className="text-green">Up 12% vs the last hour</span>
              <span className="text-fg-dim">·</span>
              <span>Peak today <span className="mono-num text-fg">4,841</span></span>
              <span className="text-fg-dim">·</span>
              <span className="font-mono text-fg-dim">tick #84,219</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 lg:border-l lg:border-line lg:pl-10">
            {[
              { l: "allowed", v: "2,887", pct: "68%", tone: "green" },
              { l: "challenged", v: "894", pct: "21%", tone: "amber" },
              { l: "blocked", v: "432", pct: "10%", tone: "red" },
            ].map((c) => (
              <div key={c.l}>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  {c.l}
                </div>
                <div
                  className={`mono-num mt-2 text-[28px] font-semibold leading-none tracking-tighter ${
                    c.tone === "green" ? "text-green" : c.tone === "amber" ? "text-amber" : "text-red"
                  }`}
                >
                  {c.v}
                </div>
                <div className="mt-1.5 font-mono text-[11px] text-fg-dim">{c.pct}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GLOBE SECTION
   ========================================================================= */

type Hub = { id: string; x: number; y: number; load: "ok" | "warn"; rps: number };
const HUBS: Hub[] = [
  { id: "iad1", x: 200, y: 220, load: "ok", rps: 1212 },
  { id: "lhr1", x: 380, y: 200, load: "ok", rps: 684 },
  { id: "cdg1", x: 405, y: 215, load: "ok", rps: 412 },
  { id: "bom1", x: 540, y: 280, load: "ok", rps: 618 },
  { id: "sin1", x: 615, y: 330, load: "ok", rps: 284 },
  { id: "gru1", x: 270, y: 420, load: "warn", rps: 208 },
];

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

const ARC_DEFS: Array<{ city: number; color: string; opacity: number; speed: string }> = [
  { city: 0, color: "var(--color-fg)", opacity: 0.35, speed: "anim-flow-1" },
  { city: 2, color: "var(--color-fg-muted)", opacity: 0.45, speed: "anim-flow-2" },
  { city: 4, color: "var(--color-cyan)", opacity: 0.7, speed: "anim-flow-1" },
  { city: 5, color: "var(--color-fg-muted)", opacity: 0.35, speed: "anim-flow-3" },
  { city: 7, color: "var(--color-fg)", opacity: 0.35, speed: "anim-flow-2" },
  { city: 8, color: "var(--color-amber)", opacity: 0.6, speed: "anim-flow-2" },
  { city: 10, color: "var(--color-fg)", opacity: 0.45, speed: "anim-flow-1" },
  { city: 11, color: "var(--color-fg-muted)", opacity: 0.35, speed: "anim-flow-3" },
  { city: 13, color: "var(--color-cyan)", opacity: 0.7, speed: "anim-flow-2" },
  { city: 16, color: "var(--color-red)", opacity: 0.7, speed: "anim-flow-1" },
  { city: 17, color: "var(--color-fg)", opacity: 0.35, speed: "anim-flow-3" },
  { city: 19, color: "var(--color-fg-muted)", opacity: 0.35, speed: "anim-flow-2" },
  { city: 20, color: "var(--color-amber)", opacity: 0.6, speed: "anim-flow-1" },
  { city: 21, color: "var(--color-fg-muted)", opacity: 0.35, speed: "anim-flow-3" },
];

function GlobeSection() {
  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Live request map
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            87 active arcs across 6 regions
          </h2>
        </div>

        <div className="hidden gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px] sm:flex">
          {[
            ["1×", false],
            ["4×", true],
            ["16×", false],
            ["pause", false],
          ].map(([l, active]) => (
            <button
              key={l as string}
              className={`rounded px-2.5 py-1 ${
                active ? "bg-cyan/[0.08] text-cyan" : "text-fg-muted hover:text-fg"
              }`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="relative bg-gradient-to-b from-surface-2/40 to-surface-2/10">
          <svg viewBox="0 0 800 600" className="block w-full">
            <defs>
              <pattern id="dotgrid" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="var(--color-fg-dim)" opacity="0.5" />
              </pattern>
              <radialGradient id="hubglow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--color-fg)" stopOpacity="0.45" />
                <stop offset="100%" stopColor="var(--color-fg)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="hubglow-warn" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--color-amber)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--color-amber)" stopOpacity="0" />
              </radialGradient>
            </defs>

            <g stroke="var(--color-line)" fill="none" strokeWidth="0.5" opacity="0.4">
              {[100, 180, 260, 340, 420, 500].map((y) => (
                <line key={y} x1="40" x2="760" y1={y} y2={y} />
              ))}
              {[100, 200, 300, 400, 500, 600, 700].map((x) => (
                <path
                  key={x}
                  d={`M${x},80 Q ${x + (x > 400 ? -50 : 50) * (1 - Math.abs(x - 400) / 400)},300 ${x},520`}
                />
              ))}
            </g>

            <g opacity="0.85">
              <path d="M 110 150 Q 100 250 180 290 L 260 280 Q 280 200 240 140 Q 180 110 110 150 Z" fill="url(#dotgrid)" />
              <path d="M 220 320 Q 210 420 280 460 L 320 450 Q 320 360 290 320 Q 250 295 220 320 Z" fill="url(#dotgrid)" />
              <path d="M 360 160 Q 350 230 430 240 L 470 220 Q 470 165 430 150 Q 380 145 360 160 Z" fill="url(#dotgrid)" />
              <path d="M 410 250 Q 400 360 460 410 L 510 380 Q 510 290 480 250 Q 440 235 410 250 Z" fill="url(#dotgrid)" />
              <path d="M 470 140 Q 460 250 540 290 L 660 280 Q 680 200 640 140 Q 540 110 470 140 Z" fill="url(#dotgrid)" />
              <path d="M 620 380 Q 610 430 680 440 L 720 420 Q 720 380 690 370 Q 640 365 620 380 Z" fill="url(#dotgrid)" />
            </g>

            <g fill="none">
              {ARC_DEFS.map((a, i) => {
                const c = CITIES[a.city]!;
                const h = nearestHub(c);
                return (
                  <path
                    key={i}
                    d={arc(c.x, c.y, h.x, h.y)}
                    stroke={a.color}
                    strokeOpacity={a.opacity}
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeDasharray="4 8"
                    className={a.speed}
                  />
                );
              })}
            </g>

            <g>
              {CITIES.map((c, i) => (
                <g key={i}>
                  <circle cx={c.x} cy={c.y} r="2" fill="var(--color-fg-muted)" opacity="0.8" />
                  <circle cx={c.x} cy={c.y} r="4" fill="var(--color-fg-muted)" opacity="0.15" />
                </g>
              ))}
            </g>

            {HUBS.map((h) => {
              const warn = h.load === "warn";
              return (
                <g key={h.id}>
                  <circle cx={h.x} cy={h.y} r="32" fill={warn ? "url(#hubglow-warn)" : "url(#hubglow)"} />
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r="14"
                    fill="none"
                    stroke={warn ? "var(--color-amber)" : "var(--color-fg)"}
                    strokeWidth="1"
                    opacity="0.4"
                  />
                  <circle
                    cx={h.x}
                    cy={h.y}
                    r="9"
                    fill={warn ? "var(--color-amber)" : "var(--color-fg)"}
                    fillOpacity="0.15"
                  />
                  <circle cx={h.x} cy={h.y} r="4.5" fill={warn ? "var(--color-amber)" : "var(--color-fg)"} />
                  {warn && (
                    <circle cx={h.x} cy={h.y} r="14" fill="none" stroke="var(--color-amber)" strokeWidth="1.5" opacity="0.6">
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
                </g>
              );
            })}

            <g transform="translate(200,220)">
              <circle
                r="40"
                fill="none"
                stroke="var(--color-cyan)"
                strokeWidth="0.7"
                strokeDasharray="2 4"
                opacity="0.4"
                className="animate-spin"
                style={{ transformOrigin: "0 0", animationDuration: "8s" }}
              />
              <line
                x1="0"
                y1="0"
                x2="40"
                y2="0"
                stroke="var(--color-cyan)"
                strokeWidth="1.2"
                opacity="0.55"
                className="animate-spin"
                style={{ transformOrigin: "0 0", animationDuration: "4s" }}
              />
            </g>
          </svg>

          <style>{`
            @keyframes flow {
              from { stroke-dashoffset: 24; }
              to { stroke-dashoffset: 0; }
            }
            .anim-flow-1 { animation: flow 1.2s linear infinite; }
            .anim-flow-2 { animation: flow 1.8s linear infinite; }
            .anim-flow-3 { animation: flow 2.6s linear infinite; }
          `}</style>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-6 py-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-cyan" />
            Newly authenticated
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-amber" />
            Ratelimited
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-red" />
            Blocked
          </span>
          <span className="ml-auto text-fg-dim">
            jitter <span className="text-fg-muted">±2.4ms</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   FLOW SECTION (origins → destinations)
   ========================================================================= */

const ORIGINS = [
  { city: "San Francisco", country: "US", arcs: 14, rps: 412, change: "+8%", dir: "up" as const },
  { city: "New York", country: "US", arcs: 12, rps: 384, change: "+12%", dir: "up" as const },
  { city: "London", country: "UK", arcs: 9, rps: 287, change: "0%", dir: "flat" as const },
  { city: "Berlin", country: "DE", arcs: 8, rps: 218, change: "+4%", dir: "up" as const },
  { city: "Mumbai", country: "IN", arcs: 7, rps: 192, change: "+22%", dir: "up" as const },
  { city: "Tokyo", country: "JP", arcs: 6, rps: 178, change: "-3%", dir: "down" as const },
  { city: "São Paulo", country: "BR", arcs: 5, rps: 124, change: "+9%", dir: "up" as const },
  { city: "Sydney", country: "AU", arcs: 4, rps: 92, change: "0%", dir: "flat" as const },
];

const DESTS = [
  { id: "iad1", city: "Washington", load: 64, p99: 78, instances: 12, warn: false },
  { id: "lhr1", city: "London", load: 48, p99: 84, instances: 8, warn: false },
  { id: "cdg1", city: "Paris", load: 42, p99: 91, instances: 6, warn: false },
  { id: "bom1", city: "Mumbai", load: 71, p99: 102, instances: 9, warn: false },
  { id: "sin1", city: "Singapore", load: 32, p99: 88, instances: 5, warn: false },
  { id: "gru1", city: "São Paulo", load: 88, p99: 142, instances: 4, warn: true },
];

function FlowSection() {
  return (
    <section className="mb-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
      {/* Origins */}
      <div>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Top origins
            </div>
            <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
              Where requests start
            </h2>
          </div>
          <span className="font-mono text-[11px] text-fg-dim">8 of 142</span>
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <table className="w-full">
            <thead>
              <tr className="border-b border-line">
                <th className="px-5 py-3 text-left font-mono text-[11px] font-normal uppercase tracking-wider text-fg-muted">
                  City
                </th>
                <th className="px-5 py-3 text-right font-mono text-[11px] font-normal uppercase tracking-wider text-fg-muted">
                  req/s
                </th>
                <th className="px-5 py-3 text-right font-mono text-[11px] font-normal uppercase tracking-wider text-fg-muted">
                  Trend
                </th>
              </tr>
            </thead>
            <tbody>
              {ORIGINS.map((o, i) => (
                <tr
                  key={i}
                  className="border-b border-line last:border-b-0 hover:bg-surface-2"
                >
                  <td className="px-5 py-4">
                    <div className="text-[14px] text-fg">{o.city}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-fg-dim">
                      {o.country} · {o.arcs} arcs
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="mono-num text-[14px] text-fg">{o.rps}</span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span
                      className={`font-mono text-[12px] ${
                        o.dir === "up"
                          ? "text-green"
                          : o.dir === "down"
                            ? "text-red"
                            : "text-fg-muted"
                      }`}
                    >
                      {o.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Destinations */}
      <div>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Top destinations
            </div>
            <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
              Region hubs by load
            </h2>
          </div>
          <span className="font-mono text-[11px] text-fg-dim">6 regions</span>
        </div>

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          {DESTS.map((d, i) => (
            <div
              key={d.id}
              className={`px-5 py-4 hover:bg-surface-2 ${
                i !== DESTS.length - 1 ? "border-b border-line" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`size-1.5 rounded-full ${d.warn ? "bg-amber" : "bg-green"}`} />
                <span className="font-mono text-[12px] uppercase text-fg">{d.id}</span>
                <span className="text-[13px] text-fg-muted">{d.city}</span>
                <span className="ml-auto font-mono text-[11px] text-fg-dim">
                  {d.instances} instances
                </span>
              </div>
              <div className="mt-3 flex items-center gap-4">
                <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${d.warn ? "bg-amber" : "bg-fg-muted"}`}
                    style={{ width: `${d.load}%` }}
                  />
                </span>
                <span className="mono-num min-w-[44px] text-right font-mono text-[12px] text-fg">
                  {d.load}%
                </span>
                <span className="font-mono text-[11px] text-fg-muted">
                  p99{" "}
                  <span className={`mono-num ${d.warn ? "text-amber" : "text-fg"}`}>
                    {d.p99}ms
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PATTERNS SECTION
   ========================================================================= */

function PatternSection() {
  const patterns = [
    {
      title: "Scrape attempt",
      sub: "cdg cluster · 89 ips",
      tone: "red" as const,
      stat: "412/min",
      desc: "Distributed scrape on /v1/keys, ratelimited at the edge.",
      spark: "M0,18 L20,15 L40,11 L60,7 L80,3",
    },
    {
      title: "Normal user traffic",
      sub: "global · 24h baseline",
      tone: "fg" as const,
      stat: "2.8k/s",
      desc: "Within 92% confidence band, steady.",
      spark: "M0,16 L20,15 L40,17 L60,15 L80,16",
    },
    {
      title: "AI inference",
      sub: "fireworks-ai · iad+sin",
      tone: "purple" as const,
      stat: "618/s",
      desc: "Bursty pattern with long tail latency. 2 instances added.",
      spark: "M0,14 L20,16 L40,8 L60,18 L80,12",
    },
    {
      title: "Webhook outbound",
      sub: "billing+mail · 14 dests",
      tone: "amber" as const,
      stat: "187/s",
      desc: "12 retries inflight. stripe.com latency 312ms.",
      spark: "M0,16 L20,14 L40,17 L60,12 L80,10",
    },
  ];

  const toneColor = (t: string) =>
    t === "red"
      ? "var(--color-red)"
      : t === "amber"
        ? "var(--color-amber)"
        : t === "purple"
          ? "var(--color-purple)"
          : "var(--color-fg-muted)";

  const toneText = (t: string) =>
    t === "red"
      ? "text-red"
      : t === "amber"
        ? "text-amber"
        : t === "purple"
          ? "text-purple"
          : "text-fg";

  const toneBg = (t: string) =>
    t === "red"
      ? "bg-red"
      : t === "amber"
        ? "bg-amber"
        : t === "purple"
          ? "bg-purple"
          : "bg-fg-muted";

  return (
    <section className="mb-14">
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Hot patterns
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            Auto-clustered behaviors, last 5 minutes
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">4 active</span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {patterns.map((p) => (
          <div
            key={p.title}
            className="rounded-xl border border-line bg-surface px-6 py-5 hover:bg-surface-2"
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-1.5 size-1.5 rounded-full ${toneBg(p.tone)} ${
                  p.tone !== "fg" ? "animate-pulse" : ""
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <div className="text-[15px] font-medium text-fg">{p.title}</div>
                  <div className={`mono-num font-mono text-[14px] font-semibold ${toneText(p.tone)}`}>
                    {p.stat}
                  </div>
                </div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">{p.sub}</div>
                <div className="mt-3 text-[13px] leading-relaxed text-fg-muted">{p.desc}</div>
                <svg className="mt-4 h-6 w-full" viewBox="0 0 80 22" preserveAspectRatio="none">
                  <path d={p.spark} fill="none" stroke={toneColor(p.tone)} strokeWidth="1.4" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <footer className="mb-6 border-t border-line pt-6">
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-fg-muted">
        <span className="text-fg-dim">
          Last update <span className="text-fg-muted">just now</span> · LAT-LNG · Mercator · 12:00 UTC
        </span>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1.5 hover:text-fg">
            <input type="checkbox" className="size-3 rounded border-line-strong" />
            High quality (WebGL)
          </label>
          <Link to="/v2/deploy" className="hover:text-fg">
            Deploy region
          </Link>
        </div>
      </div>
    </footer>
  );
}
