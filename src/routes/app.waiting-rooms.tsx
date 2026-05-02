import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/waiting-rooms")({
  component: WaitingRoomsPage,
});

function WaitingRoomsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ActiveRooms />
      <ExpandedRoom />
      <PastRuns />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <PrebuiltScenarios />
        <AntiCheat />
      </div>
      <CostCard />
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
          <span className="text-fg">Waiting rooms</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Waiting rooms</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono">
            <strong className="text-fg mono-num">4</strong>
            <span className="text-fg-muted"> active rooms · </span>
            <strong className="text-cyan mono-num">47k</strong>
            <span className="text-fg-muted"> users in queue · </span>
            <strong className="text-fg mono-num">84k</strong>
            <span className="text-fg-muted"> served from queue · 24h</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Templates</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New room</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Rooms", v: "4", delta: "3 active · 1 standby", spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "In queue · now", v: "47.2k", color: "cyan" as const, delta: "↑ 12k vs 5m ago", spark: "M0,22 L20,18 L40,14 L60,9 L80,4" },
    { lbl: "Served · 24h", v: "84,218", delta: "drained successfully", color: "green" as const, spark: "M0,17 L20,16 L40,15 L60,14 L80,12" },
    { lbl: "Avg wait", v: "4m 28s", delta: "p50 · across rooms", spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
    { lbl: "Bypass rate", v: "0.4", unit: "%", delta: "anti-cheat blocked", color: "amber" as const, spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Sites", v: "8", delta: "configured for queueing", spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" :
              x.color === "cyan" ? "text-cyan" :
              x.color === "green" ? "text-green" :
              "text-fg"
            }`}
          >
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-16" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "amber" ? "var(--color-amber)"
                : x.color === "cyan" ? "var(--color-cyan)"
                : x.color === "green" ? "var(--color-green)"
                : "var(--color-fg-dim)"
              }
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
   ACTIVE ROOMS · 4 wide cards
   ========================================================================= */

type Room = {
  id: string;
  name: string;
  target: string;
  mode: "Active" | "Standby" | "Disabled";
  capacity: string;
  inQueue: string;
  wait: string;
  served: string;
  status: "draining" | "ramping" | "idle" | "peak";
  drain: string; // sparkline path
};

const ROOMS: Room[] = [
  {
    id: "fwks-launch",
    name: "fireworks-ai-launch",
    target: "fireworks.ai/checkout",
    mode: "Active",
    capacity: "1,200 req/s",
    inQueue: "47,213",
    wait: "~12m 18s",
    served: "31,488",
    status: "peak",
    drain: "M0,18 L10,12 L20,8 L30,6 L40,5 L50,5 L60,5 L70,4 L80,4",
  },
  {
    id: "bf-checkout",
    name: "black-friday-checkout",
    target: "shop.example.com/cart",
    mode: "Active",
    capacity: "800 req/s",
    inQueue: "8,418",
    wait: "~3m 42s",
    served: "28,917",
    status: "draining",
    drain: "M0,4 L10,6 L20,8 L30,10 L40,12 L50,14 L60,15 L70,17 L80,18",
  },
  {
    id: "concert-fwks",
    name: "concert-tickets-fwks",
    target: "tickets.example.com/drop",
    mode: "Active",
    capacity: "400 req/s",
    inQueue: "11,402",
    wait: "~6m 12s",
    served: "18,217",
    status: "ramping",
    drain: "M0,18 L10,16 L20,14 L30,11 L40,9 L50,7 L60,6 L70,5 L80,4",
  },
  {
    id: "limited-drop",
    name: "limited-edition-drop",
    target: "store.example.com/drop",
    mode: "Standby",
    capacity: "0 (paused)",
    inQueue: "0",
    wait: "—",
    served: "5,612",
    status: "idle",
    drain: "M0,17 L20,17 L40,17 L60,17 L80,17",
  },
];

function ActiveRooms() {
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">01</span>
        <span>Active rooms</span>
        <span className="rule" />
        <span className="text-fg-dim">4 configured</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {ROOMS.map((r, i) => <RoomCard key={r.id} r={r} expanded={i === 0} />)}
      </div>
    </section>
  );
}

function RoomCard({ r, expanded }: { r: Room; expanded?: boolean }) {
  const modeCls =
    r.mode === "Active" ? "border-green/30 bg-green/[0.06] text-green" :
    r.mode === "Standby" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    "border-line-strong bg-surface-2 text-fg-dim";
  const statusCls =
    r.status === "peak" ? "text-red" :
    r.status === "ramping" ? "text-amber" :
    r.status === "draining" ? "text-cyan" :
    "text-fg-dim";
  return (
    <div className={`relative overflow-hidden rounded-xl border bg-surface ${expanded ? "border-cyan/40 [box-shadow:0_0_28px_rgba(34,211,238,0.08)]" : "border-line"}`}>
      {expanded && (
        <span className="pointer-events-none absolute right-3 top-3 flex size-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
          <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
        </span>
      )}
      <div className="border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="truncate font-mono text-[12.5px] font-semibold text-fg">{r.name}</span>
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{r.target}</div>
        <div className="mt-1.5 flex items-center gap-2">
          <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${modeCls}`}>{r.mode}</span>
          <span className={`font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>{r.status}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-px bg-line">
        <div className="bg-surface px-4 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">capacity</div>
          <div className="mono-num mt-0.5 text-[13px] font-medium text-fg">{r.capacity}</div>
        </div>
        <div className="bg-surface px-4 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">in queue</div>
          <div className={`mono-num mt-0.5 text-[13px] font-medium ${expanded ? "text-cyan" : "text-fg"}`}>{r.inQueue}</div>
        </div>
        <div className="bg-surface px-4 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">eta wait</div>
          <div className={`mono-num mt-0.5 text-[13px] font-medium ${r.status === "peak" ? "text-red" : "text-fg"}`}>{r.wait}</div>
        </div>
        <div className="bg-surface px-4 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">served · 24h</div>
          <div className="mono-num mt-0.5 text-[13px] font-medium text-fg">{r.served}</div>
        </div>
      </div>

      <div className="border-t border-line bg-surface-2 px-4 py-2.5">
        <div className="mb-1 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>drain rate</span>
          <span className="text-fg-muted">last 30m</span>
        </div>
        <svg className="h-7 w-full" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={r.drain} fill="none" stroke={r.status === "peak" ? "var(--color-red)" : r.status === "draining" ? "var(--color-cyan)" : r.status === "ramping" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
        </svg>
      </div>
    </div>
  );
}

/* =========================================================================
   EXPANDED ROOM · fireworks-ai-launch
   ========================================================================= */

function ExpandedRoom() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-surface [box-shadow:0_0_32px_rgba(34,211,238,0.06)]">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line bg-gradient-to-b from-cyan/[0.05] to-transparent px-5 py-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[16px] font-bold tracking-wider text-fg">fireworks-ai-launch</span>
            <span className="rounded-full border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-green">Active</span>
            <span className="rounded-full border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">peak</span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-fg-muted">target: <span className="text-fg">fireworks.ai/checkout</span> · started 2026-05-01 09:14:22 UTC · 1h 28m elapsed</div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] font-medium hover:bg-surface-2">Pause room</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] font-medium hover:bg-surface-2">Disable</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1.5 text-[11px] font-semibold text-canvas">Edit room</button>
        </div>
      </div>

      <LiveQueueVisual />
      <RoomConfig />
      <BackendHealth />
      <QueueUI />
      <QueueAnalytics />
      <BypassRules />
      <ActiveSessionView />
      <PreLaunchTest />
    </section>
  );
}

/* live queue visual */
function LiveQueueVisual() {
  const avatars = ["A", "S", "M", "K", "L", "P", "T", "R", "G", "N", "B", "C"];
  return (
    <div className="border-b border-line px-5 py-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        {/* the fake queue UI */}
        <div className="rounded-xl border border-line bg-surface-2 px-6 py-8">
          <div className="text-center">
            <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-3 py-1.5">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-cyan">queue · live</span>
            </div>
            <div className="font-mono text-[11px] text-fg-muted">You're now in line.</div>
            <div className="my-3 mono-num text-[44px] font-semibold tracking-tighter text-fg leading-none">
              47,213
            </div>
            <div className="font-mono text-[11px] text-fg-muted">people ahead of you</div>

            {/* progress strip · your position */}
            <div className="mx-auto mt-5 max-w-md">
              <div className="flex items-center justify-between font-mono text-[10px] text-fg-dim">
                <span>front</span>
                <span className="text-cyan">your spot · 47,213</span>
                <span>back · 47,224</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                <span className="block h-full bg-cyan" style={{ width: "99.97%" }} />
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[11px]">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-cyan"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-1 4v4l3 2 .8-1.2L9 7.5V4H7Z"/></svg>
              <span className="text-fg-muted">estimated wait</span>
              <span className="mono-num font-semibold text-fg">~12m 18s</span>
            </div>

            {/* recently served avatar trail */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim">recently let in</div>
              <div className="flex justify-center gap-1.5">
                {avatars.map((a, i) => (
                  <span
                    key={i}
                    className="grid size-6 place-items-center rounded-full border border-cyan/30 bg-cyan/[0.06] font-mono text-[10px] font-semibold text-cyan"
                    style={{ opacity: 1 - i * 0.07 }}
                  >
                    {a}
                  </span>
                ))}
                <span className="grid size-6 place-items-center rounded-full border border-line bg-surface font-mono text-[9px] text-fg-dim">+4k</span>
              </div>
            </div>
          </div>
        </div>

        {/* live counters */}
        <div className="flex flex-col gap-2.5">
          <div className="rounded-md border border-line bg-surface px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">arrival rate</div>
            <div className="mt-0.5 mono-num text-[18px] font-semibold text-amber">+184/s</div>
            <div className="font-mono text-[10px] text-fg-muted">incoming pressure</div>
          </div>
          <div className="rounded-md border border-line bg-surface px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">drain rate</div>
            <div className="mt-0.5 mono-num text-[18px] font-semibold text-cyan">-1,200/s</div>
            <div className="font-mono text-[10px] text-fg-muted">backend throughput</div>
          </div>
          <div className="rounded-md border border-line bg-surface px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">expected drain</div>
            <div className="mt-0.5 mono-num text-[18px] font-semibold text-fg">12m 18s</div>
            <div className="font-mono text-[10px] text-fg-muted">at current rate</div>
          </div>
          <div className="rounded-md border border-green/30 bg-green/[0.04] px-4 py-3">
            <div className="font-mono text-[9px] uppercase tracking-wider text-green">backend healthy</div>
            <div className="mt-0.5 mono-num text-[14px] font-semibold text-fg">p99 lat 412ms</div>
            <div className="font-mono text-[10px] text-fg-muted">2.4× headroom · safe</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* config */
function RoomConfig() {
  const items = [
    { lbl: "target throughput", v: "1,200 req/sec", note: "to backend" },
    { lbl: "queue size", v: "unlimited", note: "no upper bound" },
    { lbl: "ordering", v: "FIFO", note: "first-in first-out" },
    { lbl: "anti-cheat", v: "enabled", note: "JA3 + IP + cookie", tone: "green" as const },
    { lbl: "session", v: "cookie-based", note: "wr_session=… · 24h ttl" },
    { lbl: "fairness", v: "per-IP-cap", note: "max 4 sessions/IP" },
  ];
  return (
    <div className="border-b border-line">
      <div className="border-b border-line px-5 py-3 text-[12px] font-mono uppercase tracking-wider text-fg-muted">
        Capacity config
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-3">
        {items.map((it) => (
          <div key={it.lbl} className="bg-surface px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{it.lbl}</div>
            <div className={`mt-0.5 mono-num text-[13px] font-medium ${it.tone === "green" ? "text-green" : "text-fg"}`}>{it.v}</div>
            <div className="font-mono text-[10px] text-fg-muted">{it.note}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* backend health */
function BackendHealth() {
  const probes = [
    { name: "checkout-api · gru1", p99: "412ms",  status: "ok" as const,  load: "62%", trend: "M0,17 L20,16 L40,16 L60,15 L80,15" },
    { name: "checkout-api · iad1", p99: "388ms",  status: "ok" as const,  load: "58%", trend: "M0,18 L20,17 L40,16 L60,16 L80,15" },
    { name: "checkout-api · cdg1", p99: "612ms",  status: "warn" as const,load: "84%", trend: "M0,18 L20,16 L40,12 L60,9  L80,6" },
    { name: "stripe-webhooks",     p99: "188ms",  status: "ok" as const,  load: "41%", trend: "M0,17 L20,17 L40,17 L60,17 L80,16" },
  ];
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Backend health probes</span>
        <span className="font-mono text-[10.5px] text-fg-dim">feeding wait estimates from <a href="#" className="text-cyan hover:underline">/app/healthchecks</a></span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {probes.map((p) => (
          <div key={p.name} className="bg-surface px-4 py-3">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${p.status === "ok" ? "bg-green" : "bg-amber"}`} />
              <span className="truncate font-mono text-[12px] font-medium text-fg">{p.name}</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">p99</div>
                <div className={`mono-num text-[13px] font-medium ${p.status === "warn" ? "text-amber" : "text-fg"}`}>{p.p99}</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">load</div>
                <div className={`mono-num text-[13px] font-medium ${p.status === "warn" ? "text-amber" : "text-fg"}`}>{p.load}</div>
              </div>
            </div>
            <svg className="mt-2 h-4 w-full" viewBox="0 0 80 22" preserveAspectRatio="none">
              <path d={p.trend} fill="none" stroke={p.status === "warn" ? "var(--color-amber)" : "var(--color-fg-muted)"} strokeWidth="1.2" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

