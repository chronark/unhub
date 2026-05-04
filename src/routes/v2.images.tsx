import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/images")({
  component: ImagesPage,
});

function ImagesPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <LibrarySection />
      <ExpandedImage />
      <BulkOperationsSection />
      <ActivitySection />
      <CostSection />
    </div>
  );
}

/* =========================================================================
   SECTION SHELL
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
  blurb,
  action,
}: {
  eyebrow: string;
  title: string;
  blurb?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">{title}</h2>
        {blurb && <p className="mt-1.5 text-[14px] text-fg-muted">{blurb}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <Eyebrow>Workspace · chronark</Eyebrow>
      <div className="mt-3 flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Images
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Optimize, transform and sign images on demand. 4.2M assets at the edge,
            served as AVIF or WebP without round-trips to your origin.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            to="/v2/buckets"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Origin bucket
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Defaults
          </button>
          <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Upload
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — primary insight: cache hit & savings
   ========================================================================= */

function Hero() {
  return (
    <section>
      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Pipeline health · last 24h</Eyebrow>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-green">
                94%
              </span>
              <span className="text-[15px] font-medium text-fg-muted">cache hit rate</span>
            </div>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fg-muted">
              8.4M transformations served at p99{" "}
              <span className="mono-num text-fg">84 ms</span>. AVIF or WebP delivered for{" "}
              <span className="mono-num text-fg">87%</span> of requests, saving roughly{" "}
              <span className="mono-num text-fg">412 GB</span> of bandwidth versus the original encodings.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-green/30 bg-green/[0.06] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-green">
                <span className="size-1.5 rounded-full bg-green" />
                healthy
              </span>
              <span className="font-mono text-[11px] text-fg-dim">
                +0.4 pts vs previous 24h
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <HeroStat label="Images stored" value="4.2M" sub="142 GB · 28% of 500 GB" />
            <HeroStat label="Transforms · 24h" value="8.4M" sub="↑ 12% vs previous" tone="up" />
            <HeroStat label="Bandwidth · 24h" value="412 GB" sub="↑ 6% vs previous" tone="up" />
            <HeroStat label="p99 transform" value="84 ms" sub="steady" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "up" | "down";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {label}
      </div>
      <div className="mono-num mt-2 text-[28px] font-semibold leading-none tracking-tight text-fg">
        {value}
      </div>
      <div
        className={`mono-num mt-2 text-[12px] ${
          tone === "up" ? "text-green" : "text-fg-muted"
        }`}
      >
        {sub}
      </div>
    </div>
  );
}

