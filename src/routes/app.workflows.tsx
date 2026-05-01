import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/workflows")({
  component: WorkflowsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
};

function WorkflowsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <WorkflowsTable />
      <Canvas />
      <RecentRuns />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <TriggerLibrary />
        <NodeLibrary />
      </div>
      <Templates />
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
          <span className="text-fg">Workflows</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Workflows</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono">
            <strong className="text-fg mono-num">12</strong>
            <span className="text-fg-dim"> workflows</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-green mono-num">8</span>
            <span className="text-fg-dim"> active</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-fg mono-num">47</span>
            <span className="text-fg-dim"> runs/day</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 text-red mono-num">1</span>
            <span className="text-fg-dim"> failing</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⤴ Import
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New workflow
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Workflows", v: "12", delta: "8 active · 4 paused", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "Active", v: "8", color: "green" as const, delta: "↑ 1 this week", up: true, spark: "M0,18 L20,17 L40,15 L60,12 L80,9" },
    { lbl: "Runs · 24h", v: "1,142", delta: "47 / hour avg", spark: "M0,18 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,8 L80,7" },
    { lbl: "Failures · 24h", v: "4", color: "red" as const, delta: "0.35% failure rate", spark: "M0,18 L20,17 L40,17 L60,12 L80,7" },
    { lbl: "Avg execution", v: "1.4", unit: "s", delta: "p99 4.2s", spark: "M0,16 L20,16 L40,15 L60,14 L80,14" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   WORKFLOWS TABLE
   ========================================================================= */

type Trigger = "webhook" | "cron" | "event" | "alert" | "api" | "manual";

const WORKFLOWS: Array<{
  id: string;
  name: string;
  trigger: Trigger;
  triggerDetail: string;
  steps: number;
  lastRun: string;
  status: "ok" | "warn" | "fail";
  successBars: number[];
  avgDur: string;
  owner: keyof typeof AV;
  selected?: boolean;
}> = [
  { id: "wf_a01", name: "Onboard new customer", trigger: "webhook", triggerDetail: "signup.completed", steps: 8, lastRun: "2m ago", status: "ok", successBars: [98, 100, 99, 100, 97, 100, 98, 100], avgDur: "3.4s", owner: "chronark", selected: true },
  { id: "wf_a02", name: "Daily quota digest", trigger: "cron", triggerDetail: "0 9 * * *", steps: 4, lastRun: "8h ago", status: "ok", successBars: [100, 100, 99, 100, 100, 100, 100, 100], avgDur: "12.1s", owner: "perkinsjr" },
  { id: "wf_a03", name: "Leaked key auto-revoke", trigger: "event", triggerDetail: "security.leak.detected", steps: 5, lastRun: "44m ago", status: "ok", successBars: [100, 100, 100, 100, 100, 100, 99, 100], avgDur: "0.8s", owner: "ogzhan" },
  { id: "wf_a04", name: "Stripe invoice → audit log", trigger: "webhook", triggerDetail: "stripe.invoice.paid", steps: 3, lastRun: "1h ago", status: "ok", successBars: [100, 100, 100, 100, 100, 100, 100, 100], avgDur: "0.4s", owner: "flo" },
  { id: "wf_a05", name: "On-call paging escalation", trigger: "alert", triggerDetail: "alert.firing", steps: 6, lastRun: "9m ago", status: "ok", successBars: [100, 100, 99, 100, 100, 100, 99, 100], avgDur: "2.1s", owner: "imeyer" },
  { id: "wf_a06", name: "Synthetic test failure → incident", trigger: "alert", triggerDetail: "synthetic.failed", steps: 7, lastRun: "32m ago", status: "ok", successBars: [99, 100, 100, 99, 100, 100, 100, 100], avgDur: "1.8s", owner: "perkinsjr" },
  { id: "wf_a07", name: "Weekly customer health report", trigger: "cron", triggerDetail: "0 8 * * 1", steps: 9, lastRun: "ERROR · step 4", status: "fail", successBars: [100, 100, 100, 100, 90, 80, 60, 0], avgDur: "47.2s", owner: "chronark" },
  { id: "wf_a08", name: "Plan upgrade → email + slack + crm", trigger: "event", triggerDetail: "billing.plan.upgraded", steps: 5, lastRun: "12m ago", status: "ok", successBars: [100, 100, 100, 100, 100, 100, 100, 100], avgDur: "1.2s", owner: "ogzhan" },
  { id: "wf_a09", name: "Refund request triage", trigger: "webhook", triggerDetail: "intercom.ticket.refund", steps: 4, lastRun: "3h ago", status: "ok", successBars: [99, 100, 100, 100, 100, 99, 100, 100], avgDur: "0.9s", owner: "flo" },
  { id: "wf_a10", name: "GitHub merge → deploy → notify", trigger: "event", triggerDetail: "github.pr.merged", steps: 6, lastRun: "18m ago", status: "ok", successBars: [100, 100, 99, 100, 100, 100, 100, 100], avgDur: "84.0s", owner: "imeyer" },
];

function WorkflowsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Workflows</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 12 · click a row to inspect canvas</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
            {[
              ["all", "12", true],
              ["active", "8"],
              ["paused", "3"],
              ["failing", "1"],
            ].map(([l, n, a]) => (
              <a
                key={l as string}
                href="#"
                className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
                <span className="text-fg-dim">{n as string}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px_60px_120px_110px_70px_46px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name · trigger</span>
        <span>trigger detail</span>
        <span className="text-right">steps</span>
        <span>last run</span>
        <span>success · 7d</span>
        <span className="text-right">avg dur</span>
        <span className="text-right">owner</span>
      </div>
      {WORKFLOWS.map((w) => (
        <WorkflowRow key={w.id} w={w} />
      ))}
    </section>
  );
}

function WorkflowRow({ w }: { w: (typeof WORKFLOWS)[number] }) {
  const failing = w.status === "fail";
  const cls = w.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  const tip = TRIG_META[w.trigger];
  return (
    <div className={`grid grid-cols-[1fr_140px_60px_120px_110px_70px_46px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] ${cls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className={`grid size-5 place-items-center rounded ${tip.bg}`}>
            <span className={`font-mono text-[9px] font-bold ${tip.fg}`}>{tip.glyph}</span>
          </span>
          <span className={`truncate ${failing ? "text-red" : "text-fg"} font-medium`}>{w.name}</span>
          {failing && (
            <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">failing</span>
          )}
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
          {w.id} · trigger: <span className="text-fg-muted">{w.trigger}</span>
        </div>
      </div>
      <span className="truncate font-mono text-[11px] text-fg-muted">{w.triggerDetail}</span>
      <span className="mono-num text-right text-[11px] text-fg">{w.steps}</span>
      <span className={`truncate font-mono text-[11px] ${failing ? "text-red" : "text-fg-muted"}`}>{w.lastRun}</span>
      <div className="flex h-4 items-end gap-[2px]">
        {w.successBars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${b < 70 ? "bg-red" : b < 95 ? "bg-amber" : "bg-green"}`}
            style={{ height: `${Math.max(10, b)}%`, opacity: 0.8 }}
          />
        ))}
      </div>
      <span className="mono-num text-right text-[11px] text-fg-muted">{w.avgDur}</span>
      <span className="flex justify-end">
        <img src={AV[w.owner]} alt={w.owner} />
      </span>
    </div>
  );
}