/* queue UI customization */
function QueueUI() {
  const templates = [
    { id: "warm", title: "Friendly · default", body: "Hang tight! You'll be in soon." },
    { id: "urgent", title: "Hype · launch", body: "🚀 Launch in progress. Holding your spot." },
    { id: "minimal", title: "Minimal · enterprise", body: "Please wait. Estimated time below." },
  ];
  const langs = ["en-US", "de-DE", "fr-FR", "ja-JP", "es-ES", "pt-BR", "ko-KR", "+ 14"];
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Queue UI · customization</span>
        <a href="#" className="font-mono text-[10.5px] text-fg-muted hover:text-fg">Preview live →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[260px_1fr_220px]">
        {/* branding */}
        <div className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">branding</div>
          <div className="mt-2 rounded-md border border-dashed border-line-strong bg-surface-2 px-3 py-4 text-center">
            <div className="mx-auto grid size-10 place-items-center rounded-md border border-line bg-surface text-fg-dim">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor"><path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm10 6.5L9.7 8 8 10l-1.5-2L4 11.5V12h8v-1.5Z"/></svg>
            </div>
            <div className="mt-2 font-mono text-[10px] text-fg-muted">drop logo · svg/png</div>
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[10.5px]">
            <span className="text-fg-muted">accent color</span>
            <span className="flex items-center gap-1">
              <span className="size-3 rounded-full bg-cyan ring-2 ring-cyan/30" />
              <span className="text-fg-dim">#22d3ee</span>
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10.5px]">
            <span className="text-fg-muted">font</span>
            <span className="text-fg-dim">Inter / system</span>
          </div>
        </div>

        {/* templates */}
        <div className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">wait-message templates</div>
          <div className="mt-2 space-y-1.5">
            {templates.map((t, i) => (
              <div key={t.id} className={`rounded-md border px-3 py-2 ${i === 0 ? "border-cyan/30 bg-cyan/[0.04]" : "border-line bg-surface-2/50"}`}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold text-fg">{t.title}</span>
                  {i === 0 && <span className="rounded-full border border-cyan/30 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">in use</span>}
                </div>
                <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">"{t.body}"</div>
              </div>
            ))}
          </div>
        </div>

        {/* languages */}
        <div className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">language variants</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {langs.map((l) => (
              <span key={l} className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">{l}</span>
            ))}
          </div>
          <div className="mt-3 border-t border-line pt-2 font-mono text-[10.5px] text-fg-muted">
            auto-detect via <code className="text-fg">Accept-Language</code>
          </div>
        </div>
      </div>
    </div>
  );
}

