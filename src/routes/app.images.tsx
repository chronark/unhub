import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/images")({
  component: ImagesPage,
});

function ImagesPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <ImageLibrary />
      <ExpandedImage />
      <BulkOperations />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <LiveTransformFeed />
        <TopRequested />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CostCalculator />
        <CustomerAttribution />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Images</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Image optimization, transforms, signed URLs ·{" "}
          <strong className="text-fg">4.2M</strong> images ·{" "}
          <strong className="text-fg">142 GB</strong> ·{" "}
          <strong className="text-fg">8.4M</strong> transformations / 24h
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/buckets" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Origin bucket</Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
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
    { lbl: "Images stored", v: "4.2", unit: "M", delta: "↑ 8.4k today", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Storage", v: "142", unit: "GB", delta: "of 500 GB · 28%", spark: "M0,18 L20,17 L40,16 L60,14 L80,13" },
    { lbl: "Transforms · 24h", v: "8.4", unit: "M", delta: "↑ 12% vs prev", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "Bandwidth · 24h", v: "412", unit: "GB", delta: "↑ 6% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "p99 transform", v: "84", unit: "ms", delta: "—", spark: "M0,17 L20,16 L40,17 L60,16 L80,16" },
    { lbl: "Cache hit rate", v: "94", unit: "%", delta: "↑ 0.4 vs prev", up: true, color: "green" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "AVIF / WebP serve", v: "87", unit: "%", delta: "auto-format", color: "green" as const, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "green" ? "text-green" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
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
        {[["All", "4.2M", true], ["16:9", "1.8M"], ["1:1", "1.2M"], ["4:3", "412k"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name · EXIF · tag
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Source</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Tag</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Sort</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   IMAGE LIBRARY — 24 tiles
   ========================================================================= */

type Img = {
  id: string;
  name: string;
  dims: string;
  size: string;
  formats: string;
  served: string;
  derivs: number;
  hot?: boolean;
  stale?: boolean;
  grad: string;
};

const GRADS = [
  "from-cyan/30 via-blue/20 to-purple/30",
  "from-purple/30 via-pink/20 to-amber/20",
  "from-green/25 via-cyan/20 to-blue/30",
  "from-amber/30 via-red/20 to-purple/25",
  "from-blue/30 via-purple/25 to-pink/20",
  "from-cyan/25 via-green/20 to-blue/25",
  "from-red/25 via-amber/20 to-purple/20",
  "from-purple/30 via-cyan/20 to-green/20",
  "from-amber/25 via-purple/20 to-blue/30",
  "from-green/30 via-blue/20 to-cyan/30",
  "from-pink/25 via-purple/30 to-cyan/20",
  "from-blue/25 via-cyan/30 to-green/25",
];

const IMAGES: Img[] = [
  { id: "zk4Kx7nQpL2vHrM", name: "hero-og-default.png", dims: "1920×1080", size: "412 KB", formats: "orig + AVIF + WebP", served: "412k", derivs: 6, hot: true, grad: GRADS[0] },
  { id: "qP8mNb3vXrK4tLs", name: "logo-mark-dark.svg", dims: "512×512", size: "8.4 KB", formats: "orig + WebP", served: "8.2M", derivs: 4, hot: true, grad: GRADS[1] },
  { id: "rT5wYj6cVhB9nFp", name: "team-photo-2026-q1.jpg", dims: "4032×3024", size: "4.2 MB", formats: "orig + AVIF + WebP", served: "12k", derivs: 5, grad: GRADS[2] },
  { id: "aB2dE8fG3hI7jKl", name: "product-shot-keys.jpg", dims: "2400×1600", size: "1.8 MB", formats: "orig + AVIF + WebP", served: "184k", derivs: 6, hot: true, grad: GRADS[3] },
  { id: "mN5oP7qR9sT1uVw", name: "blog-state-of-api-cover.png", dims: "2400×1260", size: "612 KB", formats: "orig + AVIF + WebP", served: "84k", derivs: 5, grad: GRADS[4] },
  { id: "xY3zA6bC2dE9fGh", name: "founder-andreas.jpg", dims: "800×800", size: "284 KB", formats: "orig + WebP", served: "47k", derivs: 4, grad: GRADS[5] },
  { id: "iJ4kL8mN7oP1qRs", name: "founder-james.jpg", dims: "800×800", size: "318 KB", formats: "orig + WebP", served: "44k", derivs: 4, grad: GRADS[6] },
  { id: "tU6vW9xY3zA1bCd", name: "customer-fwks-logo.png", dims: "1024×512", size: "84 KB", formats: "orig + WebP", served: "284k", derivs: 3, hot: true, grad: GRADS[7] },
  { id: "eF8gH2iJ5kL4mNo", name: "customer-cal-logo.png", dims: "1024×512", size: "92 KB", formats: "orig + WebP", served: "142k", derivs: 3, grad: GRADS[8] },
  { id: "pQ1rS5tU7vW3xYz", name: "customer-dub-logo.png", dims: "1024×512", size: "76 KB", formats: "orig + WebP", served: "98k", derivs: 3, grad: GRADS[9] },
  { id: "aA9bB2cC4dD6eEf", name: "docs-quickstart-hero.png", dims: "1600×900", size: "412 KB", formats: "orig + AVIF + WebP", served: "62k", derivs: 5, grad: GRADS[10] },
  { id: "fF1gG3hH5iI7jJk", name: "feature-shadow-traffic.png", dims: "1920×1080", size: "584 KB", formats: "orig + AVIF + WebP", served: "38k", derivs: 5, grad: GRADS[11] },
  { id: "kK2lL4mM6nN8oOp", name: "diagram-arch-edge.svg", dims: "1600×900", size: "32 KB", formats: "orig", served: "12k", derivs: 2, grad: GRADS[0] },
  { id: "lL5mM7nN9oO1pPq", name: "office-berlin-2026.jpg", dims: "5120×3413", size: "6.8 MB", formats: "orig + AVIF + WebP", served: "4.2k", derivs: 5, grad: GRADS[1] },
  { id: "rR3sS6tT8uU2vVw", name: "conf-keynote-2026.jpg", dims: "4000×2667", size: "3.2 MB", formats: "orig + AVIF + WebP", served: "8.4k", derivs: 5, grad: GRADS[2] },
  { id: "wW4xX5yY7zZ9aAb", name: "social-banner-twitter.png", dims: "1500×500", size: "184 KB", formats: "orig + AVIF + WebP", served: "94k", derivs: 4, grad: GRADS[3] },
  { id: "bB6cC8dD2eE4fFg", name: "favicon-512.png", dims: "512×512", size: "12 KB", formats: "orig + WebP", served: "1.2M", derivs: 6, grad: GRADS[4] },
  { id: "gG7hH9iI1jJ3kKl", name: "pricing-illustration.png", dims: "1200×800", size: "284 KB", formats: "orig + AVIF + WebP", served: "32k", derivs: 4, grad: GRADS[5] },
  { id: "mM2nN4oO6pP8qQr", name: "legacy-banner-2024.jpg", dims: "1920×1080", size: "1.4 MB", formats: "orig (jpeg only)", served: "412", derivs: 1, stale: true, grad: GRADS[6] },
  { id: "sS5tT7uU9vV1wWx", name: "old-team-2023.jpg", dims: "3000×2000", size: "2.8 MB", formats: "orig (jpeg only)", served: "84", derivs: 0, stale: true, grad: GRADS[7] },
  { id: "yY6zZ8aA2bB4cCd", name: "blog-cover-llm-routing.png", dims: "2400×1260", size: "584 KB", formats: "orig + AVIF + WebP", served: "44k", derivs: 5, grad: GRADS[8] },
  { id: "dD8eE1fF3gG5hHi", name: "blog-cover-keys-crypto.png", dims: "2400×1260", size: "612 KB", formats: "orig + AVIF + WebP", served: "32k", derivs: 5, grad: GRADS[9] },
  { id: "iI9jJ2kK4lL6mMn", name: "feature-rate-limiter.png", dims: "1920×1080", size: "418 KB", formats: "orig + AVIF + WebP", served: "18k", derivs: 5, grad: GRADS[10] },
  { id: "nN3oO5pP7qQ9rRs", name: "user-uploaded-avatar.jpg", dims: "1024×1024", size: "284 KB", formats: "orig + WebP", served: "8.4k", derivs: 3, grad: GRADS[11] },
];

function ImageLibrary() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Image library</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            24 of 4.2M · <span className="text-cyan">4 hot</span> · <span className="text-amber">2 stale &amp; unreferenced</span>
          </div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Grid", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {IMAGES.map((img) => <ImageTile key={img.id} img={img} />)}
      </div>
    </section>
  );
}

function ImageTile({ img }: { img: Img }) {
  const ring = img.hot ? "ring-1 ring-inset ring-cyan/50" : img.stale ? "ring-1 ring-inset ring-amber/40" : "";
  return (
    <div className={`group relative bg-surface hover:bg-surface-2 ${ring}`}>
      <div className={`relative aspect-square w-full bg-gradient-to-br ${img.grad} flex items-center justify-center overflow-hidden`}>
        <svg viewBox="0 0 24 24" className="size-7 text-fg/30" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        {img.hot && (
          <span className="absolute right-1.5 top-1.5 rounded border border-cyan/40 bg-canvas/70 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan backdrop-blur-sm">hot</span>
        )}
        {img.stale && (
          <span className="absolute right-1.5 top-1.5 rounded border border-amber/40 bg-canvas/70 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber backdrop-blur-sm">stale</span>
        )}
      </div>
      <div className="px-2.5 py-2">
        <div className="truncate font-mono text-[10px] text-fg">{img.name}</div>
        <div className="mt-0.5 flex items-center justify-between font-mono text-[9px] text-fg-dim">
          <span>{img.dims}</span>
          <span>{img.size}</span>
        </div>
        <div className="mt-1 flex items-center justify-between font-mono text-[9px]">
          <span className="text-fg-muted">{img.derivs}× var</span>
          <span className="text-fg-dim">{img.served}</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   EXPANDED IMAGE — hero-og-default.png
   ========================================================================= */

function ExpandedImage() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[13px] font-medium text-fg">hero-og-default.png</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">hot</span>
          <span className="font-mono text-[10px] text-fg-dim">zk4Kx7nQpL2vHrM · 1920×1080 · 412 KB</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⌥ Replace</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Download</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">collapse</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_360px]">
        <div className="bg-surface">
          <ImagePreview />
          <Variants />
          <TransformBuilder />
          <DerivativeHitRates />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <SignedUrlCard />
          <OriginInfo />
          <ExifMetadata />
          <AltText />
        </aside>
      </div>
    </section>
  );
}

function ImagePreview() {
  return (
    <div className="border-b border-line p-4">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gradient-to-br from-cyan/20 via-blue/15 to-purple/25">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-16 text-fg/25" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        <div className="absolute left-3 top-3 rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[10px] text-fg backdrop-blur-sm">
          1920 × 1080 · PNG
        </div>
        <div className="absolute right-3 top-3 flex gap-1">
          {["100%", "fit"].map((z, i) => (
            <button key={z} className={`rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[10px] backdrop-blur-sm ${i === 0 ? "text-fg" : "text-fg-muted"}`}>{z}</button>
          ))}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded border border-line-strong bg-canvas/70 px-2.5 py-1 font-mono text-[10px] text-fg-muted backdrop-blur-sm">
          <span>preview · auto-format off</span>
          <span className="text-fg-dim">412k served · 24h</span>
        </div>
      </div>
    </div>
  );
}

function Variants() {
  const variants = [
    { name: "thumbnail", dims: "200×200", served: "412k", grad: GRADS[0] },
    { name: "card", dims: "400×300", served: "284k", grad: GRADS[1] },
    { name: "hero", dims: "1200×630", served: "184k", grad: GRADS[2] },
    { name: "open-graph", dims: "1200×630 jpeg", served: "412k", grad: GRADS[3] },
    { name: "avatar", dims: "96×96 round", served: "1.2M", grad: GRADS[4] },
    { name: "social-share", dims: "1080×1080", served: "84k", grad: GRADS[5] },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Variants <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">6 derived</span></h4>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">+ variant</button>
      </div>
      <div className="grid grid-cols-3 gap-2 md:grid-cols-6">
        {variants.map((v) => (
          <div key={v.name} className="group rounded border border-line bg-surface-2/40 p-2 hover:border-line-strong">
            <div className={`relative aspect-square overflow-hidden rounded bg-gradient-to-br ${v.grad}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="size-5 text-fg/30" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            </div>
            <div className="mt-1.5 truncate font-mono text-[10px] text-fg">{v.name}</div>
            <div className="font-mono text-[9px] text-fg-dim">{v.dims}</div>
            <div className="mt-1 font-mono text-[9px] text-fg-muted">{v.served} served</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransformBuilder() {
  return (
    <div className="border-b border-line px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Transform builder</h4>

      {/* URL preview */}
      <div className="mb-3 rounded border border-line bg-surface-2 px-3 py-2.5">
        <div className="mb-1 flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>output url</span>
          <button className="ml-auto rounded border border-line-strong px-1.5 py-px text-[9px] text-fg-muted hover:text-fg">copy</button>
        </div>
        <div className="font-mono text-[11px] leading-relaxed text-fg">
          <span className="text-fg-dim">https://</span>
          <span className="text-fg-muted">images.unkey.app</span>
          <span className="text-fg-dim">/v1/</span>
          <span className="text-cyan">zk4Kx7nQpL2vHrM</span>
          <span className="text-fg-dim">/</span>
          <span className="text-amber">w=1200,q=85,f=auto</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">og.png</span>
        </div>
        <div className="mt-2 flex items-center gap-2 border-t border-line pt-2 font-mono text-[10px]">
          <span className="text-fg-dim">size</span>
          <span className="text-fg-muted line-through">142 KB</span>
          <span className="text-fg-dim">→</span>
          <span className="text-cyan">47 KB</span>
          <span className="text-fg-dim">· -67%</span>
          <span className="ml-auto text-fg-dim">webp + q85 + auto</span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <Slider label="width" value="1200" max="3840" pct={31} />
        <Slider label="height" value="630" max="2160" pct={29} />
        <div>
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-dim">format</label>
          <div className="flex flex-wrap gap-1">
            {["auto", "avif", "webp", "jpeg", "png", "heic"].map((f, i) => (
              <button key={f} className={`rounded border px-2 py-1 font-mono text-[10px] ${i === 0 ? "border-cyan/40 bg-cyan/10 text-cyan" : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"}`}>{f}</button>
            ))}
          </div>
        </div>
        <Slider label="quality" value="85" max="100" pct={85} />
        <div>
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-dim">crop · focus point</label>
          <div className="relative aspect-[16/9] rounded border border-line-strong bg-surface-2">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="border-r border-b border-line/50 last:border-r-0" />
              ))}
            </div>
            <div className="absolute" style={{ left: "62%", top: "44%" }}>
              <span className="block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan bg-cyan/30 ring-2 ring-cyan/20" />
            </div>
            <div className="absolute bottom-1.5 left-1.5 font-mono text-[9px] text-fg-dim">center · weighted</div>
          </div>
        </div>
        <div>
          <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-fg-dim">filter</label>
          <div className="flex flex-wrap gap-1">
            {["none", "blur", "sharpen", "grayscale", "sepia"].map((f, i) => (
              <button key={f} className={`rounded border px-2 py-1 font-mono text-[10px] ${i === 0 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"}`}>{f}</button>
            ))}
          </div>
        </div>
        <div className="md:col-span-2">
          <label className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <input type="checkbox" className="size-3 rounded border-line-strong bg-surface-2" />
            watermark overlay
            <span className="ml-auto text-fg-muted normal-case">unkey-mark-bottom-right.png</span>
          </label>
        </div>
      </div>
    </div>
  );
}

function Slider({ label, value, max, pct }: { label: string; value: string; max: string; pct: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
        <span className="uppercase tracking-wider text-fg-dim">{label}</span>
        <span className="text-fg">{value}<span className="text-fg-dim"> / {max}</span></span>
      </div>
      <div className="relative h-1.5 rounded bg-surface-2">
        <span className="absolute inset-y-0 left-0 rounded bg-fg-muted" style={{ width: `${pct}%` }} />
        <span className="absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-canvas bg-fg" style={{ left: `${pct}%` }} />
      </div>
    </div>
  );
}

function DerivativeHitRates() {
  const data = [
    { name: "thumbnail", hit: 99 },
    { name: "card", hit: 96 },
    { name: "hero", hit: 92 },
    { name: "open-graph", hit: 88 },
    { name: "avatar", hit: 99 },
    { name: "social-share", hit: 84 },
  ];
  return (
    <div className="px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Derivative cache hit rates</h4>
      <div className="grid grid-cols-1 gap-1.5 font-mono text-[10px] md:grid-cols-2">
        {data.map((d) => (
          <div key={d.name} className="grid grid-cols-[110px_1fr_50px] items-center gap-2">
            <span className="truncate text-fg-muted">{d.name}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${d.hit >= 95 ? "bg-green" : d.hit >= 90 ? "bg-fg-muted" : "bg-amber"}`} style={{ width: `${d.hit}%` }} />
            </span>
            <span className={`mono-num text-right ${d.hit >= 95 ? "text-green" : d.hit >= 90 ? "text-fg" : "text-amber"}`}>{d.hit}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function SignedUrlCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Signed URL</h4>
      <div className="space-y-2 font-mono text-[10px]">
        <div className="grid grid-cols-[80px_1fr] items-center gap-2">
          <span className="text-fg-dim">path</span>
          <input type="text" defaultValue="/og.png" className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-[10px] text-fg focus:border-fg-muted focus:outline-none" />
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-2">
          <span className="text-fg-dim">expires</span>
          <select className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-[10px] text-fg focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
          </select>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-2">
          <span className="text-fg-dim">host lock</span>
          <input type="text" defaultValue="*.unkey.app" className="rounded border border-line-strong bg-surface-2 px-2 py-1 text-[10px] text-fg focus:border-fg-muted focus:outline-none" />
        </div>
      </div>
      <button className="mt-3 w-full rounded border border-cyan/30 bg-cyan/10 px-2.5 py-1.5 font-mono text-[11px] text-cyan hover:bg-cyan/20">Generate signed URL</button>
      <div className="mt-2 rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted truncate">
        https://images.unkey.app/v1/zk4Kx7nQpL2vHrM/sig=eyJh••••
      </div>
    </div>
  );
}

function OriginInfo() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Origin</h4>
      <div className="space-y-1.5 font-mono text-[10px]">
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">bucket</span>
          <Link to="/app/buckets" className="text-cyan hover:underline">unkey-cdn-images</Link>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">key</span>
          <span className="truncate text-fg-muted">og/hero-og-default.png</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">checksum</span>
          <span className="truncate text-fg-muted">sha256:8a2b…fde2</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">uploaded</span>
          <span className="text-fg">14d ago · 2026-04-17</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-fg-dim">uploaded by</span>
          <span className="flex items-center gap-1.5 text-fg">
            <img src="https://avatars.githubusercontent.com/u/8898347?v=4" alt="" />
            chronark
          </span>
        </div>
      </div>
    </div>
  );
}

function ExifMetadata() {
  const fields = [
    { k: "dimensions", v: "1920 × 1080" },
    { k: "color space", v: "sRGB" },
    { k: "camera", v: "iPhone 15 Pro" },
    { k: "lens", v: "Main · 24mm f/1.78" },
    { k: "captured", v: "2026-04-17 14:32" },
    { k: "GPS", v: "52.5200° N · 13.4050° E" },
    { k: "ISO", v: "100" },
    { k: "shutter", v: "1/250" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">EXIF / metadata</h4>
        <label className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <input type="checkbox" className="size-3 rounded border-line-strong bg-surface-2" />
          strip on serve
        </label>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1 font-mono text-[10px]">
        {fields.map((f) => (
          <div key={f.k}>
            <div className="text-fg-dim">{f.k}</div>
            <div className="truncate text-fg">{f.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-amber">
        ⚠ GPS coords present · privacy risk on customer uploads
      </div>
    </div>
  );
}

function AltText() {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-purple ring-3 ring-purple/15" />
        <h4 className="text-[12px] font-semibold">AI-generated alt text</h4>
        <span className="ml-auto rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">ai</span>
      </div>
      <p className="rounded border border-purple/20 bg-purple/[0.04] px-2.5 py-2 text-[11px] text-fg-muted italic">
        "A futuristic data center with glowing servers arranged in long parallel rows, lit from below with cyan accents."
      </p>
      <div className="mt-2 flex items-center gap-1.5 font-mono text-[10px]">
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:text-fg">Edit</button>
        <button className="rounded border border-purple/40 bg-purple/10 px-2 py-1 text-[10px] text-purple hover:bg-purple/20">Approve</button>
        <Link to="/app/ai" className="ml-auto text-fg-dim hover:text-fg">model →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   BULK OPERATIONS
   ========================================================================= */

function BulkOperations() {
  const ops = [
    {
      name: "Re-encode legacy JPEGs to AVIF",
      desc: "412 source JPEGs without an AVIF derivative · saves ≈ 4.2 GB",
      cta: "Run",
      meta: "412 images · ~28 min · est $0.84",
      tone: "cyan" as const,
    },
    {
      name: "Strip EXIF from customer uploads",
      desc: "412 uploads contain GPS / device metadata · privacy",
      cta: "Strip now",
      meta: "412 images · ~3 min · free",
      tone: "amber" as const,
    },
    {
      name: "Generate AI alt text",
      desc: "1.2k images missing alt-text · used for SEO + a11y",
      cta: "Generate",
      meta: "1,184 images · /app/ai · est $4.20",
      tone: "purple" as const,
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Bulk operations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 suggested actions across the library</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {ops.map((op) => {
          const tone =
            op.tone === "cyan" ? "border-cyan/30 bg-cyan/10 text-cyan hover:bg-cyan/20" :
            op.tone === "amber" ? "border-amber/30 bg-amber/10 text-amber hover:bg-amber/20" :
            "border-purple/30 bg-purple/10 text-purple hover:bg-purple/20";
          const dot =
            op.tone === "cyan" ? "bg-cyan" : op.tone === "amber" ? "bg-amber" : "bg-purple";
          return (
            <div key={op.name} className="bg-surface px-5 py-4">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="text-[12px] font-medium">{op.name}</span>
              </div>
              <p className="mt-2 text-[11px] text-fg-muted">{op.desc}</p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
                <span className="font-mono text-[10px] text-fg-dim">{op.meta}</span>
                <button className={`rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${tone}`}>{op.cta}</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE TRANSFORM FEED
   ========================================================================= */

const FEED = [
  { ts: "now", id: "zk4Kx7nQpL2vHrM", t: "w=1200,q=85,f=auto", out: "47 KB", ms: "12ms", res: "HIT" as const },
  { ts: "1s", id: "qP8mNb3vXrK4tLs", t: "w=64,h=64,f=webp", out: "2.1 KB", ms: "4ms", res: "HIT" as const },
  { ts: "1s", id: "aB2dE8fG3hI7jKl", t: "w=400,q=80,f=avif", out: "32 KB", ms: "84ms", res: "MISS" as const },
  { ts: "2s", id: "tU6vW9xY3zA1bCd", t: "w=200,h=100,f=auto", out: "8.4 KB", ms: "8ms", res: "HIT" as const },
  { ts: "2s", id: "mN5oP7qR9sT1uVw", t: "w=1200,q=85,f=auto", out: "184 KB", ms: "11ms", res: "HIT" as const },
  { ts: "3s", id: "zk4Kx7nQpL2vHrM", t: "w=600,h=315,f=avif", out: "18 KB", ms: "142ms", res: "REGEN" as const },
  { ts: "3s", id: "iJ4kL8mN7oP1qRs", t: "w=96,h=96,fit=cover,f=webp", out: "3.2 KB", ms: "6ms", res: "HIT" as const },
  { ts: "4s", id: "fF1gG3hH5iI7jJk", t: "w=1920,q=90,f=auto", out: "412 KB", ms: "9ms", res: "HIT" as const },
  { ts: "5s", id: "bB6cC8dD2eE4fFg", t: "w=32,h=32,f=webp", out: "1.4 KB", ms: "3ms", res: "HIT" as const },
  { ts: "5s", id: "yY6zZ8aA2bB4cCd", t: "w=2400,q=88,f=auto", out: "284 KB", ms: "14ms", res: "HIT" as const },
  { ts: "6s", id: "wW4xX5yY7zZ9aAb", t: "w=1500,h=500,f=auto", out: "92 KB", ms: "11ms", res: "HIT" as const },
  { ts: "7s", id: "rT5wYj6cVhB9nFp", t: "w=400,q=82,f=avif", out: "62 KB", ms: "118ms", res: "MISS" as const },
];

function LiveTransformFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <h3 className="text-[13px] font-medium">Live transform feed</h3>
          <span className="font-mono text-[11px] text-fg-muted">12 of 8.4M / 24h</span>
        </div>
        <Link to="/app/logs" className="font-mono text-[11px] text-fg-muted hover:text-fg">all transforms →</Link>
      </div>
      <div className="grid grid-cols-[40px_140px_1fr_70px_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ago</span>
        <span>image-id</span>
        <span>transform</span>
        <span className="text-right">out</span>
        <span className="text-right">latency</span>
        <span className="text-right">cache</span>
      </div>
      <div className="max-h-[360px] overflow-y-auto">
        {FEED.map((r, i) => {
          const tone =
            r.res === "HIT" ? "text-green" :
            r.res === "MISS" ? "text-amber" : "text-cyan";
          return (
            <div key={i} className={`grid grid-cols-[40px_140px_1fr_70px_60px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2 ${i === 0 ? "bg-green/[0.03]" : ""}`}>
              <span className="text-fg-dim">{r.ts}</span>
              <span className="truncate text-cyan">{r.id}</span>
              <span className="truncate text-fg-muted">{r.t}</span>
              <span className="mono-num text-right text-fg">{r.out}</span>
              <span className="mono-num text-right text-fg-muted">{r.ms}</span>
              <span className={`text-right ${tone}`}>{r.res}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================================
   TOP REQUESTED
   ========================================================================= */

function TopRequested() {
  const top = [
    { id: "qP8mNb3vXrK4tLs", name: "logo-mark-dark.svg", ops: "8.2M", pct: 100 },
    { id: "bB6cC8dD2eE4fFg", name: "favicon-512.png", ops: "1.2M", pct: 14 },
    { id: "zk4Kx7nQpL2vHrM", name: "hero-og-default.png", ops: "412k", pct: 5 },
    { id: "tU6vW9xY3zA1bCd", name: "customer-fwks-logo.png", ops: "284k", pct: 3.4 },
    { id: "aB2dE8fG3hI7jKl", name: "product-shot-keys.jpg", ops: "184k", pct: 2.2 },
    { id: "eF8gH2iJ5kL4mNo", name: "customer-cal-logo.png", ops: "142k", pct: 1.7 },
    { id: "pQ1rS5tU7vW3xYz", name: "customer-dub-logo.png", ops: "98k", pct: 1.2 },
    { id: "wW4xX5yY7zZ9aAb", name: "social-banner-twitter.png", ops: "94k", pct: 1.1 },
    { id: "mN5oP7qR9sT1uVw", name: "blog-state-of-api-cover.png", ops: "84k", pct: 1.0 },
    { id: "aA9bB2cC4dD6eEf", name: "docs-quickstart-hero.png", ops: "62k", pct: 0.8 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Top requested · 24h</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">By transformation count</div>
        </div>
        <Link to="/app/metrics" className="font-mono text-[11px] text-fg-muted hover:text-fg">metrics →</Link>
      </div>
      <div className="flex flex-col">
        {top.map((t, i) => (
          <a key={t.id} href="#" className="grid grid-cols-[20px_1fr_70px_60px] items-center gap-2 border-t border-line px-4 py-1.5 hover:bg-surface-2 first:border-t-0">
            <span className="font-mono text-[10px] text-fg-dim">{i + 1}</span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[11px] text-fg">{t.name}</div>
              <div className="truncate font-mono text-[9px] text-fg-dim">{t.id}</div>
            </span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${t.pct}%` }} />
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg">{t.ops}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   COST CALCULATOR
   ========================================================================= */

function CostCalculator() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Cost calculator</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-100k transforms · stored GB · bandwidth</div>
        </div>
        <Link to="/app/cost" className="font-mono text-[11px] text-fg-muted hover:text-fg">all costs →</Link>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">transforms</div>
          <div className="mono-num mt-1 text-base font-semibold text-fg">$0.50<span className="text-[10px] text-fg-muted"> / 100k</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">8.4M / 24h · $42 / day</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">storage</div>
          <div className="mono-num mt-1 text-base font-semibold text-fg">$0.018<span className="text-[10px] text-fg-muted"> / GB·mo</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">142 GB · $2.56 / mo</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">bandwidth</div>
          <div className="mono-num mt-1 text-base font-semibold text-green">free<span className="text-[10px] text-fg-muted"> · zero egress</span></div>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">412 GB · 24h</div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_120px] items-center gap-3 border-t border-line pt-3 font-mono text-[11px]">
        <div>
          <div className="text-fg-dim">monthly forecast</div>
          <div className="mt-0.5 text-[10px] text-fg-muted">based on last 7 days</div>
        </div>
        <div className="text-right">
          <div className="mono-num text-2xl font-semibold tracking-tighter text-fg">$1,284</div>
          <div className="mono-num text-[10px] text-green">↓ 6% vs last mo</div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CUSTOMER ATTRIBUTION
   ========================================================================= */

function CustomerAttribution() {
  const customers = [
    { name: "fireworks-ai", bw: "84 GB", pct: 100, transforms: "1.8M", color: "text-cyan" },
    { name: "cal.com", bw: "62 GB", pct: 74 },
    { name: "midday", bw: "47 GB", pct: 56 },
    { name: "dub", bw: "38 GB", pct: 45 },
    { name: "papermark", bw: "28 GB", pct: 33 },
    { name: "mintlify", bw: "24 GB", pct: 28 },
    { name: "formbricks", bw: "18 GB", pct: 21 },
    { name: "documenso", bw: "14 GB", pct: 16 },
    { name: "trigger.dev", bw: "11 GB", pct: 13 },
    { name: "papermark", bw: "8.4 GB", pct: 10 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Customer attribution</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 10 customers by image bandwidth · 24h</div>
        </div>
        <Link to="/app/customer" className="font-mono text-[11px] text-fg-muted hover:text-fg">all customers →</Link>
      </div>
      <div className="grid grid-cols-[20px_1fr_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>customer</span>
        <span className="text-right">bandwidth</span>
        <span className="text-right">transforms</span>
      </div>
      <div className="flex flex-col">
        {customers.map((c, i) => (
          <Link key={i} to="/app/customer" className="grid grid-cols-[20px_1fr_60px_60px] items-center gap-3 border-t border-line px-4 py-1.5 hover:bg-surface-2 first:border-t-0">
            <span className="font-mono text-[10px] text-fg-dim">{i + 1}</span>
            <span className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`font-mono text-[11px] ${c.color || "text-fg"}`}>{c.name}</span>
                <span className="h-1 max-w-[120px] flex-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${c.pct}%` }} />
                </span>
              </div>
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg">{c.bw}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{c.transforms || "—"}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