/* =========================================================================
   IMAGE LIBRARY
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

function LibrarySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Library"
        title="24 of 4.2M assets"
        blurb="4 hot · 2 stale and unreferenced · filter by aspect, source, or tag."
        action={
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              Search
              <kbd className="ml-2 rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
            </div>
          </div>
        }
      />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {[
          ["All", "4.2M", true],
          ["16:9", "1.8M"],
          ["1:1", "1.2M"],
          ["4:3", "412k"],
        ].map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium ${
              a
                ? "border-line-strong bg-surface-2 text-fg"
                : "border-transparent text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{n}</span>
          </a>
        ))}
        <span className="mx-2 h-4 w-px bg-line" />
        <a href="#" className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Source</a>
        <a href="#" className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Tag</a>
        <a href="#" className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Sort</a>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {IMAGES.map((img) => (
          <ImageTile key={img.id} img={img} />
        ))}
      </div>
    </section>
  );
}

function ImageTile({ img }: { img: Img }) {
  return (
    <div className="group flex flex-col gap-2.5">
      <div
        className={`relative aspect-square w-full overflow-hidden rounded-lg border bg-gradient-to-br ${img.grad} ${
          img.hot
            ? "border-cyan/40"
            : img.stale
              ? "border-amber/40"
              : "border-line"
        }`}
      >
        <div className="flex h-full items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-7 text-fg/30" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        {img.hot && (
          <span className="absolute left-2 top-2 rounded border border-cyan/40 bg-canvas/70 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan backdrop-blur-sm">
            hot
          </span>
        )}
        {img.stale && (
          <span className="absolute left-2 top-2 rounded border border-amber/40 bg-canvas/70 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber backdrop-blur-sm">
            stale
          </span>
        )}
      </div>
      <div className="px-0.5">
        <div className="truncate font-mono text-[12px] text-fg">{img.name}</div>
        <div className="mt-1 flex items-center justify-between font-mono text-[11px] text-fg-dim">
          <span>{img.dims}</span>
          <span>{img.size}</span>
        </div>
        <div className="mt-0.5 flex items-center justify-between font-mono text-[11px] text-fg-muted">
          <span>{img.derivs}× variants</span>
          <span>{img.served} served</span>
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
    <section>
      <SectionHead
        eyebrow="Selection"
        title="hero-og-default.png"
        blurb="Inspect a single image, generate signed URLs, and tune transform parameters live."
        action={
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Replace
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Download
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Collapse
            </button>
          </div>
        }
      />

      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-3 border-b border-line px-6 py-4">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[13px] font-medium text-fg">
            hero-og-default.png
          </span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            hot
          </span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">
            zk4Kx7nQpL2vHrM · 1920×1080 · 412 KB
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
          <div className="lg:border-r lg:border-line">
            <ImagePreview />
            <div className="border-t border-line">
              <Variants />
            </div>
            <div className="border-t border-line">
              <TransformBuilder />
            </div>
            <div className="border-t border-line">
              <DerivativeHitRates />
            </div>
          </div>
          <aside className="border-t border-line lg:border-t-0">
            <SignedUrlCard />
            <div className="border-t border-line">
              <OriginInfo />
            </div>
            <div className="border-t border-line">
              <ExifMetadata />
            </div>
            <div className="border-t border-line">
              <AltText />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function ImagePreview() {
  return (
    <div className="p-6">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-gradient-to-br from-cyan/20 via-blue/15 to-purple/25">
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="size-16 text-fg/25" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
        <div className="absolute left-3 top-3 rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[11px] text-fg backdrop-blur-sm">
          1920 × 1080 · PNG
        </div>
        <div className="absolute right-3 top-3 flex gap-1">
          {["100%", "fit"].map((z, i) => (
            <button
              key={z}
              className={`rounded border border-line-strong bg-canvas/70 px-2 py-1 font-mono text-[11px] backdrop-blur-sm ${
                i === 0 ? "text-fg" : "text-fg-muted"
              }`}
            >
              {z}
            </button>
          ))}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded border border-line-strong bg-canvas/70 px-3 py-1.5 font-mono text-[11px] text-fg-muted backdrop-blur-sm">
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
    { name: "open-graph", dims: "1200×630", served: "412k", grad: GRADS[3] },
    { name: "avatar", dims: "96×96", served: "1.2M", grad: GRADS[4] },
    { name: "social-share", dims: "1080×1080", served: "84k", grad: GRADS[5] },
  ];
  return (
    <div className="px-6 py-6">
      <div className="mb-5 flex items-center justify-between">
        <Eyebrow>Variants · 6 derived</Eyebrow>
        <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
          + variant
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {variants.map((v) => (
          <div key={v.name} className="flex flex-col gap-2">
            <div className={`relative aspect-square overflow-hidden rounded-md border border-line bg-gradient-to-br ${v.grad}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="size-5 text-fg/30" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path d="m21 15-5-5L5 21" />
                </svg>
              </div>
            </div>
            <div className="px-0.5">
              <div className="truncate font-mono text-[11px] text-fg">{v.name}</div>
              <div className="font-mono text-[11px] text-fg-dim">{v.dims}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-muted">{v.served}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransformBuilder() {
  return (
    <div className="px-6 py-6">
      <div className="mb-5">
        <Eyebrow>Transform builder</Eyebrow>
      </div>

      <div className="mb-5 rounded-lg border border-line bg-surface-2 px-4 py-3.5">
        <div className="mb-2 flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            output url
          </span>
          <button className="ml-auto rounded border border-line-strong px-2 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">
            copy
          </button>
        </div>
        <div className="font-mono text-[13px] leading-relaxed text-fg">
          <span className="text-fg-dim">https://</span>
          <span className="text-fg-muted">images.unkey.app</span>
          <span className="text-fg-dim">/v1/</span>
          <span className="text-cyan">zk4Kx7nQpL2vHrM</span>
          <span className="text-fg-dim">/</span>
          <span className="text-amber">w=1200,q=85,f=auto</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">og.png</span>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-3 font-mono text-[12px]">
          <span className="text-fg-dim">size</span>
          <span className="text-fg-muted line-through">142 KB</span>
          <span className="text-fg-dim">→</span>
          <span className="mono-num text-cyan">47 KB</span>
          <span className="mono-num text-fg-dim">−67%</span>
          <span className="ml-auto text-fg-dim">webp · q85 · auto</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Slider label="width" value="1200" max="3840" pct={31} />
        <Slider label="height" value="630" max="2160" pct={29} />
        <Slider label="quality" value="85" max="100" pct={85} />

        <div>
          <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            format
          </label>
          <div className="flex flex-wrap gap-1.5">
            {["auto", "avif", "webp", "jpeg", "png", "heic"].map((f, i) => (
              <button
                key={f}
                className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                  i === 0
                    ? "border-cyan/40 bg-cyan/10 text-cyan"
                    : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            crop · focus point
          </label>
          <div className="relative aspect-[16/9] rounded-md border border-line-strong bg-surface-2">
            <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <span key={i} className="border-r border-b border-line/50 last:border-r-0" />
              ))}
            </div>
            <div className="absolute" style={{ left: "62%", top: "44%" }}>
              <span className="block size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan bg-cyan/30 ring-2 ring-cyan/20" />
            </div>
            <div className="absolute bottom-2 left-2 font-mono text-[11px] text-fg-dim">
              center · weighted
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            filter
          </label>
          <div className="flex flex-wrap gap-1.5">
            {["none", "blur", "sharpen", "grayscale", "sepia"].map((f, i) => (
              <button
                key={f}
                className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                  i === 0
                    ? "border-fg bg-fg text-canvas"
                    : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <label className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            <input type="checkbox" className="size-3 rounded border-line-strong bg-surface-2" />
            watermark overlay
            <span className="ml-auto text-fg-muted normal-case">
              unkey-mark-bottom-right.png
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  value,
  max,
  pct,
}: {
  label: string;
  value: string;
  max: string;
  pct: number;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between font-mono text-[11px]">
        <span className="uppercase tracking-wider text-fg-dim">{label}</span>
        <span className="text-fg">
          {value}
          <span className="text-fg-dim"> / {max}</span>
        </span>
      </div>
      <div className="relative h-1.5 rounded bg-surface-2">
        <span className="absolute inset-y-0 left-0 rounded bg-fg-muted" style={{ width: `${pct}%` }} />
        <span
          className="absolute top-1/2 size-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-canvas bg-fg"
          style={{ left: `${pct}%` }}
        />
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
    <div className="px-6 py-6">
      <div className="mb-5">
        <Eyebrow>Derivative cache hit rates</Eyebrow>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {data.map((d) => (
          <div key={d.name} className="grid grid-cols-[120px_1fr_56px] items-center gap-3 font-mono text-[12px]">
            <span className="truncate text-fg-muted">{d.name}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${
                  d.hit >= 95 ? "bg-green" : d.hit >= 90 ? "bg-fg-muted" : "bg-amber"
                }`}
                style={{ width: `${d.hit}%` }}
              />
            </span>
            <span
              className={`mono-num text-right ${
                d.hit >= 95 ? "text-green" : d.hit >= 90 ? "text-fg" : "text-amber"
              }`}
            >
              {d.hit}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function SignedUrlCard() {
  return (
    <div className="px-6 py-6">
      <div className="mb-4">
        <Eyebrow>Signed URL</Eyebrow>
      </div>
      <div className="space-y-3 font-mono text-[12px]">
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-fg-dim">path</span>
          <input
            type="text"
            defaultValue="/og.png"
            className="rounded border border-line-strong bg-surface-2 px-2 py-1.5 text-[12px] text-fg focus:border-fg-muted focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-fg-dim">expires</span>
          <select className="rounded border border-line-strong bg-surface-2 px-2 py-1.5 text-[12px] text-fg focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
          </select>
        </div>
        <div className="grid grid-cols-[80px_1fr] items-center gap-3">
          <span className="text-fg-dim">host lock</span>
          <input
            type="text"
            defaultValue="*.unkey.app"
            className="rounded border border-line-strong bg-surface-2 px-2 py-1.5 text-[12px] text-fg focus:border-fg-muted focus:outline-none"
          />
        </div>
      </div>
      <button className="mt-4 w-full rounded-md border border-cyan/30 bg-cyan/10 px-3 py-2 font-mono text-[12px] text-cyan hover:bg-cyan/20">
        Generate signed URL
      </button>
      <div className="mt-3 truncate rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg-muted">
        https://images.unkey.app/v1/zk4Kx7nQpL2vHrM/sig=eyJh••••
      </div>
    </div>
  );
}

function OriginInfo() {
  return (
    <div className="px-6 py-6">
      <div className="mb-4">
        <Eyebrow>Origin</Eyebrow>
      </div>
      <div className="space-y-2.5 font-mono text-[12px]">
        <Row label="bucket">
          <Link to="/v2/buckets" className="text-cyan hover:underline">
            unkey-cdn-images
          </Link>
        </Row>
        <Row label="key">
          <span className="truncate text-fg-muted">og/hero-og-default.png</span>
        </Row>
        <Row label="checksum">
          <span className="truncate text-fg-muted">sha256:8a2b…fde2</span>
        </Row>
        <Row label="uploaded">
          <span className="text-fg">14d ago · 2026-04-17</span>
        </Row>
        <Row label="by">
          <span className="flex items-center gap-1.5 text-fg">
            <img src="https://avatars.githubusercontent.com/u/8898347?v=4" alt="" className="size-4 rounded-full" />
            chronark
          </span>
        </Row>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-fg-dim">{label}</span>
      <span className="min-w-0 truncate text-right">{children}</span>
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
    { k: "GPS", v: "52.52° N · 13.40° E" },
    { k: "ISO", v: "100" },
    { k: "shutter", v: "1/250" },
  ];
  return (
    <div className="px-6 py-6">
      <div className="mb-4 flex items-center justify-between">
        <Eyebrow>EXIF metadata</Eyebrow>
        <label className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <input type="checkbox" className="size-3 rounded border-line-strong bg-surface-2" />
          strip on serve
        </label>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-[12px]">
        {fields.map((f) => (
          <div key={f.k}>
            <div className="text-fg-dim">{f.k}</div>
            <div className="mt-0.5 truncate text-fg">{f.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2 font-mono text-[11px] text-amber">
        GPS coordinates present · privacy risk on customer uploads
      </div>
    </div>
  );
}

function AltText() {
  return (
    <div className="px-6 py-6">
      <div className="mb-3 flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-purple ring-3 ring-purple/15" />
        <Eyebrow>AI alt text</Eyebrow>
        <span className="ml-auto rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-purple">
          ai
        </span>
      </div>
      <p className="rounded-md border border-purple/20 bg-purple/[0.04] px-3 py-2.5 text-[13px] leading-relaxed text-fg-muted italic">
        "A futuristic data center with glowing servers arranged in long parallel rows, lit
        from below with cyan accents."
      </p>
      <div className="mt-3 flex items-center gap-2 font-mono text-[11px]">
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
          Edit
        </button>
        <button className="rounded border border-purple/40 bg-purple/10 px-2.5 py-1 text-purple hover:bg-purple/20">
          Approve
        </button>
        <Link to="/v2/ai" className="ml-auto text-fg-dim hover:text-fg">
          model →
        </Link>
      </div>
    </div>
  );
}

/* =========================================================================
   BULK OPERATIONS
   ========================================================================= */

