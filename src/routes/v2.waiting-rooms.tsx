import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/waiting-rooms")({
  component: WaitingRoomsPage,
});

function WaitingRoomsPage() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Headline />
      <ActiveRooms />
      <FocusRoom />
      <PastRuns />
      <Scenarios />
      <AntiCheatSection />
      <Cost />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Waiting rooms</span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">
            Waiting rooms
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">
            Hold traffic in front of fragile backends during launches, drops, and sales — drain at a sustainable rate.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Templates</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New room</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HEADLINE INSIGHT + 3 BIG STATS
   ========================================================================= */

function Headline() {
  return (
    <section className="flex flex-col gap-10">
      <div className="flex items-start gap-4">
        <span className="relative mt-2 flex size-2.5 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
        </span>
        <p className="text-[18px] leading-relaxed text-fg">
          <span className="font-semibold text-cyan">fireworks-ai-launch</span> is at peak —
          <span className="mono-num"> 47,213</span> users in queue, draining at
          <span className="mono-num"> 1.2k/s</span>. Backend is healthy with 2.4× headroom.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 border-t border-line pt-10 md:grid-cols-3">
        <Stat
          eyebrow="In queue · now"
          value="47.2k"
          accent="cyan"
          note="+12k vs 5m ago"
        />
        <Stat
          eyebrow="Served · 24h"
          value="84,218"
          accent="green"
          note="drained successfully"
        />
        <Stat
          eyebrow="Avg wait · p50"
          value="4m 28s"
          note="across 4 active rooms"
        />
      </div>
    </section>
  );
}

function Stat({
  eyebrow,
  value,
  note,
  accent,
}: {
  eyebrow: string;
  value: string;
  note: string;
  accent?: "cyan" | "green" | "amber" | "red";
}) {
  const tone =
    accent === "cyan" ? "text-cyan" :
    accent === "green" ? "text-green" :
    accent === "amber" ? "text-amber" :
    accent === "red" ? "text-red" :
    "text-fg";
  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">{eyebrow}</span>
      <span className={`mono-num text-[34px] font-semibold leading-none tracking-tight ${tone}`}>{value}</span>
      <span className="text-[13px] text-fg-muted">{note}</span>
    </div>
  );
}

/* =========================================================================
   SECTION EYEBROW HELPER
   ========================================================================= */

function Eyebrow({ index, label, meta }: { index: string; label: string; meta?: string }) {
  return (
    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
      <span className="mono-num text-fg-dim">{index}</span>
      <span className="text-fg">{label}</span>
      <span className="h-px flex-1 bg-line" />
      {meta && <span className="text-fg-dim">{meta}</span>}
    </div>
  );
}

/* =========================================================================
   ACTIVE ROOMS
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
  },
];

function ActiveRooms() {
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow index="01" label="Active rooms" meta="4 configured" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {ROOMS.map((r) => <RoomCard key={r.id} r={r} />)}
      </div>
    </section>
  );
}

function RoomCard({ r }: { r: Room }) {
  const modeTone =
    r.mode === "Active" ? "text-green" :
    r.mode === "Standby" ? "text-amber" :
    "text-fg-dim";
  const statusTone =
    r.status === "peak" ? "text-red" :
    r.status === "ramping" ? "text-amber" :
    r.status === "draining" ? "text-cyan" :
    "text-fg-dim";

  return (
    <div className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-6 hover:border-line-strong">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="truncate font-mono text-[15px] font-semibold text-fg">{r.name}</span>
          <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${modeTone}`}>{r.mode}</span>
        </div>
        <span className="truncate font-mono text-[12px] text-fg-dim">{r.target}</span>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">In queue</span>
          <span className={`mono-num text-[22px] font-semibold tracking-tight ${r.status === "peak" ? "text-cyan" : "text-fg"}`}>{r.inQueue}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">ETA wait</span>
          <span className={`mono-num text-[22px] font-semibold tracking-tight ${r.status === "peak" ? "text-red" : "text-fg"}`}>{r.wait}</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Capacity</span>
          <span className="mono-num text-[14px] font-medium text-fg">{r.capacity}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4 text-[13px]">
        <span className="text-fg-muted">Served · 24h <span className="mono-num text-fg">{r.served}</span></span>
        <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${statusTone}`}>{r.status}</span>
      </div>
    </div>
  );
}

/* =========================================================================
   FOCUS · fireworks-ai-launch (the expanded room)
   ========================================================================= */