/* analytics */
function QueueAnalytics() {
  // served-per-min chart (drain) and arrival-per-min (incoming)
  const drain = [80, 200, 380, 620, 840, 1100, 1180, 1200, 1190, 1200, 1200, 1200, 1180, 1190, 1200, 1180, 1200, 1190];
  const arrive = [220, 480, 820, 1280, 1640, 1820, 1740, 1620, 1540, 1480, 1420, 1380, 1340, 1300, 1280, 1280, 1240, 1240];
  const W = 720;
  const H = 130;
  const max = Math.max(...arrive) * 1.1;
  const stepX = W / (drain.length - 1);
  const toY = (v: number) => H - (v / max) * H;
  const drainPath = drain.map((v, i) => `${i === 0 ? "M" : "L"}${i * stepX},${toY(v)}`).join(" ");
  const arrivePath = arrive.map((v, i) => `${i === 0 ? "M" : "L"}${i * stepX},${toY(v)}`).join(" ");
  const drainArea = `${drainPath} L${W},${H} L0,${H} Z`;

  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Queue analytics</span>
        <span className="font-mono text-[10.5px] text-fg-dim">last 90 minutes · 5-min buckets</span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.6fr_1fr]">
        <div className="bg-surface px-5 py-4">
          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="text-fg-muted">arrival rate <span className="text-amber">▬</span></span>
            <span className="text-fg-muted">drain rate <span className="text-cyan">▬</span></span>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 24}`} className="mt-2 w-full">
            {[0.25, 0.5, 0.75].map((p) => (
              <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 3" />
            ))}
            <path d={drainArea} fill="var(--color-cyan)" opacity="0.10" />
            <path d={arrivePath} fill="none" stroke="var(--color-amber)" strokeWidth="1.6" />
            <path d={drainPath} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            <text x="0" y={H + 18} className="font-mono fill-fg-dim" fontSize="9">−90m</text>
            <text x={W / 2} y={H + 18} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="9">−45m</text>
            <text x={W} y={H + 18} textAnchor="end" className="font-mono fill-fg-dim" fontSize="9">now</text>
          </svg>
          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2 font-mono text-[10.5px]">
            <div>
              <div className="text-fg-dim">peak arrival</div>
              <div className="mono-num text-amber">1,820/s</div>
            </div>
            <div>
              <div className="text-fg-dim">sustained drain</div>
              <div className="mono-num text-cyan">1,200/s</div>
            </div>
            <div>
              <div className="text-fg-dim">net buildup</div>
              <div className="mono-num text-red">+47k</div>
            </div>
          </div>
        </div>

        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">wait-time percentiles</div>
          <div className="mt-2 space-y-1.5">
            {[
              { lbl: "p50", v: "4m 18s", pct: 28, tone: "fg" as const },
              { lbl: "p95", v: "11m 02s", pct: 73, tone: "amber" as const },
              { lbl: "p99", v: "17m 44s", pct: 95, tone: "red" as const },
            ].map((p) => (
              <div key={p.lbl}>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-fg-muted">{p.lbl}</span>
                  <span className={`mono-num ${p.tone === "red" ? "text-red" : p.tone === "amber" ? "text-amber" : "text-fg"}`}>{p.v}</span>
                </div>
                <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${p.tone === "red" ? "bg-red" : p.tone === "amber" ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 border-t border-line pt-2 font-mono text-[10.5px] text-fg-muted">
            sample size <span className="text-fg">31,488</span> served sessions
          </div>
        </div>
      </div>
    </div>
  );
}

/* bypass rules */
function BypassRules() {
  const rules = [
    { id: "byp_001", name: "VIP cookie skip queue", scope: "cookie('vip_token') = signed", action: "BYPASS", hits: "412" },
    { id: "byp_002", name: "Internal-IP skip", scope: "ip.cidr IN office_cidrs", action: "BYPASS", hits: "84" },
    { id: "byp_003", name: "Authenticated enterprise customers", scope: "session.tier = 'enterprise'", action: "BYPASS", hits: "1,847" },
    { id: "byp_004", name: "Returning paid users", scope: "session.user_id IN paid AND ttl < 24h", action: "BYPASS", hits: "612" },
  ];
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Bypass rules</span>
        <button className="rounded-md border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">+ rule</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {rules.map((r) => (
          <div key={r.id} className="bg-surface px-4 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[12px] font-medium text-fg">{r.name}</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">{r.action}</span>
            </div>
            <div className="mt-1 truncate font-mono text-[10px] text-fg-dim">└ {r.scope}</div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
              <span className="text-fg-dim">{r.id}</span>
              <span><span className="mono-num text-fg">{r.hits}</span> bypasses · 24h</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* active session view · geo heatmap */
function ActiveSessionView() {
  const cells = [
    { x: 1, y: 1, count: 412 },
    { x: 2, y: 1, count: 84 },
    { x: 3, y: 1, count: 1840 }, { x: 4, y: 1, count: 6212 }, { x: 5, y: 1, count: 11800 },
    { x: 6, y: 1, count: 320 },  { x: 7, y: 1, count: 84 },
    { x: 8, y: 1, count: 4280 }, { x: 9, y: 1, count: 1212 }, { x: 10, y: 1, count: 612 },
    { x: 11, y: 1, count: 220 }, { x: 12, y: 2, count: 1480 },
    { x: 13, y: 2, count: 412 },
    { x: 14, y: 2, count: 1840 },{ x: 15, y: 2, count: 6212 }, { x: 16, y: 2, count: 1320 },
    { x: 4, y: 4, count: 1840 }, { x: 5, y: 4, count: 412 },
    { x: 9, y: 4, count: 1212 }, { x: 10, y: 4, count: 412 },
    { x: 14, y: 5, count: 412 }, { x: 15, y: 5, count: 84 },
    { x: 5, y: 6, count: 612 },  { x: 6, y: 6, count: 188 },
  ];
  const max = 11800;
  const intensity = (c: number) => {
    const r = c / max;
    if (r > 0.6) return 4;
    if (r > 0.3) return 3;
    if (r > 0.1) return 2;
    return 1;
  };
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Active sessions · geo heatmap</span>
        <span className="font-mono text-[10.5px] text-fg-dim">where users are stuck · 47,213 in queue</span>
      </div>
      <div className="bg-surface-2 px-5 py-5">
        <svg viewBox="0 0 360 160" className="w-full">
          {Array.from({ length: 9 }, (_, y) =>
            Array.from({ length: 18 }, (_, x) => {
              const cell = cells.find((c) => c.x === x && c.y === y);
              const lvl = cell ? intensity(cell.count) : 0;
              const cls =
                lvl === 4 ? "fill-cyan [filter:drop-shadow(0_0_4px_var(--color-cyan))]" :
                lvl === 3 ? "fill-cyan/70" :
                lvl === 2 ? "fill-cyan/40" :
                lvl === 1 ? "fill-cyan/20" :
                "fill-fg-dim/20";
              return <circle key={`${x}-${y}`} cx={x * 20 + 8} cy={y * 18 + 8} r={lvl > 0 ? 2.5 : 1.4} className={cls} />;
            })
          )}
        </svg>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-5">
          {[
            { c: "🇺🇸 United States", v: "18,420", pct: 39 },
            { c: "🇬🇧 United Kingdom", v: "8,212", pct: 17 },
            { c: "🇩🇪 Germany", v: "6,418", pct: 14 },
            { c: "🇯🇵 Japan", v: "4,212", pct: 9 },
            { c: "🇧🇷 Brazil", v: "2,884", pct: 6 },
          ].map((c) => (
            <div key={c.c} className="rounded-md border border-line bg-surface px-3 py-2">
              <div className="text-[11px] text-fg-muted">{c.c}</div>
              <div className="mono-num mt-0.5 text-[14px] font-medium text-fg">{c.v}</div>
              <div className="mt-1 h-0.5 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-cyan" style={{ width: `${c.pct * 2.5}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* pre-launch test */
