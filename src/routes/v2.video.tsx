import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/video")({
  component: VideoPage,
});

function VideoPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-2 py-6">
      <Header />
      <Hero />
      <HeadlineStats />
      <LiveSection />
      <LibrarySection />
      <SelectedSection />
      <IngestSection />
      <AnalyticsSection />
      <DeliverySection />
    </div>
  );
}

/* =========================================================================
   Shared eyebrow
   ========================================================================= */

function Eyebrow({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-baseline justify-between">
      <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        {children}
      </div>
      {right ? <div className="font-mono text-[11px] text-fg-dim">{right}</div> : null}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span>Video</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Video</h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-red/30 bg-red/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-red" />
              </span>
              2 live
            </span>
          </div>
          <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-fg-muted">
            Stream platform powering on-demand HLS, low-latency live, and AI captions across the workspace.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/v2/cdn" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Edge</Link>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Defaults</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Upload</button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span><span className="text-fg-dim">videos</span> <span className="mono-num text-fg">412</span></span>
        <span><span className="text-fg-dim">streamed</span> <span className="text-fg">4.2 PB lifetime</span></span>
        <span><span className="text-fg-dim">delivery</span> <span className="text-fg">HLS + LL-HLS</span></span>
        <span><span className="text-fg-dim">player</span> <span className="text-fg">v3.4.2</span></span>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-12">
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="flex items-end justify-between gap-8">
          <div>
            <div className="text-[13px] text-fg-muted">Viewer-hours</div>
            <div className="mono-num mt-2 text-[56px] font-semibold leading-none tracking-tighter text-fg">84k</div>
            <div className="mono-num mt-3 inline-flex items-center gap-2 text-[13px] text-green">
              <span>+18%</span>
              <span className="text-fg-dim">vs previous 24h · peak 1,420 concurrent</span>
            </div>
          </div>
          <svg className="h-24 w-[420px] max-w-[55%]" viewBox="0 0 420 96" preserveAspectRatio="none">
            <defs>
              <linearGradient id="videoHeroGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.22" />
                <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,82 L30,76 L60,72 L90,68 L120,58 L150,48 L180,40 L210,46 L240,32 L270,28 L300,24 L330,18 L360,14 L390,10 L420,6 L420,96 L0,96 Z"
              fill="url(#videoHeroGrad)"
            />
            <path
              d="M0,82 L30,76 L60,72 L90,68 L120,58 L150,48 L180,40 L210,46 L240,32 L270,28 L300,24 L330,18 L360,14 L390,10 L420,6"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE STATS — 3 large
   ========================================================================= */

function HeadlineStats() {
  return (
    <section className="mb-14">
      <Eyebrow>Health</Eyebrow>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat label="Storage" value="412" unit="TB" sub="+4 TB this week · 47k minutes encoded" tone="muted" />
        <BigStat label="Bandwidth · 24h" value="412" unit="GB" sub="+12% vs previous · cache hit 96.4%" tone="green" />
        <BigStat label="Avg watch time" value="4m 22s" sub="+8s vs previous · 84k unique viewers" tone="green" />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  sub,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  tone: "green" | "amber" | "muted";
}) {
  const toneCls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter text-fg">
        {value}
        {unit && <span className="ml-1 text-[16px] font-normal text-fg-muted">{unit}</span>}
      </div>
      <div className={`mono-num mt-3 text-[12px] ${toneCls}`}>{sub}</div>
    </div>
  );
}

/* =========================================================================
   LIVE SECTION — 2 active streams
   ========================================================================= */

function LiveSection() {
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
    <section className="mb-14">
      <Eyebrow right="2 active · 4.2k watching">Live now</Eyebrow>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {streams.map((s) => (
          <div key={s.id} className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className={`relative aspect-[16/7] w-full bg-gradient-to-br ${s.grad}`}>
              <div className="absolute inset-0 grid place-items-center">
                <svg viewBox="0 0 24 24" className="size-12 text-fg/30" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div className="absolute left-4 top-4 flex items-center gap-1.5">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                  <span className="relative inline-flex size-2 rounded-full bg-red" />
                </span>
                <span className="rounded border border-red/40 bg-canvas/70 px-1.5 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-red backdrop-blur-sm">live</span>
                <span className="rounded border border-line-strong bg-canvas/70 px-1.5 py-px font-mono text-[10px] text-fg-muted backdrop-blur-sm">{s.elapsed}</span>
              </div>
              <div className="absolute right-4 top-4 rounded border border-line-strong bg-canvas/70 px-1.5 py-px font-mono text-[10px] text-fg backdrop-blur-sm">
                {s.res}
              </div>
            </div>
            <div className="px-6 py-5">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <div className="truncate text-[16px] font-medium text-fg">{s.name}</div>
                  <div className="mt-1 font-mono text-[11px] text-fg-dim">{s.id} · {s.audience}</div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="mono-num text-[20px] font-semibold tracking-tight text-fg">{s.viewers}</div>
                  <div className="font-mono text-[11px] text-fg-dim">concurrent · {s.bitrate}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">Share</button>
                <button className="rounded-md border border-red/30 bg-red/10 px-3 py-1.5 text-[12px] text-red hover:bg-red/20">End stream</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   LIBRARY SECTION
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

function LibrarySection() {
  return (
    <section className="mb-14">
      <Eyebrow right="14 of 412 shown">Library</Eyebrow>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["All", "412", true], ["Ready", "402"], ["Encoding", "8"], ["Live", "2"]].map(([l, n, a]) => (
            <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-[13px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[11px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
        <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          Search title · ID · transcript
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
        </div>
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Sort · views</a>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {VIDEOS.map((v) => <VideoTile key={v.id} v={v} />)}
        </div>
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
    v.status === "encoding" ? "text-amber" : "text-fg-dim";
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
      <div className="px-3 py-2.5">
        <div className="truncate text-[12px] text-fg" title={v.name}>{v.name}</div>
        <div className="mt-1 flex items-center justify-between font-mono text-[10px]">
          <span className={statusCls}>{v.status}</span>
          <span className="text-fg-dim">{v.views}{v.status === "ready" && " views"}</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED VIDEO
   ========================================================================= */

function SelectedSection() {
  return (
    <section className="mb-14">
      <Eyebrow right="vid_2f7e8d3b · 12:08 · 4.8k views">Selected video</Eyebrow>

      <div className="mb-6 flex items-baseline justify-between gap-6">
        <h2 className="text-[28px] font-semibold leading-[1.1] tracking-tight">Why we built shadow traffic</h2>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded border border-purple/30 bg-purple/[0.06] px-2 py-1 font-mono text-[11px] text-purple">AV1</span>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">Download MP4</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">Replace</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px]">
        <div className="flex flex-col gap-10">
          <VideoPlayer />
          <EncodingLadder />
          <AudioTracksAndCaptions />
          <LiveAnalytics />
          <ChaptersList />
        </div>
        <aside className="flex flex-col gap-8">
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
    <div>
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-green/20 via-cyan/15 to-blue/20">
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
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-canvas/85 via-canvas/40 to-transparent px-3 pb-2 pt-6">
          <div className="group relative h-1 rounded bg-fg/15">
            <span className="absolute inset-y-0 left-0 rounded bg-cyan" style={{ width: "25%" }} />
            <span className="absolute inset-y-0 left-0 rounded bg-fg/30" style={{ width: "47%" }} />
            <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-canvas bg-cyan ring-2 ring-cyan/30" style={{ left: "25%" }} />
          </div>
          <div className="mt-2 flex items-center gap-2">
            <button className="text-fg/80 hover:text-fg" aria-label="play">
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>
            </button>
            <span className="ml-1 mono-num text-[11px] text-fg/90">3:08<span className="text-fg/50"> / 12:08</span></span>
            <span className="ml-auto flex items-center gap-2 text-fg/80">
              <button className="rounded border border-line-strong/50 bg-canvas/60 px-1.5 py-0.5 font-mono text-[9px] backdrop-blur-sm">1080p</button>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-fg-dim">
        <span>poster · <Link to="/v2/images" className="text-fg-muted hover:text-fg">feature-shadow-traffic.png</Link></span>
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
    <div>
      <Eyebrow right="7 rungs · ABR">Encoding ladder</Eyebrow>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[80px_1fr_90px_80px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Res</span>
          <span>Bitrate · codec</span>
          <span className="text-right">Size</span>
          <span className="text-right">Status</span>
        </div>
        {RUNGS.map((r, i) => {
          const codecCls = r.codec === "AV1" ? "text-purple" : r.codec === "HEVC" ? "text-cyan" : "text-fg-muted";
          return (
            <div key={r.res} className={`grid grid-cols-[80px_1fr_90px_80px] items-center gap-4 px-6 py-4 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className="font-mono text-fg">{r.res}</span>
              <span className="flex items-center gap-3 font-mono text-[12px]">
                <span className="mono-num text-fg-muted">{r.bitrate}</span>
                <span className={codecCls}>{r.codec}</span>
                {r.status === "encoding" && (
                  <span className="ml-auto h-1 w-32 overflow-hidden rounded bg-surface-2">
                    <span className="block h-full bg-amber" style={{ width: `${r.pct ?? 0}%` }} />
                  </span>
                )}
              </span>
              <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{r.size}</span>
              <span className={`flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${r.status === "encoding" ? "text-amber" : "text-green"}`}>
                <span className={`size-1.5 rounded-full ${r.status === "encoding" ? "bg-amber" : "bg-green"}`} />
                {r.status === "encoding" ? `${r.pct}%` : r.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Audio tracks & captions ---------------- */

function AudioTracksAndCaptions() {
  const audio = [
    { lang: "English", label: "original", channel: "AAC 192", default: true },
    { lang: "German", label: "dub · human", channel: "AAC 192", default: false },
    { lang: "Spanish", label: "dub · auto", channel: "AAC 160", default: false, ai: true },
  ];
  const captions = [
    { lang: "English", coverage: "100%", source: "auto + edited" },
    { lang: "German", coverage: "100%", source: "auto + edited" },
    { lang: "Spanish", coverage: "98%", source: "auto", ai: true },
    { lang: "Japanese", coverage: "94%", source: "auto", ai: true },
  ];
  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div>
        <Eyebrow right="3 tracks">Audio</Eyebrow>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {audio.map((a, i) => (
            <div key={a.lang} className={`flex items-center gap-3 px-5 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className="text-[13px] text-fg">{a.lang}</span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                {a.label}
                {a.ai && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 text-[10px] uppercase tracking-wider text-purple">ai</span>}
              </span>
              <span className="ml-auto font-mono text-[11px] text-fg-dim">{a.channel}</span>
              {a.default && <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">default</span>}
            </div>
          ))}
        </div>
      </div>
      <div>
        <Eyebrow right="4 languages · WebVTT">Captions</Eyebrow>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {captions.map((c, i) => (
            <div key={c.lang} className={`flex items-center gap-3 px-5 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className="text-[13px] text-fg">{c.lang}</span>
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
                {c.source}
                {c.ai && <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 text-[10px] uppercase tracking-wider text-purple">ai</span>}
              </span>
              <span className={`mono-num ml-auto font-mono text-[11px] ${c.coverage === "100%" ? "text-green" : "text-amber"}`}>{c.coverage}</span>
            </div>
          ))}
        </div>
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

  const histogram = [100, 96, 92, 88, 84, 80, 74, 68, 60, 52, 45, 38, 32, 28, 24, 20, 17, 14, 11, 9];
  const heat = [0.1, 0.12, 0.18, 0.22, 0.34, 0.28, 0.62, 0.41, 0.36, 0.71, 0.48, 0.32, 0.26, 0.22, 0.84, 0.46, 0.38, 0.31, 0.22, 0.18];

  return (
    <div>
      <Eyebrow right="4,182 sessions · 412k impressions">Playback analytics</Eyebrow>
      <div className="rounded-2xl border border-line bg-surface px-7 py-6">
        <div className="mb-5 flex items-baseline justify-between">
          <div>
            <div className="text-[13px] text-fg-muted">Peak concurrent · 24h</div>
            <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tighter text-cyan">1,420</div>
          </div>
        </div>
        <svg className="h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(34,211,238,0.1)" />
          <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Watch-time histogram</div>
            <div className="flex h-[80px] items-end gap-[3px] rounded border border-line bg-surface-2/40 p-2">
              {histogram.map((v, i) => (
                <span key={i} className={`flex-1 rounded-t ${v >= 80 ? "bg-green" : v >= 50 ? "bg-fg-muted" : v >= 25 ? "bg-amber" : "bg-red"}`} style={{ height: `${v}%` }} />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
              <span>0%</span><span>50%</span><span>100%</span>
            </div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
              <span className="uppercase tracking-wider text-fg-dim">Drop-off heatmap</span>
              <span className="text-amber">2 hot points</span>
            </div>
            <div className="relative h-[80px] rounded border border-line bg-surface-2/40 p-2">
              <div className="absolute inset-2 grid gap-[2px]" style={{ gridTemplateColumns: "repeat(20, 1fr)" }}>
                {heat.map((v, i) => (
                  <span key={i} className="rounded-sm" style={{ backgroundColor: `rgba(248, 113, 113, ${0.08 + v * 0.7})` }} />
                ))}
              </div>
            </div>
            <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
              <span>0:00</span><span>6:04</span><span>12:08</span>
            </div>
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
    <div>
      <Eyebrow right="8 · auto-generated">Chapters</Eyebrow>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {chapters.map((c, i) => (
          <a key={c.ts} href="#" className={`group flex items-center gap-5 px-6 py-3.5 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="mono-num w-12 font-mono text-[12px] text-cyan">{c.ts}</span>
            <span className="text-[13px] text-fg-muted group-hover:text-fg">{c.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function AsideShell({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between">
        <h4 className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{title}</h4>
        {right}
      </div>
      <div className="rounded-2xl border border-line bg-surface p-5">{children}</div>
    </div>
  );
}

function PlayerConfigCard() {
  return (
    <AsideShell title="Player config">
      <div className="space-y-3 text-[12px]">
        {[
          ["autoplay", "on"],
          ["controls", "on"],
          ["subtitles default", "English"],
          ["looping", "off"],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center justify-between">
            <span className="text-fg-dim">{k}</span>
            <span className="text-fg">{v}</span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">brand color</span>
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded border border-line-strong bg-cyan" />
            <span className="mono-num font-mono text-[11px] text-fg">#22d3ee</span>
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">poster</span>
          <Link to="/v2/images" className="truncate font-mono text-[11px] text-cyan hover:underline">feature-shadow-traffic.png</Link>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">domain restrict</span>
          <span className="font-mono text-[11px] text-fg-muted">*.unkey.com</span>
        </div>
      </div>
    </AsideShell>
  );
}

function ViewerGeoCard() {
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
    <AsideShell title="Viewer geo" right={<span className="font-mono text-[11px] text-fg-dim">last 24h</span>}>
      <svg viewBox="0 0 360 180" className="w-full">
        {cells.map((c, i) => {
          const isHot = c.level >= 5;
          const cls = isHot ? "fill-cyan" : c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
          return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r={isHot ? 2.4 : 1.6} className={cls} />;
        })}
      </svg>
      <div className="mt-4 grid grid-cols-2 gap-y-2 text-[12px]">
        <div className="flex justify-between"><span className="text-fg-dim">us</span><span className="mono-num text-fg">42%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">eu</span><span className="mono-num text-fg">31%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">apac</span><span className="mono-num text-fg">18%</span></div>
        <div className="flex justify-between"><span className="text-fg-dim">other</span><span className="mono-num text-fg">9%</span></div>
      </div>
    </AsideShell>
  );
}

function EmbedSnippet() {
  return (
    <AsideShell title="Embed" right={<button className="font-mono text-[11px] text-fg-muted hover:text-fg">copy</button>}>
      <div className="mb-3 flex gap-1 rounded border border-line-strong bg-surface-2 p-[2px]">
        {[["HTML", true], ["React"], ["iframe"]].map(([l, a]) => (
          <a key={l as string} href="#" className={`flex-1 rounded px-2 py-1 text-center font-mono text-[11px] ${a ? "bg-canvas text-fg" : "text-fg-muted hover:text-fg"}`}>{l}</a>
        ))}
      </div>
      <pre className="overflow-x-auto rounded border border-line bg-canvas p-3 font-mono text-[11px] leading-[1.6]">
        <code className="block">
          <span className="text-purple">{"<script"}</span> <span className="text-cyan">src</span>=<span className="text-amber">{"\"https://video.unkey.app/v1/player.js\""}</span><span className="text-purple">{"></script>"}</span>{"\n"}
          <span className="text-purple">{"<unkey-video"}</span>{"\n"}
          {"  "}<span className="text-cyan">id</span>=<span className="text-amber">{"\"vid_2f7e8d3b\""}</span>{"\n"}
          {"  "}<span className="text-cyan">accent</span>=<span className="text-amber">{"\"#22d3ee\""}</span>{"\n"}
          {"  "}<span className="text-cyan">cc-default</span>=<span className="text-amber">{"\"en\""}</span>{"\n"}
          <span className="text-purple">{"></unkey-video>"}</span>
        </code>
      </pre>
      <div className="mt-3 flex items-center justify-between font-mono text-[11px]">
        <Link to="/v2/api" className="text-fg-dim hover:text-fg">api keys →</Link>
        <span className="text-fg-dim">1.4 KB</span>
      </div>
    </AsideShell>
  );
}

function SignedUrlsCard() {
  return (
    <AsideShell title="Signed URLs">
      <div className="space-y-3 text-[12px]">
        <div>
          <div className="mb-1 text-fg-dim">policy</div>
          <select className="w-full rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 text-fg focus:outline-none">
            <option>signed (HMAC-SHA256)</option>
            <option>public</option>
            <option>signed + IP lock</option>
          </select>
        </div>
        <div>
          <div className="mb-1 text-fg-dim">ttl</div>
          <select className="w-full rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 text-fg focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
          </select>
        </div>
      </div>
      <button className="mt-4 w-full rounded-md border border-cyan/30 bg-cyan/10 px-3 py-2 text-[12px] font-medium text-cyan hover:bg-cyan/20">Generate signed URL</button>
      <div className="mt-3 truncate rounded border border-line bg-surface-2 px-2.5 py-2 font-mono text-[11px] text-fg-muted">
        https://video.unkey.app/v1/jKpL2v.m3u8?token=eyJh••••
      </div>
    </AsideShell>
  );
}

function DrmCard() {
  const drm = [
    { name: "Widevine", on: true, target: "Chrome / Android" },
    { name: "FairPlay", on: true, target: "Safari / iOS" },
    { name: "PlayReady", on: false, target: "Edge / Xbox" },
  ];
  return (
    <AsideShell title="DRM" right={<Link to="/v2/audit" className="font-mono text-[11px] text-fg-dim hover:text-fg">log →</Link>}>
      <div className="space-y-3">
        {drm.map((d) => (
          <div key={d.name} className="flex items-center gap-3">
            <span className={`size-1.5 rounded-full ${d.on ? "bg-green ring-3 ring-green/15" : "bg-fg-dim"}`} />
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-fg">{d.name}</div>
              <div className="font-mono text-[11px] text-fg-dim">{d.target}</div>
            </div>
            <span className={`font-mono text-[10px] uppercase tracking-wider ${d.on ? "text-green" : "text-fg-dim"}`}>{d.on ? "on" : "off"}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 border-t border-line pt-3 font-mono text-[11px] text-fg-dim">
        license server · <span className="text-fg-muted">drm.unkey.app</span>
      </div>
    </AsideShell>
  );
}

function AiContentCard() {
  return (
    <AsideShell title="AI-generated content" right={<span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">ai</span>}>
      <p className="text-[13px] italic leading-relaxed text-fg-muted">
        Auto-generated 8 chapters and a 142-word summary covering motivation, architecture, the diff engine, sampling strategy, and customer rollout.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-3 text-[12px]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">chapters</div>
          <div className="mono-num mt-1 text-[18px] font-semibold text-fg">8</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">summary</div>
          <div className="mono-num mt-1 text-[18px] font-semibold text-fg">142w</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">tokens</div>
          <div className="mono-num mt-1 text-[18px] font-semibold text-fg">8.4k</div>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        <button className="rounded-md border border-purple/40 bg-purple/10 px-3 py-1.5 text-[12px] text-purple hover:bg-purple/20">Regenerate</button>
        <Link to="/v2/ai" className="ml-auto font-mono text-[11px] text-fg-dim hover:text-fg">model →</Link>
      </div>
    </AsideShell>
  );
}

/* =========================================================================
   INGEST SECTION — RTMP / WHIP / Simulcast
   ========================================================================= */

function IngestSection() {
  const simulcast = [
    { name: "Twitch", url: "rtmp://live.twitch.tv/app", on: true, color: "purple" },
    { name: "YouTube", url: "rtmp://a.rtmp.youtube.com/live2", on: true, color: "red" },
    { name: "X (Twitter)", url: "rtmp://va.contribute.live-video.net/app", on: false, color: "fg-muted" },
  ];
  return (
    <section className="mb-14">
      <Eyebrow right="2 active streams">Live ingest</Eyebrow>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-[16px] font-medium text-fg">Endpoints</h3>
          <p className="mt-1 text-[13px] text-fg-muted">RTMP, SRT, and WHIP ingest with auto region selection.</p>
          <div className="mt-5 space-y-4 font-mono text-[11px]">
            <div>
              <div className="mb-1.5 text-fg-dim">RTMP</div>
              <div className="truncate rounded border border-line bg-surface-2 px-3 py-2 text-fg">rtmp://ingest.unkey.app/live</div>
            </div>
            <div>
              <div className="mb-1.5 text-fg-dim">WHIP</div>
              <div className="truncate rounded border border-line bg-surface-2 px-3 py-2 text-fg">https://whip.unkey.app/v1/jKpL2v</div>
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between text-fg-dim">
                <span>stream key</span>
                <button className="text-[10px] text-fg-muted hover:text-fg">reveal</button>
              </div>
              <div className="truncate rounded border border-line bg-surface-2 px-3 py-2 text-fg-muted">live_••••••••••••••••8a2b</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-[16px] font-medium text-fg">Stream config</h3>
          <p className="mt-1 text-[13px] text-fg-muted">Low-latency mode is on with 2-second glass-to-glass.</p>
          <div className="mt-5 space-y-3.5 text-[12px]">
            <div className="flex items-center justify-between"><span className="text-fg-dim">max bitrate</span><span className="text-fg">8 Mbps · 1080p60</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-dim">codec</span><span className="text-fg">H.264 / HEVC / AV1</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-dim">low-latency</span><span className="text-green">on · 2s</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-dim">recording</span><span className="text-green">auto-archive · MP4</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-dim">DVR window</span><span className="text-fg">4 hours</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-dim">geo-block</span><span className="text-fg-muted">none</span></div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-[16px] font-medium text-fg">Simulcast</h3>
          <p className="mt-1 text-[13px] text-fg-muted">Mirror live to up to 6 destinations.</p>
          <div className="mt-5 space-y-3">
            {simulcast.map((s) => {
              const dot = s.color === "purple" ? "bg-purple" : s.color === "red" ? "bg-red" : "bg-fg-dim";
              return (
                <div key={s.name} className="flex items-center gap-3">
                  <span className={`size-1.5 rounded-full ${s.on ? `${dot} ring-3 ring-fg-dim/10` : "bg-fg-dim"}`} />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-medium text-fg">{s.name}</div>
                    <div className="truncate font-mono text-[11px] text-fg-dim">{s.url}</div>
                  </div>
                  <span className={`font-mono text-[10px] uppercase tracking-wider ${s.on ? "text-green" : "text-fg-dim"}`}>{s.on ? "on" : "off"}</span>
                </div>
              );
            })}
          </div>
          <button className="mt-5 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">+ Add destination</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   ANALYTICS SECTION
   ========================================================================= */

function AnalyticsSection() {
  const watch = [42, 48, 52, 58, 64, 68, 72, 78, 82, 84, 86, 88, 92, 96, 102, 108, 112, 118, 124, 128, 134, 142, 148, 156, 162, 168, 172, 178, 184, 192];
  const w = 600, h = 120;
  const wmax = 200;
  const wpath = watch.map((v, i) => `${(i / (watch.length - 1)) * w},${h - (v / wmax) * h * 0.92 - 4}`).join(" L");

  const top = [
    { id: "vid_1d8b3c9e", name: "Conf talk: API key cryptography", views: "18.2k", complete: 78 },
    { id: "vid_8a2b4f9c", name: "Welcome to Unkey", views: "12.4k", complete: 92 },
    { id: "vid_2c8f3d6a", name: "Onboarding: first key in 60s", views: "8.4k", complete: 96 },
    { id: "vid_5e9c2d1a", name: "Q1 2026 product update", views: "8.2k", complete: 64 },
    { id: "vid_4f8c1d7a", name: "AMA with chronark", views: "6.4k", complete: 42 },
    { id: "vid_2f7e8d3b", name: "Why we built shadow traffic", views: "4.8k", complete: 84 },
    { id: "vid_7c4a1e6f", name: "Customer story: fireworks-ai", views: "3.4k", complete: 88 },
    { id: "vid_9b2e5a4c", name: "Tutorial: gateway rules", views: "2.8k", complete: 72 },
  ];

  const retention = [100, 96, 92, 88, 84, 81, 78, 74, 71, 68, 65, 62, 59, 56, 53, 50, 47, 44, 41, 38, 35];
  const rmax = 100;
  const rw = 360, rh = 100;
  const rpath = retention.map((v, i) => `${(i / (retention.length - 1)) * rw},${rh - (v / rmax) * rh * 0.92 - 4}`).join(" L");

  return (
    <section className="mb-14">
      <Eyebrow right="last 30 days">Workspace analytics</Eyebrow>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="flex items-end justify-between gap-6">
            <div>
              <div className="text-[13px] text-fg-muted">Watch-time today</div>
              <div className="mono-num mt-2 text-[32px] font-semibold leading-none tracking-tighter text-fg">192h</div>
              <div className="mono-num mt-2 text-[12px] text-green">+28% vs previous · peak day in 30d</div>
            </div>
          </div>
          <svg className="mt-6 h-[120px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
            <path d={`M${wpath} L${w},${h} L0,${h} Z`} fill="rgba(34,211,238,0.08)" />
            <path d={`M${wpath}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>30d ago</span><span>20d ago</span><span>10d ago</span><span>now</span>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6 border-t border-line pt-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Avg / day</div>
              <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tight text-fg">112h</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Unique viewers</div>
              <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tight text-fg">84.2k</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Avg session</div>
              <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tight text-fg">4m 22s</div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[13px] text-fg-muted">Retention curve</div>
              <div className="mono-num mt-2 text-[32px] font-semibold leading-none tracking-tighter text-purple">62%</div>
              <div className="mono-num mt-2 text-[12px] text-fg-muted">at 50% timeline · all videos</div>
            </div>
          </div>
          <svg className="mt-6 h-[100px] w-full" viewBox={`0 0 ${rw} ${rh}`} preserveAspectRatio="none">
            {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={rh * y} x2={rw} y2={rh * y} stroke="var(--color-line)" />)}
            <path d={`M${rpath} L${rw},${rh} L0,${rh} Z`} fill="rgba(192,132,252,0.08)" />
            <path d={`M${rpath}`} fill="none" stroke="var(--color-purple)" strokeWidth="1.6" strokeLinejoin="round" />
          </svg>
          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 text-[12px]">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">25%</div>
              <div className="mono-num mt-1 text-[16px] font-semibold text-green">88%</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">50%</div>
              <div className="mono-num mt-1 text-[16px] font-semibold text-fg-muted">62%</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">100%</div>
              <div className="mono-num mt-1 text-[16px] font-semibold text-amber">35%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <Eyebrow right={<Link to="/v2/customer" className="text-fg-muted hover:text-fg">audience →</Link>}>Top videos · 30d</Eyebrow>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          <div className="grid grid-cols-[40px_1fr_120px_120px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>#</span>
            <span>Video</span>
            <span className="text-right">Views</span>
            <span className="text-right">Completion</span>
          </div>
          {top.map((t, i) => (
            <a key={t.id} href="#" className={`grid grid-cols-[40px_1fr_120px_120px] items-center gap-4 px-6 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className="mono-num font-mono text-[12px] text-fg-dim">{(i + 1).toString().padStart(2, "0")}</span>
              <span className="min-w-0">
                <div className="truncate text-[13px] text-fg">{t.name}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{t.id}</div>
              </span>
              <span className="mono-num text-right font-mono text-[13px] text-fg">{t.views}</span>
              <span className={`mono-num text-right font-mono text-[13px] ${t.complete >= 80 ? "text-green" : t.complete >= 60 ? "text-fg-muted" : "text-amber"}`}>{t.complete}%</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DELIVERY SECTION — Cost + Edge
   ========================================================================= */

function DeliverySection() {
  return (
    <section className="mb-6">
      <Eyebrow right={<Link to="/v2/cost" className="text-fg-muted hover:text-fg">all costs →</Link>}>Cost & delivery</Eyebrow>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="flex items-baseline justify-between gap-6">
            <div>
              <div className="text-[13px] text-fg-muted">Forecast · this month</div>
              <div className="mono-num mt-2 text-[32px] font-semibold leading-none tracking-tighter text-fg">$36,420</div>
              <div className="mono-num mt-2 text-[12px] text-amber">+12% vs last month · trend last 7d</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
            <CostLine label="Streaming" rate="$0.40 / 1k min" sub="2.8M min · $1,120 / day" />
            <CostLine label="Storage" rate="$0.005 / GB·mo" sub="412 TB · $2,060 / mo" />
            <CostLine label="Encoding" rate="$0.012 / src min" sub="412 min today · $4.94" />
          </div>

          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5 font-mono text-[11px]">
            <Link to="/v2/web-vitals" className="rounded border border-line bg-surface-2/40 px-3 py-1.5 text-fg-muted hover:text-fg">Player perf</Link>
            <Link to="/v2/customer" className="rounded border border-line bg-surface-2/40 px-3 py-1.5 text-fg-muted hover:text-fg">Per-customer</Link>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="flex items-baseline justify-between gap-6">
            <div>
              <div className="text-[13px] text-fg-muted">Cache hit · video</div>
              <div className="mono-num mt-2 text-[32px] font-semibold leading-none tracking-tighter text-green">96.4%</div>
              <div className="mono-num mt-2 text-[12px] text-green">+0.4 pp vs previous · 47 edge PoPs healthy</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Edge PoPs</div>
              <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tight text-fg">47</div>
              <div className="font-mono text-[11px] text-green">all healthy</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Avg TTFB · global p50</div>
              <div className="mono-num mt-1.5 text-[20px] font-semibold tracking-tight text-fg">42<span className="text-[12px] font-normal text-fg-muted"> ms</span></div>
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Pre-warm / purge</div>
            <div className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-3 py-2 font-mono text-[11px]">
              <input type="text" defaultValue="vid_2f7e8d3b" placeholder="video id or path" className="flex-1 bg-transparent text-fg placeholder:text-fg-dim focus:outline-none" />
              <button className="rounded border border-cyan/30 bg-cyan/10 px-2.5 py-1 text-cyan hover:bg-cyan/20">pre-warm</button>
              <button className="rounded border border-amber/30 bg-amber/10 px-2.5 py-1 text-amber hover:bg-amber/20">purge</button>
            </div>
            <div className="mt-2 font-mono text-[11px] text-fg-dim">last · 10:42:18 · pre-warm vid_8a2b4f9c · 47 PoPs · 184ms</div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5 font-mono text-[11px]">
            <Link to="/v2/cdn" className="rounded border border-line bg-surface-2/40 px-3 py-1.5 text-fg-muted hover:text-fg">All edges</Link>
            <Link to="/v2/buckets" className="rounded border border-line bg-surface-2/40 px-3 py-1.5 text-fg-muted hover:text-fg">Origin buckets</Link>
            <Link to="/v2/api" className="rounded border border-line bg-surface-2/40 px-3 py-1.5 text-fg-muted hover:text-fg">API keys</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function CostLine({ label, rate, sub }: { label: string; rate: string; sub: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mono-num mt-1.5 text-[16px] font-semibold tracking-tight text-fg">{rate}</div>
      <div className="mono-num mt-1 font-mono text-[11px] text-fg-muted">{sub}</div>
    </div>
  );
}