function FocusRoom() {
  return (
    <section className="flex flex-col gap-10">
      <Eyebrow index="02" label="Room detail · fireworks-ai-launch" meta="started 1h 28m ago" />

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-mono text-[28px] font-semibold tracking-tight text-fg">fireworks-ai-launch</h2>
            <div className="flex items-center gap-3 text-[13px] text-fg-muted">
              <span>target <span className="font-mono text-fg">fireworks.ai/checkout</span></span>
              <span className="text-fg-dim">·</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">Active</span>
              <span className="text-fg-dim">·</span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-red">Peak</span>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Pause room</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Disable</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas">Edit room</button>
          </div>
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

function LiveQueueVisual() {
  const avatars = ["A", "S", "M", "K", "L", "P", "T", "R", "G", "N", "B", "C"];
  return (
    <div className="flex flex-col gap-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Live queue · what users see</span>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col items-center gap-6 rounded-lg border border-line bg-surface px-8 py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-3 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">queue · live</span>
          </div>

          <div className="flex flex-col items-center gap-3">
            <span className="text-[13px] text-fg-muted">You're now in line.</span>
            <span className="mono-num text-[56px] font-semibold leading-none tracking-tight text-fg">47,213</span>
            <span className="text-[13px] text-fg-muted">people ahead of you</span>
          </div>

          <div className="w-full max-w-md">
            <div className="flex items-center justify-between font-mono text-[11px] text-fg-dim">
              <span>front</span>
              <span className="text-cyan">your spot · 47,213</span>
              <span>back · 47,224</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: "99.97%" }} />
            </div>
          </div>

          <div className="inline-flex items-center gap-2 text-[13px]">
            <span className="text-fg-muted">estimated wait</span>
            <span className="mono-num font-semibold text-fg">~12m 18s</span>
          </div>

          <div className="flex flex-col items-center gap-3 border-t border-line pt-6 w-full">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">recently let in</span>
            <div className="flex justify-center gap-1.5">
              {avatars.map((a, i) => (
                <span
                  key={i}
                  className="grid size-7 place-items-center rounded-full border border-cyan/30 bg-cyan/[0.06] font-mono text-[11px] font-semibold text-cyan"
                  style={{ opacity: 1 - i * 0.07 }}
                >
                  {a}
                </span>
              ))}
              <span className="grid size-7 place-items-center rounded-full border border-line bg-surface font-mono text-[10px] text-fg-dim">+4k</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <LiveCounter label="Arrival rate" value="+184/s" tone="amber" sub="incoming pressure" />
          <LiveCounter label="Drain rate" value="-1,200/s" tone="cyan" sub="backend throughput" />
          <LiveCounter label="Expected drain" value="12m 18s" sub="at current rate" />
          <LiveCounter label="Backend healthy" value="p99 412ms" tone="green" sub="2.4× headroom · safe" />
        </div>
      </div>
    </div>
  );
}