function PreLaunchTest() {
  return (
    <div>
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Pre-launch test mode</span>
        <Link to="/app/synthetics" className="font-mono text-[10.5px] text-cyan hover:underline">/app/synthetics →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">scenario</div>
          <div className="mt-0.5 font-mono text-[12px] font-medium text-fg">peak-launch · 2,000/sec</div>
          <div className="mt-1 font-mono text-[10.5px] text-fg-muted">ramp 0 → 2k over 90s · sustain 10m</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">target backend</div>
          <div className="mt-0.5 font-mono text-[12px] font-medium text-fg">checkout-api · staging</div>
          <div className="mt-1 font-mono text-[10.5px] text-fg-muted">isolated env · no real charges</div>
        </div>
        <div className="bg-surface px-4 py-3">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">last run</div>
          <div className="mt-0.5 font-mono text-[12px] font-medium text-green">passed · p95 wait 4m 41s</div>
          <div className="mt-1 font-mono text-[10.5px] text-fg-muted">3d ago · drain held at 1,200/s</div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>Schedule a synthetic load test against the backend before going live.</span>
        <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Schedule test →</button>
      </div>
    </div>
  );
}

/* =========================================================================
   PAST RUNS
   ========================================================================= */

type PastRun = {
  name: string;
  started: string;
  peakWait: string;
  peakQueue: string;
  served: string;
  dropoff: string;
  status: "succeeded" | "threshold-exceeded" | "cancelled";
};

