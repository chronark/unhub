import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/topology")({
  component: TopologyPage,
});

function TopologyPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <Graph />
      <SelectedNode />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr]">
        <CriticalPaths />
        <CycleCard />
      </div>
      <Footer />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-4">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Topology</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Topology</h1>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">live</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
          Live dependency graph across services and resources · <span className="text-fg">47 nodes</span> · <span className="text-fg">142 edges</span> · <span className="text-amber">1 cycle</span> · refreshed 2s ago
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↻ Refresh</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤴ Export DOT</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">📷 Snapshot</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Services", v: "12", sub: "8 active · 4 idle" },
    { lbl: "Connections", v: "142", sub: "127 healthy · 15 degraded" },
    { lbl: "Critical paths", v: "5", sub: "p99 ≤ 220ms" },
    { lbl: "Cycles detected", v: "1", sub: "billing ↔ webhook", color: "amber" as const },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : "text-fg"}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.sub}</div>
        </div>
      ))}
    </section>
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
    <div className="mb-3 flex flex-wrap items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">type</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {types.map(([l, n, on]) => (
          <button key={l} className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </button>
        ))}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">health</span>
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px]">
        {[["all", true], ["degraded", false], ["failing", false]].map(([l, on]) => (
          <button key={l as string} className={`rounded px-2 py-0.5 text-[11px] ${on ? "bg-surface text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l as string}
          </button>
        ))}
      </div>
      <div className="flex max-w-[300px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        <input placeholder="search node…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
        <kbd className="rounded border border-line-strong px-1 font-mono text-[9px] text-fg-dim">/</kbd>
      </div>
      <span className="ml-auto font-mono text-[10px] text-fg-dim">layout: hierarchical · LR</span>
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
  // bezier rightward
  const dx = (bx - ax) / 2;
  // handle reverse / loop edges (to the left)
  if (bx < ax) {
    return `M ${a.x + NODE_W / 2} ${a.y + NODE_H} C ${a.x + NODE_W / 2} ${a.y + NODE_H + 60}, ${b.x + NODE_W / 2} ${b.y - 60}, ${b.x + NODE_W / 2} ${b.y}`;
  }
  return `M ${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
}

function Graph() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Service graph</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">drag to pan · scroll to zoom · click a node for details</div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-px hover:text-fg">⊕</button>
          <span>100%</span>
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-px hover:text-fg">⊖</button>
          <span>·</span>
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-px hover:text-fg">⤢ fit</button>
          <span>·</span>
          <button className="rounded border border-line-strong bg-surface-2 px-1.5 py-px hover:text-fg">⤓ download SVG</button>
        </div>
      </div>
      <div className="relative bg-surface-2/30">
        {/* dotted background grid */}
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

          {/* edges */}
          {EDGES.map((e, i) => {
            const a = nodeById(e.from);
            const b = nodeById(e.to);
            const isFailing = e.health === "failing";
            const isDegraded = e.health === "degraded";
            const isHotPath = (e.from === "internet" && e.to === "gateway") || (e.from === "gateway" && e.to === "auth-api") || (e.from === "auth-api" && e.to === "prod-postgres-iad") || (e.from === "auth-api" && e.to === "kv-sessions");
            const stroke = isFailing ? "var(--color-red)" : isDegraded ? "var(--color-amber)" : isHotPath ? "var(--color-cyan)" : "var(--color-line-strong)";
            const dash = isFailing ? "5 4" : isDegraded ? "4 3" : undefined;
            const opacity = isHotPath ? 0.9 : 0.6;
            const sw = isHotPath ? 1.5 : 1.1;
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

          {/* nodes */}
          {NODES.map((n) => (
            <NodeRect key={n.id} n={n} />
          ))}

          {/* hover tooltip near auth-api */}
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

        {/* mini-map */}
        <div className="absolute bottom-3 right-3 h-20 w-32 rounded border border-line-strong bg-surface/90 p-1.5">
          <div className="font-mono text-[8px] uppercase tracking-wider text-fg-dim">minimap</div>
          <svg viewBox="0 0 1040 600" className="h-12 w-full">
            {NODES.map((n) => (
              <rect key={n.id} x={n.x} y={n.y} width={NODE_W} height={NODE_H} rx={4} fill={n.health === "failing" ? "var(--color-red)" : n.health === "degraded" ? "var(--color-amber)" : "var(--color-fg-dim)"} opacity={0.5} />
            ))}
            <rect x={350} y={50} width={400} height={400} rx={6} fill="none" stroke="var(--color-cyan)" strokeWidth="6" opacity={0.5} />
          </svg>
        </div>
      </div>

      {/* legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-line bg-surface px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-cyan" />edge</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "var(--color-blue)" }} />service</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "var(--color-purple)" }} />database</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm bg-green" />kv</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#a78bfa" }} />webhook</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#7c3aed" }} />integration</span>
        <span><span className="mr-1.5 inline-block size-2 rounded-sm" style={{ background: "#fb923c" }} />drain</span>
        <span className="ml-auto text-fg-dim">cyan · hot path · solid healthy · amber dashed degraded · red dashed failing</span>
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
      {/* hover ring */}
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
      {/* glyph square */}
      <rect x={6} y={6} width={26} height={26} rx={4} fill={n.color} opacity={isEdge ? 1 : 0.18} />
      <rect x={6} y={6} width={26} height={26} rx={4} fill="none" stroke={n.color} strokeWidth={1} opacity={0.5} />
      <text x={19} y={24} textAnchor="middle" fontSize="13" fontWeight="700" fill={isEdge ? "var(--color-canvas)" : n.color} className="font-mono">{n.initial}</text>

      {/* labels */}
      <text x={38} y={17} fontSize="11" fill="var(--color-fg)" fontWeight="500" className="tracking-tight">{n.name}</text>
      <text x={38} y={29} fontSize="9" fill="var(--color-fg-dim)" className="font-mono">{n.typeLabel}</text>

      {/* status dot */}
      {n.health === "failing" && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-red)" />}
      {n.health === "degraded" && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-amber)" />}
      {!n.health && !isEdge && <circle cx={NODE_W - 8} cy={8} r={2.5} fill="var(--color-green)" opacity={0.7} />}
      {isEdge && <circle cx={NODE_W - 8} cy={8} r={3} fill="var(--color-cyan)" />}
    </g>
  );
}

/* =========================================================================
   SELECTED NODE PANEL
   ========================================================================= */

function SelectedNode() {
  return (
    <section className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-md bg-blue/[0.15] ring-1 ring-blue/30">
            <span className="font-mono text-[14px] font-semibold text-blue">A</span>
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[15px] font-medium">auth-api</span>
              <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">
                healthy
              </span>
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">api · service</span>
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">v1.42.3 · 4 regions · iad1 lhr1 bom1 syd1 · 412k req/min</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">View logs →</button>
          <Link to="/app/deploy" className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 text-[11px] font-medium text-cyan hover:bg-cyan/15">Open service →</Link>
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
    </section>
  );
}

type DepRow = { name: string; type: string; color: string; initial: string; note: string; warn?: boolean };

function DepCol({ title, count, rows }: { title: string; count: number; rows: DepRow[] }) {
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{title}</span>
        <span className="mono-num font-mono text-[10px] text-fg-dim">{count}</span>
      </div>
      <div className="space-y-1.5">
        {rows.map((r) => (
          <div key={r.name} className="flex items-center gap-2 rounded px-1 py-1 hover:bg-surface-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-sm" style={{ background: `color-mix(in srgb, ${r.color} 18%, transparent)`, border: `1px solid color-mix(in srgb, ${r.color} 40%, transparent)` }}>
              <span className="font-mono text-[9px] font-bold" style={{ color: r.color }}>{r.initial}</span>
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-[11.5px] text-fg">{r.name}</span>
                <span className="font-mono text-[9px] text-fg-dim">{r.type}</span>
                {r.warn && <span className="font-mono text-[9px] text-amber">degraded</span>}
              </div>
              <div className="truncate font-mono text-[10px] text-fg-dim">{r.note}</div>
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
    <div className="bg-surface px-4 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">traffic · 24h</span>
        <span className="font-mono text-[10px] text-fg-dim">412k/min peak</span>
      </div>
      <div className="flex h-20 items-end gap-px">
        {bars.map((b, i) => (
          <span key={i} className="flex-1 rounded-sm" style={{ height: `${(b / max) * 100}%`, background: i > 18 ? "var(--color-cyan)" : "var(--color-fg-dim)", opacity: i > 18 ? 0.7 : 0.5 }} />
        ))}
      </div>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>now</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 font-mono text-[10px]">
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
      <div className="text-[9px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-[12px] font-semibold ${cls}`}>{v}</div>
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

function CriticalPaths() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Critical paths</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 5 traffic flows traced through the graph · last 1h</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Trace explorer →</a>
      </div>
      <div className="grid grid-cols-[1fr_50px_70px_80px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>flow</span>
        <span className="text-right">hops</span>
        <span className="text-right">p99</span>
        <span className="text-right">throughput</span>
      </div>
      {PATHS.map((p, i) => {
        return (
          <div key={i} className="border-t border-line px-5 py-3 hover:bg-surface-2">
            <div className="grid grid-cols-[1fr_50px_70px_80px] items-baseline gap-3 text-[12px]">
              <div className="min-w-0">
                <div className="truncate text-fg">{p.name}</div>
                <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-muted">{p.trace}</div>
              </div>
              <span className="mono-num text-right text-[11px] text-fg-muted">{p.hops}</span>
              <span className={`mono-num text-right text-[12px] font-semibold ${p.warn ? "text-amber" : "text-fg"}`}>{p.p99}ms</span>
              <span className="mono-num text-right text-[11px] text-fg-muted">{p.rps}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   CYCLE CARD
   ========================================================================= */

function CycleCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="border-b border-amber/30 bg-amber/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--color-amber)"><path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" /></svg>
          <span className="text-[13px] font-medium text-amber">1 cycle detected</span>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-amber">recommend investigation</span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="mb-3 font-mono text-[11px] text-fg">
          billing-worker → webhook-dispatcher → billing-worker
        </div>
        <div className="rounded-md border border-line bg-surface-2 p-3 text-[11.5px] text-fg-muted">
          <span className="text-fg">webhook-dispatcher</span> dispatches the <code className="font-mono text-[10.5px] text-amber">stripe.payment.succeeded</code> webhook,
          which triggers <span className="text-fg">billing-worker</span> via the inbound HTTP receiver.
          billing-worker then re-emits a <code className="font-mono text-[10.5px] text-amber">internal.invoice.settled</code> event back into the dispatcher
          for analytics. This is intentional but currently has no idempotency key — under retry storms the loop can amplify.
        </div>
        <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded border border-line bg-line">
          <CycleStat lbl="loop depth" v="2" />
          <CycleStat lbl="amplification" v="≤ 1.4×" tone="amber" />
          <CycleStat lbl="last triggered" v="9m ago" />
        </div>
        <div className="mt-3 flex gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">Open trace</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Suppress for 7d</button>
          <a href="#" className="ml-auto self-center text-[11px] text-fg-muted hover:text-fg">Why this matters →</a>
        </div>
      </div>
    </div>
  );
}

function CycleStat({ lbl, v, tone }: { lbl: string; v: string; tone?: "amber" }) {
  return (
    <div className="bg-surface px-3 py-2">
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-[14px] font-semibold ${tone === "amber" ? "text-amber" : "text-fg"}`}>{v}</div>
    </div>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function Footer() {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 font-mono text-[10px] text-fg-dim">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-green" />ok 38</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-amber" />degraded 8</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-red" />failing 1</span>
        <span>·</span>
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
