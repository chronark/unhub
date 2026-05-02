import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/realtime")({
  component: RealtimePage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function RealtimePage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ConnectionsGlobe />
      <ChannelsTable />
      <SelectedChannel />
      <ConnectionEvents />
      <SdkClients />
      <PersistenceMini />
      <CostCalculator />
    </>
  );
}

/* =========================================================================
   1. HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Realtime</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Realtime</h1>
          <p className="mt-2 text-sm text-fg-muted">
            WebSocket channels for live UIs ·{" "}
            <strong className="font-mono text-fg">412k</strong> connections ·{" "}
            <strong className="font-mono text-fg">84k</strong> channels ·{" "}
            <strong className="font-mono text-cyan">8.2M</strong> messages/sec
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌨ Connection logs</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Replay window</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New channel</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. KPI STRIP — 7 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active connections", v: "412", unit: "k", delta: "↑ 4.2% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,9 L80,7" },
    { lbl: "Channels", v: "84,217", delta: "12 created · last 5m", spark: "M0,15 L20,15 L40,14 L60,13 L80,12" },
    { lbl: "Messages · 24h", v: "412", unit: "M", delta: "8.2M / sec peak", spark: "M0,18 L20,16 L40,12 L60,8 L80,4" },
    { lbl: "p99 fanout", v: "12", unit: "ms", delta: "p50 4ms · p95 8ms", color: "cyan" as const, spark: "M0,14 L20,13 L40,12 L60,13 L80,12" },
    { lbl: "Bandwidth · 24h", v: "1.84", unit: "TB", delta: "412 GB egress out", spark: "M0,16 L20,14 L40,12 L60,10 L80,8" },
    { lbl: "Disconnects · 24h", v: "8,142", delta: "0.18% involuntary", color: "amber" as const, spark: "M0,17 L20,16 L40,17 L60,15 L80,16" },
    { lbl: "Presence members", v: "184k", delta: "across 4.2k rooms", spark: "M0,15 L20,14 L40,13 L60,12 L80,11" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[11px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   3. CONNECTIONS GLOBE
   ========================================================================= */

function ConnectionsGlobe() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Active connections</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Realtime POPs · 412k connections across 14 regions</div>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg">14</strong> regions</span>
          <span>·</span>
          <span><strong className="text-cyan">8.2M</strong> msg/s</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 px-5 py-4 lg:grid-cols-[1.5fr_1fr]">
        <WorldGrid />
        <RegionsTable />
      </div>
    </section>
  );
}