const PAST: PastRun[] = [
  { name: "fireworks-ai-launch · prev", started: "2026-04-18 09:00", peakWait: "8m 12s",  peakQueue: "31,488", served: "84,217",  dropoff: "3.2%",  status: "succeeded" },
  { name: "black-friday-checkout",      started: "2025-11-29 00:00", peakWait: "22m 18s", peakQueue: "84,418", served: "612,884", dropoff: "12.4%", status: "threshold-exceeded" },
  { name: "concert-tickets-fwks",       started: "2026-04-12 18:00", peakWait: "11m 02s", peakQueue: "47,218", served: "188,217", dropoff: "5.8%",  status: "succeeded" },
  { name: "limited-edition-drop",       started: "2026-03-22 12:00", peakWait: "6m 44s",  peakQueue: "12,418", served: "84,218",  dropoff: "2.1%",  status: "succeeded" },
  { name: "concert-tickets-fwks",       started: "2026-03-08 18:00", peakWait: "9m 18s",  peakQueue: "31,200", served: "147,212", dropoff: "4.4%",  status: "succeeded" },
  { name: "summer-sale-launch",         started: "2026-02-14 09:00", peakWait: "14m 02s", peakQueue: "62,418", served: "284,212", dropoff: "8.4%",  status: "threshold-exceeded" },
  { name: "early-access-beta",          started: "2026-02-04 14:00", peakWait: "—",       peakQueue: "412",    served: "1,488",   dropoff: "0.8%",  status: "cancelled" },
  { name: "limited-edition-drop · v2",  started: "2026-01-28 12:00", peakWait: "4m 41s",  peakQueue: "8,418",  served: "47,218",  dropoff: "1.4%",  status: "succeeded" },
  { name: "valentines-promo",           started: "2026-02-13 09:00", peakWait: "3m 18s",  peakQueue: "4,218",  served: "31,488",  dropoff: "1.1%",  status: "succeeded" },
  { name: "black-friday-checkout · v0", started: "2024-11-29 00:00", peakWait: "44m 28s", peakQueue: "184,212",served: "884,212", dropoff: "22.4%", status: "threshold-exceeded" },
];