const TRIG_META: Record<Trigger, { glyph: string; bg: string; fg: string }> = {
  webhook: { glyph: "W", bg: "bg-cyan/15 border border-cyan/30", fg: "text-cyan" },
  cron: { glyph: "⏱", bg: "bg-purple/15 border border-purple/30", fg: "text-purple" },
  event: { glyph: "E", bg: "bg-amber/15 border border-amber/30", fg: "text-amber" },
  alert: { glyph: "!", bg: "bg-red/15 border border-red/30", fg: "text-red" },
  api: { glyph: "A", bg: "bg-blue/15 border border-blue/30", fg: "text-blue" },
  manual: { glyph: "M", bg: "bg-fg-muted/15 border border-line-strong", fg: "text-fg-muted" },
};

/* =========================================================================
   VISUAL CANVAS — Onboard new customer
   ========================================================================= */

type NodeKind = "trigger" | "action" | "branch" | "end";
type CanvasNode = {
  id: string;
  kind: NodeKind;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w?: number;
  selected?: boolean;
  error?: boolean;
};

const NW = 168;
const NH = 50;

const CANVAS: CanvasNode[] = [
  { id: "n0", kind: "trigger", label: "Webhook", sub: "signup.completed", x: 20, y: 200 },
  { id: "n1", kind: "action", label: "Create identity", sub: "in workspace", x: 220, y: 200, selected: true },
  { id: "n2", kind: "action", label: "Issue starter API key", sub: "expires 30d", x: 420, y: 200 },
  { id: "n3", kind: "branch", label: "if plan == 'enterprise'", x: 620, y: 200 },
  { id: "n4", kind: "action", label: "Schedule onboarding call", sub: "Cal.com", x: 820, y: 90 },
  { id: "n5", kind: "action", label: "Notify sales rep", sub: "Slack #sales", x: 1020, y: 90 },
  { id: "n6", kind: "action", label: "Send Pro welcome email", sub: "Resend", x: 820, y: 310, error: true },
  { id: "n7", kind: "action", label: "Subscribe to product updates", sub: "Loops", x: 1020, y: 200 },
  { id: "n8", kind: "action", label: "Add to billing system", sub: "Stripe customer", x: 1220, y: 200 },
  { id: "n9", kind: "action", label: "Emit audit event", sub: "audit.bus", x: 1420, y: 200 },
  { id: "n10", kind: "end", label: "Done", x: 1620, y: 200 },
];