function WorldGrid() {
  // 18×9 dot grid with active-connection hotspots
  const cells: Array<{ x: number; y: number; level: number }> = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) ||
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) ||
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) ||
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) ||
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) ||
        (y === 6 && x >= 14 && x <= 15);
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  const hot = [
    { x: 5, y: 2, label: "iad", count: "142k", arc: true },
    { x: 6, y: 2, label: "sfo", count: "84k" },
    { x: 9, y: 2, label: "lhr", count: "78k" },
    { x: 10, y: 2, label: "fra", count: "62k" },
    { x: 11, y: 3, label: "bom", count: "21k" },
    { x: 14, y: 3, label: "sin", count: "18k" },
    { x: 5, y: 5, label: "gru", count: "8k" },
    { x: 16, y: 6, label: "syd", count: "12k" },
  ];
  return (
    <div className="relative">
      <div className="rounded-xl border border-line bg-surface-2 p-4">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
          })}
          {/* fanout arcs */}
          {hot.filter((h) => h.arc).map((h, i) => (
            <g key={"arc" + i}>
              {hot.filter((p) => p.label !== h.label).slice(0, 4).map((p, j) => (
                <path
                  key={j}
                  d={`M${h.x * 20 + 8},${h.y * 20 + 8} Q ${(h.x + p.x) * 10 + 8},${Math.min(h.y, p.y) * 20 - 12 + 8} ${p.x * 20 + 8},${p.y * 20 + 8}`}
                  stroke="var(--color-cyan)"
                  strokeWidth="0.5"
                  fill="none"
                  opacity="0.32"
                />
              ))}
            </g>
          ))}
          {/* connection pulses */}
          {hot.map((h, i) => (
            <g key={i}>
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="6.5" fill="var(--color-cyan)" opacity="0.18">
                <animate attributeName="r" values="3.5;9;3.5" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.34;0;0.34" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="3" fill="var(--color-cyan)" opacity="0.55" />
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="1.4" fill="var(--color-cyan)" />
              <text x={h.x * 20 + 14} y={h.y * 20 + 7} className="font-mono fill-fg" fontSize="6.5">{h.label}</text>
              <text x={h.x * 20 + 14} y={h.y * 20 + 14} className="font-mono fill-cyan/80" fontSize="6">{h.count}</text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-3.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan" />active connections</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-muted" />normal POP</span>
        <span><span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-dim" />low traffic</span>
        <span className="ml-auto text-fg-dim">grid · approximate · live</span>
      </div>
    </div>
  );
}

function RegionsTable() {
  const rows = [
    { c: "🇺🇸", region: "us-east-1 · iad", count: 142_000, share: 100, hot: true },
    { c: "🇺🇸", region: "us-west-2 · sfo", count: 84_000, share: 59 },
    { c: "🇬🇧", region: "eu-west-2 · lhr", count: 78_000, share: 55 },
    { c: "🇩🇪", region: "eu-central-1 · fra", count: 62_000, share: 43 },
    { c: "🇮🇳", region: "ap-south-1 · bom", count: 21_000, share: 14 },
    { c: "🇸🇬", region: "ap-southeast-1 · sin", count: 18_000, share: 12 },
    { c: "🇦🇺", region: "ap-southeast-2 · syd", count: 12_000, share: 8 },
    { c: "🇧🇷", region: "sa-east-1 · gru", count: 8_000, share: 5 },
  ];
  return (
    <div>
      <div className="mb-2 grid grid-cols-[20px_1fr_70px_50px] gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span /><span>region · POP</span><span className="text-right">conns</span><span />
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[20px_1fr_70px_50px] items-center gap-3 border-t border-line py-2 text-xs hover:bg-surface-2 first:border-t-0">
          <span className="text-base">{r.c}</span>
          <div className="min-w-0">
            <div className="truncate font-mono text-[11px] text-fg">{r.region.split(" · ")[0]}</div>
            <div className="truncate font-mono text-[10px] text-fg-dim">{r.region.split(" · ")[1]}</div>
          </div>
          <span className={`mono-num text-right ${r.hot ? "text-cyan" : "text-fg-muted"}`}>{r.count.toLocaleString()}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${r.hot ? "bg-cyan" : "bg-fg-muted"}`} style={{ width: `${r.share}%` }} />
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   4. CHANNELS TABLE
   ========================================================================= */

type Channel = {
  name: string;
  kind: "Public" | "Private" | "Presence" | "Encrypted";
  subs: number;
  rate: string;
  bw: string;
  retention: string;
  e2e: boolean;
  pulse?: boolean;
  selected?: boolean;
};

const CHANNELS: Channel[] = [
  { name: "incident-warroom:SUP-2147", kind: "Presence", subs: 8, rate: "12 msg/s", bw: "4.2 KB/s", retention: "last 1000", e2e: true, pulse: true, selected: true },
  { name: "presence:doc-2x8N9pQr", kind: "Presence", subs: 14, rate: "84 msg/s", bw: "12 KB/s", retention: "none", e2e: false, pulse: true },
  { name: "chat:room-fireworks-eng", kind: "Private", subs: 38, rate: "4 msg/s", bw: "1.8 KB/s", retention: "persisted", e2e: true },
  { name: "metrics:dashboard-fwks", kind: "Public", subs: 412, rate: "240 msg/s", bw: "84 KB/s", retention: "last 100", e2e: false, pulse: true },
  { name: "cursor:doc-4mKfJa6Bv2Lh", kind: "Presence", subs: 6, rate: "412 msg/s", bw: "62 KB/s", retention: "none", e2e: false, pulse: true },
  { name: "inbox:user-2pLwSm9aQ", kind: "Private", subs: 1, rate: "0.2 msg/s", bw: "84 B/s", retention: "persisted", e2e: true },
  { name: "live-feed:status", kind: "Public", subs: 12_842, rate: "8 msg/s", bw: "1.2 KB/s", retention: "last 50", e2e: false },
  { name: "incident-warroom:SUP-2148", kind: "Presence", subs: 4, rate: "1 msg/s", bw: "184 B/s", retention: "last 1000", e2e: true },
  { name: "notifications:user-9wQrKn3v", kind: "Private", subs: 1, rate: "0.1 msg/s", bw: "38 B/s", retention: "persisted", e2e: true },
  { name: "realtime-quotes:public", kind: "Public", subs: 28_412, rate: "1,842 msg/s", bw: "412 KB/s", retention: "none", e2e: false, pulse: true },
  { name: "auctions:item-7zJmRb1xY", kind: "Public", subs: 184, rate: "84 msg/s", bw: "18 KB/s", retention: "last 100", e2e: false },
  { name: "chat:room-cal-support", kind: "Private", subs: 24, rate: "2 msg/s", bw: "684 B/s", retention: "persisted", e2e: true },
  { name: "presence:workspace-cal", kind: "Presence", subs: 142, rate: "47 msg/s", bw: "12 KB/s", retention: "none", e2e: false },
  { name: "telemetry:edge-traces", kind: "Encrypted", subs: 84, rate: "2,418 msg/s", bw: "184 KB/s", retention: "last 5000", e2e: true, pulse: true },
];

function ChannelsTable() {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div>
          <h3 className="text-[13px] font-semibold">Channels</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">14 of 84,217 · click row to inspect</div>
        </div>
        <div className="flex items-center gap-2">
          <input className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted placeholder:text-fg-dim" placeholder="filter channels (regex supported)..." />
          <select className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px] text-fg-muted hover:bg-surface-2">
            <option>Any kind</option>
            <option>Public</option>
            <option>Private</option>
            <option>Presence</option>
            <option>Encrypted</option>
          </select>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Sort: rate desc</a>
        </div>
      </div>
      <div className="grid grid-cols-[1.6fr_85px_70px_90px_90px_100px_70px] gap-3 border-b border-line bg-surface-2/40 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>channel</span>
        <span>kind</span>
        <span className="text-right">subs</span>
        <span className="text-right">rate</span>
        <span className="text-right">throughput</span>
        <span>retention</span>
        <span className="text-right">e2e</span>
      </div>
      {CHANNELS.map((c) => <ChannelRow key={c.name} c={c} />)}
    </section>
  );
}

function ChannelRow({ c }: { c: Channel }) {
  const kindPill =
    c.kind === "Public" ? "border-fg-muted/30 bg-surface-2 text-fg-muted" :
    c.kind === "Private" ? "border-amber/30 bg-amber/[0.04] text-amber" :
    c.kind === "Presence" ? "border-cyan/30 bg-cyan/[0.04] text-cyan" :
    "border-purple/30 bg-purple/[0.04] text-purple";
  const retentionCls =
    c.retention === "none" ? "text-fg-dim" :
    c.retention === "persisted" ? "text-green" :
    "text-fg-muted";
  return (
    <div className={`grid grid-cols-[1.6fr_85px_70px_90px_90px_100px_70px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2 ${c.selected ? "ring-1 ring-cyan/30 bg-cyan/[0.025]" : ""}`}>
      <div className="flex min-w-0 items-center gap-2">
        {c.pulse ? (
          <span className="relative flex size-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan ring-2 ring-cyan/15" />
          </span>
        ) : (
          <span className="size-1.5 shrink-0 rounded-full bg-fg-muted" />
        )}
        <code className={`truncate font-mono text-[11.5px] ${c.selected ? "text-cyan" : c.pulse ? "text-fg" : "text-fg-muted"}`}>{c.name}</code>
      </div>
      <span className={`inline-flex justify-center rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${kindPill}`}>{c.kind}</span>
      <span className="mono-num text-right text-[11px] text-fg">{c.subs.toLocaleString()}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{c.rate}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{c.bw}</span>
      <span className={`font-mono text-[10.5px] ${retentionCls}`}>{c.retention}</span>
      <span className={`text-right font-mono text-[10px] ${c.e2e ? "text-purple" : "text-fg-dim"}`}>{c.e2e ? "✓ e2e" : "—"}</span>
    </div>
  );
}

/* =========================================================================
   5. SELECTED CHANNEL · the showpiece — incident-warroom:SUP-2147
   ========================================================================= */

function SelectedChannel() {
  return (
    <section className="mb-5 overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
      <SelectedHeader />
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[320px_1fr]">
        <div className="bg-surface">
          <PresencePanel />
          <ChannelConfigCard />
          <EncryptionCard />
          <WebhookBridgeCard />
        </div>
        <div className="bg-surface">
          <LiveStream />
          <HistoryScrubber />
          <PermissionsMatrix />
        </div>
      </div>
    </section>
  );
}

function SelectedHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2/40 px-6 py-4">
      <div className="min-w-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="rounded-full border border-cyan/30 bg-cyan/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">Live channel</span>
          <span className="rounded border border-purple/30 bg-purple/[0.04] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">Presence · E2E</span>
          <span className="font-mono text-[10px] text-fg-dim">opened 18m ago</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <h2 className="font-mono text-[18px] font-semibold tracking-tight text-fg">incident-warroom:SUP-2147</h2>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <Link to="/app/incident" className="font-mono text-fg-muted hover:text-fg">SUP-2147</Link>
          <span className="text-fg-dim">·</span>
          <span className="text-fg">checkout 5xx spike</span>
          <span className="text-fg-dim">·</span>
          <span>presence · last-1000 retention · 50 max members</span>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export transcript</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⏸ Pause publishes</button>
        <Link to="/app/webhooks" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">→ Webhooks</Link>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan hover:bg-cyan/10">Subscribe</button>
      </div>
    </div>
  );
}

function PresencePanel() {
  type Peer = { name: string; av: string; status: "typing" | "idle" | "focused" | "paused"; x: number; y: number };
  const peers: Peer[] = [
    { name: "chronark", av: A.chronark, status: "typing", x: 64, y: 28 },
    { name: "perkinsjr", av: A.perkinsjr, status: "focused", x: 142, y: 64 },
    { name: "ogzhanolguncu", av: A.ogzhan, status: "focused", x: 184, y: 32 },
    { name: "Flo4604", av: A.flo, status: "idle", x: 38, y: 92 },
    { name: "andreas", av: A.chronark, status: "focused", x: 220, y: 96 },
    { name: "merlin", av: A.perkinsjr, status: "typing", x: 96, y: 116 },
    { name: "kira", av: A.ogzhan, status: "paused", x: 248, y: 56 },
    { name: "june", av: A.flo, status: "idle", x: 168, y: 132 },
  ];
  const tone = (s: Peer["status"]) =>
    s === "typing" ? { text: "text-cyan", bg: "bg-cyan", ring: "ring-cyan/40" } :
    s === "focused" ? { text: "text-green", bg: "bg-green", ring: "ring-green/40" } :
    s === "paused" ? { text: "text-amber", bg: "bg-amber", ring: "ring-amber/40" } :
    { text: "text-fg-muted", bg: "bg-fg-muted", ring: "ring-fg-muted/30" };
  return (
    <div className="border-b border-line p-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Presence · 8 connected</h4>
        <span className="font-mono text-[10px] text-fg-dim">cursors · live</span>
      </div>
      {/* shared canvas preview */}
      <div className="relative mb-3 h-[160px] overflow-hidden rounded-md border border-line bg-surface-2">
        <svg className="absolute inset-0 size-full" preserveAspectRatio="none">
          <defs>
            <pattern id="grid" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M 14 0 L 0 0 0 14" fill="none" stroke="var(--color-line)" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
        {peers.map((p, i) => {
          const t = tone(p.status);
          return (
            <div key={i} className="absolute" style={{ left: p.x, top: p.y }}>
              <svg width="16" height="16" viewBox="0 0 16 16" className={t.text}>
                <path d="M2 2 L14 8 L8 9 L6 14 Z" fill="currentColor" stroke="var(--color-canvas)" strokeWidth="0.6" />
              </svg>
              <div className={`mt-0.5 inline-flex items-center gap-1 rounded ${t.bg}/15 px-1 py-px font-mono text-[8.5px] ${t.text} ring-1 ${t.ring}`}>
                <span className={`size-1 rounded-full ${t.bg}`} />
                {p.name}
              </div>
            </div>
          );
        })}
      </div>
      {/* avatar list */}
      <div className="space-y-1.5">
        {peers.map((p, i) => {
          const t = tone(p.status);
          return (
            <div key={i} className="flex items-center gap-2 text-[11px]">
              <img src={p.av} alt="" className="!size-5 ring-2 ring-surface" />
              <span className="truncate text-fg">{p.name}</span>
              <span className={`ml-auto inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider ${t.text}`}>
                <span className={`size-1 rounded-full ${t.bg}`} />
                {p.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ChannelConfigCard() {
  const items: Array<[string, string]> = [
    ["persistence", "last 1000"],
    ["max members", "50"],
    ["rate-limit / member", "10 msg/s"],
    ["max payload", "32 KB"],
    ["idle disconnect", "5m"],
    ["region", "auto · multi"],
  ];
  return (
    <div className="border-b border-line p-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Channel config</h4>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">Edit →</a>
      </div>
      <div className="grid grid-cols-1 gap-x-3 gap-y-1.5">
        {items.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between border-b border-line/50 pb-1 text-[11px] last:border-b-0">
            <span className="font-mono uppercase tracking-wider text-fg-muted">{k}</span>
            <span className="font-mono text-fg">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EncryptionCard() {
  const keys: Array<{ id: string; rotated: string; tone: "active" | "rotating" | "retired" }> = [
    { id: "kek_4mKfJa6B…active", rotated: "rotated 14m ago", tone: "active" },
    { id: "kek_8nR2Tq…penultimate", rotated: "rotated 3h ago", tone: "active" },
    { id: "kek_2pLwSm…rotating", rotated: "auto-rotate 18m", tone: "rotating" },
    { id: "kek_7zJmRb…retired", rotated: "expired · still decrypts", tone: "retired" },
  ];
  return (
    <div className="border-b border-purple/15 bg-purple/[0.02] p-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="flex items-center gap-2 text-[12px] font-semibold text-purple">
          <span className="grid size-4 place-items-center rounded-full bg-purple/15 font-mono text-[8px] font-bold text-purple">E2E</span>
          End-to-end encryption
        </h4>
        <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-purple">enabled</span>
      </div>
      <p className="mb-2.5 text-[11px] leading-snug text-fg-muted">
        Decrypt only on client · server stores ciphertext · 4 active key rotations
      </p>
      <div className="space-y-1">
        {keys.map((k) => {
          const cls =
            k.tone === "active" ? "text-purple" :
            k.tone === "rotating" ? "text-cyan" :
            "text-fg-dim";
          return (
            <div key={k.id} className="flex items-center justify-between rounded border border-purple/10 bg-surface px-2 py-1.5 text-[10.5px]">
              <code className={`font-mono ${cls}`}>{k.id}</code>
              <span className="font-mono text-[9.5px] text-fg-dim">{k.rotated}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WebhookBridgeCard() {
  return (
    <div className="p-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Webhook bridge</h4>
        <Link to="/app/webhooks" className="font-mono text-[10px] text-fg-muted hover:text-fg">Open →</Link>
      </div>
      <p className="mb-2.5 text-[11px] leading-snug text-fg-muted">
        Mirror messages on this channel to <code className="font-mono text-fg">/app/webhooks</code> for auditing & long-term storage.
      </p>
      <div className="space-y-1.5">
        {[
          { ep: "audit.unkey.com/realtime", state: "delivering", count: "412 msg" },
          { ep: "siem-collector.unkey.com", state: "delivering", count: "412 msg" },
          { ep: "compliance-vault", state: "queued", count: "0 msg" },
        ].map((w) => {
          const tone = w.state === "delivering" ? "text-green" : "text-fg-dim";
          const dot = w.state === "delivering" ? "bg-green" : "bg-fg-dim";
          return (
            <div key={w.ep} className="flex items-center gap-2 rounded border border-line bg-surface-2 px-2 py-1.5 text-[10.5px]">
              <span className={`size-1 rounded-full ${dot}`} />
              <code className="truncate font-mono text-fg">{w.ep}</code>
              <span className={`ml-auto font-mono text-[9.5px] ${tone}`}>{w.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Live stream (right column) ---------- */

type StreamMsg = {
  ts: string;
  sender: string;
  av?: string;
  body: React.ReactNode;
  kind: "msg" | "system" | "reaction" | "typing";
  pulse?: boolean;
};

const STREAM: StreamMsg[] = [
  { ts: "10:42:18", sender: "chronark", av: A.chronark, kind: "typing", body: <span className="text-cyan italic">is typing…</span>, pulse: true },
  { ts: "10:42:14", sender: "perkinsjr", av: A.perkinsjr, kind: "msg", body: <>checkout-api 5xx is back to <code className="text-green">0.04%</code> — rolling forward looks safe</> },
  { ts: "10:41:58", sender: "ogzhanolguncu", av: A.ogzhan, kind: "msg", body: <>traces show the regression came from <code className="text-fg">stripe-sync</code> upstream timeout, not us</> },
  { ts: "10:41:42", sender: "system", kind: "system", body: <><code className="text-fg">deploy_3kFq8nR2</code> rolled back to <code className="text-fg">v2.4.3</code> in <code className="text-fg">iad</code></> },
  { ts: "10:41:32", sender: "ogzhanolguncu", av: A.ogzhan, kind: "reaction", body: <>+1 to rollback <span className="text-amber">👍</span></> },
  { ts: "10:41:24", sender: "chronark", av: A.chronark, kind: "msg", body: <>rolling back. monitoring p99 fanout latency</> },
  { ts: "10:41:08", sender: "Flo4604", av: A.flo, kind: "msg", body: <>p99 latency just spiked to <span className="text-amber">412ms</span> — see <Link to="/app/traces" className="text-cyan underline-offset-2 hover:underline">trace_4mKf2k</Link></> },
  { ts: "10:40:42", sender: "system", kind: "system", body: <><code className="text-fg">kira</code> joined channel · region <code className="text-fg">eu-west-1</code></> },
  { ts: "10:40:18", sender: "perkinsjr", av: A.perkinsjr, kind: "msg", body: <>SLO burn at <span className="text-amber">2.4%</span> · we have ~14 minutes before paging on-call</> },
  { ts: "10:39:44", sender: "chronark", av: A.chronark, kind: "msg", body: <>opening warroom for <Link to="/app/incident" className="text-cyan underline-offset-2 hover:underline">SUP-2147</Link>. who's on?</> },
  { ts: "10:39:22", sender: "system", kind: "system", body: <>incident <code className="text-amber">SUP-2147</code> opened by <code className="text-fg">chronark</code> · severity <span className="text-amber">SEV-2</span></> },
  { ts: "10:39:18", sender: "alert-bot", kind: "system", body: <>checkout-api 5xx rate <span className="text-red">3.4%</span> exceeded SLO threshold</> },
  { ts: "10:38:52", sender: "ogzhanolguncu", av: A.ogzhan, kind: "msg", body: <>seeing the same in <code className="text-fg">eu-west-1</code> traces</> },
  { ts: "10:38:42", sender: "Flo4604", av: A.flo, kind: "msg", body: <>I see it too — concentrated in <code className="text-fg">us-east-1</code></> },
  { ts: "10:38:24", sender: "chronark", av: A.chronark, kind: "msg", body: <>5xx anomaly on <code className="text-fg">checkout-api</code> · anyone else?</> },
  { ts: "10:38:08", sender: "system", kind: "system", body: <>channel <code className="text-fg">incident-warroom:SUP-2147</code> created · presence enabled</> },
];

function LiveStream() {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h4 className="text-[12px] font-semibold">Live message stream</h4>
          <div className="mt-0.5 font-mono text-[10px] text-fg-dim">16 of 412 in window · streaming · decrypted client-side</div>
        </div>
        <div className="flex gap-1.5 font-mono text-[10px]">
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-0.5 text-cyan">all</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-fg-muted">msg</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-fg-muted">system</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-fg-muted">reactions</span>
        </div>
      </div>
      <div className="max-h-[480px] divide-y divide-line/60 overflow-y-auto">
        {STREAM.map((m, i) => {
          const sysCls = m.kind === "system" ? "bg-amber/[0.02]" : "";
          return (
            <div key={i} className={`grid grid-cols-[68px_1fr] items-baseline gap-3 px-5 py-2 ${i === 0 ? "bg-cyan/[0.04] [box-shadow:inset_3px_0_0_var(--color-cyan)]" : sysCls}`}>
              <span className="mono-num pt-0.5 font-mono text-[9.5px] text-fg-dim">{m.ts}</span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-1.5 text-[11px]">
                  {m.kind === "system" ? (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-amber">system</span>
                  ) : (
                    <>
                      {m.av && <img src={m.av} alt="" className="!size-4 translate-y-[2px]" />}
                      <span className="font-medium text-fg">{m.sender}</span>
                    </>
                  )}
                  {m.pulse && <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.7)]" />}
                </div>
                <div className="mt-0.5 text-[11.5px] leading-snug text-fg-muted">{m.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HistoryScrubber() {
  const bars = [4, 6, 8, 5, 7, 9, 12, 14, 18, 22, 28, 32, 38, 42, 48, 52, 58, 62, 68, 74, 84, 92, 98, 88];
  const max = 100;
  return (
    <div className="border-t border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">History scrubber</h4>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-muted">
          <span>messages / min · last 24h</span>
          <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-0.5 text-cyan hover:bg-cyan/10">⏵ replay from 10:38</button>
        </div>
      </div>
      <div className="rounded-md border border-line bg-surface-2 p-3">
        <div className="flex h-[64px] items-end gap-px">
          {bars.map((b, i) => {
            const cls = i >= bars.length - 4 ? "bg-cyan" : "bg-fg-dim";
            return <span key={i} className={`flex-1 rounded-sm ${cls}`} style={{ height: `${(b / max) * 100}%`, opacity: i >= bars.length - 4 ? 1 : 0.5 }} />;
          })}
        </div>
        <div className="mt-2 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>-24h</span>
          <span>-18h</span>
          <span>-12h</span>
          <span>-6h</span>
          <span>-1h</span>
          <span className="text-cyan">now</span>
        </div>
      </div>
    </div>
  );
}

function PermissionsMatrix() {
  const roles: Array<{ role: string; read: boolean; write: boolean; presence: boolean; admin: boolean }> = [
    { role: "incident-responder", read: true, write: true, presence: true, admin: true },
    { role: "engineering", read: true, write: true, presence: true, admin: false },
    { role: "support", read: true, write: true, presence: true, admin: false },
    { role: "observer", read: true, write: false, presence: true, admin: false },
    { role: "external-vendor", read: true, write: false, presence: false, admin: false },
  ];
  const cell = (v: boolean) => v
    ? <span className="grid size-4 place-items-center rounded-sm bg-green/15 font-mono text-[10px] text-green">✓</span>
    : <span className="grid size-4 place-items-center rounded-sm bg-surface-2 font-mono text-[10px] text-fg-dim">·</span>;
  return (
    <div className="border-t border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Permissions</h4>
        <span className="font-mono text-[10px] text-fg-muted">5 roles · 4 actions</span>
      </div>
      <div className="overflow-hidden rounded-md border border-line">
        <div className="grid grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] gap-2 bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>role</span>
          <span className="text-center">read</span>
          <span className="text-center">write</span>
          <span className="text-center">presence</span>
          <span className="text-center">admin</span>
        </div>
        {roles.map((r) => (
          <div key={r.role} className="grid grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] items-center gap-2 border-t border-line px-3 py-1.5 text-[11px] hover:bg-surface-2">
            <span className="font-mono text-fg">{r.role}</span>
            <span className="flex justify-center">{cell(r.read)}</span>
            <span className="flex justify-center">{cell(r.write)}</span>
            <span className="flex justify-center">{cell(r.presence)}</span>
            <span className="flex justify-center">{cell(r.admin)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   6. CONNECTION EVENTS STREAM
   ========================================================================= */

type ConnEvent = {
  ts: string;
  ev: "CONNECTED" | "SUBSCRIBED" | "DISCONNECTED" | "ERROR" | "PRESENCE-CHANGE";
  client: string;
  latency: string;
  region: string;
  channel: string;
};

const EVENTS: ConnEvent[] = [
  { ts: "10:42:18.412", ev: "PRESENCE-CHANGE", client: "Chrome 124 · macOS", latency: "4ms", region: "iad", channel: "incident-warroom:SUP-2147" },
  { ts: "10:42:18.184", ev: "SUBSCRIBED", client: "node@unkey-sdk/0.42", latency: "8ms", region: "fra", channel: "metrics:dashboard-fwks" },
  { ts: "10:42:17.842", ev: "CONNECTED", client: "Chrome 124 · iOS", latency: "12ms", region: "lhr", channel: "—" },
  { ts: "10:42:17.418", ev: "SUBSCRIBED", client: "Safari 17 · iOS", latency: "6ms", region: "iad", channel: "presence:doc-2x8N9pQr" },
  { ts: "10:42:16.984", ev: "DISCONNECTED", client: "Firefox 124 · Linux", latency: "—", region: "fra", channel: "chat:room-fireworks-eng" },
  { ts: "10:42:16.612", ev: "ERROR", client: "node@unkey-sdk/0.38", latency: "—", region: "syd", channel: "auctions:item-7zJmRb1xY" },
  { ts: "10:42:16.184", ev: "CONNECTED", client: "Chrome 124 · Windows", latency: "18ms", region: "iad", channel: "—" },
  { ts: "10:42:15.842", ev: "SUBSCRIBED", client: "Edge 124 · Windows", latency: "11ms", region: "fra", channel: "live-feed:status" },
  { ts: "10:42:15.418", ev: "PRESENCE-CHANGE", client: "Safari 17 · macOS", latency: "5ms", region: "iad", channel: "presence:workspace-cal" },
  { ts: "10:42:14.984", ev: "DISCONNECTED", client: "go-rt/0.4", latency: "—", region: "bom", channel: "telemetry:edge-traces" },
  { ts: "10:42:14.612", ev: "CONNECTED", client: "iOS-rt/0.3", latency: "22ms", region: "sin", channel: "—" },
  { ts: "10:42:14.184", ev: "SUBSCRIBED", client: "Chrome 124 · Android", latency: "14ms", region: "bom", channel: "notifications:user-9wQrKn3v" },
];

function ConnectionEvents() {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Connection events</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">412k connection events · last 5 minutes · streaming</div>
        </div>
        <div className="flex gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">All</a>
          <a href="#" className="rounded-md border border-cyan/30 bg-cyan/[0.05] px-2.5 py-1 font-mono text-[10px] text-cyan">Connected</a>
          <a href="#" className="rounded-md border border-amber/30 bg-amber/[0.05] px-2.5 py-1 font-mono text-[10px] text-amber">Errors</a>
        </div>
      </div>
      <div className="grid grid-cols-[150px_120px_1fr_70px_70px_1fr] gap-3 border-b border-line bg-surface-2/40 px-5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>event</span>
        <span>client UA</span>
        <span className="text-right">latency</span>
        <span>region</span>
        <span>channel</span>
      </div>
      {EVENTS.map((e, i) => {
        const tone =
          e.ev === "CONNECTED" ? "text-cyan" :
          e.ev === "SUBSCRIBED" ? "text-green" :
          e.ev === "DISCONNECTED" ? "text-fg-dim" :
          e.ev === "ERROR" ? "text-red" :
          "text-purple";
        return (
          <div key={i} className="grid grid-cols-[150px_120px_1fr_70px_70px_1fr] items-center gap-3 border-t border-line px-5 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="mono-num text-[10.5px] text-fg-dim">{e.ts}</span>
            <span className={`text-[10.5px] uppercase tracking-wider ${tone}`}>{e.ev}</span>
            <span className="truncate text-fg-muted">{e.client}</span>
            <span className={`mono-num text-right ${e.latency === "—" ? "text-fg-dim" : "text-fg-muted"}`}>{e.latency}</span>
            <span className="text-fg-dim">{e.region}</span>
            <code className="truncate text-[10.5px] text-fg-muted">{e.channel}</code>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   7. SDK CLIENTS
   ========================================================================= */

function SdkClients() {
  const sdks = [
    { lang: "JavaScript", ver: "0.42.1", dl: "184k", dot: "bg-amber", cmd: "npm i @unkey/realtime" },
    { lang: "React", ver: "0.18.4", dl: "98k", dot: "bg-cyan", cmd: "npm i @unkey/realtime-react" },
    { lang: "iOS / Swift", ver: "0.12.0", dl: "12k", dot: "bg-fg-muted", cmd: "swift add UnkeyRealtime" },
    { lang: "Android / Kotlin", ver: "0.11.2", dl: "8k", dot: "bg-green", cmd: "implementation 'com.unkey:realtime:0.11.2'" },
    { lang: "Go", ver: "0.4.8", dl: "24k", dot: "bg-blue", cmd: "go get github.com/unkeyed/realtime" },
    { lang: "Python", ver: "0.7.4", dl: "18k", dot: "bg-purple", cmd: "pip install unkey-realtime" },
  ];
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">SDK clients</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">6 official SDKs · auto-published from spec</div>
        </div>
        <Link to="/app/api" className="font-mono text-[10px] text-fg-muted hover:text-fg">Open in /app/api →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {sdks.map((s) => (
          <div key={s.lang} className="bg-surface px-5 py-3.5">
            <div className="mb-1 flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${s.dot}`} />
              <span className="text-[12.5px] font-medium text-fg">{s.lang}</span>
              <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{s.ver}</span>
            </div>
            <code className="mb-2 block truncate rounded border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted">{s.cmd}</code>
            <div className="flex items-center justify-between font-mono text-[10px] text-fg-dim">
              <span>{s.dl} downloads · 30d</span>
              <a href="#" className="text-fg-muted hover:text-fg">docs →</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   8. PERSISTENCE MINI-SECTION
   ========================================================================= */

function PersistenceMini() {
  const items = [
    { ch: "incident-warroom:SUP-2147", retention: "last 1000", target: "S3 + ClickHouse", since: "18m" },
    { ch: "chat:room-fireworks-eng", retention: "persisted · 90d", target: "Postgres", since: "3d" },
    { ch: "telemetry:edge-traces", retention: "last 5000", target: "ClickHouse", since: "1h" },
    { ch: "inbox:user-2pLwSm9aQ", retention: "persisted · 30d", target: "Postgres", since: "12d" },
  ];
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Persistence</h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">4 channels persisted to /app/streams · retention rules below</div>
        </div>
        <Link to="/app/buckets" className="font-mono text-[10px] text-fg-muted hover:text-fg">Storage targets →</Link>
      </div>
      <div className="grid grid-cols-[1.6fr_120px_140px_70px] gap-3 border-b border-line bg-surface-2/40 px-5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>channel</span>
        <span>retention</span>
        <span>target</span>
        <span className="text-right">since</span>
      </div>
      {items.map((p) => (
        <div key={p.ch} className="grid grid-cols-[1.6fr_120px_140px_70px] items-center gap-3 border-t border-line px-5 py-2 text-[11px] hover:bg-surface-2">
          <code className="truncate font-mono text-fg">{p.ch}</code>
          <span className="font-mono text-[10.5px] text-fg-muted">{p.retention}</span>
          <span className="font-mono text-[10.5px] text-fg-muted">{p.target}</span>
          <span className="mono-num text-right text-[10.5px] text-fg-dim">{p.since}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   9. COST CALCULATOR
   ========================================================================= */

function CostCalculator() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/25 bg-gradient-to-br from-cyan/[0.03] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/15 px-5 py-3">
        <div>
          <h3 className="flex items-center gap-2 text-[13px] font-semibold text-cyan">
            <span className="grid size-4 place-items-center rounded-full bg-cyan/15 font-mono text-[8px] font-bold text-cyan">$</span>
            Cost calculator
          </h3>
          <div className="mt-0.5 font-mono text-[10.5px] text-fg-dim">connections × duration × messages = MTD estimate</div>
        </div>
        <Link to="/app/cost" className="font-mono text-[10px] text-cyan hover:underline">Open billing →</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-4">
        <Cost
          k="connections"
          v="412k"
          mul="× $0.005 / 100 conn-hr"
          rs="$1,484.32"
        />
        <Cost
          k="connection hours"
          v="184M"
          mul="MTD · avg 12.4h / conn"
          rs="—"
        />
        <Cost
          k="messages · MTD"
          v="8.2B"
          mul="× $0.40 / 1M messages"
          rs="$3,284.40"
        />
        <Cost
          k="estimate · period end"
          v="$6,124"
          mul="↑ 14% vs prev period"
          rs=""
          accent
        />
      </div>
    </section>
  );
}

function Cost({ k, v, mul, rs, accent }: { k: string; v: string; mul: string; rs: string; accent?: boolean }) {
  return (
    <div className={`px-4 py-3.5 ${accent ? "bg-cyan/[0.06]" : "bg-surface"}`}>
      <div className={`font-mono text-[10px] font-medium uppercase tracking-wider ${accent ? "text-cyan" : "text-fg-muted"}`}>{k}</div>
      <div className={`mono-num mt-1 text-[22px] font-semibold tracking-tighter ${accent ? "text-cyan" : "text-fg"}`}>{v}</div>
      <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{mul}</div>
      {rs && <div className={`mt-2 border-t border-line/60 pt-1.5 font-mono text-[11px] ${accent ? "text-cyan" : "text-fg-muted"}`}>{rs}</div>}
    </div>
  );
}