function LiveCounter({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: "amber" | "cyan" | "green" }) {
  const t = tone === "amber" ? "text-amber" : tone === "cyan" ? "text-cyan" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface px-5 py-4">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{label}</span>
      <span className={`mono-num text-[22px] font-semibold tracking-tight ${t}`}>{value}</span>
      <span className="text-[12px] text-fg-muted">{sub}</span>
    </div>
  );
}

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
    <div className="flex flex-col gap-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Capacity config</span>
      <div className="grid grid-cols-1 gap-y-6 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <div key={it.lbl} className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{it.lbl}</span>
            <span className={`mono-num text-[16px] font-medium ${it.tone === "green" ? "text-green" : "text-fg"}`}>{it.v}</span>
            <span className="text-[12px] text-fg-muted">{it.note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BackendHealth() {
  const probes = [
    { name: "checkout-api · gru1", p99: "412ms", status: "ok" as const, load: "62%" },
    { name: "checkout-api · iad1", p99: "388ms", status: "ok" as const, load: "58%" },
    { name: "checkout-api · cdg1", p99: "612ms", status: "warn" as const, load: "84%" },
    { name: "stripe-webhooks", p99: "188ms", status: "ok" as const, load: "41%" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Backend health probes</span>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">via /app/healthchecks →</a>
      </div>
      <div className="grid grid-cols-1 gap-y-6 gap-x-10 md:grid-cols-2 lg:grid-cols-4">
        {probes.map((p) => (
          <div key={p.name} className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <span className={`size-2 rounded-full ${p.status === "ok" ? "bg-green" : "bg-amber"}`} />
              <span className="truncate font-mono text-[14px] font-medium text-fg">{p.name}</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">p99</span>
                <span className={`mono-num text-[16px] font-medium ${p.status === "warn" ? "text-amber" : "text-fg"}`}>{p.p99}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">load</span>
                <span className={`mono-num text-[16px] font-medium ${p.status === "warn" ? "text-amber" : "text-fg"}`}>{p.load}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QueueUI() {
  const templates = [
    { id: "warm", title: "Friendly · default", body: "Hang tight! You'll be in soon.", inUse: true },
    { id: "urgent", title: "Hype · launch", body: "Launch in progress. Holding your spot.", inUse: false },
    { id: "minimal", title: "Minimal · enterprise", body: "Please wait. Estimated time below.", inUse: false },
  ];
  const langs = ["en-US", "de-DE", "fr-FR", "ja-JP", "es-ES", "pt-BR", "ko-KR", "+ 14"];
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Queue UI · customization</span>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Preview live →</a>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
        <div className="flex flex-col gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Branding</span>
          <div className="rounded-md border border-dashed border-line-strong bg-surface px-4 py-6 text-center">
            <div className="mx-auto grid size-12 place-items-center rounded-md border border-line bg-surface text-fg-dim">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm10 6.5L9.7 8 8 10l-1.5-2L4 11.5V12h8v-1.5Z"/></svg>
            </div>
            <div className="mt-3 text-[12px] text-fg-muted">drop logo · svg/png</div>
          </div>
          <div className="flex flex-col gap-2 text-[13px]">
            <div className="flex items-center justify-between">
              <span className="text-fg-muted">accent color</span>
              <span className="flex items-center gap-1.5">
                <span className="size-3 rounded-full bg-cyan ring-2 ring-cyan/30" />
                <span className="mono-num text-fg-dim">#22d3ee</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-muted">font</span>
              <span className="text-fg-dim">Inter / system</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Wait-message templates</span>
          <div className="flex flex-col gap-3">
            {templates.map((t) => (
              <div key={t.id} className={`rounded-md border px-4 py-3 ${t.inUse ? "border-cyan/40 bg-cyan/[0.04]" : "border-line bg-surface"}`}>
                <div className="flex items-center justify-between">
                  <span className="text-[14px] font-medium text-fg">{t.title}</span>
                  {t.inUse && <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">in use</span>}
                </div>
                <div className="mt-1.5 text-[13px] text-fg-muted">"{t.body}"</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Language variants</span>
          <div className="flex flex-wrap gap-1.5">
            {langs.map((l) => (
              <span key={l} className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] text-fg-muted">{l}</span>
            ))}
          </div>
          <div className="text-[13px] text-fg-muted">
            auto-detect via <code className="font-mono text-fg">Accept-Language</code>
          </div>
        </div>
      </div>
    </div>
  );
}

function QueueAnalytics() {
  const drain = [80, 200, 380, 620, 840, 1100, 1180, 1200, 1190, 1200, 1200, 1200, 1180, 1190, 1200, 1180, 1200, 1190];
  const arrive = [220, 480, 820, 1280, 1640, 1820, 1740, 1620, 1540, 1480, 1420, 1380, 1340, 1300, 1280, 1280, 1240, 1240];
  const W = 720;
  const H = 140;
  const max = Math.max(...arrive) * 1.1;
  const stepX = W / (drain.length - 1);
  const toY = (v: number) => H - (v / max) * H;
  const drainPath = drain.map((v, i) => `${i === 0 ? "M" : "L"}${i * stepX},${toY(v)}`).join(" ");
  const arrivePath = arrive.map((v, i) => `${i === 0 ? "M" : "L"}${i * stepX},${toY(v)}`).join(" ");
  const drainArea = `${drainPath} L${W},${H} L0,${H} Z`;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Queue analytics</span>
        <span className="text-[13px] text-fg-muted">last 90 minutes · 5-min buckets</span>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-5 text-[13px]">
            <span className="flex items-center gap-2"><span className="block h-0.5 w-4 bg-amber" /><span className="text-fg-muted">arrival rate</span></span>
            <span className="flex items-center gap-2"><span className="block h-0.5 w-4 bg-cyan" /><span className="text-fg-muted">drain rate</span></span>
          </div>
          <svg viewBox={`0 0 ${W} ${H + 28}`} className="w-full">
            {[0.25, 0.5, 0.75].map((p) => (
              <line key={p} x1="0" y1={H * p} x2={W} y2={H * p} stroke="var(--color-line)" strokeDasharray="2 3" />
            ))}
            <path d={drainArea} fill="var(--color-cyan)" opacity="0.10" />
            <path d={arrivePath} fill="none" stroke="var(--color-amber)" strokeWidth="1.6" />
            <path d={drainPath} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            <text x="0" y={H + 22} className="font-mono fill-fg-dim" fontSize="10">−90m</text>
            <text x={W / 2} y={H + 22} textAnchor="middle" className="font-mono fill-fg-dim" fontSize="10">−45m</text>
            <text x={W} y={H + 22} textAnchor="end" className="font-mono fill-fg-dim" fontSize="10">now</text>
          </svg>
          <div className="grid grid-cols-3 gap-6 border-t border-line pt-5">
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">peak arrival</span>
              <span className="mono-num text-[18px] font-medium text-amber">1,820/s</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">sustained drain</span>
              <span className="mono-num text-[18px] font-medium text-cyan">1,200/s</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">net buildup</span>
              <span className="mono-num text-[18px] font-medium text-red">+47k</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Wait-time percentiles</span>
          <div className="flex flex-col gap-4">
            {[
              { lbl: "p50", v: "4m 18s", pct: 28, tone: "fg" as const },
              { lbl: "p95", v: "11m 02s", pct: 73, tone: "amber" as const },
              { lbl: "p99", v: "17m 44s", pct: 95, tone: "red" as const },
            ].map((p) => (
              <div key={p.lbl} className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="font-mono text-fg-muted">{p.lbl}</span>
                  <span className={`mono-num font-medium ${p.tone === "red" ? "text-red" : p.tone === "amber" ? "text-amber" : "text-fg"}`}>{p.v}</span>
                </div>
                <div className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${p.tone === "red" ? "bg-red" : p.tone === "amber" ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-line pt-4 text-[13px] text-fg-muted">
            sample size <span className="mono-num text-fg">31,488</span> served sessions
          </div>
        </div>
      </div>
    </div>
  );
}

function BypassRules() {
  const rules = [
    { id: "byp_001", name: "VIP cookie skip queue", scope: "cookie('vip_token') = signed", hits: "412" },
    { id: "byp_002", name: "Internal-IP skip", scope: "ip.cidr IN office_cidrs", hits: "84" },
    { id: "byp_003", name: "Authenticated enterprise customers", scope: "session.tier = 'enterprise'", hits: "1,847" },
    { id: "byp_004", name: "Returning paid users", scope: "session.user_id IN paid AND ttl < 24h", hits: "612" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Bypass rules</span>
        <button className="text-[13px] text-fg-muted hover:text-fg">+ rule</button>
      </div>
      <div className="flex flex-col">
        {rules.map((r, i) => (
          <div key={r.id} className={`grid grid-cols-[1fr_auto] items-center gap-6 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-[14px] font-medium text-fg">{r.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">bypass</span>
              </div>
              <span className="truncate font-mono text-[12px] text-fg-muted">{r.scope}</span>
            </div>
            <span className="text-right text-[13px] text-fg-muted">
              <span className="mono-num text-fg">{r.hits}</span> · 24h
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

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
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Active sessions · geo distribution</span>
        <span className="text-[13px] text-fg-muted">where users are stuck · 47,213 in queue</span>
      </div>

      <svg viewBox="0 0 360 160" className="w-full max-h-[200px]">
        {Array.from({ length: 9 }, (_, y) =>
          Array.from({ length: 18 }, (_, x) => {
            const cell = cells.find((c) => c.x === x && c.y === y);
            const lvl = cell ? intensity(cell.count) : 0;
            const cls =
              lvl === 4 ? "fill-cyan" :
              lvl === 3 ? "fill-cyan/70" :
              lvl === 2 ? "fill-cyan/40" :
              lvl === 1 ? "fill-cyan/20" :
              "fill-fg-dim/15";
            return <circle key={`${x}-${y}`} cx={x * 20 + 8} cy={y * 18 + 8} r={lvl > 0 ? 2.5 : 1.4} className={cls} />;
          })
        )}
      </svg>

      <div className="grid grid-cols-1 gap-y-5 gap-x-10 md:grid-cols-3 lg:grid-cols-5">
        {[
          { c: "United States", v: "18,420", pct: 39 },
          { c: "United Kingdom", v: "8,212", pct: 17 },
          { c: "Germany", v: "6,418", pct: 14 },
          { c: "Japan", v: "4,212", pct: 9 },
          { c: "Brazil", v: "2,884", pct: 6 },
        ].map((c) => (
          <div key={c.c} className="flex flex-col gap-2">
            <span className="text-[13px] text-fg-muted">{c.c}</span>
            <span className="mono-num text-[18px] font-medium text-fg">{c.v}</span>
            <div className="h-0.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: `${c.pct * 2.5}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PreLaunchTest() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Pre-launch test mode</span>
        <Link to="/v2/synthetics" className="text-[13px] text-cyan hover:underline">/app/synthetics →</Link>
      </div>

      <div className="grid grid-cols-1 gap-y-6 gap-x-10 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">scenario</span>
          <span className="text-[14px] font-medium text-fg">peak-launch · 2,000/sec</span>
          <span className="text-[12px] text-fg-muted">ramp 0 → 2k over 90s · sustain 10m</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">target backend</span>
          <span className="text-[14px] font-medium text-fg">checkout-api · staging</span>
          <span className="text-[12px] text-fg-muted">isolated env · no real charges</span>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">last run</span>
          <span className="text-[14px] font-medium text-green">passed · p95 wait 4m 41s</span>
          <span className="text-[12px] text-fg-muted">3d ago · drain held at 1,200/s</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-5 text-[13px] text-fg-muted">
        <span>Schedule a synthetic load test against the backend before going live.</span>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas">Schedule test →</button>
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
  served: string;
  status: "succeeded" | "threshold-exceeded" | "cancelled";
};

const PAST: PastRun[] = [
  { name: "fireworks-ai-launch · prev", started: "2026-04-18 09:00", peakWait: "8m 12s", served: "84,217", status: "succeeded" },
  { name: "black-friday-checkout", started: "2025-11-29 00:00", peakWait: "22m 18s", served: "612,884", status: "threshold-exceeded" },
  { name: "concert-tickets-fwks", started: "2026-04-12 18:00", peakWait: "11m 02s", served: "188,217", status: "succeeded" },
  { name: "limited-edition-drop", started: "2026-03-22 12:00", peakWait: "6m 44s", served: "84,218", status: "succeeded" },
  { name: "concert-tickets-fwks", started: "2026-03-08 18:00", peakWait: "9m 18s", served: "147,212", status: "succeeded" },
  { name: "summer-sale-launch", started: "2026-02-14 09:00", peakWait: "14m 02s", served: "284,212", status: "threshold-exceeded" },
  { name: "early-access-beta", started: "2026-02-04 14:00", peakWait: "—", served: "1,488", status: "cancelled" },
  { name: "limited-edition-drop · v2", started: "2026-01-28 12:00", peakWait: "4m 41s", served: "47,218", status: "succeeded" },
  { name: "valentines-promo", started: "2026-02-13 09:00", peakWait: "3m 18s", served: "31,488", status: "succeeded" },
  { name: "black-friday-checkout · v0", started: "2024-11-29 00:00", peakWait: "44m 28s", served: "884,212", status: "threshold-exceeded" },
];

function PastRuns() {
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow index="03" label="Past runs" meta="10 of 38" />

      <div className="flex flex-col">
        <div className="grid grid-cols-[1.4fr_140px_110px_120px_140px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          <span>name</span>
          <span>started</span>
          <span className="text-right">peak wait</span>
          <span className="text-right">served</span>
          <span className="text-right">status</span>
        </div>
        {PAST.map((p, i) => {
          const statusCls =
            p.status === "succeeded" ? "text-green" :
            p.status === "threshold-exceeded" ? "text-amber" :
            "text-fg-dim";
          return (
            <div key={i} className="grid grid-cols-[1.4fr_140px_110px_120px_140px] items-center gap-6 border-b border-line py-4 hover:bg-surface">
              <span className="truncate font-mono text-[14px] text-fg">{p.name}</span>
              <span className="mono-num text-[13px] text-fg-muted">{p.started}</span>
              <span className="mono-num text-right text-[13px] text-fg">{p.peakWait}</span>
              <span className="mono-num text-right text-[13px] text-fg">{p.served}</span>
              <span className={`flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.14em] ${statusCls}`}>
                <span className={`size-1.5 rounded-full ${p.status === "succeeded" ? "bg-green" : p.status === "threshold-exceeded" ? "bg-amber" : "bg-fg-dim"}`} />
                {p.status}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-[13px] text-fg-muted">
        <span>showing 10 of <span className="mono-num text-fg">38</span> past runs</span>
        <a href="#" className="hover:text-fg">Export CSV →</a>
      </div>
    </section>
  );
}

/* =========================================================================
   PRE-BUILT SCENARIOS
   ========================================================================= */

function Scenarios() {
  const scenarios = [
    {
      name: "Black Friday e-commerce",
      blurb: "high-volume · long-tail · fairness emphasis",
      params: "1.2k req/s · FIFO · per-IP cap 4 · 30m queue",
    },
    {
      name: "Concert ticket drop",
      blurb: "spike-on-time · anti-bot critical",
      params: "400 req/s · FIFO · CAPTCHA bypass + JA3 · 15m queue",
    },
    {
      name: "Limited product launch",
      blurb: "scarcity · pulse-style drain",
      params: "200 req/s · FIFO · IP-rate-limit · 10m queue",
    },
    {
      name: "Software release rollout",
      blurb: "controlled exposure · regional ramp",
      params: "linked to /app/flags · cohort-based · 6h ramp",
    },
  ];
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow index="04" label="Pre-built scenarios" meta="clone and tune" />

      <div className="grid grid-cols-1 gap-y-8 gap-x-10 md:grid-cols-2">
        {scenarios.map((s) => (
          <div key={s.name} className="flex flex-col gap-3 border-t border-line pt-6">
            <span className="text-[18px] font-medium text-fg">{s.name}</span>
            <span className="text-[14px] text-fg-muted">{s.blurb}</span>
            <span className="font-mono text-[12px] text-fg-dim">{s.params}</span>
            <button className="self-start text-[13px] font-mono text-cyan hover:underline mt-2">Use scenario →</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ANTI-CHEAT
   ========================================================================= */

function AntiCheatSection() {
  const checks = [
    { name: "Bot-skipping detection", value: "412 sessions blocked · 24h", link: "/v2/bots" as const },
    { name: "Cookie-rotation tricks", value: "84 attempts blocked", link: null },
    { name: "ASN-jumping detection", value: "12 sessions flagged", link: null },
    { name: "Headless-browser signals", value: "38 sessions blocked", link: null },
    { name: "JA3 fingerprint persistence", value: "all sessions checked", link: null },
  ];
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow index="05" label="Anti-cheat" meta="546 attempts blocked · 24h" />

      <div className="flex items-baseline gap-6">
        <span className="mono-num text-[34px] font-semibold tracking-tight text-amber">0.4%</span>
        <span className="text-[14px] text-fg-muted">bypass rate · synced from <Link to="/v2/bots" className="text-cyan hover:underline">/app/bots</Link></span>
      </div>

      <div className="flex flex-col">
        {checks.map((c, i) => (
          <div key={c.name} className={`grid grid-cols-[1fr_auto] items-center gap-6 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="flex flex-col gap-1 min-w-0">
              <span className="truncate text-[14px] font-medium text-fg">{c.name}</span>
              <span className="truncate font-mono text-[12px] text-fg-muted">{c.value}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">active</span>
              {c.link && (
                <Link to={c.link} className="font-mono text-[12px] text-fg-muted hover:text-fg">view →</Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   COST
   ========================================================================= */

function Cost() {
  return (
    <section className="flex flex-col gap-8">
      <Eyebrow index="06" label="Cost" meta="$0.04 / 1k queued users" />

      <div className="grid grid-cols-1 gap-y-8 gap-x-10 md:grid-cols-3">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Today · so far</span>
          <span className="mono-num text-[28px] font-semibold tracking-tight text-fg">$4.20</span>
          <span className="text-[13px] text-fg-muted">~105k queued · 24h</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Month-to-date</span>
          <span className="mono-num text-[28px] font-semibold tracking-tight text-fg">$84.18</span>
          <span className="text-[13px] text-fg-muted">~2.1M queued · this month</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Forecast · month</span>
          <span className="mono-num text-[28px] font-semibold tracking-tight text-cyan">$248</span>
          <span className="text-[13px] text-fg-muted">if Friday-launch lands</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-5 text-[13px] text-fg-muted">
        <span>
          Cross-links:{" "}
          <Link to="/v2/cost" className="hover:text-fg">/app/cost</Link>{" · "}
          <Link to="/v2/synthetics" className="hover:text-fg">/app/synthetics</Link>{" · "}
          <Link to="/v2/bots" className="hover:text-fg">/app/bots</Link>
        </span>
        <a href="#" className="hover:text-fg">Billing details →</a>
      </div>
    </section>
  );
}