const CANVAS_EDGES: Array<{ from: string; to: string; label?: string; tone?: "ok" | "branch-yes" | "branch-no" | "fail" }> = [
  { from: "n0", to: "n1", label: "success" },
  { from: "n1", to: "n2", label: "success" },
  { from: "n2", to: "n3" },
  { from: "n3", to: "n4", label: "yes", tone: "branch-yes" },
  { from: "n4", to: "n5" },
  { from: "n5", to: "n7" },
  { from: "n3", to: "n6", label: "no", tone: "branch-no" },
  { from: "n6", to: "n7" },
  { from: "n7", to: "n8" },
  { from: "n8", to: "n9" },
  { from: "n9", to: "n10" },
];

function nodeById(id: string) {
  return CANVAS.find((n) => n.id === id)!;
}

function canvasEdgePath(a: CanvasNode, b: CanvasNode) {
  const aw = a.w || NW;
  const ax = a.x + aw;
  const ay = a.y + NH / 2;
  const bx = b.x;
  const by = b.y + NH / 2;
  const dx = (bx - ax) / 2;
  return `M ${ax} ${ay} C ${ax + dx} ${ay}, ${bx - dx} ${by}, ${bx} ${by}`;
}

function Canvas() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md bg-cyan/[0.15] ring-1 ring-cyan/30">
            <span className="font-mono text-[12px] font-semibold text-cyan">W</span>
          </span>
          <div>
            <h3 className="text-[13px] font-medium">Onboard new customer · canvas</h3>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
              wf_a01 · 8 steps · v12 · last edited 26m ago by chronark
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">▶ Test run</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⏸ Pause</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Deploy</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
        {/* CANVAS */}
        <div className="relative overflow-x-auto bg-surface-2/30">
          <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
          <svg viewBox="0 0 1820 440" className="relative w-full" style={{ minWidth: 1100 }}>
            <defs>
              <marker id="wf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
              </marker>
              <marker id="wf-arrow-green" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-green)" />
              </marker>
              <marker id="wf-arrow-cyan" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
              </marker>
              <marker id="wf-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="var(--color-amber)" />
              </marker>
              <filter id="wf-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* edges */}
            {CANVAS_EDGES.map((e, i) => {
              const a = nodeById(e.from);
              const b = nodeById(e.to);
              const stroke =
                e.tone === "branch-yes"
                  ? "var(--color-cyan)"
                  : e.tone === "branch-no"
                  ? "var(--color-amber)"
                  : e.tone === "fail"
                  ? "var(--color-red)"
                  : "var(--color-line-strong)";
              const marker =
                e.tone === "branch-yes"
                  ? "url(#wf-arrow-cyan)"
                  : e.tone === "branch-no"
                  ? "url(#wf-arrow-amber)"
                  : "url(#wf-arrow)";
              const path = canvasEdgePath(a, b);
              const labelX = (a.x + (a.w || NW) + b.x) / 2;
              const labelY = (a.y + b.y) / 2 + NH / 2 - 6;
              return (
                <g key={i}>
                  <path d={path} fill="none" stroke={stroke} strokeWidth={1.4} opacity={0.85} markerEnd={marker} />
                  {e.label && (
                    <g>
                      <rect x={labelX - 18} y={labelY - 9} width={36} height={14} rx={3} fill="var(--color-surface)" stroke="var(--color-line)" />
                      <text
                        x={labelX}
                        y={labelY + 1}
                        textAnchor="middle"
                        fontSize="9"
                        fill={e.tone === "branch-yes" ? "var(--color-cyan)" : e.tone === "branch-no" ? "var(--color-amber)" : "var(--color-fg-muted)"}
                        className="font-mono"
                      >
                        {e.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* nodes */}
            {CANVAS.map((n) => (
              <CanvasNodeShape key={n.id} n={n} />
            ))}
          </svg>
        </div>

        {/* RIGHT PANEL: selected node config */}
        <NodeConfigPanel />
      </div>
    </section>
  );
}

function CanvasNodeShape({ n }: { n: CanvasNode }) {
  const w = n.w || NW;
  const h = NH;
  if (n.kind === "branch") {
    // diamond
    const cx = n.x + w / 2;
    const cy = n.y + h / 2;
    const rx = w / 2;
    const ry = h / 2 + 6;
    return (
      <g>
        <polygon
          points={`${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`}
          fill="var(--color-surface)"
          stroke="var(--color-cyan)"
          strokeWidth={n.selected ? 1.8 : 1.2}
          filter={n.selected ? "url(#wf-glow)" : undefined}
        />
        <text x={cx} y={cy - 2} textAnchor="middle" fontSize="11" fill="var(--color-cyan)" fontWeight="600" className="font-mono">
          if
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9" fill="var(--color-fg-muted)" className="font-mono">
          {n.label.replace("if ", "")}
        </text>
      </g>
    );
  }
  if (n.kind === "trigger" || n.kind === "end") {
    const isTrig = n.kind === "trigger";
    return (
      <g>
        <rect
          x={n.x}
          y={n.y}
          width={w}
          height={h}
          rx={h / 2}
          fill={isTrig ? "color-mix(in srgb, var(--color-green) 12%, var(--color-surface))" : "var(--color-green)"}
          stroke="var(--color-green)"
          strokeWidth={1.4}
          filter={n.selected ? "url(#wf-glow)" : undefined}
        />
        <circle cx={n.x + 14} cy={n.y + h / 2} r={5} fill="var(--color-green)" opacity={isTrig ? 1 : 0} />
        <text x={n.x + 28} y={n.y + h / 2 - 2} fontSize="11" fill={isTrig ? "var(--color-fg)" : "var(--color-canvas)"} fontWeight="600">
          {n.label}
        </text>
        {n.sub && (
          <text x={n.x + 28} y={n.y + h / 2 + 12} fontSize="9" fill={isTrig ? "var(--color-fg-muted)" : "rgba(0,0,0,0.6)"} className="font-mono">
            {n.sub}
          </text>
        )}
      </g>
    );
  }
  // action
  const stroke = n.error ? "var(--color-red)" : n.selected ? "var(--color-cyan)" : "var(--color-line-strong)";
  return (
    <g>
      <rect
        x={n.x}
        y={n.y}
        width={w}
        height={h}
        rx={6}
        fill="var(--color-surface)"
        stroke={stroke}
        strokeWidth={n.selected ? 1.8 : 1.1}
        filter={n.selected ? "url(#wf-glow)" : undefined}
      />
      <rect x={n.x + 6} y={n.y + 6} width={4} height={h - 12} rx={2} fill={n.error ? "var(--color-red)" : "var(--color-fg-dim)"} opacity={0.6} />
      <text x={n.x + 18} y={n.y + 20} fontSize="11" fill="var(--color-fg)" fontWeight="500">
        {n.label}
      </text>
      {n.sub && (
        <text x={n.x + 18} y={n.y + 35} fontSize="9" fill="var(--color-fg-muted)" className="font-mono">
          {n.sub}
        </text>
      )}
      {n.error && (
        <g transform={`translate(${n.x + w - 56}, ${n.y - 6})`}>
          <rect x={0} y={0} width={56} height={14} rx={3} fill="var(--color-red)" opacity={0.85} />
          <text x={28} y={10} textAnchor="middle" fontSize="8" fill="white" className="font-mono uppercase tracking-wider">
            error
          </text>
        </g>
      )}
    </g>
  );
}

function NodeConfigPanel() {
  return (
    <aside className="border-t border-line bg-surface-2/40 px-4 py-4 lg:border-l lg:border-t-0">
      <div className="mb-3 flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-cyan" />
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">selected node</span>
      </div>
      <div className="mb-3">
        <div className="text-[13px] font-medium">Create identity</div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-dim">action · n1 · identities.create</div>
      </div>

      <SectionLbl>input mappings</SectionLbl>
      <div className="overflow-hidden rounded border border-line bg-surface font-mono text-[10.5px]">
        {[
          ["externalId", "{{trigger.body.user.id}}"],
          ["name", "{{trigger.body.user.fullName}}"],
          ["email", "{{trigger.body.user.email}}"],
          ["meta.plan", "{{trigger.body.plan}}"],
          ["meta.source", '"signup-flow"'],
        ].map(([k, v], i) => (
          <div key={i} className={`grid grid-cols-[100px_1fr] gap-1 px-2 py-1.5 ${i ? "border-t border-line" : ""}`}>
            <span className="text-fg-muted">{k}</span>
            <span className="truncate text-cyan">{v}</span>
          </div>
        ))}
      </div>

      <SectionLbl className="mt-4">output schema</SectionLbl>
      <pre className="overflow-x-auto rounded border border-line bg-surface px-2 py-1.5 font-mono text-[10.5px] leading-relaxed text-fg-muted">
{`{
  identityId: string,
  externalId: string,
  createdAt: number
}`}
      </pre>

      <SectionLbl className="mt-4">retry policy</SectionLbl>
      <div className="space-y-1 text-[11px]">
        <KV k="max attempts" v="3" />
        <KV k="backoff" v="exponential · 2x · cap 30s" />
        <KV k="jitter" v="±25%" />
      </div>

      <SectionLbl className="mt-4">error handler</SectionLbl>
      <div className="grid grid-cols-2 gap-1 font-mono text-[10px]">
        {[
          ["continue", false],
          ["abort", false],
          ["retry", true],
          ["branch", false],
        ].map(([l, on]) => (
          <span
            key={l as string}
            className={`rounded border px-2 py-1 text-center ${
              on ? "border-cyan bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted"
            }`}
          >
            {l as string}
          </span>
        ))}
      </div>

      <div className="mt-4 flex gap-2 border-t border-line pt-3">
        <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">Test step</button>
        <button className="flex-1 rounded-md border border-fg bg-fg px-2.5 py-1.5 text-[11px] font-semibold text-canvas">Save</button>
      </div>
    </aside>
  );
}

function SectionLbl({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted ${className}`}>
      {children}
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className="font-mono text-fg">{v}</span>
    </div>
  );
}

/* =========================================================================
   RECENT RUNS
   ========================================================================= */

const RUNS: Array<{ id: string; dur: string; status: "ok" | "fail"; trig: string; started: string; node?: string }> = [
  { id: "run_01HSLmA1", dur: "3.4s", status: "ok", trig: "webhook · cal.com signup", started: "2m ago" },
  { id: "run_01HSLmA0", dur: "3.1s", status: "ok", trig: "webhook · papermark signup", started: "8m ago" },
  { id: "run_01HSLm9z", dur: "3.6s", status: "ok", trig: "webhook · midday signup", started: "14m ago" },
  { id: "run_01HSLm9y", dur: "0.4s", status: "fail", trig: "webhook · test signup", started: "21m ago", node: "n6 · resend" },
  { id: "run_01HSLm9x", dur: "3.2s", status: "ok", trig: "webhook · fireworks-ai signup", started: "31m ago" },
  { id: "run_01HSLm9w", dur: "3.3s", status: "ok", trig: "webhook · dub signup", started: "47m ago" },
  { id: "run_01HSLm9v", dur: "3.0s", status: "ok", trig: "webhook · formbricks signup", started: "1h ago" },
  { id: "run_01HSLm9u", dur: "3.5s", status: "ok", trig: "webhook · mintlify signup", started: "2h ago" },
];

function RecentRuns() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 latest of 47 today · 1 failed</div>
        </div>
        <Link to="/app/logs" className="text-[11px] text-fg-muted hover:text-fg">
          Open in logs →
        </Link>
      </div>
      <div className="grid grid-cols-[180px_70px_70px_1fr_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>run id</span>
        <span className="text-right">duration</span>
        <span className="text-right">status</span>
        <span>triggered by</span>
        <span className="text-right">started</span>
      </div>
      {RUNS.map((r) => (
        <div key={r.id} className="grid grid-cols-[180px_70px_70px_1fr_120px] items-center gap-3 border-t border-line px-4 py-2 text-[11px] hover:bg-surface-2">
          <span className="font-mono text-fg-dim">{r.id}</span>
          <span className="mono-num text-right text-fg">{r.dur}</span>
          <span className={`text-right font-mono text-[10px] ${r.status === "fail" ? "text-red" : "text-green"}`}>{r.status}</span>
          <span className="truncate text-fg-muted">
            {r.trig}
            {r.node && <span className="ml-2 text-red">· failed at {r.node}</span>}
          </span>
          <span className="text-right font-mono text-[10px] text-fg-dim">{r.started}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   TRIGGER LIBRARY
   ========================================================================= */

function TriggerLibrary() {
  const trigs: Array<{ name: string; desc: string; tone: "cyan" | "purple" | "amber" | "red" | "blue" | "muted"; glyph: string }> = [
    { name: "Webhook", desc: "HTTP POST endpoint with secret verification", tone: "cyan", glyph: "W" },
    { name: "Cron", desc: "Schedule on a UTC cron expression", tone: "purple", glyph: "⏱" },
    { name: "Event", desc: "Internal pub/sub event bus", tone: "amber", glyph: "E" },
    { name: "Alert", desc: "Fire when an alert rule transitions", tone: "red", glyph: "!" },
    { name: "API call", desc: "Invoke programmatically via SDK", tone: "blue", glyph: "A" },
    { name: "Manual", desc: "Triggered from the dashboard", tone: "muted", glyph: "M" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Trigger types</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Drag a trigger to start a new workflow</div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        {trigs.map((t) => (
          <div key={t.name} className="flex items-start gap-2.5 bg-surface px-4 py-3 hover:bg-surface-2">
            <span
              className={`grid size-7 shrink-0 place-items-center rounded ${
                t.tone === "cyan"
                  ? "bg-cyan/15 text-cyan ring-1 ring-cyan/30"
                  : t.tone === "purple"
                  ? "bg-purple/15 text-purple ring-1 ring-purple/30"
                  : t.tone === "amber"
                  ? "bg-amber/15 text-amber ring-1 ring-amber/30"
                  : t.tone === "red"
                  ? "bg-red/15 text-red ring-1 ring-red/30"
                  : t.tone === "blue"
                  ? "bg-blue/15 text-blue ring-1 ring-blue/30"
                  : "bg-fg-muted/15 text-fg-muted ring-1 ring-line-strong"
              }`}
            >
              <span className="font-mono text-[12px] font-bold">{t.glyph}</span>
            </span>
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-fg">{t.name}</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{t.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   NODE LIBRARY
   ========================================================================= */

function NodeLibrary() {
  const nodes: Array<{ name: string; desc: string; tone: string }> = [
    { name: "Action", desc: "Execute a step", tone: "fg-muted" },
    { name: "Branch", desc: "Conditional routing", tone: "cyan" },
    { name: "Loop", desc: "For each / while", tone: "purple" },
    { name: "Wait", desc: "Sleep, until-event, until-time", tone: "amber" },
    { name: "HTTP", desc: "Outbound HTTP request", tone: "blue" },
    { name: "Database", desc: "SQL or KV operation", tone: "purple" },
    { name: "KV", desc: "Read/write edge KV", tone: "green" },
    { name: "AI", desc: "Prompt LLM via gateway", tone: "cyan" },
    { name: "Email", desc: "Send via Resend", tone: "amber" },
    { name: "Slack", desc: "Post to channel", tone: "purple" },
    { name: "Schedule", desc: "Re-enqueue", tone: "fg-muted" },
    { name: "Sub-workflow", desc: "Invoke another workflow", tone: "blue" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Node types</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 step types · drag onto canvas</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
        {nodes.map((n) => (
          <div key={n.name} className="bg-surface px-3 py-2.5 hover:bg-surface-2">
            <div className="flex items-center gap-1.5">
              <span
                className="size-1.5 rounded-full"
                style={{ background: `var(--color-${n.tone === "fg-muted" ? "fg-muted" : n.tone})` }}
              />
              <span className="text-[12px] font-medium text-fg">{n.name}</span>
            </div>
            <div className="mt-0.5 text-[10.5px] text-fg-muted">{n.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls: Array<{ name: string; desc: string; steps: number; tone: "cyan" | "amber" | "green" | "red" | "purple" | "blue" }> = [
    { name: "Incident response", desc: "Page on-call, post status, open Linear, post-mortem", steps: 7, tone: "red" },
    { name: "Customer onboarding", desc: "Identity → starter key → welcome → CRM", steps: 8, tone: "cyan" },
    { name: "Refund flow", desc: "Verify → charge reversal → notify customer + accounting", steps: 6, tone: "amber" },
    { name: "Weekly report", desc: "Aggregate metrics → PDF → email + Slack", steps: 9, tone: "purple" },
    { name: "Leaked key auto-revoke", desc: "Detect → revoke → notify owner → audit", steps: 5, tone: "green" },
    { name: "GitHub → Slack", desc: "Forward filtered events to a channel", steps: 4, tone: "blue" },
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Starter templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Bootstrap a workflow from a proven shape</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">
          Browse all →
        </a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {tpls.map((t) => (
          <div key={t.name} className="bg-surface px-5 py-4 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span
                className="size-2 rounded-sm"
                style={{ background: `var(--color-${t.tone})` }}
              />
              <span className="text-[13px] font-medium text-fg">{t.name}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{t.steps} steps</span>
            </div>
            <p className="mt-1.5 text-[11.5px] text-fg-muted">{t.desc}</p>
            <div className="mt-3 flex items-center gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Preview</button>
              <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Use template</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