function BulkOperationsSection() {
  const ops = [
    {
      name: "Re-encode legacy JPEGs to AVIF",
      desc: "412 source JPEGs without an AVIF derivative · saves ≈ 4.2 GB of storage.",
      cta: "Run",
      meta: "412 images · ~28 min · est $0.84",
      tone: "cyan" as const,
    },
    {
      name: "Strip EXIF from customer uploads",
      desc: "412 uploads contain GPS or device metadata that should not be served publicly.",
      cta: "Strip now",
      meta: "412 images · ~3 min · free",
      tone: "amber" as const,
    },
    {
      name: "Generate AI alt text",
      desc: "1.2k images are missing alt text used for SEO and accessibility.",
      cta: "Generate",
      meta: "1,184 images · /app/ai · est $4.20",
      tone: "purple" as const,
    },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Bulk operations"
        title="3 suggested actions"
        blurb="Recommended cleanups across the library, ranked by impact."
        action={
          <Link
            to="/v2/audit"
            className="font-mono text-[12px] text-fg-muted hover:text-fg"
          >
            audit log →
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {ops.map((op) => {
          const tone =
            op.tone === "cyan"
              ? "border-cyan/30 bg-cyan/10 text-cyan hover:bg-cyan/20"
              : op.tone === "amber"
                ? "border-amber/30 bg-amber/10 text-amber hover:bg-amber/20"
                : "border-purple/30 bg-purple/10 text-purple hover:bg-purple/20";
          const dot =
            op.tone === "cyan"
              ? "bg-cyan"
              : op.tone === "amber"
                ? "bg-amber"
                : "bg-purple";
          return (
            <div
              key={op.name}
              className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6"
            >
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="text-[14px] font-medium text-fg">{op.name}</span>
              </div>
              <p className="text-[13px] leading-relaxed text-fg-muted">{op.desc}</p>
              <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                <span className="font-mono text-[11px] text-fg-dim">{op.meta}</span>
                <button
                  className={`rounded-md border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider ${tone}`}
                >
                  {op.cta}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   ACTIVITY — feed + top requested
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

function ActivitySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Activity"
        title="Live transforms and top assets"
        blurb="Real-time pipeline events alongside the most-requested images of the past 24 hours."
        action={
          <Link to="/v2/logs" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            all transforms →
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <LiveTransformFeed />
        <TopRequested />
      </div>
    </section>
  );
}

function LiveTransformFeed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <h3 className="text-[15px] font-medium text-fg">Live transform feed</h3>
          <span className="font-mono text-[12px] text-fg-muted">12 of 8.4M / 24h</span>
        </div>
      </div>
      <div className="grid grid-cols-[40px_140px_1fr_70px_70px] gap-4 border-y border-line px-6 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>ago</span>
        <span>id</span>
        <span>transform</span>
        <span className="text-right">latency</span>
        <span className="text-right">cache</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {FEED.map((r, i) => {
          const tone =
            r.res === "HIT"
              ? "text-green"
              : r.res === "MISS"
                ? "text-amber"
                : "text-cyan";
          return (
            <div
              key={i}
              className={`grid grid-cols-[40px_140px_1fr_70px_70px] items-center gap-4 border-b border-line px-6 py-3 font-mono text-[12px] last:border-b-0 hover:bg-surface-2 ${
                i === 0 ? "bg-green/[0.03]" : ""
              }`}
            >
              <span className="text-fg-dim">{r.ts}</span>
              <span className="truncate text-cyan">{r.id}</span>
              <span className="truncate text-fg-muted">{r.t}</span>
              <span className="mono-num text-right text-fg-muted">{r.ms}</span>
              <span className={`text-right ${tone}`}>{r.res}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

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
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between px-6 py-5">
        <h3 className="text-[15px] font-medium text-fg">Top requested · 24h</h3>
        <Link to="/v2/metrics" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          metrics →
        </Link>
      </div>
      <div className="border-t border-line">
        {top.map((t, i) => (
          <a
            key={t.id}
            href="#"
            className="grid grid-cols-[24px_1fr_64px] items-center gap-4 border-b border-line px-6 py-3 last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg-dim">{i + 1}</span>
            <span className="min-w-0">
              <div className="truncate font-mono text-[13px] text-fg">{t.name}</div>
              <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                <span
                  className="block h-full bg-fg-muted"
                  style={{ width: `${t.pct}%` }}
                />
              </div>
            </span>
            <span className="mono-num text-right font-mono text-[13px] text-fg">
              {t.ops}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   COST + ATTRIBUTION
   ========================================================================= */

function CostSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Cost & attribution"
        title="Forecast and customer breakdown"
        blurb="Where the spend is going, and which customers are driving the most image traffic."
        action={
          <Link to="/v2/cost" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            all costs →
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <CostCalculator />
        <CustomerAttribution />
      </div>
    </section>
  );
}

function CostCalculator() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6">
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <Eyebrow>Monthly forecast</Eyebrow>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[44px] font-semibold leading-none tracking-tight text-fg">
              $1,284
            </span>
            <span className="mono-num text-[13px] text-green">↓ 6% vs last mo</span>
          </div>
          <p className="mt-2 text-[13px] text-fg-muted">
            Projected from the trailing 7 days of usage.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
        <CostRow label="Transforms" value="$0.50" unit="/ 100k" detail="8.4M / 24h · $42 / day" />
        <CostRow label="Storage" value="$0.018" unit="/ GB·mo" detail="142 GB · $2.56 / mo" />
        <CostRow
          label="Bandwidth"
          value="free"
          unit="zero egress"
          detail="412 GB · 24h"
          tone="green"
        />
      </div>
    </div>
  );
}

function CostRow({
  label,
  value,
  unit,
  detail,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  detail: string;
  tone?: "green";
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {label}
      </div>
      <div className="mono-num mt-2 text-[20px] font-semibold tracking-tight text-fg">
        <span className={tone === "green" ? "text-green" : ""}>{value}</span>
        <span className="ml-1.5 text-[12px] font-normal text-fg-muted">{unit}</span>
      </div>
      <div className="mt-1.5 font-mono text-[11px] text-fg-muted">{detail}</div>
    </div>
  );
}

function CustomerAttribution() {
  const customers = [
    { name: "fireworks-ai", bw: "84 GB", pct: 100, transforms: "1.8M", color: "text-cyan" },
    { name: "cal.com", bw: "62 GB", pct: 74, transforms: "—" },
    { name: "midday", bw: "47 GB", pct: 56, transforms: "—" },
    { name: "dub", bw: "38 GB", pct: 45, transforms: "—" },
    { name: "papermark", bw: "28 GB", pct: 33, transforms: "—" },
    { name: "mintlify", bw: "24 GB", pct: 28, transforms: "—" },
    { name: "formbricks", bw: "18 GB", pct: 21, transforms: "—" },
    { name: "documenso", bw: "14 GB", pct: 16, transforms: "—" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between px-6 py-5">
        <h3 className="text-[15px] font-medium text-fg">Top customers · 24h</h3>
        <Link to="/v2/customer" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          all customers →
        </Link>
      </div>
      <div className="border-t border-line">
        {customers.map((c, i) => (
          <Link
            key={i}
            to="/v2/customer"
            className="grid grid-cols-[24px_1fr_72px] items-center gap-4 border-b border-line px-6 py-3 last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg-dim">{i + 1}</span>
            <span className="min-w-0">
              <div className={`truncate font-mono text-[13px] ${c.color || "text-fg"}`}>
                {c.name}
              </div>
              <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
                <span
                  className="block h-full bg-fg-muted"
                  style={{ width: `${c.pct}%` }}
                />
              </div>
            </span>
            <span className="mono-num text-right font-mono text-[13px] text-fg">
              {c.bw}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
