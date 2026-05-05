import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/topology")({
  component: TopologyPage,
});

function TopologyPage() {
  return (
    <div className="space-y-16 pb-20">
      <Header />
      <HeroStats />
      <GraphSection />
      <SelectedNodeSection />
      <CriticalPathsSection />
      <CycleSection />
      <FooterSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="pt-4">
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Topology</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-3">
            <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">Topology</h1>
            <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">live</span>
          </div>
          <p className="text-[17px] leading-relaxed text-fg-muted">
            How traffic actually moves through your services right now — 47 nodes, 142 edges, refreshed two seconds ago.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Refresh</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Export DOT</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Snapshot</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO STATS
   ========================================================================= */

function HeroStats() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Healthy edges</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-fg">127<span className="text-fg-dim">/142</span></div>
          <div className="mt-3 text-[14px] text-fg-muted">15 degraded, 1 failing across 12 services.</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Hot path p99</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-fg">18<span className="text-[20px] text-fg-dim">ms</span></div>
          <div className="mt-3 text-[14px] text-fg-muted">Key verify, 412k requests per minute.</div>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Cycles detected</div>
          <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight text-amber">1</div>
          <div className="mt-3 text-[14px] text-fg-muted">billing-worker and webhook-dispatcher loop.</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GRAPH SECTION
   ========================================================================= */

function GraphSection() {
  return (
    <section>
      <SectionHead eyebrow="Service graph" title="Live dependency map" sub="Drag to pan, scroll to zoom, click any node for details." />
      <FilterBar />
      <Graph />
    </section>
  );
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">{eyebrow}</div>
      <h2 className="mt-2 text-[24px] font-semibold tracking-tight text-fg">{title}</h2>
      {sub && <p className="mt-2 text-[15px] text-fg-muted">{sub}</p>}
    </div>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const types: Array<[string, number, boolean]> = [
    ["services", 8, true],
    ["DBs", 4, true],
    ["KVs", 3, true],
    ["webhooks", 2, true],
    ["drains", 3, true],
    ["integrations", 5, true],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3 text-[13px]">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">type</span>
        <div className="flex gap-1 rounded-md border border-line bg-surface p-[3px]">
          {types.map(([l, n, on]) => (
            <button key={l} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">health</span>
        <div className="flex gap-1 rounded-md border border-line bg-surface p-[3px]">
          {[["all", true], ["degraded", false], ["failing", false]].map(([l, on]) => (
            <button key={l as string} className={`rounded px-2.5 py-1 text-[12px] ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l as string}
            </button>
          ))}
        </div>
      </div>
      <div className="flex max-w-[280px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        <input placeholder="search node" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
        <kbd className="rounded border border-line-strong px-1 font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <span className="ml-auto font-mono text-[11px] text-fg-dim">layout: hierarchical · LR</span>
    </div>
  );
}

/* =========================================================================
   GRAPH (SVG)
   ========================================================================= */

type NodeKind = "edge" | "service" | "db" | "kv" | "webhook" | "integration" | "drain";
type Health = "ok" | "degraded" | "failing";
type Node = {
  id: string;
  name: string;
  type: NodeKind;
  typeLabel: string;
  x: number;
  y: number;
  initial: string;
  color: string;
  health?: Health;
  hovered?: boolean;
};

const NODE_W = 152;
const NODE_H = 38;

const NODES: Node[] = [
  // edge
  { id: "internet", name: "Internet", type: "integration", typeLabel: "external", x: 18, y: 244, initial: "I", color: "#52525b" },
  { id: "gateway", name: "Gateway", type: "edge", typeLabel: "edge · global", x: 200, y: 244, initial: "G", color: "var(--color-cyan)" },
  // services
  { id: "auth-api", name: "auth-api", type: "service", typeLabel: "api · v1.42.3", x: 410, y: 90, initial: "A", color: "var(--color-blue)", hovered: true },
  { id: "billing-worker", name: "billing-worker", type: "service", typeLabel: "worker · v0.14.1", x: 410, y: 200, initial: "B", color: "var(--color-blue)" },
  { id: "mail-service", name: "mail-service", type: "service", typeLabel: "api · v2.1.0", x: 410, y: 310, initial: "M", color: "var(--color-amber)", health: "degraded" },
  { id: "webhook-dispatcher", name: "webhook-dispatcher", type: "service", typeLabel: "worker · v1.8.4", x: 410, y: 420, initial: "W", color: "var(--color-blue)" },
  // databases
  { id: "prod-postgres-iad", name: "prod-postgres-iad", type: "db", typeLabel: "postgres 16", x: 660, y: 30, initial: "P", color: "var(--color-purple)" },
  { id: "clickhouse-events", name: "clickhouse-events", type: "db", typeLabel: "clickhouse 24", x: 660, y: 100, initial: "C", color: "var(--color-purple)" },
  { id: "billing-postgres", name: "billing-postgres", type: "db", typeLabel: "postgres 16", x: 660, y: 175, initial: "P", color: "var(--color-purple)" },
  { id: "audit-clickhouse", name: "audit-clickhouse", type: "db", typeLabel: "clickhouse 24", x: 880, y: 320, initial: "C", color: "var(--color-purple)" },
  // KVs
  { id: "kv-sessions", name: "kv-sessions", type: "kv", typeLabel: "edge kv", x: 660, y: 240, initial: "K", color: "var(--color-green)" },
  { id: "kv-ratelimits", name: "kv-ratelimits", type: "kv", typeLabel: "edge kv", x: 660, y: 305, initial: "K", color: "var(--color-green)" },
  { id: "kv-flags", name: "kv-flags", type: "kv", typeLabel: "edge kv", x: 880, y: 240, initial: "K", color: "var(--color-green)" },
  // webhooks
  { id: "wh-customer", name: "wh-customer", type: "webhook", typeLabel: "webhook · 8 endpoints", x: 660, y: 380, initial: "H", color: "#a78bfa" },
  { id: "wh-internal", name: "wh-internal", type: "webhook", typeLabel: "webhook · 3 endpoints", x: 660, y: 445, initial: "H", color: "#a78bfa" },
  // integrations
  { id: "stripe", name: "Stripe", type: "integration", typeLabel: "billing · external", x: 880, y: 60, initial: "S", color: "#7c3aed" },
  { id: "sentry", name: "Sentry", type: "integration", typeLabel: "errors · external", x: 880, y: 130, initial: "S", color: "#7c3aed" },
  { id: "datadog", name: "Datadog", type: "integration", typeLabel: "metrics · external", x: 880, y: 195, initial: "D", color: "#7c3aed" },
  { id: "slack", name: "Slack #alerts", type: "integration", typeLabel: "notifications · external", x: 880, y: 410, initial: "S", color: "#7c3aed", health: "failing" },
  { id: "resend", name: "Resend", type: "integration", typeLabel: "email · external", x: 660, y: 510, initial: "R", color: "#7c3aed" },
  // drains
  { id: "drain-betterstack", name: "drain · betterstack", type: "drain", typeLabel: "log drain", x: 880, y: 480, initial: "D", color: "#fb923c" },
  { id: "drain-axiom", name: "drain · axiom", type: "drain", typeLabel: "log drain", x: 880, y: 545, initial: "D", color: "#fb923c" },
];

type Edge = { from: string; to: string; health?: Health; weight?: number };

const EDGES: Edge[] = [
  { from: "internet", to: "gateway", weight: 4 },
  { from: "gateway", to: "auth-api", weight: 4 },
  { from: "gateway", to: "billing-worker" },
  { from: "gateway", to: "mail-service", health: "degraded" },
  { from: "gateway", to: "webhook-dispatcher" },
  // auth-api
  { from: "auth-api", to: "prod-postgres-iad", weight: 3 },
  { from: "auth-api", to: "clickhouse-events" },
  { from: "auth-api", to: "kv-sessions", weight: 3 },
  { from: "auth-api", to: "kv-ratelimits" },
  { from: "auth-api", to: "kv-flags" },
  { from: "auth-api", to: "sentry" },
  { from: "auth-api", to: "datadog" },
  { from: "auth-api", to: "mail-service" },
  // billing-worker
  { from: "billing-worker", to: "billing-postgres", weight: 2 },
  { from: "billing-worker", to: "stripe", weight: 2 },
  { from: "billing-worker", to: "datadog" },
  { from: "billing-worker", to: "webhook-dispatcher" },
  // mail-service
  { from: "mail-service", to: "kv-flags" },
  { from: "mail-service", to: "resend", health: "degraded" },
  { from: "mail-service", to: "audit-clickhouse" },
  // webhook-dispatcher
  { from: "webhook-dispatcher", to: "wh-customer" },
  { from: "webhook-dispatcher", to: "wh-internal" },
  { from: "webhook-dispatcher", to: "audit-clickhouse" },
  { from: "webhook-dispatcher", to: "slack", health: "failing" },
  { from: "webhook-dispatcher", to: "billing-worker" }, // creates cycle
  // drains
  { from: "audit-clickhouse", to: "drain-betterstack" },
  { from: "clickhouse-events", to: "drain-axiom" },
];

function nodeById(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function edgePath(a: Node, b: Node) {
  const ax = a.x + NODE_W;
  const ay = a.y + NODE_H / 2;
  const bx = b.x;
  const by = b.y + NODE_H / 2;
  const dx = (bx - ax) / 2;
  if (bx < ax) {
    return `M ${a.x + NODE_W / 2} ${a.y + NODE_H} C ${a.x + NODE_W / 2} ${a.y + NODE_H + 60}, ${b.x + NODE_W / 2} ${b.y - 60}, ${b.x + NODE_W / 2} ${b.y}`;
  }
  return `M ${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
}

function Graph() {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="relative bg-surface-2/30">
        <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
        <svg viewBox="0 0 1040 600" className="relative w-full">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-amber)" />
            </marker>
            <marker id="arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-red)" />
            </marker>
            <marker id="arrow-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
            </marker>
            <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {EDGES.map((e, i) => {
            const a = nodeById(e.from);
            const b = nodeById(e.to);
            const isFailing = e.health === "failing";
            const isDegraded = e.health === "degraded";
            const isHotPath = (e.from === "internet" && e.to === "gateway") || (e.from === "gateway" && e.to === "auth-api") || (e.from === "auth-api" && e.to === "prod-postgres-iad") || (e.from === "auth-api" && e.to === "kv-sessions");
            const stroke = isFailing ? "var(--color-red)" : isDegraded ? "var(--color-amber)" : isHotPath ? "var(--color-cyan)" : "var(--color-line-strong)";
            const dash = isFailing ? "5 4" : isDegraded ? "4 3" : undefined;
            const opacity = isHotPath ? 0.9 : 0.55;
            const sw = isHotPath ? 1.6 : 1.1;
            const marker = isFailing ? "url(#arrow-red)" : isDegraded ? "url(#arrow-amber)" : isHotPath ? "url(#arrow-cyan)" : "url(#arrow)";
            return (
              <path
                key={i}
                d={edgePath(a, b)}
                fill="none"
                stroke={stroke}
                strokeWidth={sw}
                strokeDasharray={dash}
                opacity={opacity}
                markerEnd={marker}
              />
            );
          })}

          {NODES.map((n) => (
            <NodeRect key={n.id} n={n} />
          ))}

          <g transform={`translate(${nodeById("auth-api").x + NODE_W + 20}, ${nodeById("auth-api").y - 60})`}>
            <rect x={0} y={0} width={210} height={88} rx={6} fill="var(--color-surface)" stroke="var(--color-line-strong)" />
            <text x={10} y={16} fontSize="9" className="font-mono uppercase tracking-wider fill-fg-muted">node</text>
            <text x={10} y={32} fontSize="13" className="fill-fg" fontWeight="600">auth-api</text>
            <text x={10} y={47} fontSize="10" className="font-mono fill-fg-muted">api · v1.42.3 · 4 regions</text>
            <line x1={10} y1={56} x2={200} y2={56} stroke="var(--color-line)" />
            <text x={10} y={70} fontSize="10" className="font-mono fill-fg-muted">in 5 · out 8 · p99 18ms</text>
            <text x={10} y={82} fontSize="10" className="font-mono fill-cyan">412k req/min · 100% ok</text>
            <path d={`M -8 28 L 0 22 L 0 34 z`} fill="var(--color-surface)" stroke="var(--color-line-strong)" />
          </g>
        </svg>

        <div className="absolute bottom-3 right-3 h-20 w-32 rounded border border-line bg-surface/90 p-1.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">minimap</div>
          <svg viewBox="0 0 1040 600" className="h-12 w-full">
            {NODES.map((n) => (
              <rect key={n.id} x={n.x} y={n.y} width={NODE_W} height={NODE_H} rx={4} fill={n.health === "failing" ? "var(--color-red)" : n.health === "degraded" ? "var(--color-amber)" : "var(--color-fg-dim)"} opacity={0.5} />
            ))}
            <rect x={350} y={50} width={400} height={400} rx={6} fill="none" stroke="var(--color-cyan)" strokeWidth="6" opacity={0.5} />
          </svg>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line bg-surface px-6 py-3 font-mono text-[11px] text-fg-muted">
        <span className="text-fg-dim">Legend</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-cyan" />edge</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "var(--color-blue)" }} />service</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "var(--color-purple)" }} />database</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-green" />kv</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#a78bfa" }} />webhook</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#7c3aed" }} />integration</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#fb923c" }} />drain</span>
        <span className="ml-auto text-fg-dim">cyan hot path · amber degraded · red failing</span>
      </div>
    </section>
  );
}

function NodeRect({ n }: { n: Node }) {
  const stroke =
    n.hovered ? "var(--color-cyan)" :
    n.health === "failing" ? "var(--color-red)" :
    n.health === "degraded" ? "var(--color-amber)" :
    "var(--color-line-strong)";
  const sw = n.hovered ? 1.8 : 1;
  const isEdge = n.type === "edge";
  return (
    <g transform={`translate(${n.x}, ${n.y})`}>
      {n.hovered && (
        <rect x={-4} y={-4} width={NODE_W + 8} height={NODE_H + 8} rx={8} fill="none" stroke="var(--color-cyan)" strokeWidth={1} opacity={0.4} />
      )}
      <rect
        x={0}
        y={0}
        width={NODE_W}
        height={NODE_H}
        rx={6}
        fill="var(--color-surface)"
        stroke={stroke}
        strokeWidth={sw}
        filter={isEdge ? "url(#glow)" : undefined}
      />
      <rect x={6} y={6} width={26} height={26} rx={4} fill={n.color} opacity={isEdge ? 1 : 0.18} />
      <rect x={6} y={6} width={26} height={26} rx={4} fill="none" stroke={n.color} strokeWidth={1} opacity={0.5} />
      <text x={19} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill={isEdge ? "var(--color-canvas)" : n.color} className="font-mono">{n.initial}</text>

      <text x={38} y={17} fontSize="11" fill="var(--color-fg)" fontWeight="500" className="tracking-tight">{n.name}</text>
      <text x={38} y={29} fontSize="9" fill="var(--color-fg-dim)" className="font-mono">{n.typeLabel}</text>

      {n.health === "failing" && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-red)" />}
      {n.health === "degraded" && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-amber)" />}
      {!n.health && !isEdge && <circle cx={NODE_W - 8} cy={8} r={2.5} fill="var(--color-green)" opacity={0.7} />}
      {isEdge && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-cyan)" />}
    </g>
  );
}

/* =========================================================================
   SELECTED NODE
   ========================================================================= */

function SelectedNodeSection() {
  return (
    <section>
      <SectionHead eyebrow="Selected node" title="auth-api" sub="The hot path service. Five inbound dependencies, eight outbound." />
      <SelectedNode />
    </section>
  );
}

function SelectedNode() {
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-6 py-5">
        <div className="flex items-center gap-4">
          <span className="grid size-11 place-items-center rounded-lg bg-blue/[0.15] ring-1 ring-blue/30">
            <span className="font-mono text-[16px] font-semibold text-blue">A</span>
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-medium tracking-tight">auth-api</span>
              <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">healthy</span>
              <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">api service</span>
            </div>
            <div className="mt-1 font-mono text-[12px] text-fg-muted">v1.42.3 · 4 regions · iad1 lhr1 bom1 syd1 · 412k req/min</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">View logs</button>
          <Link to="/v2/deploy" className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[13px] font-medium text-cyan hover:bg-cyan/15">Open service</Link>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <DepCol
          title="Dependencies in"
          count={5}
          rows={[
            { name: "Gateway", type: "edge", color: "var(--color-cyan)", initial: "G", note: "412k req/min · p99 18ms" },
            { name: "billing-worker", type: "service", color: "var(--color-blue)", initial: "B", note: "12k req/min · meta lookups" },
            { name: "mail-service", type: "service", color: "var(--color-blue)", initial: "M", note: "470 req/min · token verify" },
            { name: "webhook-dispatcher", type: "service", color: "var(--color-blue)", initial: "W", note: "84 req/min" },
            { name: "internal-cron", type: "service", color: "var(--color-blue)", initial: "C", note: "3 req/min" },
          ]}
        />
        <DepCol
          title="Dependencies out"
          count={8}
          rows={[
            { name: "prod-postgres-iad", type: "db", color: "var(--color-purple)", initial: "P", note: "primary · p99 4ms" },
            { name: "kv-sessions", type: "kv", color: "var(--color-green)", initial: "K", note: "edge kv · p99 1.2ms" },
            { name: "kv-ratelimits", type: "kv", color: "var(--color-green)", initial: "K", note: "edge kv · p99 0.8ms" },
            { name: "kv-flags", type: "kv", color: "var(--color-green)", initial: "K", note: "edge kv · p99 0.6ms" },
            { name: "clickhouse-events", type: "db", color: "var(--color-purple)", initial: "C", note: "audit emit · async" },
            { name: "mail-service", type: "service", color: "var(--color-blue)", initial: "M", note: "best-effort", warn: true },
            { name: "Sentry", type: "integration", color: "#7c3aed", initial: "S", note: "error reporting" },
            { name: "Datadog", type: "integration", color: "#7c3aed", initial: "D", note: "metrics emit" },
          ]}
        />
        <TrafficCol />
      </div>
    </div>
  );
}

type DepRow = { name: string; type: string; color: string; initial: string; note: string; warn?: boolean };

function DepCol({ title, count, rows }: { title: string; count: number; rows: DepRow[] }) {
  return (
    <div className="bg-surface px-5 py-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{title}</span>
        <span className="mono-num font-mono text-[11px] text-fg-dim">{count}</span>
      </div>
      <div className="space-y-3">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-3">
            <span className="grid size-6 shrink-0 place-items-center rounded-sm" style={{ background: `color-mix(in srgb, ${r.color} 18%, transparent)`, border: `1px solid color-mix(in srgb, ${r.color} 40%, transparent)` }}>
              <span className="font-mono text-[10px] font-bold" style={{ color: r.color }}>{r.initial}</span>
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[13px] text-fg">{r.name}</span>
                <span className="font-mono text-[10px] text-fg-dim">{r.type}</span>
                {r.warn && <span className="font-mono text-[10px] text-amber">degraded</span>}
              </div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{r.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrafficCol() {
  const bars = [3, 5, 8, 12, 14, 18, 22, 28, 31, 36, 41, 44, 47, 52, 55, 58, 62, 64, 68, 70, 71, 72, 70, 68];
  const max = Math.max(...bars);
  return (
    <div className="bg-surface px-5 py-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">traffic · 24h</span>
        <span className="font-mono text-[11px] text-fg-dim">412k/min peak</span>
      </div>
      <div className="flex h-24 items-end gap-px">
        {bars.map((b, i) => (
          <span key={i} className="flex-1 rounded-sm" style={{ height: `${(b / max) * 100}%`, background: i > 18 ? "var(--color-cyan)" : "var(--color-fg-dim)", opacity: i > 18 ? 0.7 : 0.45 }} />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>now</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-x-4 gap-y-4 border-t border-line pt-5">
        <Stat lbl="req/min" v="412k" />
        <Stat lbl="p99 latency" v="18ms" />
        <Stat lbl="error rate" v="0.01%" tone="green" />
        <Stat lbl="cache hit" v="92%" />
        <Stat lbl="memory" v="247 MB" />
        <Stat lbl="cpu" v="34%" />
      </div>
    </div>
  );
}

function Stat({ lbl, v, tone }: { lbl: string; v: string; tone?: "green" | "amber" }) {
  const cls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num mt-1 text-[14px] font-semibold ${cls}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   CRITICAL PATHS
   ========================================================================= */

const PATHS: Array<{ name: string; trace: string; hops: number; p99: number; rps: string; warn?: boolean }> = [
  {
    name: "Key verify (hot path)",
    trace: "Internet → Gateway → auth-api → kv-sessions",
    hops: 4,
    p99: 18,
    rps: "412k/min",
  },
  {
    name: "Key verify (cold)",
    trace: "Internet → Gateway → auth-api → prod-postgres-iad → ClickHouse",
    hops: 5,
    p99: 84,
    rps: "12k/min",
  },
  {
    name: "Billing reconcile",
    trace: "Internet → Gateway → billing-worker → billing-postgres → Stripe",
    hops: 5,
    p99: 220,
    rps: "180/min",
    warn: true,
  },
  {
    name: "Email send",
    trace: "Internet → Gateway → mail-service → Resend → audit-clickhouse",
    hops: 5,
    p99: 142,
    rps: "470/min",
  },
  {
    name: "Webhook fanout",
    trace: "Gateway → webhook-dispatcher → wh-customer (8 endpoints)",
    hops: 3,
    p99: 64,
    rps: "84/min",
  },
];

function CriticalPathsSection() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">Critical paths</div>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight text-fg">Top traffic flows</h2>
          <p className="mt-2 text-[15px] text-fg-muted">The five flows traced through the graph in the last hour.</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Trace explorer</a>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_80px_120px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>flow</span>
          <span className="text-right">p99</span>
          <span className="text-right">throughput</span>
        </div>
        {PATHS.map((p, i) => (
          <div key={i} className="border-t border-line px-6 py-5 hover:bg-surface-2/40">
            <div className="grid grid-cols-[1fr_80px_120px] items-center gap-4">
              <div className="min-w-0">
                <div className="text-[15px] text-fg">{p.name}</div>
                <div className="mt-1 truncate font-mono text-[12px] text-fg-muted">{p.trace}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">{p.hops} hops</div>
              </div>
              <span className={`mono-num text-right text-[18px] font-semibold tracking-tight ${p.warn ? "text-amber" : "text-fg"}`}>{p.p99}<span className="ml-0.5 text-[12px] text-fg-dim">ms</span></span>
              <span className="mono-num text-right text-[13px] text-fg-muted">{p.rps}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CYCLE
   ========================================================================= */

function CycleSection() {
  return (
    <section>
      <SectionHead eyebrow="Cycle detected" title="billing-worker loops back through webhook-dispatcher" sub="Intentional, but missing an idempotency key. Investigate before the next retry storm." />
      <div className="overflow-hidden rounded-2xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
        <div className="px-6 py-6">
          <div className="font-mono text-[15px] text-fg">
            billing-worker <span className="text-fg-dim">→</span> webhook-dispatcher <span className="text-fg-dim">→</span> billing-worker
          </div>
          <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-fg-muted">
            <span className="text-fg">webhook-dispatcher</span> dispatches the <code className="font-mono text-[13px] text-amber">stripe.payment.succeeded</code> webhook,
            which triggers <span className="text-fg">billing-worker</span> via the inbound HTTP receiver.
            billing-worker then re-emits an <code className="font-mono text-[13px] text-amber">internal.invoice.settled</code> event back into the dispatcher
            for analytics. This is intentional but currently has no idempotency key — under retry storms the loop can amplify.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-12">
            <CycleStat lbl="loop depth" v="2" />
            <CycleStat lbl="amplification" v="≤ 1.4×" tone="amber" />
            <CycleStat lbl="last triggered" v="9m ago" />
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 text-[13px] font-medium text-amber hover:bg-amber/15">Open trace</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Suppress for 7 days</button>
            <a href="#" className="ml-auto text-[13px] text-fg-muted hover:text-fg">Why this matters</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CycleStat({ lbl, v, tone }: { lbl: string; v: string; tone?: "amber" }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight ${tone === "amber" ? "text-amber" : "text-fg"}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function FooterSection() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[11px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-green" />ok 38</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-amber" />degraded 8</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />failing 1</span>
        <span className="text-fg-dim">·</span>
        <span>scrape interval 2s · 12 collectors · 142 edges</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        <span>data refreshed 2s ago · auto-refresh on</span>
      </div>
    </div>
  );
}