function PastRuns() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Past room runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 most-recent · click row for details</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">All runs →</a>
      </div>
      <div className="grid grid-cols-[1fr_140px_90px_100px_100px_80px_140px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>started</span>
        <span className="text-right">peak wait</span>
        <span className="text-right">peak queue</span>
        <span className="text-right">served</span>
        <span className="text-right">drop-off</span>
        <span className="text-right">status</span>
      </div>
      {PAST.map((p, i) => {
        const statusCls =
          p.status === "succeeded" ? "text-green" :
          p.status === "threshold-exceeded" ? "text-amber" :
          "text-fg-dim";
        const statusDot =
          p.status === "succeeded" ? "bg-green" :
          p.status === "threshold-exceeded" ? "bg-amber" :
          "bg-fg-dim";
        return (
          <div key={i} className="grid grid-cols-[1fr_140px_90px_100px_100px_80px_140px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
            <span className="truncate font-mono text-[11.5px] text-fg">{p.name}</span>
            <span className="font-mono text-[10.5px] text-fg-dim mono-num">{p.started}</span>
            <span className="mono-num text-right text-[11px] text-fg-muted">{p.peakWait}</span>
            <span className="mono-num text-right text-[11px] text-fg">{p.peakQueue}</span>
            <span className="mono-num text-right text-[11px] text-fg">{p.served}</span>
            <span className="mono-num text-right text-[11px] text-fg-muted">{p.dropoff}</span>
            <span className={`flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
              <span className={`size-1.5 rounded-full ${statusDot}`} />
              {p.status}
            </span>
          </div>
        );
      })}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        showing 10 of <strong className="text-fg">38</strong> past runs · export CSV
      </div>
    </section>
  );
}

/* =========================================================================
   PRE-BUILT SCENARIOS
   ========================================================================= */

function PrebuiltScenarios() {
  const scenarios = [
    {
      icon: "🛒",
      name: "Black Friday e-commerce",
      blurb: "high-volume · long-tail · fairness emphasis",
      params: "1.2k req/s · FIFO · per-IP cap 4 · 30m queue",
      tags: ["checkout", "stripe", "drain-paced"],
    },
    {
      icon: "🎟",
      name: "Concert ticket drop",
      blurb: "spike-on-time · anti-bot critical",
      params: "400 req/s · FIFO · CAPTCHA bypass + JA3 · 15m queue",
      tags: ["timed", "anti-bot", "vip-cookie"],
    },
    {
      icon: "📦",
      name: "Limited product launch",
      blurb: "scarcity · pulse-style drain",
      params: "200 req/s · FIFO · IP-rate-limit · 10m queue",
      tags: ["scarcity", "drop", "fairness"],
    },
    {
      icon: "🚀",
      name: "Software release rollout",
      blurb: "controlled exposure · regional ramp",
      params: "linked to /app/flags · cohort-based · 6h ramp",
      tags: ["rollout", "regional", "flag-gated"],
    },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Pre-built scenarios</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Battle-tested templates · clone and tune</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">More →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {scenarios.map((s) => (
          <div key={s.name} className="bg-surface px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="grid size-7 place-items-center rounded-md border border-line bg-surface-2 text-[14px]">{s.icon}</span>
              <div className="min-w-0">
                <div className="truncate text-[12.5px] font-medium text-fg">{s.name}</div>
                <div className="truncate text-[10.5px] text-fg-muted">{s.blurb}</div>
              </div>
            </div>
            <div className="mt-2 truncate font-mono text-[10px] text-fg-dim">{s.params}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {s.tags.map((t) => (
                <span key={t} className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted">{t}</span>
              ))}
            </div>
            <button className="mt-3 w-full rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10.5px] text-fg-muted hover:text-fg">Use scenario →</button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   ANTI-CHEAT
   ========================================================================= */

function AntiCheat() {
  const checks = [
    { name: "Bot-skipping detection", value: "412 sessions blocked · 24h", status: "active" as const, link: "/app/bots" as const },
    { name: "Cookie-rotation tricks", value: "84 attempts blocked", status: "active" as const, link: null },
    { name: "ASN-jumping detection", value: "12 sessions flagged", status: "active" as const, link: null },
    { name: "Headless-browser signals", value: "38 sessions blocked", status: "active" as const, link: null },
    { name: "JA3 fingerprint persistence", value: "all sessions checked", status: "active" as const, link: null },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Anti-cheat</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Bypass-rate <span className="text-amber">0.4%</span> · 546 cheating attempts blocked · 24h</div>
        </div>
      </div>
      {checks.map((c) => (
        <div key={c.name} className="grid grid-cols-[1fr_auto] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2">
          <div className="min-w-0">
            <div className="truncate text-[12px] font-medium text-fg">{c.name}</div>
            <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-muted">{c.value}</div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-green">active</span>
            <span className="size-1.5 rounded-full bg-green" />
            {c.link && (
              <Link to={c.link} className="ml-1 rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">view →</Link>
            )}
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        Anti-cheat policy synced from <Link to="/app/bots" className="text-cyan hover:underline">/app/bots</Link> classifier · last updated 14d ago
      </div>
    </div>
  );
}

/* =========================================================================
   COST CARD
   ========================================================================= */

function CostCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-4">
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Pricing</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-fg">$0.04 / 1k</div>
          <div className="font-mono text-[10.5px] text-fg-dim">queued users · all rooms</div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Today · so far</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-fg">$4.20</div>
          <div className="font-mono text-[10.5px] text-fg-dim">~105k queued · 24h</div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">MTD</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-fg">$84.18</div>
          <div className="font-mono text-[10.5px] text-fg-dim">~2.1M queued · this month</div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Forecast · month</div>
          <div className="mt-1 mono-num text-[18px] font-semibold text-cyan">$248</div>
          <div className="font-mono text-[10.5px] text-fg-dim">if Friday-launch lands</div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>Cross-links: <Link to="/app/cost" className="hover:text-fg">/app/cost</Link> · <Link to="/app/synthetics" className="hover:text-fg">/app/synthetics</Link> · <Link to="/app/bots" className="hover:text-fg">/app/bots</Link></span>
        <a href="#" className="text-fg-muted hover:text-fg">Billing details →</a>
      </div>
    </section>
  );
}
