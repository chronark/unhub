import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/realtime")({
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
    <div className="space-y-16 pb-20">
      <Header />
      <Hero />
      <GlobeSection />
      <ChannelsSection />
      <SelectedChannelSection />
      <EventsSection />
      <SdkSection />
      <PersistenceSection />
      <CostSection />
    </div>
  );
}

/* =========================================================================
   Reusable bits
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">
          {title}
        </h2>
        {sub && <p className="mt-1.5 text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   1. HEADER — large, confident, one-line context
   ========================================================================= */

function Header() {
  return (
    <header className="pt-2">
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Realtime</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0 max-w-3xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Realtime
          </h1>
          <p className="mt-3 text-[17px] leading-[1.5] text-fg-muted">
            WebSocket channels powering live UIs across 14 regions.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Connection logs
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Replay window
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New channel
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   2. HERO — single primary insight + 2 supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* Hero stat */}
        <div className="bg-surface px-8 py-9">
          <Eyebrow>Live throughput</Eyebrow>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="mono-num text-[56px] font-semibold leading-none tracking-tighter text-cyan">
              8.2M
            </span>
            <span className="text-[15px] font-medium text-fg-muted">msg / sec</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[12px] text-fg-muted">
              Streaming · peak today
            </span>
          </div>
          <div className="mt-7 grid grid-cols-3 gap-6 border-t border-line pt-5">
            <HeroSub label="p50" value="4ms" />
            <HeroSub label="p95" value="8ms" />
            <HeroSub label="p99" value="12ms" tone="cyan" />
          </div>
        </div>

        {/* Connections */}
        <div className="bg-surface px-8 py-9">
          <Eyebrow>Active connections</Eyebrow>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">
              412
            </span>
            <span className="text-[15px] font-medium text-fg-muted">k</span>
          </div>
          <div className="mono-num mt-3 text-[13px] text-green">
            ↑ 4.2% vs prev period
          </div>
          <div className="mt-7 space-y-2.5 border-t border-line pt-5 text-[13px]">
            <div className="flex items-baseline justify-between">
              <span className="text-fg-muted">Presence members</span>
              <span className="mono-num text-fg">184k</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-fg-muted">Across rooms</span>
              <span className="mono-num text-fg">4.2k</span>
            </div>
          </div>
        </div>

        {/* Channels & volume */}
        <div className="bg-surface px-8 py-9">
          <Eyebrow>Channels</Eyebrow>
          <div className="mt-5 flex items-baseline gap-2">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">
              84,217
            </span>
          </div>
          <div className="mono-num mt-3 text-[13px] text-fg-muted">
            12 created in last 5m
          </div>
          <div className="mt-7 space-y-2.5 border-t border-line pt-5 text-[13px]">
            <div className="flex items-baseline justify-between">
              <span className="text-fg-muted">Messages · 24h</span>
              <span className="mono-num text-fg">412M</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-fg-muted">Bandwidth · 24h</span>
              <span className="mono-num text-fg">1.84 TB</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-fg-muted">Disconnects · 24h</span>
              <span className="mono-num text-amber">8,142</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroSub({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "cyan";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {label}
      </div>
      <div
        className={`mono-num mt-1 text-[18px] font-semibold ${
          tone === "cyan" ? "text-cyan" : "text-fg"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

/* =========================================================================
   3. CONNECTIONS GLOBE
   ========================================================================= */

function GlobeSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Geography"
        title="Connections by region"
        sub="412k connections distributed across 14 edge POPs."
        right={
          <div className="font-mono text-[12px] text-fg-muted">
            <span className="text-fg">14</span> regions ·{" "}
            <span className="text-cyan">8.2M</span> msg/s
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <WorldGrid />
        <RegionsTable />
      </div>
    </section>
  );
}

function WorldGrid() {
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
    <div>
      <div className="rounded-2xl border border-line bg-surface p-6">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const cls =
              c.level >= 4
                ? "fill-fg-muted"
                : c.level === 3
                ? "fill-fg-dim"
                : "fill-fg-dim/60";
            return (
              <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />
            );
          })}
          {hot
            .filter((h) => h.arc)
            .map((h, i) => (
              <g key={"arc" + i}>
                {hot
                  .filter((p) => p.label !== h.label)
                  .slice(0, 4)
                  .map((p, j) => (
                    <path
                      key={j}
                      d={`M${h.x * 20 + 8},${h.y * 20 + 8} Q ${(h.x + p.x) * 10 + 8},${
                        Math.min(h.y, p.y) * 20 - 12 + 8
                      } ${p.x * 20 + 8},${p.y * 20 + 8}`}
                      stroke="var(--color-cyan)"
                      strokeWidth="0.5"
                      fill="none"
                      opacity="0.32"
                    />
                  ))}
              </g>
            ))}
          {hot.map((h, i) => (
            <g key={i}>
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="6.5" fill="var(--color-cyan)" opacity="0.18">
                <animate attributeName="r" values="3.5;9;3.5" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.34;0;0.34" dur="2.4s" begin={`${i * 0.3}s`} repeatCount="indefinite" />
              </circle>
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="3" fill="var(--color-cyan)" opacity="0.55" />
              <circle cx={h.x * 20 + 8} cy={h.y * 20 + 8} r="1.4" fill="var(--color-cyan)" />
              <text x={h.x * 20 + 14} y={h.y * 20 + 7} className="font-mono fill-fg" fontSize="6.5">
                {h.label}
              </text>
              <text x={h.x * 20 + 14} y={h.y * 20 + 14} className="font-mono fill-cyan/80" fontSize="6">
                {h.count}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-4 flex flex-wrap gap-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-cyan" />
          active
        </span>
        <span>
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-muted" />
          normal
        </span>
        <span>
          <span className="mr-1.5 inline-block size-1.5 rounded-full bg-fg-dim" />
          low traffic
        </span>
      </div>
    </div>
  );
}

function RegionsTable() {
  const rows = [
    { region: "us-east-1", pop: "iad", count: 142_000, share: 100, hot: true },
    { region: "us-west-2", pop: "sfo", count: 84_000, share: 59 },
    { region: "eu-west-2", pop: "lhr", count: 78_000, share: 55 },
    { region: "eu-central-1", pop: "fra", count: 62_000, share: 43 },
    { region: "ap-south-1", pop: "bom", count: 21_000, share: 14 },
    { region: "ap-southeast-1", pop: "sin", count: 18_000, share: 12 },
    { region: "ap-southeast-2", pop: "syd", count: 12_000, share: 8 },
    { region: "sa-east-1", pop: "gru", count: 8_000, share: 5 },
  ];
  return (
    <div>
      <div className="grid grid-cols-[1fr_auto] gap-4 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Region</span>
        <span className="text-right">Connections</span>
      </div>
      {rows.map((r) => (
        <div
          key={r.pop}
          className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-3.5 last:border-b-0"
        >
          <div className="min-w-0">
            <div className="truncate font-mono text-[13px] text-fg">{r.region}</div>
            <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{r.pop}</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="h-1 w-20 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${r.hot ? "bg-cyan" : "bg-fg-muted"}`}
                style={{ width: `${r.share}%` }}
              />
            </span>
            <span className={`mono-num w-16 text-right text-[13px] ${r.hot ? "text-cyan" : "text-fg"}`}>
              {r.count.toLocaleString()}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   4. CHANNELS TABLE — fewer columns, looser rows
   ========================================================================= */

type Channel = {
  name: string;
  kind: "Public" | "Private" | "Presence" | "Encrypted";
  subs: number;
  rate: string;
  retention: string;
  e2e: boolean;
  pulse?: boolean;
  selected?: boolean;
};

const CHANNELS: Channel[] = [
  { name: "incident-warroom:SUP-2147", kind: "Presence", subs: 8, rate: "12 msg/s", retention: "last 1000", e2e: true, pulse: true, selected: true },
  { name: "presence:doc-2x8N9pQr", kind: "Presence", subs: 14, rate: "84 msg/s", retention: "none", e2e: false, pulse: true },
  { name: "chat:room-fireworks-eng", kind: "Private", subs: 38, rate: "4 msg/s", retention: "persisted", e2e: true },
  { name: "metrics:dashboard-fwks", kind: "Public", subs: 412, rate: "240 msg/s", retention: "last 100", e2e: false, pulse: true },
  { name: "cursor:doc-4mKfJa6Bv2Lh", kind: "Presence", subs: 6, rate: "412 msg/s", retention: "none", e2e: false, pulse: true },
  { name: "inbox:user-2pLwSm9aQ", kind: "Private", subs: 1, rate: "0.2 msg/s", retention: "persisted", e2e: true },
  { name: "live-feed:status", kind: "Public", subs: 12_842, rate: "8 msg/s", retention: "last 50", e2e: false },
  { name: "incident-warroom:SUP-2148", kind: "Presence", subs: 4, rate: "1 msg/s", retention: "last 1000", e2e: true },
  { name: "notifications:user-9wQrKn3v", kind: "Private", subs: 1, rate: "0.1 msg/s", retention: "persisted", e2e: true },
  { name: "realtime-quotes:public", kind: "Public", subs: 28_412, rate: "1,842 msg/s", retention: "none", e2e: false, pulse: true },
  { name: "auctions:item-7zJmRb1xY", kind: "Public", subs: 184, rate: "84 msg/s", retention: "last 100", e2e: false },
  { name: "chat:room-cal-support", kind: "Private", subs: 24, rate: "2 msg/s", retention: "persisted", e2e: true },
  { name: "presence:workspace-cal", kind: "Presence", subs: 142, rate: "47 msg/s", retention: "none", e2e: false },
  { name: "telemetry:edge-traces", kind: "Encrypted", subs: 84, rate: "2,418 msg/s", retention: "last 5000", e2e: true, pulse: true },
];

function ChannelsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Channels"
        title="Active channels"
        sub="14 of 84,217 shown · click any row to inspect."
        right={
          <div className="flex items-center gap-2">
            <input
              className="w-64 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg placeholder:text-fg-dim"
              placeholder="filter (regex)…"
            />
            <select className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2">
              <option>Any kind</option>
              <option>Public</option>
              <option>Private</option>
              <option>Presence</option>
              <option>Encrypted</option>
            </select>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.7fr_100px_90px_110px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Channel</span>
          <span>Kind</span>
          <span className="text-right">Subs</span>
          <span className="text-right">Rate</span>
          <span className="text-right">E2E</span>
        </div>
        {CHANNELS.map((c) => (
          <ChannelRow key={c.name} c={c} />
        ))}
      </div>
    </section>
  );
}

function ChannelRow({ c }: { c: Channel }) {
  const kindPill =
    c.kind === "Public"
      ? "border-fg-muted/30 bg-surface-2 text-fg-muted"
      : c.kind === "Private"
      ? "border-amber/30 bg-amber/[0.04] text-amber"
      : c.kind === "Presence"
      ? "border-cyan/30 bg-cyan/[0.04] text-cyan"
      : "border-purple/30 bg-purple/[0.04] text-purple";
  return (
    <div
      className={`grid grid-cols-[1.7fr_100px_90px_110px_70px] items-center gap-4 border-b border-line px-6 py-3.5 last:border-b-0 hover:bg-surface-2 ${
        c.selected ? "bg-cyan/[0.025] [box-shadow:inset_3px_0_0_var(--color-cyan)]" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        {c.pulse ? (
          <span className="relative flex size-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
        ) : (
          <span className="size-1.5 shrink-0 rounded-full bg-fg-dim" />
        )}
        <code
          className={`truncate font-mono text-[13px] ${
            c.selected ? "text-cyan" : c.pulse ? "text-fg" : "text-fg-muted"
          }`}
        >
          {c.name}
        </code>
      </div>
      <span
        className={`inline-flex w-fit justify-center rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${kindPill}`}
      >
        {c.kind}
      </span>
      <span className="mono-num text-right text-[13px] text-fg">{c.subs.toLocaleString()}</span>
      <span className="mono-num text-right text-[13px] text-fg-muted">{c.rate}</span>
      <span className={`text-right font-mono text-[11px] ${c.e2e ? "text-purple" : "text-fg-dim"}`}>
        {c.e2e ? "e2e" : "—"}
      </span>
    </div>
  );
}

/* =========================================================================
   5. SELECTED CHANNEL — the showpiece, with breathing room
   ========================================================================= */

function SelectedChannelSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Inspecting"
        title="incident-warroom:SUP-2147"
        sub="Presence channel · end-to-end encrypted · opened 18 minutes ago for SUP-2147 (checkout 5xx spike)."
        right={
          <div className="flex flex-wrap items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Export transcript
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Pause publishes
            </button>
            <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 font-mono text-[12px] font-semibold text-cyan hover:bg-cyan/10">
              Subscribe
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[340px_1fr]">
        {/* Left: presence + meta */}
        <div className="space-y-6">
          <PresencePanel />
          <ChannelConfigCard />
          <EncryptionCard />
          <WebhookBridgeCard />
        </div>

        {/* Right: stream + history + permissions */}
        <div className="space-y-6">
          <LiveStream />
          <HistoryScrubber />
          <PermissionsMatrix />
        </div>
      </div>
    </section>
  );
}

function PresencePanel() {
  type Peer = {
    name: string;
    av: string;
    status: "typing" | "idle" | "focused" | "paused";
    x: number;
    y: number;
  };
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
    s === "typing"
      ? { text: "text-cyan", bg: "bg-cyan", ring: "ring-cyan/40" }
      : s === "focused"
      ? { text: "text-green", bg: "bg-green", ring: "ring-green/40" }
      : s === "paused"
      ? { text: "text-amber", bg: "bg-amber", ring: "ring-amber/40" }
      : { text: "text-fg-muted", bg: "bg-fg-muted", ring: "ring-fg-muted/30" };
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <Eyebrow>Presence · 8 connected</Eyebrow>
      <div className="relative mt-4 mb-4 h-[160px] overflow-hidden rounded-md border border-line bg-surface-2">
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
                <path
                  d="M2 2 L14 8 L8 9 L6 14 Z"
                  fill="currentColor"
                  stroke="var(--color-canvas)"
                  strokeWidth="0.6"
                />
              </svg>
              <div
                className={`mt-0.5 inline-flex items-center gap-1 rounded ${t.bg}/15 px-1 py-px font-mono text-[8.5px] ${t.text} ring-1 ${t.ring}`}
              >
                <span className={`size-1 rounded-full ${t.bg}`} />
                {p.name}
              </div>
            </div>
          );
        })}
      </div>
      <div className="space-y-2">
        {peers.map((p, i) => {
          const t = tone(p.status);
          return (
            <div key={i} className="flex items-center gap-2.5 text-[13px]">
              <img src={p.av} alt="" className="!size-5 ring-2 ring-surface" />
              <span className="truncate text-fg">{p.name}</span>
              <span
                className={`ml-auto inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${t.text}`}
              >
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
    ["Persistence", "last 1000"],
    ["Max members", "50"],
    ["Rate limit / member", "10 msg/s"],
    ["Max payload", "32 KB"],
    ["Idle disconnect", "5m"],
    ["Region", "auto · multi"],
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-center justify-between">
        <Eyebrow>Channel config</Eyebrow>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">Edit</a>
      </div>
      <div className="space-y-3">
        {items.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between text-[13px]">
            <span className="text-fg-muted">{k}</span>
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
    <div className="rounded-2xl border border-purple/25 bg-purple/[0.025] p-5">
      <div className="mb-3 flex items-center justify-between">
        <Eyebrow>End-to-end encryption</Eyebrow>
        <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-purple">
          enabled
        </span>
      </div>
      <p className="mb-4 text-[13px] leading-relaxed text-fg-muted">
        Decrypt only on client. Server stores ciphertext.
      </p>
      <div className="space-y-1.5">
        {keys.map((k) => {
          const cls =
            k.tone === "active"
              ? "text-purple"
              : k.tone === "rotating"
              ? "text-cyan"
              : "text-fg-dim";
          return (
            <div
              key={k.id}
              className="flex items-center justify-between rounded border border-purple/10 bg-surface px-2.5 py-2 text-[12px]"
            >
              <code className={`font-mono ${cls}`}>{k.id}</code>
              <span className="font-mono text-[10px] text-fg-dim">{k.rotated}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WebhookBridgeCard() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-center justify-between">
        <Eyebrow>Webhook bridge</Eyebrow>
        <Link to="/v2/webhooks" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          Open
        </Link>
      </div>
      <p className="mb-4 text-[13px] leading-relaxed text-fg-muted">
        Mirror messages on this channel to{" "}
        <code className="font-mono text-fg">/app/webhooks</code> for auditing & long-term storage.
      </p>
      <div className="space-y-2">
        {[
          { ep: "audit.unkey.com/realtime", state: "delivering", count: "412 msg" },
          { ep: "siem-collector.unkey.com", state: "delivering", count: "412 msg" },
          { ep: "compliance-vault", state: "queued", count: "0 msg" },
        ].map((w) => {
          const tone = w.state === "delivering" ? "text-green" : "text-fg-dim";
          const dot = w.state === "delivering" ? "bg-green" : "bg-fg-dim";
          return (
            <div
              key={w.ep}
              className="flex items-center gap-2.5 rounded border border-line bg-surface-2 px-2.5 py-2 text-[12px]"
            >
              <span className={`size-1 rounded-full ${dot}`} />
              <code className="truncate font-mono text-fg">{w.ep}</code>
              <span className={`ml-auto font-mono text-[11px] ${tone}`}>{w.count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Live stream ---------- */

type StreamMsg = {
  ts: string;
  sender: string;
  av?: string;
  body: React.ReactNode;
  kind: "msg" | "system" | "reaction" | "typing";
  pulse?: boolean;
};

const STREAM: StreamMsg[] = [
  { ts: "10:42:18", sender: "chronark", av: A.chronark, kind: "typing", body: <span className="italic text-cyan">is typing…</span>, pulse: true },
  { ts: "10:42:14", sender: "perkinsjr", av: A.perkinsjr, kind: "msg", body: <>checkout-api 5xx is back to <code className="text-green">0.04%</code> — rolling forward looks safe</> },
  { ts: "10:41:58", sender: "ogzhanolguncu", av: A.ogzhan, kind: "msg", body: <>traces show the regression came from <code className="text-fg">stripe-sync</code> upstream timeout, not us</> },
  { ts: "10:41:42", sender: "system", kind: "system", body: <><code className="text-fg">deploy_3kFq8nR2</code> rolled back to <code className="text-fg">v2.4.3</code> in <code className="text-fg">iad</code></> },
  { ts: "10:41:32", sender: "ogzhanolguncu", av: A.ogzhan, kind: "reaction", body: <>+1 to rollback</> },
  { ts: "10:41:24", sender: "chronark", av: A.chronark, kind: "msg", body: <>rolling back. monitoring p99 fanout latency</> },
  { ts: "10:41:08", sender: "Flo4604", av: A.flo, kind: "msg", body: <>p99 latency just spiked to <span className="text-amber">412ms</span> — see <Link to="/v2/traces" className="text-cyan underline-offset-2 hover:underline">trace_4mKf2k</Link></> },
  { ts: "10:40:42", sender: "system", kind: "system", body: <><code className="text-fg">kira</code> joined channel · region <code className="text-fg">eu-west-1</code></> },
  { ts: "10:40:18", sender: "perkinsjr", av: A.perkinsjr, kind: "msg", body: <>SLO burn at <span className="text-amber">2.4%</span> · we have ~14 minutes before paging on-call</> },
  { ts: "10:39:44", sender: "chronark", av: A.chronark, kind: "msg", body: <>opening warroom for <Link to="/v2/incident" className="text-cyan underline-offset-2 hover:underline">SUP-2147</Link>. who's on?</> },
  { ts: "10:39:22", sender: "system", kind: "system", body: <>incident <code className="text-amber">SUP-2147</code> opened by <code className="text-fg">chronark</code> · severity <span className="text-amber">SEV-2</span></> },
  { ts: "10:39:18", sender: "alert-bot", kind: "system", body: <>checkout-api 5xx rate <span className="text-red">3.4%</span> exceeded SLO threshold</> },
  { ts: "10:38:52", sender: "ogzhanolguncu", av: A.ogzhan, kind: "msg", body: <>seeing the same in <code className="text-fg">eu-west-1</code> traces</> },
  { ts: "10:38:42", sender: "Flo4604", av: A.flo, kind: "msg", body: <>I see it too — concentrated in <code className="text-fg">us-east-1</code></> },
  { ts: "10:38:24", sender: "chronark", av: A.chronark, kind: "msg", body: <>5xx anomaly on <code className="text-fg">checkout-api</code> · anyone else?</> },
  { ts: "10:38:08", sender: "system", kind: "system", body: <>channel <code className="text-fg">incident-warroom:SUP-2147</code> created · presence enabled</> },
];

function LiveStream() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <Eyebrow>Live message stream</Eyebrow>
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">
            16 of 412 in window · streaming · decrypted client-side
          </div>
        </div>
        <div className="flex gap-1.5 font-mono text-[11px]">
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-2 py-1 text-cyan">all</span>
          <span className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted">msg</span>
          <span className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted">system</span>
        </div>
      </div>
      <div className="max-h-[520px] overflow-y-auto">
        {STREAM.map((m, i) => {
          const sysCls = m.kind === "system" ? "bg-amber/[0.02]" : "";
          return (
            <div
              key={i}
              className={`grid grid-cols-[72px_1fr] items-baseline gap-4 border-b border-line/50 px-6 py-3 last:border-b-0 ${
                i === 0 ? "bg-cyan/[0.04] [box-shadow:inset_3px_0_0_var(--color-cyan)]" : sysCls
              }`}
            >
              <span className="mono-num pt-0.5 font-mono text-[11px] text-fg-dim">{m.ts}</span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-1.5 text-[13px]">
                  {m.kind === "system" ? (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-amber">
                      system
                    </span>
                  ) : (
                    <>
                      {m.av && <img src={m.av} alt="" className="!size-4 translate-y-[2px]" />}
                      <span className="font-medium text-fg">{m.sender}</span>
                    </>
                  )}
                  {m.pulse && (
                    <span className="size-1 rounded-full bg-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.7)]" />
                  )}
                </div>
                <div className="mt-1 text-[13px] leading-relaxed text-fg-muted">{m.body}</div>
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
    <div className="rounded-2xl border border-line bg-surface p-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>History scrubber</Eyebrow>
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">messages / min · last 24h</div>
        </div>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[11px] text-cyan hover:bg-cyan/10">
          Replay from 10:38
        </button>
      </div>
      <div className="flex h-[80px] items-end gap-px">
        {bars.map((b, i) => {
          const cls = i >= bars.length - 4 ? "bg-cyan" : "bg-fg-dim";
          return (
            <span
              key={i}
              className={`flex-1 rounded-sm ${cls}`}
              style={{ height: `${(b / max) * 100}%`, opacity: i >= bars.length - 4 ? 1 : 0.5 }}
            />
          );
        })}
      </div>
      <div className="mt-3 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>-24h</span>
        <span>-18h</span>
        <span>-12h</span>
        <span>-6h</span>
        <span>-1h</span>
        <span className="text-cyan">now</span>
      </div>
    </div>
  );
}

function PermissionsMatrix() {
  const roles: Array<{
    role: string;
    read: boolean;
    write: boolean;
    presence: boolean;
    admin: boolean;
  }> = [
    { role: "incident-responder", read: true, write: true, presence: true, admin: true },
    { role: "engineering", read: true, write: true, presence: true, admin: false },
    { role: "support", read: true, write: true, presence: true, admin: false },
    { role: "observer", read: true, write: false, presence: true, admin: false },
    { role: "external-vendor", read: true, write: false, presence: false, admin: false },
  ];
  const cell = (v: boolean) =>
    v ? (
      <span className="grid size-5 place-items-center rounded-sm bg-green/15 font-mono text-[11px] text-green">
        ✓
      </span>
    ) : (
      <span className="grid size-5 place-items-center rounded-sm bg-surface-2 font-mono text-[11px] text-fg-dim">
        ·
      </span>
    );
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <Eyebrow>Permissions</Eyebrow>
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">5 roles · 4 actions</div>
        </div>
      </div>
      <div className="grid grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] gap-3 border-b border-line px-6 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Role</span>
        <span className="text-center">Read</span>
        <span className="text-center">Write</span>
        <span className="text-center">Presence</span>
        <span className="text-center">Admin</span>
      </div>
      {roles.map((r) => (
        <div
          key={r.role}
          className="grid grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] items-center gap-3 border-b border-line px-6 py-3 text-[13px] last:border-b-0 hover:bg-surface-2"
        >
          <span className="font-mono text-fg">{r.role}</span>
          <span className="flex justify-center">{cell(r.read)}</span>
          <span className="flex justify-center">{cell(r.write)}</span>
          <span className="flex justify-center">{cell(r.presence)}</span>
          <span className="flex justify-center">{cell(r.admin)}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   6. CONNECTION EVENTS — fewer columns, more padding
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

function EventsSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Activity"
        title="Connection events"
        sub="412k events streamed in the last 5 minutes."
        right={
          <div className="flex gap-2">
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              All
            </a>
            <a href="#" className="rounded-md border border-cyan/30 bg-cyan/[0.05] px-3 py-1.5 font-mono text-[11px] text-cyan">
              Connected
            </a>
            <a href="#" className="rounded-md border border-amber/30 bg-amber/[0.05] px-3 py-1.5 font-mono text-[11px] text-amber">
              Errors
            </a>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_140px_1fr_80px_1fr] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Timestamp</span>
          <span>Event</span>
          <span>Client</span>
          <span className="text-right">Latency</span>
          <span>Channel</span>
        </div>
        {EVENTS.map((e, i) => {
          const tone =
            e.ev === "CONNECTED"
              ? "text-cyan"
              : e.ev === "SUBSCRIBED"
              ? "text-green"
              : e.ev === "DISCONNECTED"
              ? "text-fg-dim"
              : e.ev === "ERROR"
              ? "text-red"
              : "text-purple";
          return (
            <div
              key={i}
              className="grid grid-cols-[160px_140px_1fr_80px_1fr] items-center gap-4 border-b border-line px-6 py-3 font-mono text-[12px] last:border-b-0 hover:bg-surface-2"
            >
              <span className="mono-num text-[11px] text-fg-dim">{e.ts}</span>
              <span className={`text-[11px] uppercase tracking-wider ${tone}`}>{e.ev}</span>
              <span className="truncate text-fg-muted">
                {e.client} <span className="text-fg-dim">· {e.region}</span>
              </span>
              <span
                className={`mono-num text-right ${
                  e.latency === "—" ? "text-fg-dim" : "text-fg-muted"
                }`}
              >
                {e.latency}
              </span>
              <code className="truncate text-[12px] text-fg-muted">{e.channel}</code>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   7. SDK CLIENTS
   ========================================================================= */

function SdkSection() {
  const sdks = [
    { lang: "JavaScript", ver: "0.42.1", dl: "184k", dot: "bg-amber", cmd: "npm i @unkey/realtime" },
    { lang: "React", ver: "0.18.4", dl: "98k", dot: "bg-cyan", cmd: "npm i @unkey/realtime-react" },
    { lang: "iOS / Swift", ver: "0.12.0", dl: "12k", dot: "bg-fg-muted", cmd: "swift add UnkeyRealtime" },
    { lang: "Android / Kotlin", ver: "0.11.2", dl: "8k", dot: "bg-green", cmd: "implementation 'com.unkey:realtime:0.11.2'" },
    { lang: "Go", ver: "0.4.8", dl: "24k", dot: "bg-blue", cmd: "go get github.com/unkeyed/realtime" },
    { lang: "Python", ver: "0.7.4", dl: "18k", dot: "bg-purple", cmd: "pip install unkey-realtime" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Clients"
        title="SDKs"
        sub="6 official SDKs auto-published from the spec."
        right={
          <Link to="/v2/api" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            Open in /app/api
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {sdks.map((s) => (
          <div key={s.lang} className="rounded-2xl border border-line bg-surface p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${s.dot}`} />
              <span className="text-[14px] font-medium text-fg">{s.lang}</span>
              <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-fg-muted">
                {s.ver}
              </span>
            </div>
            <code className="mb-3 block truncate rounded border border-line bg-surface-2 px-2.5 py-2 font-mono text-[11px] text-fg-muted">
              {s.cmd}
            </code>
            <div className="flex items-center justify-between font-mono text-[11px] text-fg-dim">
              <span>{s.dl} downloads · 30d</span>
              <a href="#" className="text-fg-muted hover:text-fg">docs</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   8. PERSISTENCE
   ========================================================================= */

function PersistenceSection() {
  const items = [
    { ch: "incident-warroom:SUP-2147", retention: "last 1000", target: "S3 + ClickHouse", since: "18m" },
    { ch: "chat:room-fireworks-eng", retention: "persisted · 90d", target: "Postgres", since: "3d" },
    { ch: "telemetry:edge-traces", retention: "last 5000", target: "ClickHouse", since: "1h" },
    { ch: "inbox:user-2pLwSm9aQ", retention: "persisted · 30d", target: "Postgres", since: "12d" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Persistence"
        title="Persisted channels"
        sub="4 channels mirrored to long-term storage with retention rules."
        right={
          <Link to="/v2/buckets" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            Storage targets
          </Link>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_140px_160px_80px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Channel</span>
          <span>Retention</span>
          <span>Target</span>
          <span className="text-right">Since</span>
        </div>
        {items.map((p) => (
          <div
            key={p.ch}
            className="grid grid-cols-[1.6fr_140px_160px_80px] items-center gap-4 border-b border-line px-6 py-3.5 text-[13px] last:border-b-0 hover:bg-surface-2"
          >
            <code className="truncate font-mono text-fg">{p.ch}</code>
            <span className="font-mono text-[12px] text-fg-muted">{p.retention}</span>
            <span className="font-mono text-[12px] text-fg-muted">{p.target}</span>
            <span className="mono-num text-right text-[12px] text-fg-dim">{p.since}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   9. COST CALCULATOR — period-end estimate as the lead
   ========================================================================= */

function CostSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Billing"
        title="Cost estimate"
        sub="Connections × duration × messages, projected to period end."
        right={
          <Link to="/v2/cost" className="font-mono text-[12px] text-cyan hover:underline">
            Open billing
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-cyan/25 bg-line lg:grid-cols-[1.3fr_1fr_1fr]">
        <div className="bg-cyan/[0.05] px-8 py-9">
          <Eyebrow>Period-end estimate</Eyebrow>
          <div className="mt-5 mono-num text-[44px] font-semibold leading-none tracking-tighter text-cyan">
            $6,124
          </div>
          <div className="mono-num mt-3 text-[13px] text-cyan/80">↑ 14% vs prev period</div>
          <p className="mt-7 border-t border-cyan/20 pt-5 text-[13px] text-fg-muted">
            Based on 412k connections, 184M connection-hours, and 8.2B messages MTD.
          </p>
        </div>
        <div className="bg-surface px-8 py-9">
          <Eyebrow>Connections</Eyebrow>
          <div className="mt-5 mono-num text-[28px] font-semibold tracking-tighter text-fg">412k</div>
          <div className="mono-num mt-3 text-[13px] text-fg-dim">× $0.005 / 100 conn-hr</div>
          <div className="mono-num mt-7 border-t border-line pt-5 text-[15px] text-fg">$1,484.32</div>
        </div>
        <div className="bg-surface px-8 py-9">
          <Eyebrow>Messages · MTD</Eyebrow>
          <div className="mt-5 mono-num text-[28px] font-semibold tracking-tighter text-fg">8.2B</div>
          <div className="mono-num mt-3 text-[13px] text-fg-dim">× $0.40 / 1M messages</div>
          <div className="mono-num mt-7 border-t border-line pt-5 text-[15px] text-fg">$3,284.40</div>
        </div>
      </div>
    </section>
  );
}
