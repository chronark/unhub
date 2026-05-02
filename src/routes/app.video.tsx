import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/video")({
  component: VideoPage,
});

function VideoPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <LiveStreamsStrip />
      <FilterBar />
      <VideoLibrary />
      <SelectedVideo />
      <LiveStreamingCard />
      <PlaybackAnalytics />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CostCard />
        <CdnEdgeCard />
      </div>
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Video</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Stream platform · <strong className="text-fg">412</strong> videos ·{" "}
          <strong className="text-fg">84k</strong> viewer-hours / 24h ·{" "}
          <strong className="text-fg">4.2 PB</strong> streamed lifetime ·{" "}
          <strong className="text-fg">HLS + LL-HLS</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/cdn" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Edge</Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
        <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3 py-2 text-[13px] font-medium text-cyan hover:bg-cyan/20">● Go live</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Upload</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 7 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Videos", v: "412", delta: "↑ 8 today", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Total minutes", v: "47", unit: "k", delta: "encoded · all formats", spark: "M0,18 L20,17 L40,16 L60,14 L80,13" },
    { lbl: "Viewers · 24h", v: "84", unit: "k", delta: "↑ 18% vs prev", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "Storage", v: "412", unit: "TB", delta: "↑ 4 TB this week", spark: "M0,22 L20,19 L40,16 L60,13 L80,10" },
    { lbl: "Bandwidth · 24h", v: "412", unit: "GB", delta: "↑ 12% vs prev", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "Avg watch time", v: "4m", unit: "22s", delta: "↑ 8s vs prev", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Live streams", v: "2", delta: "active · 4.2k watching", color: "cyan" as const, spark: "M0,17 L20,12 L40,8 L60,4 L80,4" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   LIVE STREAMS STRIP — 2 active live streams
   ========================================================================= */

function LiveStreamsStrip() {
  const streams = [
    {
      name: "fireworks-ai-keynote-live",
      id: "live_fwks_8a2b4f",
      viewers: "4,218",
      elapsed: "12 min",
      res: "1080p · HEVC",
      bitrate: "6.4 Mbps",
      grad: "from-cyan/30 via-blue/25 to-purple/30",
      audience: "public",
    },
    {
      name: "internal-allhands-stream",
      id: "live_int_5e9c2d",
      viewers: "47",
      elapsed: "38 min",
      res: "720p · H.264",
      bitrate: "2.8 Mbps",
      grad: "from-purple/25 via-amber/20 to-cyan/25",
      audience: "internal · sso",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
      {streams.map((s) => (
        <div key={s.id} className="group relative overflow-hidden rounded-xl border border-cyan/20 bg-surface">
          <div className={`relative aspect-[16/6] w-full bg-gradient-to-br ${s.grad}`}>
            <div className="absolute inset-0 grid place-items-center">
              <svg viewBox="0 0 24 24" className="size-10 text-fg/30" fill="none" stroke="currentColor" strokeWidth="1">
                <polygon points="5 3 19 12 5 21 5 3" fill="currentColor" />
              </svg>
            </div>
            <div className="absolute left-3 top-3 flex items-center gap-1.5">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-red" />
              </span>
              <span className="rounded border border-red/40 bg-canvas/70 px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-red backdrop-blur-sm">live</span>
              <span className="rounded border border-line-strong bg-canvas/70 px-1.5 py-px font-mono text-[10px] text-fg-muted backdrop-blur-sm">{s.elapsed}</span>
            </div>
            <div className="absolute right-3 top-3 rounded border border-line-strong bg-canvas/70 px-1.5 py-px font-mono text-[10px] text-fg backdrop-blur-sm">
              {s.res}
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded border border-line-strong bg-canvas/70 px-2.5 py-1.5 font-mono text-[11px] backdrop-blur-sm">
              <span className="flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" className="size-3 text-fg-muted" fill="currentColor"><circle cx="12" cy="12" r="3" /></svg>
                <span className="text-fg">{s.viewers}</span>
                <span className="text-fg-dim">concurrent</span>
              </span>
              <span className="text-fg-muted">{s.bitrate}</span>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-line px-4 py-2.5">
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium">{s.name}</div>
              <div className="font-mono text-[10px] text-fg-dim">{s.id} · {s.audience}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">share</button>
              <button className="rounded border border-red/30 bg-red/10 px-2 py-1 font-mono text-[10px] text-red hover:bg-red/20">end</button>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "412", true], ["Ready", "402"], ["Encoding", "8"], ["Live", "2"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by title · ID · transcript
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Format</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Tag</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Sort · views</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   VIDEO LIBRARY — 14 cards
   ========================================================================= */

const GRADS = [
  "from-cyan/30 via-blue/20 to-purple/30",
  "from-purple/30 via-pink/20 to-amber/20",
  "from-green/25 via-cyan/20 to-blue/30",
  "from-amber/30 via-red/20 to-purple/25",
  "from-blue/30 via-purple/25 to-cyan/20",
  "from-cyan/25 via-green/20 to-blue/25",
  "from-red/25 via-amber/20 to-purple/20",
  "from-purple/30 via-cyan/20 to-green/20",
  "from-amber/25 via-purple/20 to-blue/30",
  "from-green/30 via-blue/20 to-cyan/30",
  "from-pink/25 via-purple/30 to-cyan/20",
  "from-blue/25 via-cyan/30 to-green/25",
  "from-cyan/30 via-purple/20 to-amber/20",
  "from-green/20 via-cyan/30 to-blue/25",
];

type Vid = {
  id: string;
  name: string;
  duration: string;
  format: "MP4" | "HLS" | "AV1";
  views: string;
  status: "ready" | "encoding" | "live";
  pct?: number;
  grad: string;
  selected?: boolean;
};

const VIDEOS: Vid[] = [
  { id: "vid_8a2b4f9c", name: "Welcome to Unkey", duration: "3:42", format: "HLS", views: "12.4k", status: "ready", grad: GRADS[0] },
  { id: "vid_5e9c2d1a", name: "Q1 2026 product update", duration: "28:14", format: "HLS", views: "8.2k", status: "ready", grad: GRADS[1] },
  { id: "vid_2f7e8d3b", name: "Why we built shadow traffic", duration: "12:08", format: "AV1", views: "4.8k", status: "ready", grad: GRADS[2], selected: true },
  { id: "vid_7c4a1e6f", name: "Customer story: fireworks-ai", duration: "8:42", format: "HLS", views: "3.4k", status: "ready", grad: GRADS[3] },
  { id: "vid_1d8b3c9e", name: "Conf talk: API key cryptography", duration: "42:18", format: "HLS", views: "18.2k", status: "ready", grad: GRADS[4] },
  { id: "vid_9b2e5a4c", name: "Tutorial: gateway rules", duration: "14:22", format: "MP4", views: "2.8k", status: "ready", grad: GRADS[5] },
  { id: "vid_4f8c1d7a", name: "AMA with chronark", duration: "1:08:42", format: "HLS", views: "6.4k", status: "ready", grad: GRADS[6] },
  { id: "vid_6e3a9b2d", name: "All-hands April 2026", duration: "1:42:18", format: "HLS", views: "184", status: "ready", grad: GRADS[7] },
  { id: "vid_3a7f5c8e", name: "Demo: AI policy editor", duration: "6:47", format: "AV1", views: "1.2k", status: "ready", grad: GRADS[8] },
  { id: "vid_8d2c4e7b", name: "Tutorial: setting up shadow traffic", duration: "—", format: "AV1", views: "—", status: "encoding", pct: 87, grad: GRADS[9] },
  { id: "vid_5b1f9a3c", name: "Roadmap: Q2 2026", duration: "18:24", format: "HLS", views: "2.4k", status: "ready", grad: GRADS[10] },
  { id: "vid_7a4e8b2d", name: "Engineering blog: rate limiter v3", duration: "9:18", format: "MP4", views: "1.8k", status: "ready", grad: GRADS[11] },
  { id: "vid_2c8f3d6a", name: "Onboarding: first key in 60s", duration: "1:04", format: "HLS", views: "8.4k", status: "ready", grad: GRADS[12] },
  { id: "vid_9e5b1c7f", name: "fireworks-ai-keynote-live", duration: "live", format: "HLS", views: "4.2k", status: "live", grad: GRADS[13] },
];

function VideoLibrary() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Video library</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            14 of 412 · <span className="text-cyan">1 live</span> · <span className="text-amber">1 encoding</span>
          </div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Grid", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {VIDEOS.map((v) => <VideoTile key={v.id} v={v} />)}
      </div>
    </section>
  );
}

function VideoTile({ v }: { v: Vid }) {
  const ring =
    v.selected ? "ring-1 ring-inset ring-cyan/50" :
    v.status === "live" ? "ring-1 ring-inset ring-red/40" :
    v.status === "encoding" ? "ring-1 ring-inset ring-amber/40" : "";
  const fmtCls =
    v.format === "AV1" ? "text-purple border-purple/40" :
    v.format === "HLS" ? "text-cyan border-cyan/40" :
    "text-fg-muted border-line-strong";
  const statusCls =
    v.status === "live" ? "text-red" :
    v.status === "encoding" ? "text-amber" : "text-green";
  return (
    <div className={`group relative bg-surface hover:bg-surface-2 ${ring}`}>
      <div className={`relative aspect-video w-full bg-gradient-to-br ${v.grad} flex items-center justify-center overflow-hidden`}>
        <svg viewBox="0 0 24 24" className="size-9 text-fg/40 transition group-hover:scale-110 group-hover:text-fg/70" fill="currentColor">
          <circle cx="12" cy="12" r="11" fill="rgba(0,0,0,0.35)" />
          <polygon points="9.5 7.5 17 12 9.5 16.5 9.5 7.5" />
        </svg>
        <span className={`absolute right-1.5 top-1.5 rounded border bg-canvas/70 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider backdrop-blur-sm ${fmtCls}`}>{v.format}</span>
        <span className="absolute bottom-1.5 right-1.5 rounded border border-line-strong bg-canvas/80 px-1.5 py-px font-mono text-[9px] text-fg backdrop-blur-sm">{v.duration}</span>
        {v.status === "live" && (
          <span className="absolute left-1.5 top-1.5 flex items-center gap-1 rounded border border-red/40 bg-canvas/70 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red backdrop-blur-sm">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            live
          </span>
        )}
        {v.status === "encoding" && v.pct && (
          <div className="absolute bottom-1.5 left-1.5 right-9 rounded border border-amber/40 bg-canvas/70 px-1.5 py-px backdrop-blur-sm">
            <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-amber">
              encoding <span className="ml-auto text-fg">{v.pct}%</span>
            </div>
            <div className="mt-0.5 h-0.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-amber" style={{ width: `${v.pct}%` }} />
            </div>
          </div>
        )}
      </div>
      <div className="px-2.5 py-2">
        <div className="truncate text-[11px] text-fg" title={v.name}>{v.name}</div>
        <div className="mt-0.5 flex items-center justify-between font-mono text-[9px]">
          <span className={statusCls}>{v.status}</span>
          <span className="text-fg-dim">{v.views}{v.status === "ready" && " views"}</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED VIDEO — Why we built shadow traffic
   ========================================================================= */

function SelectedVideo() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="text-[13px] font-medium text-fg">Why we built shadow traffic</span>
          <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] text-purple">AV1</span>
          <span className="font-mono text-[10px] text-fg-dim">vid_2f7e8d3b · 12:08 · 4.8k views</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Download MP4</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⌥ Replace</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">collapse</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
        <div className="bg-surface">
          <VideoPlayer />
          <EncodingLadder />
          <AudioTracksAndCaptions />
          <LiveAnalytics />
          <ChaptersList />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <PlayerConfigCard />
          <ViewerGeoCard />
          <EmbedSnippet />
          <SignedUrlsCard />
          <DrmCard />
          <AiContentCard />
        </aside>
      </div>
    </section>
  );
}

function VideoPlayer() {
  return (
    <div className="border-b border-line p-4">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gradient-to-br from-green/20 via-cyan/15 to-blue/20">
        <div className="absolute inset-0 grid place-items-center">
          <button className="grid size-16 place-items-center rounded-full border border-fg/30 bg-canvas/60 text-fg/80 backdrop-blur-sm hover:bg-canvas/80">
            <svg viewBox="0 0 24 24" className="size-7 translate-x-px" fill="currentColor">
              <polygon points="6 4 20 12 6 20 6 4" />
            </svg>
          </button>
        </div>
        <div className="absolute left-3 top-3 rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[10px] text-fg backdrop-blur-sm">
          1080p · AV1 · 4.2 Mbps
        </div>
        <div className="absolute right-3 top-3 flex gap-1">
          <button className="rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[10px] text-fg-muted backdrop-blur-sm hover:text-fg">cc</button>
          <button className="rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[10px] text-fg-muted backdrop-blur-sm hover:text-fg">1×</button>
        </div>

        {/* Player chrome */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-canvas/85 via-canvas/40 to-transparent px-3 pb-2 pt-6">
          {/* scrubber */}
          <div className="group relative h-1 rounded bg-fg/15">
            <span className="absolute inset-y-0 left-0 rounded bg-cyan" style={{ width: "25%" }} />
            <span className="absolute inset-y-0 left-0 rounded bg-fg/30" style={{ width: "47%" }} />
            <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-cyan ring-2 ring-cyan/30" style={{ left: "25%" }} />
            {/* chapter ticks */}
            {[8, 16, 24, 38, 52, 68, 84, 92].map((p) => (
              <span key={p} className="absolute top-1/2 size-1 -translate-y-1/2 rounded-full bg-fg/40" style={{ left: `${p}%` }} />
            ))}
          </div>

          <div className="mt-2 flex items-center gap-2">
            <button className="text-fg/80 hover:text-fg" aria-label="play">
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>
            </button>
            <button className="text-fg/80 hover:text-fg" aria-label="next">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor"><polygon points="6 4 16 12 6 20 6 4" /><rect x="17" y="4" width="2" height="16" /></svg>
            </button>
            <span className="flex items-center gap-1.5 text-fg/80">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
              </svg>
              <span className="h-0.5 w-12 rounded bg-fg/20">
                <span className="block h-full w-3/4 rounded bg-fg/70" />
              </span>
            </span>
            <span className="ml-1 mono-num text-[11px] text-fg/90">3:08<span className="text-fg/50"> / 12:08</span></span>
            <span className="ml-auto flex items-center gap-2 text-fg/80">
              <button className="rounded border border-line-strong/50 bg-canvas/60 px-1.5 py-0.5 font-mono text-[9px] backdrop-blur-sm">1080p</button>
              <button aria-label="settings" className="hover:text-fg">
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                </svg>
              </button>
              <button aria-label="fullscreen" className="hover:text-fg">
                <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                  <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                  <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                  <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                </svg>
              </button>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>poster: <Link to="/app/images" className="text-fg-muted hover:text-fg">feature-shadow-traffic.png</Link></span>
        <span>player <span className="text-fg">v3.4.2</span> · LL-HLS · 2s glass-to-glass</span>
      </div>
    </div>
  );
}

/* ---------------- Encoding ladder ---------------- */

type Rung = {
  res: string;
  bitrate: string;
  codec: "H.264" | "HEVC" | "AV1";
  size: string;
  status: "ready" | "encoding";
  pct?: number;
};

const RUNGS: Rung[] = [
  { res: "240p", bitrate: "412 kbps", codec: "H.264", size: "38 MB", status: "ready" },
  { res: "360p", bitrate: "684 kbps", codec: "H.264", size: "62 MB", status: "ready" },
  { res: "480p", bitrate: "1.2 Mbps", codec: "H.264", size: "108 MB", status: "ready" },
  { res: "720p", bitrate: "2.4 Mbps", codec: "HEVC", size: "184 MB", status: "ready" },
  { res: "1080p", bitrate: "4.2 Mbps", codec: "HEVC", size: "318 MB", status: "ready" },
  { res: "1440p", bitrate: "6.8 Mbps", codec: "AV1", size: "284 MB", status: "ready" },
  { res: "2160p", bitrate: "12 Mbps", codec: "AV1", size: "—", status: "encoding", pct: 87 },
];

function EncodingLadder() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Encoding ladder <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">7 rungs · ABR</span></h4>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">re-encode</button>
      </div>
      <div className="grid grid-cols-[60px_100px_70px_80px_1fr_70px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>res</span>
        <span>bitrate</span>
        <span>codec</span>
        <span className="text-right">size</span>
        <span>progress</span>
        <span className="text-right">status</span>
      </div>
      {RUNGS.map((r) => {
        const codecCls =
          r.codec === "AV1" ? "text-purple" :
          r.codec === "HEVC" ? "text-cyan" : "text-fg-muted";
        return (
          <div key={r.res} className="grid grid-cols-[60px_100px_70px_80px_1fr_70px] items-center gap-3 border-t border-line px-3 py-1.5 font-mono text-[11px] hover:bg-surface-2 first:border-t-0">
            <span className="text-fg">{r.res}</span>
            <span className="mono-num text-fg-muted">{r.bitrate}</span>
            <span className={codecCls}>{r.codec}</span>
            <span className="mono-num text-right text-fg-muted">{r.size}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${r.status === "encoding" ? "bg-amber" : "bg-fg-muted"}`}
                style={{ width: r.status === "ready" ? "100%" : `${r.pct ?? 0}%` }}
              />
            </span>
            <span className={`flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider ${r.status === "encoding" ? "text-amber" : "text-green"}`}>
              <span className={`size-1 rounded-full ${r.status === "encoding" ? "bg-amber" : "bg-green"}`} />
              {r.status === "encoding" ? `${r.pct}%` : r.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Audio tracks & captions ---------------- */

function AudioTracksAndCaptions() {
  const audio = [
    { lang: "English", label: "original", channel: "stereo · AAC 192", default: true },
    { lang: "German", label: "dub · human", channel: "stereo · AAC 192", default: false },
    { lang: "Spanish", label: "dub · auto-generated", channel: "stereo · AAC 160", default: false, ai: true },
  ];
  const captions = [
    { lang: "English", coverage: "100%", source: "auto + edited" },
    { lang: "German", coverage: "100%", source: "auto + edited" },
    { lang: "Spanish", coverage: "98%", source: "auto-transcribed", ai: true },
    { lang: "Japanese", coverage: "94%", source: "auto-transcribed", ai: true },
  ];
  return (
    <div className="grid grid-cols-1 gap-px border-b border-line bg-line md:grid-cols-2">
      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Audio tracks <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">3 tracks</span></h4>
        <div className="flex flex-col gap-1.5 font-mono text-[10px]">
          {audio.map((a) => (
            <div key={a.lang} className="grid grid-cols-[80px_1fr_110px_50px] items-center gap-2 border-t border-line py-1.5 first:border-t-0">
              <span className="text-fg">{a.lang}</span>
              <span className="flex items-center gap-1.5">
                <span className="text-fg-muted">{a.label}</span>
                {a.ai && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 text-[9px] uppercase tracking-wider text-purple">ai</span>}
              </span>
              <span className="text-right text-fg-dim">{a.channel}</span>
              <span className={`text-right text-[10px] uppercase tracking-wider ${a.default ? "text-cyan" : "text-fg-dim"}`}>
                {a.default ? "default" : "—"}
              </span>
            </div>
          ))}
        </div>
        <button className="mt-3 w-full rounded border border-line-strong bg-surface-2 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">+ add audio track</button>
      </div>
      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Captions <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">4 languages · WebVTT</span></h4>
        <div className="flex flex-col gap-1.5 font-mono text-[10px]">
          {captions.map((c) => (
            <div key={c.lang} className="grid grid-cols-[80px_50px_1fr_60px] items-center gap-2 border-t border-line py-1.5 first:border-t-0">
              <span className="text-fg">{c.lang}</span>
              <span className={`mono-num text-right ${c.coverage === "100%" ? "text-green" : "text-amber"}`}>{c.coverage}</span>
              <span className="flex items-center gap-1.5">
                <span className="text-fg-muted">{c.source}</span>
                {c.ai && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 text-[9px] uppercase tracking-wider text-purple">ai</span>}
              </span>
              <span className="text-right text-fg-dim">.vtt</span>
            </div>
          ))}
        </div>
        <Link to="/app/ai" className="mt-3 inline-block font-mono text-[10px] text-fg-dim hover:text-fg">transcription model →</Link>
      </div>
    </div>
  );
}

/* ---------------- Live analytics ---------------- */

function LiveAnalytics() {
  const concurrent = [120, 180, 240, 320, 420, 580, 720, 980, 1240, 1420, 1280, 1140, 1020, 940, 880, 820, 760, 700, 640, 580, 520, 460, 410, 380];
  const w = 600, h = 100;
  const max = 1500;
  const path = concurrent.map((v, i) => `${(i / (concurrent.length - 1)) * w},${h - (v / max) * h}`).join(" L");

  // watch-time histogram (drop-off bar chart)
  const histogram = [100, 96, 92, 88, 84, 80, 74, 68, 60, 52, 45, 38, 32, 28, 24, 20, 17, 14, 11, 9];
  // drop-off heatmap intensity 0..1 by timeline position
  const heat = [0.1, 0.12, 0.18, 0.22, 0.34, 0.28, 0.62, 0.41, 0.36, 0.71, 0.48, 0.32, 0.26, 0.22, 0.84, 0.46, 0.38, 0.31, 0.22, 0.18];

  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Live analytics</h4>
        <span className="font-mono text-[11px] text-fg-muted">last 24h · 4,182 sessions · 412k impressions</span>
      </div>

      {/* concurrent viewers */}
      <div className="mb-4">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
          <span className="uppercase tracking-wider text-fg-dim">concurrent viewers · 24h</span>
          <span className="text-cyan">peak <span className="text-fg">1,420</span></span>
        </div>
        <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(34,211,238,0.1)" />
          <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>now</span>
        </div>
      </div>

      {/* watch-time histogram + drop-off heatmap */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
            <span className="uppercase tracking-wider text-fg-dim">watch-time histogram</span>
            <span className="text-fg-muted">retention by timeline %</span>
          </div>
          <div className="flex h-[80px] items-end gap-[3px] rounded border border-line bg-surface-2/40 p-2">
            {histogram.map((v, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t ${v >= 80 ? "bg-green" : v >= 50 ? "bg-fg-muted" : v >= 25 ? "bg-amber" : "bg-red"}`}
                style={{ height: `${v}%` }}
              />
            ))}
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
            <span className="uppercase tracking-wider text-fg-dim">drop-off heatmap</span>
            <span className="text-amber">2 hot drop-off points</span>
          </div>
          <div className="relative h-[80px] rounded border border-line bg-surface-2/40 p-2">
            <div className="absolute inset-2 grid grid-cols-20 gap-[2px]" style={{ gridTemplateColumns: "repeat(20, 1fr)" }}>
              {heat.map((v, i) => (
                <span
                  key={i}
                  className="rounded-sm"
                  style={{ backgroundColor: `rgba(248, 113, 113, ${0.08 + v * 0.7})` }}
                />
              ))}
            </div>
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
            <span>0:00</span>
            <span>6:04</span>
            <span>12:08</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Chapters ---------------- */

function ChaptersList() {
  const chapters = [
    { ts: "0:00", title: "Intro · what is shadow traffic" },
    { ts: "1:02", title: "The motivation: silent regression risk" },
    { ts: "1:54", title: "Architecture overview" },
    { ts: "3:08", title: "Live demo: replay last 5min of /v1/keys.verify" },
    { ts: "4:42", title: "Diff engine · response shape comparison" },
    { ts: "6:18", title: "Sampling strategy · adaptive 1% to 100%" },
    { ts: "8:24", title: "Customer rollout · what we learned" },
    { ts: "10:12", title: "What's next · Q2 roadmap" },
  ];
  return (
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Chapters <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">8 · auto-generated</span></h4>
        <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">ai</span>
      </div>
      <div className="grid grid-cols-1 gap-1 md:grid-cols-2">
        {chapters.map((c, i) => (
          <a key={i} href="#" className="group grid grid-cols-[40px_1fr] items-center gap-2 rounded border border-transparent px-2 py-1.5 hover:border-line hover:bg-surface-2">
            <span className="mono-num font-mono text-[10px] text-cyan">{c.ts}</span>
            <span className="truncate text-[11px] text-fg-muted group-hover:text-fg">{c.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function PlayerConfigCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Player config</h4>
      <div className="space-y-2 font-mono text-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">autoplay</span>
          <span className="flex items-center gap-1.5">
            <span className="relative h-3 w-6 rounded-full bg-fg-muted/30">
              <span className="absolute right-0.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg" />
            </span>
            <span className="text-fg">on</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">controls</span>
          <span className="flex items-center gap-1.5">
            <span className="relative h-3 w-6 rounded-full bg-fg-muted/30">
              <span className="absolute right-0.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg" />
            </span>
            <span className="text-fg">on</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">subtitles default</span>
          <span className="text-fg">English (auto)</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">brand color</span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded border border-line-strong bg-cyan" />
            <span className="text-fg">#22d3ee</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">poster</span>
          <Link to="/app/images" className="truncate text-cyan hover:underline">feature-shadow-traffic.png</Link>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">looping</span>
          <span className="text-fg-muted">off</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">domain restrict</span>
          <span className="text-fg-muted">*.unkey.com, *.unkey.dev</span>
        </div>
      </div>
    </div>
  );
}

function ViewerGeoCard() {
  // 18×9 dot grid like cdn / security
  const cells: Array<{ x: number; y: number; level: number }> = [];
  const hot = new Set(["3,2", "4,2", "5,2", "9,2", "10,2", "10,3", "13,3", "14,3", "14,2"]);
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
      const isHot = hot.has(`${x},${y}`);
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: isHot ? 5 : r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Viewer geo</h4>
        <span className="font-mono text-[10px] text-fg-dim">last 24h</span>
      </div>
      <div className="rounded border border-line bg-surface-2/40 p-2">
        <svg viewBox="0 0 360 180" className="w-full">
          {cells.map((c, i) => {
            const isHot = c.level >= 5;
            const cls = isHot ? "fill-cyan" : c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
            return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r={isHot ? 2.4 : 1.6} className={cls} />;
          })}
        </svg>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-1 font-mono text-[10px]">
        <div className="flex justify-between"><span className="text-fg-dim">us</span><span className="text-fg">42%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">eu</span><span className="text-fg">31%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">apac</span><span className="text-fg">18%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">other</span><span className="text-fg">9%</span></div>
      </div>
    </div>
  );
}

function EmbedSnippet() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2.5 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Embed</h4>
        <button className="rounded border border-line-strong px-1.5 py-px font-mono text-[9px] text-fg-muted hover:text-fg">copy</button>
      </div>
      <div className="mb-2 flex gap-1 rounded border border-line-strong bg-surface-2 p-[2px]">
        {[["HTML", true], ["React"], ["iframe"]].map(([l, a]) => (
          <a key={l as string} href="#" className={`flex-1 rounded px-2 py-0.5 text-center font-mono text-[10px] ${a ? "bg-canvas text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
        ))}
      </div>
      <pre className="overflow-x-auto rounded border border-line bg-canvas p-2.5 font-mono text-[10px] leading-[1.55]">
{(() => null)()}
        <code className="block">
          <span className="text-fg-dim">{"<!-- Unkey video player v3.4 -->"}</span>{"\n"}
          <span className="text-purple">{"<script"}</span> <span className="text-cyan">src</span>=<span className="text-amber">{"\"https://video.unkey.app/v1/player.js\""}</span> <span className="text-cyan">defer</span><span className="text-purple">{"></script>"}</span>{"\n"}
          <span className="text-purple">{"<unkey-video"}</span>{"\n"}
          {"  "}<span className="text-cyan">id</span>=<span className="text-amber">{"\"vid_2f7e8d3b\""}</span>{"\n"}
          {"  "}<span className="text-cyan">poster</span>=<span className="text-amber">{"\"feature-shadow-traffic\""}</span>{"\n"}
          {"  "}<span className="text-cyan">accent</span>=<span className="text-amber">{"\"#22d3ee\""}</span>{"\n"}
          {"  "}<span className="text-cyan">autoplay</span>=<span className="text-amber">{"\"true\""}</span>{"\n"}
          {"  "}<span className="text-cyan">muted</span>=<span className="text-amber">{"\"true\""}</span>{"\n"}
          {"  "}<span className="text-cyan">cc-default</span>=<span className="text-amber">{"\"en\""}</span>{"\n"}
          {"  "}<span className="text-cyan">playback-id</span>=<span className="text-amber">{"\"jKpL2v...\""}</span>{"\n"}
          <span className="text-purple">{"></unkey-video>"}</span>{"\n"}
          <span className="text-fg-dim">{"<!-- LL-HLS · 2s glass-to-glass -->"}</span>
        </code>
      </pre>
      <div className="mt-2 flex items-center gap-2 font-mono text-[10px]">
        <Link to="/app/api" className="text-fg-dim hover:text-fg">api keys →</Link>
        <span className="ml-auto text-fg-dim">12 lines · 1.4 KB</span>
      </div>
    </div>
  );
}

function SignedUrlsCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Signed URLs</h4>
      <div className="space-y-2 font-mono text-[10px]">
        <div className="grid grid-cols-[70px_1fr] items-center gap-2">
          <span className="text-fg-dim">policy</span>
          <select className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-fg focus:outline-none">
            <option>signed (HMAC-SHA256)</option>
            <option>public</option>
            <option>signed + IP lock</option>
          </select>
        </div>
        <div className="grid grid-cols-[70px_1fr] items-center gap-2">
          <span className="text-fg-dim">ttl</span>
          <select className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-fg focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
          </select>
        </div>
        <div className="grid grid-cols-[70px_1fr] items-center gap-2">
          <span className="text-fg-dim">referrer</span>
          <input type="text" defaultValue="*.unkey.com,*.unkey.dev" className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-fg focus:border-fg-muted focus:outline-none" />
        </div>
      </div>
      <button className="mt-3 w-full rounded border border-cyan/30 bg-cyan/10 px-2.5 py-1.5 font-mono text-[11px] text-cyan hover:bg-cyan/20">Generate signed URL</button>
      <div className="mt-2 truncate rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted">
        https://video.unkey.app/v1/jKpL2v.m3u8?token=eyJh••••
      </div>
    </div>
  );
}

function DrmCard() {
  const drm = [
    { name: "Widevine", on: true, target: "Chrome / Android / Firefox", cost: "$0.0008 / asset" },
    { name: "FairPlay", on: true, target: "Safari / iOS / tvOS", cost: "$0.0012 / asset" },
    { name: "PlayReady", on: false, target: "Edge / Xbox", cost: "$0.0010 / asset" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">DRM</h4>
      <div className="space-y-2">
        {drm.map((d) => (
          <div key={d.name} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <span className={`size-1.5 rounded-full ${d.on ? "bg-green ring-3 ring-green/15" : "bg-fg-dim"}`} />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-medium">{d.name}</div>
              <div className="font-mono text-[9px] text-fg-dim">{d.target}</div>
            </div>
            <div className="font-mono text-[10px] text-fg-muted">{d.cost}</div>
            <span className={`relative h-3 w-6 rounded-full ${d.on ? "bg-green/40" : "bg-fg-muted/20"}`}>
              <span className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg ${d.on ? "right-0.5" : "left-0.5"}`} />
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2.5 font-mono text-[10px] text-fg-dim">
        license server: <span className="text-fg-muted">drm.unkey.app</span>
      </div>
    </div>
  );
}

function AiContentCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-purple ring-3 ring-purple/15" />
        <h4 className="text-[12px] font-semibold">AI-generated content</h4>
        <span className="ml-auto rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">ai</span>
      </div>
      <p className="rounded border border-purple/20 bg-purple/[0.04] px-2.5 py-2 text-[11px] text-fg-muted italic">
        "Auto-generated 8 chapters and a 142-word summary of why we built shadow traffic — covering motivation, architecture, the diff engine, sampling strategy, and the customer rollout."
      </p>
      <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim">chapters</div>
          <div className="mono-num text-fg">8</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim">summary</div>
          <div className="mono-num text-fg">142w</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2 py-1.5">
          <div className="text-fg-dim">tokens</div>
          <div className="mono-num text-fg">8.4k</div>
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px]">
        <button className="rounded border border-purple/40 bg-purple/10 px-2 py-1 text-purple hover:bg-purple/20">Regenerate</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">Edit</button>
        <Link to="/app/ai" className="ml-auto text-fg-dim hover:text-fg">model →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   LIVE STREAMING CARD — RTMP ingest, simulcast
   ========================================================================= */

function LiveStreamingCard() {
  const simulcast = [
    { name: "Twitch", url: "rtmp://live.twitch.tv/app", on: true, color: "purple" },
    { name: "YouTube", url: "rtmp://a.rtmp.youtube.com/live2", on: true, color: "red" },
    { name: "X (Twitter)", url: "rtmp://va.contribute.live-video.net/app", on: false, color: "fg-muted" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red" />
          </span>
          <h3 className="text-[13px] font-medium">Live streaming · RTMP / WHIP ingest</h3>
          <span className="font-mono text-[10px] text-fg-dim">2 active streams</span>
        </div>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <div className="bg-surface px-5 py-4">
          <h4 className="mb-3 text-[12px] font-semibold">Ingest endpoint</h4>
          <div className="space-y-2 font-mono text-[10px]">
            <div>
              <div className="mb-1 text-fg-dim">RTMP url</div>
              <div className="truncate rounded border border-line bg-surface-2 px-2.5 py-1.5 text-fg">rtmp://ingest.unkey.app/live</div>
            </div>
            <div>
              <div className="mb-1 text-fg-dim">WHIP url</div>
              <div className="truncate rounded border border-line bg-surface-2 px-2.5 py-1.5 text-fg">https://whip.unkey.app/v1/jKpL2v</div>
            </div>
            <div>
              <div className="mb-1 flex items-center justify-between text-fg-dim">
                <span>stream key</span>
                <button className="rounded border border-line-strong px-1.5 py-px text-[9px] text-fg-muted hover:text-fg">reveal</button>
              </div>
              <div className="truncate rounded border border-line bg-surface-2 px-2.5 py-1.5 text-fg-muted">live_••••••••••••••••8a2b</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2.5 font-mono text-[10px]">
            <div className="text-fg-dim">protocol <span className="ml-1 text-fg">RTMP / SRT / WHIP</span></div>
            <div className="text-fg-dim">region <span className="ml-1 text-fg">auto</span></div>
          </div>
        </div>

        <div className="bg-surface px-5 py-4">
          <h4 className="mb-3 text-[12px] font-semibold">Stream config</h4>
          <div className="space-y-2.5 font-mono text-[10px]">
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">max bitrate</span>
              <span className="text-fg">8 Mbps · 1080p60</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">codec</span>
              <span className="text-fg">H.264 / HEVC / AV1 (auto)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">low-latency mode</span>
              <span className="flex items-center gap-1.5">
                <span className="relative h-3 w-6 rounded-full bg-green/40">
                  <span className="absolute right-0.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg" />
                </span>
                <span className="text-green">on · 2s</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">recording</span>
              <span className="flex items-center gap-1.5">
                <span className="relative h-3 w-6 rounded-full bg-green/40">
                  <span className="absolute right-0.5 top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg" />
                </span>
                <span className="text-green">auto-archive · MP4</span>
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">DVR window</span>
              <span className="text-fg">4 hours</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-fg-dim">geo-block</span>
              <span className="text-fg-muted">none</span>
            </div>
          </div>
        </div>

        <div className="bg-surface px-5 py-4">
          <h4 className="mb-3 text-[12px] font-semibold">Simulcast destinations</h4>
          <div className="space-y-2 font-mono text-[10px]">
            {simulcast.map((s) => {
              const dot = s.color === "purple" ? "bg-purple" : s.color === "red" ? "bg-red" : "bg-fg-dim";
              return (
                <div key={s.name} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
                  <span className={`size-1.5 rounded-full ${s.on ? dot : "bg-fg-dim"}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium">{s.name}</div>
                    <div className="truncate text-[9px] text-fg-dim">{s.url}</div>
                  </div>
                  <span className={`relative h-3 w-6 rounded-full ${s.on ? "bg-green/40" : "bg-fg-muted/20"}`}>
                    <span className={`absolute top-1/2 size-2 -translate-y-1/2 rounded-full bg-fg ${s.on ? "right-0.5" : "left-0.5"}`} />
                  </span>
                </div>
              );
            })}
            <button className="mt-1 w-full rounded border border-line-strong bg-surface px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">+ add destination</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PLAYBACK ANALYTICS — 3 charts
   ========================================================================= */

function PlaybackAnalytics() {
  const watch = [42, 48, 52, 58, 64, 68, 72, 78, 82, 84, 86, 88, 92, 96, 102, 108, 112, 118, 124, 128, 134, 142, 148, 156, 162, 168, 172, 178, 184, 192];
  const w = 600, h = 120;
  const wmax = 200;
  const wpath = watch.map((v, i) => `${(i / (watch.length - 1)) * w},${h - (v / wmax) * h * 0.92 - 4}`).join(" L");

  const top = [
    { id: "vid_1d8b3c9e", name: "Conf talk: API key cryptography", views: "18.2k", complete: 78, hours: "4.2k" },
    { id: "vid_8a2b4f9c", name: "Welcome to Unkey", views: "12.4k", complete: 92, hours: "412" },
    { id: "vid_2c8f3d6a", name: "Onboarding: first key in 60s", views: "8.4k", complete: 96, hours: "84" },
    { id: "vid_5e9c2d1a", name: "Q1 2026 product update", views: "8.2k", complete: 64, hours: "1.8k" },
    { id: "vid_4f8c1d7a", name: "AMA with chronark", views: "6.4k", complete: 42, hours: "2.4k" },
    { id: "vid_2f7e8d3b", name: "Why we built shadow traffic", views: "4.8k", complete: 84, hours: "684" },
    { id: "vid_7c4a1e6f", name: "Customer story: fireworks-ai", views: "3.4k", complete: 88, hours: "184" },
    { id: "vid_9b2e5a4c", name: "Tutorial: gateway rules", views: "2.8k", complete: 72, hours: "284" },
  ];

  // retention curve (audience % at timeline %)
  const retention = [100, 96, 92, 88, 84, 81, 78, 74, 71, 68, 65, 62, 59, 56, 53, 50, 47, 44, 41, 38, 35];
  const rmax = 100;
  const rw = 360, rh = 100;
  const rpath = retention.map((v, i) => `${(i / (retention.length - 1)) * rw},${rh - (v / rmax) * rh * 0.92 - 4}`).join(" L");

  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Watch-time · 30 days</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">workspace-wide · all videos</div>
          </div>
          <span className="font-mono text-[11px] text-cyan">192 hours today · ↑ 28% vs prev</span>
        </div>
        <svg className="h-[120px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={`M${wpath} L${w},${h} L0,${h} Z`} fill="rgba(34,211,238,0.08)" />
          <path d={`M${wpath}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>30d ago</span>
          <span>20d ago</span>
          <span>10d ago</span>
          <span>now</span>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-2 border-t border-line pt-3 text-[11px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">peak day</div>
            <div className="mono-num text-base font-semibold text-cyan">192h</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">avg / day</div>
            <div className="mono-num text-base font-semibold">112h</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">unique viewers</div>
            <div className="mono-num text-base font-semibold">84.2k</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">avg session</div>
            <div className="mono-num text-base font-semibold">4m 22s</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <h3 className="text-[13px] font-medium">Top videos · 30d</h3>
            <Link to="/app/customer" className="font-mono text-[11px] text-fg-muted hover:text-fg">audience →</Link>
          </div>
          <div className="grid grid-cols-[20px_1fr_50px_60px_50px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span />
            <span>video</span>
            <span className="text-right">views</span>
            <span className="text-right">complete</span>
            <span className="text-right">hours</span>
          </div>
          <div className="flex flex-col">
            {top.map((t, i) => (
              <a key={t.id} href="#" className="grid grid-cols-[20px_1fr_50px_60px_50px] items-center gap-2 border-t border-line px-3 py-1.5 hover:bg-surface-2 first:border-t-0">
                <span className="font-mono text-[10px] text-fg-dim">{i + 1}</span>
                <span className="min-w-0">
                  <div className="truncate text-[11px] text-fg">{t.name}</div>
                  <div className="truncate font-mono text-[9px] text-fg-dim">{t.id}</div>
                </span>
                <span className="mono-num text-right font-mono text-[11px] text-fg">{t.views}</span>
                <span className={`mono-num text-right font-mono text-[11px] ${t.complete >= 80 ? "text-green" : t.complete >= 60 ? "text-fg-muted" : "text-amber"}`}>{t.complete}%</span>
                <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{t.hours}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-[13px] font-medium">Retention curve</h3>
            <span className="font-mono text-[11px] text-fg-muted">all videos · avg</span>
          </div>
          <svg className="h-[100px] w-full" viewBox={`0 0 ${rw} ${rh}`} preserveAspectRatio="none">
            {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={rh * y} x2={rw} y2={rh * y} stroke="var(--color-line)" />)}
            <path d={`M${rpath} L${rw},${rh} L0,${rh} Z`} fill="rgba(192,132,252,0.08)" />
            <path d={`M${rpath}`} fill="none" stroke="var(--color-purple)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2 font-mono text-[10px]">
            <div>
              <div className="text-fg-dim">25%</div>
              <div className="text-green">88%</div>
            </div>
            <div>
              <div className="text-fg-dim">50%</div>
              <div className="text-fg-muted">62%</div>
            </div>
            <div>
              <div className="text-fg-dim">100%</div>
              <div className="text-amber">35%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   COST CARD
   ========================================================================= */

function CostCard() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Cost</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-1000-minutes-watched · storage · encoding</div>
        </div>
        <Link to="/app/cost" className="font-mono text-[11px] text-fg-muted hover:text-fg">all costs →</Link>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">streaming</div>
          <div className="mono-num mt-1 text-base font-semibold text-fg">$0.40<span className="text-[10px] text-fg-muted"> / 1k min</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">2.8M min / 24h · $1,120 / day</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">storage</div>
          <div className="mono-num mt-1 text-base font-semibold text-fg">$0.005<span className="text-[10px] text-fg-muted"> / GB·mo</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">412 TB · $2,060 / mo</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">encoding</div>
          <div className="mono-num mt-1 text-base font-semibold text-fg">$0.012<span className="text-[10px] text-fg-muted"> / min · src</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">412 min today · $4.94</div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_140px] items-center gap-3 border-t border-line pt-3 font-mono text-[11px]">
        <div>
          <div className="text-fg-dim">monthly forecast</div>
          <div className="mt-0.5 text-[10px] text-fg-muted">based on last 7 days · trend +12%</div>
        </div>
        <div className="text-right">
          <div className="mono-num text-2xl font-semibold tracking-tighter text-fg">$36,420</div>
          <div className="mono-num text-[10px] text-amber">↑ 12% vs last mo</div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
        <Link to="/app/web-vitals" className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5 text-fg-muted hover:text-fg">↗ player perf · web-vitals</Link>
        <Link to="/app/customer" className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5 text-fg-muted hover:text-fg">↗ per-customer breakdown</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CDN EDGE CARD
   ========================================================================= */

function CdnEdgeCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">CDN edge · video delivery</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">47 edge locations serving HLS / DASH segments</div>
        </div>
        <Link to="/app/cdn" className="font-mono text-[11px] text-fg-muted hover:text-fg">all edges →</Link>
      </div>
      <div className="grid grid-cols-3 gap-px bg-line">
        <div className="bg-surface px-4 py-3 font-mono">
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">edge pops</div>
          <div className="mono-num mt-1 text-base font-semibold">47</div>
          <div className="mt-0.5 text-[10px] text-green">all healthy</div>
        </div>
        <div className="bg-surface px-4 py-3 font-mono">
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">cache hit · video</div>
          <div className="mono-num mt-1 text-base font-semibold text-green">96.4%</div>
          <div className="mt-0.5 text-[10px] text-green">↑ 0.4 vs prev</div>
        </div>
        <div className="bg-surface px-4 py-3 font-mono">
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">avg ttfb</div>
          <div className="mono-num mt-1 text-base font-semibold">42<span className="text-[10px] font-normal text-fg-muted">ms</span></div>
          <div className="mt-0.5 text-[10px] text-fg-muted">global p50</div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-3.5">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">pre-warm / purge</div>
        <div className="grid grid-cols-1 gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <input type="text" defaultValue="vid_2f7e8d3b" placeholder="video id or path" className="flex-1 bg-transparent text-fg placeholder:text-fg-dim focus:outline-none" />
            <button className="rounded border border-cyan/30 bg-cyan/10 px-2 py-0.5 text-cyan hover:bg-cyan/20">pre-warm</button>
            <button className="rounded border border-amber/30 bg-amber/10 px-2 py-0.5 text-amber hover:bg-amber/20">purge</button>
          </div>
          <div className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <span className="text-fg-muted">last action</span>
            <span className="text-fg-dim">10:42:18 · pre-warm vid_8a2b4f9c · 47 PoPs · 184ms</span>
          </div>
        </div>
      </div>
      <div className="border-t border-line px-5 py-3 font-mono text-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">related</span>
          <span className="flex items-center gap-2">
            <Link to="/app/buckets" className="text-fg-muted hover:text-fg">origin · buckets</Link>
            <span className="text-fg-dim">·</span>
            <Link to="/app/api" className="text-fg-muted hover:text-fg">api keys</Link>
            <span className="text-fg-dim">·</span>
            <Link to="/app" className="text-fg-muted hover:text-fg">dashboard</Link>
          </span>
        </div>
      </div>
    </div>
  );
}
