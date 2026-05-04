import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/sites")({
  component: SitesPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function SitesPage() {
  return (
    <div className="space-y-16">
      <Header />
      <Hero />
      <HeadlineStats />
      <SitesSection />
      <DocsShowpiece />
      <FrameworkPresets />
      <TrafficAndCost />
    </div>
  );
}

/* =========================================================================
   Eyebrow label
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-muted">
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
    <div className="mb-8 flex items-end justify-between gap-6">
      <div className="space-y-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
        {sub && <p className="max-w-xl text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="space-y-8">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Sites</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Sites</h1>
          <p className="max-w-xl text-[16px] leading-relaxed text-fg-muted">
            Static and Jamstack hosting for the team, served from the global edge.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Import from Git
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New site
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface p-10">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
        <div className="space-y-5">
          <Eyebrow>Live now</Eyebrow>
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[34px] font-semibold leading-none tracking-tighter text-fg">
              docs.unkey.com
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              deploying
            </span>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-fg-muted">
            A preview build for{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[13px] text-fg">feat/keys-reference</code>{" "}
            is rolling out now &mdash; production is unaffected.
          </p>
          <div className="flex gap-2 pt-2">
            <Link
              to="/v2/build"
              className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2"
            >
              View build
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
              Open production
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-x-8 gap-y-6 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          <div className="space-y-1.5">
            <Eyebrow>Visits 24h</Eyebrow>
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">94k</div>
          </div>
          <div className="space-y-1.5">
            <Eyebrow>Build elapsed</Eyebrow>
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-cyan">22s</div>
          </div>
          <div className="space-y-1.5">
            <Eyebrow>p99 TTFB</Eyebrow>
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-green">
              84<span className="text-[14px] font-normal text-fg-muted">ms</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE STATS — 3 large numbers
   ========================================================================= */

function HeadlineStats() {
  const stats = [
    { lbl: "Sites", v: "12", sub: "11 production · 1 internal" },
    { lbl: "Deployments today", v: "47", sub: "14 more than yesterday", tone: "cyan" as const },
    { lbl: "Visits today", v: "412k", sub: "84 GB served · $2.10", tone: "green" as const },
  ];
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
      {stats.map((s) => (
        <div key={s.lbl} className="space-y-3 bg-surface px-8 py-8">
          <Eyebrow>{s.lbl}</Eyebrow>
          <div
            className={`mono-num text-[34px] font-semibold leading-none tracking-tighter ${
              s.tone === "cyan" ? "text-cyan" : s.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {s.v}
          </div>
          <div className="text-[13px] text-fg-muted">{s.sub}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SITES — 12 cards
   ========================================================================= */

type Site = {
  slug: string;
  framework: string;
  fwkVersion: string;
  domain: string;
  domainStyle?: "primary" | "internal" | "subdomain";
  status: "ready" | "deploying" | "failed";
  sha: string;
  who: keyof typeof A;
  views: string;
  vitals: { p: number; a: number; s: number };
  featured?: boolean;
  branch?: string;
};

const SITES: Site[] = [
  { slug: "marketing-site", framework: "Next.js", fwkVersion: "15.1.4", domain: "unkey.com", status: "ready", sha: "a3f1c2d", who: "chronark", views: "182k", vitals: { p: 96, a: 100, s: 98 } },
  { slug: "docs", framework: "Astro · Starlight", fwkVersion: "4.16.0", domain: "docs.unkey.com", status: "deploying", sha: "8c1f2a3", who: "perkinsjr", views: "94k", vitals: { p: 99, a: 100, s: 100 }, featured: true, branch: "feat/keys-reference" },
  { slug: "status-dashboard", framework: "Vite · React", fwkVersion: "5.4.10", domain: "status.unkey.com", status: "ready", sha: "f0c4b12", who: "ogzhan", views: "12k", vitals: { p: 92, a: 96, s: 92 } },
  { slug: "blog", framework: "Next.js · MDX", fwkVersion: "15.1.4", domain: "blog.unkey.com", status: "ready", sha: "21cd0a4", who: "flo", views: "48k", vitals: { p: 94, a: 98, s: 100 } },
  { slug: "open-source-landing", framework: "Astro", fwkVersion: "4.16.0", domain: "chronark.github.io/unkey", domainStyle: "subdomain", status: "ready", sha: "ed1f2a0", who: "flo", views: "8.4k", vitals: { p: 99, a: 100, s: 96 } },
  { slug: "changelog", framework: "Next.js", fwkVersion: "15.1.4", domain: "changelog.unkey.com", status: "ready", sha: "7be1aa0", who: "perkinsjr", views: "21k", vitals: { p: 93, a: 100, s: 98 } },
  { slug: "developer-handbook", framework: "Hugo", fwkVersion: "0.137.1", domain: "handbook.internal", domainStyle: "internal", status: "ready", sha: "44e2c1b", who: "chronark", views: "412", vitals: { p: 100, a: 98, s: 84 } },
  { slug: "investor-deck", framework: "Plain HTML", fwkVersion: "—", domain: "deck.internal", domainStyle: "internal", status: "ready", sha: "12be0c0", who: "chronark", views: "84", vitals: { p: 100, a: 92, s: 78 } },
  { slug: "trust-portal", framework: "Next.js", fwkVersion: "15.1.4", domain: "trust.unkey.com", status: "ready", sha: "9b00e21", who: "ogzhan", views: "1.2k", vitals: { p: 97, a: 100, s: 96 } },
  { slug: "fwks-customer-docs", framework: "Astro", fwkVersion: "4.16.0", domain: "docs.fireworks-ai.com", status: "ready", sha: "44a01c2", who: "perkinsjr", views: "32k", vitals: { p: 98, a: 100, s: 100 } },
  { slug: "demo-app-1", framework: "Vite", fwkVersion: "5.4.10", domain: "demo.unkey.dev", status: "failed", sha: "12fe48a", who: "flo", views: "412", vitals: { p: 88, a: 92, s: 84 } },
  { slug: "playground-static", framework: "Plain HTML", fwkVersion: "—", domain: "playground.unkey.app", status: "ready", sha: "771fb0a", who: "ogzhan", views: "6.1k", vitals: { p: 100, a: 96, s: 88 } },
];

function SitesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Inventory"
        title="All sites"
        sub="Every project deployed under this workspace, sorted by traffic."
        right={
          <div className="flex items-center gap-3 text-[12px] text-fg-muted">
            <a href="#" className="hover:text-fg">Sort: traffic</a>
            <span className="text-fg-dim">·</span>
            <a href="#" className="hover:text-fg">Group: framework</a>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-line">
        <div className="grid grid-cols-1 gap-px sm:grid-cols-2 lg:grid-cols-3">
          {SITES.map((s) => <SiteCard key={s.slug} s={s} />)}
        </div>
      </div>
    </section>
  );
}

function SiteCard({ s }: { s: Site }) {
  const dot =
    s.status === "ready" ? "bg-green" :
    s.status === "deploying" ? "bg-cyan" :
    "bg-red";
  const statusText =
    s.status === "ready" ? "text-green" :
    s.status === "deploying" ? "text-cyan" :
    "text-red";
  const vCls = (n: number) => n >= 95 ? "text-green" : n >= 85 ? "text-cyan" : "text-amber";
  return (
    <Link
      to="/v2/cdn"
      className="group flex flex-col gap-5 bg-surface px-6 py-6 transition-colors hover:bg-surface-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2 shrink-0">
              {s.status === "deploying" && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              )}
              <span className={`relative inline-flex size-2 rounded-full ${dot}`} />
            </span>
            <span className="truncate text-[16px] font-medium text-fg">{s.slug}</span>
          </div>
          <div
            className={`truncate font-mono text-[12px] ${
              s.domainStyle === "internal" ? "text-fg-dim" :
              s.domainStyle === "subdomain" ? "text-fg-muted" : "text-fg-muted"
            }`}
          >
            {s.domain}
          </div>
        </div>
        {s.featured && (
          <span className="shrink-0 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
            featured
          </span>
        )}
      </div>

      <div className="flex items-baseline gap-3">
        <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">{s.views}</div>
        <div className="text-[11px] uppercase tracking-wider text-fg-dim">visits 24h</div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4 font-mono text-[11px]">
        <span className={`uppercase tracking-wider ${statusText}`}>
          {s.status === "deploying" && s.branch ? `deploying · ${s.branch}` : s.status}
        </span>
        <Link to="/v2/web-vitals" className="inline-flex items-center gap-1.5 text-fg-dim hover:text-fg">
          <span className={vCls(s.vitals.p)}>{s.vitals.p}</span>
          <span className="text-fg-dim">·</span>
          <span className={vCls(s.vitals.a)}>{s.vitals.a}</span>
          <span className="text-fg-dim">·</span>
          <span className={vCls(s.vitals.s)}>{s.vitals.s}</span>
        </Link>
      </div>

      <div className="flex items-center justify-between text-[11px] text-fg-muted">
        <div className="flex items-center gap-2">
          <span className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[10px]">{s.framework}</span>
          <span className="font-mono text-[10px] text-fg-dim">{s.fwkVersion}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <code className="font-mono text-[10px] text-fg-dim">{s.sha}</code>
          <img src={A[s.who]} alt="" className="size-4 rounded-full border border-white/10" />
        </div>
      </div>
    </Link>
  );
}

/* =========================================================================
   DOCS SHOWPIECE
   ========================================================================= */

function DocsShowpiece() {
  return (
    <section>
      <SectionHead
        eyebrow="Spotlight"
        title="docs.unkey.com"
        sub="A live look at the showpiece site &mdash; production, previews, build, and edge config."
        right={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Open production</button>
            <Link to="/v2/build" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">View build</Link>
            <button className="rounded-md border border-cyan bg-cyan/[0.08] px-3 py-1.5 text-[13px] font-semibold text-cyan hover:bg-cyan/15">Rollback</button>
          </div>
        }
      />

      <div className="space-y-12">
        <ProductionDeployCard />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <DomainsList />
          <BuildEnvironment />
        </div>

        <RecentDeploysTable />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <BuildPipelineCanvas />
          <BranchPreviewsStrip />
        </div>

        <WebVitalsRow />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <Telemetry />
          <div className="space-y-12">
            <EdgeFunctions />
            <BotProtection />
            <RollbackCard />
          </div>
        </div>

        <HeadersConfig />
      </div>
    </section>
  );
}

function SubHead({ eyebrow, sub }: { eyebrow: string; sub?: string }) {
  return (
    <div className="mb-5 space-y-1">
      <Eyebrow>{eyebrow}</Eyebrow>
      {sub && <div className="text-[13px] text-fg-muted">{sub}</div>}
    </div>
  );
}

function ProductionDeployCard() {
  return (
    <div>
      <SubHead eyebrow="Production deployment" />
      <div className="rounded-2xl border border-line bg-surface px-7 py-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 space-y-3">
            <div className="flex items-center gap-2.5">
              <code className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[13px] text-fg">prod-d4f7c2</code>
              <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-green">live</span>
              <span className="font-mono text-[11px] text-fg-dim">14m ago</span>
            </div>
            <div className="text-[16px] text-fg">docs: add Identity API reference page</div>
            <div className="flex items-center gap-2">
              <img src={A.perkinsjr} alt="" className="size-5 rounded-full border border-white/10" />
              <span className="font-mono text-[12px] text-fg-muted">perkinsjr</span>
              <span className="text-fg-dim">·</span>
              <code className="font-mono text-[11px] text-fg-muted">main</code>
              <span className="text-fg-dim">·</span>
              <code className="font-mono text-[11px] text-fg-muted">7be1aa0</code>
            </div>
          </div>
          <a href="#" className="shrink-0 rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] hover:bg-surface">
            Open
          </a>
        </div>
      </div>
    </div>
  );
}

function DomainsList() {
  const items = [
    { d: "docs.unkey.com", role: "primary", tls: "Let's Encrypt · 84d left" },
    { d: "www.docs.unkey.com", role: "redirect → docs.unkey.com", tls: "auto-renew" },
    { d: "docs-unkey-com.fly.dev", role: "vanity", tls: "auto" },
  ];
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>Domains</Eyebrow>
        <Link to="/v2/dns" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">Manage DNS</Link>
      </div>
      <div className="space-y-2">
        {items.map((d) => (
          <div key={d.d} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-4">
            <div className="min-w-0 space-y-1">
              <div className="truncate font-mono text-[13px] text-fg">{d.d}</div>
              <div className="font-mono text-[11px] text-fg-dim">{d.role}</div>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-fg-muted">{d.tls}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type DeployRow = {
  sha: string;
  branch: string;
  msg: string;
  status: "live" | "ready" | "deploying" | "failed" | "canceled";
  build: string;
  deploy: string;
  env: "production" | "preview" | "branch";
  who: keyof typeof A;
  when: string;
};

const DEPLOYS: DeployRow[] = [
  { sha: "7be1aa0", branch: "main", msg: "docs: add Identity API reference page", status: "live", build: "38s", deploy: "12s", env: "production", who: "perkinsjr", when: "14m" },
  { sha: "8c1f2a3", branch: "feat/keys-reference", msg: "docs: keys.list pagination examples", status: "deploying", build: "elapsed 22s", deploy: "—", env: "preview", who: "perkinsjr", when: "now" },
  { sha: "21cd0a4", branch: "main", msg: "docs: fix typo in ratelimit page", status: "ready", build: "31s", deploy: "9s", env: "production", who: "flo", when: "1h" },
  { sha: "ed1f2a0", branch: "docs/migration-v2", msg: "docs: v2 migration guide draft", status: "ready", build: "44s", deploy: "11s", env: "preview", who: "flo", when: "3h" },
  { sha: "44e2c1b", branch: "main", msg: "feat(starlight): switch to v0.30", status: "ready", build: "1m 02s", deploy: "14s", env: "production", who: "chronark", when: "yesterday" },
  { sha: "12be0c0", branch: "feat/og-images", msg: "feat: dynamic OG image gen", status: "ready", build: "48s", deploy: "12s", env: "preview", who: "ogzhan", when: "yesterday" },
  { sha: "9b00e21", branch: "main", msg: "chore: bump astro to 4.16", status: "ready", build: "42s", deploy: "11s", env: "production", who: "perkinsjr", when: "2d" },
  { sha: "44a01c2", branch: "main", msg: "docs: add audit log SDK examples", status: "ready", build: "39s", deploy: "10s", env: "production", who: "ogzhan", when: "2d" },
  { sha: "12fe48a", branch: "fix/sidebar", msg: "fix: nested sidebar overflow", status: "failed", build: "12s", deploy: "—", env: "preview", who: "flo", when: "3d" },
  { sha: "771fb0a", branch: "main", msg: "docs: keys rotation walkthrough", status: "ready", build: "43s", deploy: "11s", env: "production", who: "perkinsjr", when: "3d" },
  { sha: "f0a4128", branch: "experiment/dark-toggle", msg: "experiment: dark mode toggle", status: "canceled", build: "—", deploy: "—", env: "preview", who: "flo", when: "4d" },
  { sha: "00f1eaa", branch: "main", msg: "feat: search via algolia v5", status: "ready", build: "51s", deploy: "13s", env: "production", who: "chronark", when: "5d" },
];

function RecentDeploysTable() {
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div className="space-y-1">
          <Eyebrow>Recent deploys</Eyebrow>
          <div className="text-[13px] text-fg-muted">Last 12 builds across production and preview.</div>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[100px_minmax(0,1fr)_120px_80px_60px] gap-4 border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Status</span>
          <span>Commit</span>
          <span>Branch</span>
          <span className="text-right">Build</span>
          <span className="text-right">When</span>
        </div>
        {DEPLOYS.map((d) => <DeployRowItem key={d.sha} d={d} />)}
      </div>
    </div>
  );
}

function DeployRowItem({ d }: { d: DeployRow }) {
  const cfg = {
    live: { dot: "bg-green", text: "text-green", label: "live" },
    ready: { dot: "bg-fg-muted", text: "text-fg-muted", label: "ready" },
    deploying: { dot: "bg-cyan", text: "text-cyan", label: "deploying" },
    failed: { dot: "bg-red", text: "text-red", label: "failed" },
    canceled: { dot: "bg-fg-dim", text: "text-fg-dim", label: "canceled" },
  }[d.status];
  const isDeploying = d.status === "deploying";
  return (
    <div className={`grid grid-cols-[100px_minmax(0,1fr)_120px_80px_60px] items-center gap-4 border-t border-line px-7 py-4 hover:bg-surface-2 ${isDeploying ? "bg-cyan/[0.025]" : ""}`}>
      <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${cfg.text}`}>
        <span className={`size-1.5 rounded-full ${cfg.dot}`} />
        {cfg.label}
      </span>
      <div className="flex min-w-0 items-center gap-3">
        <code className="shrink-0 rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-fg">{d.sha}</code>
        <span className="truncate text-[13px] text-fg">{d.msg}</span>
        <img src={A[d.who]} alt={d.who} className="size-5 shrink-0 rounded-full border border-white/10" />
      </div>
      <span className="truncate font-mono text-[11px] text-fg-muted">{d.branch}</span>
      <span className={`mono-num text-right text-[12px] ${isDeploying ? "text-cyan" : "text-fg-muted"}`}>{d.build}</span>
      <span className="mono-num text-right text-[12px] text-fg-dim">{d.when}</span>
    </div>
  );
}

function BuildPipelineCanvas() {
  const stages = [
    { name: "install", t: "8.4s", state: "done" },
    { name: "build", t: "elapsed 14s", state: "active" },
    { name: "optimize", t: "—", state: "pending" },
    { name: "upload-to-edge", t: "—", state: "pending" },
  ];
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>Build pipeline</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">Bun 1.1.34</span>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-6 py-5">
        <div className="space-y-2.5">
          {stages.map((s) => {
            const isActive = s.state === "active";
            const isDone = s.state === "done";
            const cls =
              isActive ? "border-cyan/30 bg-cyan/[0.04] text-cyan" :
              isDone ? "border-line bg-surface text-green" :
              "border-line bg-surface text-fg-dim";
            return (
              <div key={s.name} className={`flex items-center justify-between rounded-md border px-4 py-3 ${cls}`}>
                <div className="flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-wider">
                  {isActive ? (
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                    </span>
                  ) : isDone ? (
                    <span className="text-green">✓</span>
                  ) : (
                    <span className="size-1.5 rounded-full bg-fg-dim" />
                  )}
                  <span>{s.name}</span>
                </div>
                <div className="mono-num text-[13px]">{s.t}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function BranchPreviewsStrip() {
  const previews = [
    { pr: "#5817", branch: "feat/keys-reference", who: "perkinsjr" as const },
    { pr: "#5820", branch: "docs/keys-rotation", who: "flo" as const },
    { pr: "#5818", branch: "docs/changelog-april", who: "flo" as const },
    { pr: "#5816", branch: "experiment/dark-toggle", who: "ogzhan" as const },
    { pr: "#5814", branch: "feat/og-images", who: "ogzhan" as const },
    { pr: "#5803", branch: "fix/sidebar-overflow", who: "perkinsjr" as const },
    { pr: "#5798", branch: "feat/passkeys-docs", who: "chronark" as const },
    { pr: "#5742", branch: "docs/migration-v2", who: "flo" as const },
  ];
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>Branch previews · 8 active</Eyebrow>
        <Link to="/v2/previews" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">View all</Link>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {previews.map((p) => (
          <Link key={p.pr} to="/v2/previews" className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 hover:bg-surface-2">
            <img src={A[p.who]} alt="" className="size-6 rounded-full border border-white/10" />
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="font-mono text-[11px] text-fg-muted">{p.pr}</div>
              <div className="truncate font-mono text-[12px] text-fg">{p.branch}</div>
            </div>
            <span className="size-1.5 shrink-0 rounded-full bg-green" />
          </Link>
        ))}
      </div>
    </div>
  );
}

function WebVitalsRow() {
  const routes = [
    { r: "/", lcp: 1.2, inp: 84, cls: 0.02, ttfb: 78 },
    { r: "/quickstart", lcp: 1.4, inp: 92, cls: 0.01, ttfb: 84 },
    { r: "/api-reference", lcp: 2.1, inp: 142, cls: 0.04, ttfb: 92 },
    { r: "/concepts/keys", lcp: 1.6, inp: 98, cls: 0.02, ttfb: 81 },
    { r: "/concepts/identities", lcp: 1.8, inp: 104, cls: 0.03, ttfb: 86 },
    { r: "/sdks/typescript", lcp: 1.9, inp: 112, cls: 0.02, ttfb: 88 },
  ];
  const tone = (n: number, good: number, ok: number) => {
    return n <= good ? "text-green" : n <= ok ? "text-amber" : "text-red";
  };
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div className="space-y-1">
          <Eyebrow>Web vitals · p75</Eyebrow>
          <div className="text-[13px] text-fg-muted">Top routes by traffic.</div>
        </div>
        <Link to="/v2/web-vitals" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">Open report</Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[minmax(0,1fr)_80px_80px_80px_80px] gap-4 border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Route</span>
          <span className="text-right">LCP</span>
          <span className="text-right">INP</span>
          <span className="text-right">CLS</span>
          <span className="text-right">TTFB</span>
        </div>
        {routes.map((r) => (
          <div key={r.r} className="grid grid-cols-[minmax(0,1fr)_80px_80px_80px_80px] gap-4 border-t border-line px-7 py-3.5 text-[13px]">
            <span className="truncate font-mono text-[12px] text-fg">{r.r}</span>
            <span className={`mono-num text-right ${tone(r.lcp, 1.5, 2.5)}`}>{r.lcp.toFixed(1)}s</span>
            <span className={`mono-num text-right ${tone(r.inp, 100, 200)}`}>{r.inp}ms</span>
            <span className={`mono-num text-right ${tone(r.cls, 0.05, 0.1)}`}>{r.cls.toFixed(2)}</span>
            <span className={`mono-num text-right ${tone(r.ttfb, 100, 200)}`}>{r.ttfb}ms</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Telemetry() {
  const bars = [42, 48, 51, 56, 62, 71, 84, 92, 96, 102, 108, 112, 116, 121, 119, 114, 108, 101, 92, 84, 76, 68, 58, 51];
  const max = Math.max(...bars);
  const top = [
    { r: "/api-reference", v: "21.4k", w: 92 },
    { r: "/quickstart", v: "12.8k", w: 56 },
    { r: "/concepts/keys", v: "9.2k", w: 41 },
    { r: "/sdks/typescript", v: "6.4k", w: 28 },
    { r: "/", v: "5.1k", w: 22 },
    { r: "/concepts/identities", v: "4.4k", w: 19 },
  ];
  return (
    <div>
      <SubHead eyebrow="Telemetry · 24h" sub="Page loads and the routes that drove them." />
      <div className="space-y-8 rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">94,184</div>
            <div className="mono-num text-[12px] text-green">+6.4% vs prev</div>
          </div>
          <div className="grid h-20 items-end gap-1" style={{ gridTemplateColumns: "repeat(24, 1fr)" }}>
            {bars.map((n, i) => (
              <div key={i} className="flex h-full items-end overflow-hidden rounded-sm bg-surface-2" title={`${n} k`}>
                <div className="w-full rounded-b-sm bg-fg-muted/70" style={{ height: `${(n / max) * 100}%` }} />
              </div>
            ))}
          </div>
          <div className="flex justify-between font-mono text-[11px] text-fg-dim">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
          </div>
        </div>

        <div className="space-y-4 border-t border-line pt-6">
          <Eyebrow>Top routes by visits</Eyebrow>
          <div className="space-y-3">
            {top.map((t) => (
              <div key={t.r} className="grid grid-cols-[minmax(0,1fr)_70px] items-center gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[12px]">
                    <span className="truncate text-fg">{t.r}</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <span className="block h-full bg-cyan" style={{ width: `${t.w}%` }} />
                  </div>
                </div>
                <span className="mono-num text-right text-[13px] text-fg-muted">{t.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function EdgeFunctions() {
  const fns = [
    { name: "auth-redirect", runs: "412k / 24h", p99: "1.2ms" },
    { name: "geo-rewrite", runs: "94k / 24h", p99: "1.6ms" },
    { name: "ab-split", runs: "184k / 24h", p99: "0.9ms" },
    { name: "og-image-gen", runs: "8.4k / 24h", p99: "84ms" },
  ];
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>Edge functions</Eyebrow>
        <Link to="/v2/functions" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">All</Link>
      </div>
      <div className="space-y-2">
        {fns.map((f) => (
          <div key={f.name} className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-5 py-4">
            <div className="min-w-0 space-y-1">
              <div className="truncate font-mono text-[13px] text-fg">{f.name}</div>
              <div className="font-mono text-[11px] text-fg-muted">{f.runs}</div>
            </div>
            <div className="mono-num shrink-0 text-[12px] text-fg-muted">p99 · {f.p99}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BuildEnvironment() {
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>Build environment</Eyebrow>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-6 py-5">
        <Row k="bun version" v="1.1.34" />
        <Row k="node version" v="20.18.0" />
        <Row k="install command" v="bun install" />
        <Row k="build command" v="bun run build" />
        <Row k="output directory" v="dist/" />
        <Row
          k="env vars"
          v={<Link to="/v2/settings/env-vars" className="text-cyan hover:underline">14 synced</Link>}
          last
        />
      </div>
    </div>
  );
}

function Row({ k, v, last }: { k: string; v: React.ReactNode; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between gap-4 py-3 ${last ? "" : "border-b border-line"}`}>
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{k}</span>
      <span className="truncate text-right font-mono text-[13px] text-fg-muted">{v}</span>
    </div>
  );
}

function HeadersConfig() {
  const rules = [
    "redirect /docs/v1/* /docs/v2/$1 · 301",
    "redirect /api /api-reference · 301",
    "rewrite /sdk /sdks/typescript · 200",
    "header /* x-frame-options: DENY",
    "header /* strict-transport-security: max-age=31536000",
    "header /assets/* cache-control: public, max-age=31536000, immutable",
    "header /api-reference/* cache-control: public, max-age=300, s-maxage=86400",
    "header /og/* cache-control: public, max-age=86400",
  ];
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div className="space-y-1">
          <Eyebrow>Headers · redirects · rewrites</Eyebrow>
          <div className="text-[13px] text-fg-muted">8 rules applied at the edge.</div>
        </div>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-6 py-5 font-mono text-[12px] leading-[1.9]">
        {rules.map((r) => (
          <div key={r} className="truncate text-fg-muted">
            <span className="text-fg-dim">·</span> {r}
          </div>
        ))}
      </div>
    </div>
  );
}

function BotProtection() {
  return (
    <div>
      <div className="mb-5 flex items-end justify-between">
        <Eyebrow>DDoS · bot protection</Eyebrow>
        <Link to="/v2/bots" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">Configure</Link>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-6 py-5">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-[13px] text-fg">Managed challenge enabled</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-6">
          <div className="space-y-1.5">
            <Eyebrow>Requests 24h</Eyebrow>
            <div className="mono-num text-[20px] font-semibold leading-none tracking-tight text-fg">412k</div>
          </div>
          <div className="space-y-1.5">
            <Eyebrow>Blocked</Eyebrow>
            <div className="mono-num text-[20px] font-semibold leading-none tracking-tight text-amber">2.4k</div>
          </div>
          <div className="space-y-1.5">
            <Eyebrow>Challenged</Eyebrow>
            <div className="mono-num text-[20px] font-semibold leading-none tracking-tight text-fg">894</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RollbackCard() {
  return (
    <div>
      <SubHead eyebrow="Rollback" sub="Roll back to the previous deploy in one click." />
      <div className="rounded-2xl border border-line bg-surface px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <code className="rounded border border-line bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-fg">21cd0a4</code>
              <span className="font-mono text-[11px] text-fg-dim">1h ago</span>
            </div>
            <div className="truncate text-[13px] text-fg-muted">docs: fix typo in ratelimit page</div>
          </div>
          <button className="shrink-0 rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] hover:bg-surface">
            Rollback
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   FRAMEWORK PRESETS
   ========================================================================= */

function FrameworkPresets() {
  const presets = [
    { name: "Next.js", desc: "React · App Router · SSG / ISR" },
    { name: "Astro", desc: "MPA · zero-JS by default" },
    { name: "SvelteKit", desc: "Svelte 5 · runes" },
    { name: "Vite", desc: "React · Vue · Svelte · vanilla" },
    { name: "Remix", desc: "React · loaders · actions" },
    { name: "Hugo", desc: "Go · static · fast builds" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Start a new site"
        title="Framework presets"
        sub="Auto-detected on import &mdash; customize anytime."
        right={<a href="#" className="text-[12px] text-fg-muted hover:text-fg">Browse all 41</a>}
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {presets.map((p) => (
          <button
            key={p.name}
            className="flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-6 py-5 text-left hover:bg-surface-2"
          >
            <div className="space-y-1">
              <div className="font-mono text-[16px] font-semibold text-fg">{p.name}</div>
              <div className="font-mono text-[12px] text-fg-muted">{p.desc}</div>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Deploy</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TRAFFIC + COST
   ========================================================================= */

function TrafficAndCost() {
  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <TopByTraffic />
      <CostCard />
    </div>
  );
}

function TopByTraffic() {
  const top = [
    { name: "marketing-site", visits: "182k", w: 92, dom: "unkey.com" },
    { name: "docs", visits: "94k", w: 48, dom: "docs.unkey.com" },
    { name: "blog", visits: "48k", w: 26, dom: "blog.unkey.com" },
    { name: "fwks-customer-docs", visits: "32k", w: 18, dom: "docs.fireworks-ai.com" },
    { name: "changelog", visits: "21k", w: 12, dom: "changelog.unkey.com" },
    { name: "status-dashboard", visits: "12k", w: 7, dom: "status.unkey.com" },
    { name: "open-source-landing", visits: "8.4k", w: 5, dom: "chronark.github.io/unkey" },
    { name: "playground-static", visits: "6.1k", w: 4, dom: "playground.unkey.app" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Traffic"
        title="Top sites"
        sub="Visits in the last 24 hours · 412k total."
        right={<a href="#" className="text-[12px] text-fg-muted hover:text-fg">Compare</a>}
      />
      <div className="space-y-4 rounded-2xl border border-line bg-surface px-7 py-6">
        {top.map((t) => (
          <div key={t.name} className="grid grid-cols-[minmax(0,1fr)_70px] items-center gap-5">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[12px]">
                <span className="truncate text-fg">{t.name}</span>
                <span className="text-fg-dim">{t.dom}</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                <span className="block h-full bg-cyan" style={{ width: `${t.w}%` }} />
              </div>
            </div>
            <span className="mono-num text-right text-[13px] text-fg-muted">{t.visits}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CostCard() {
  return (
    <section>
      <SectionHead eyebrow="Spend" title="Cost · MTD" sub="Sites, bandwidth, build minutes." />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="space-y-2 px-7 py-7">
          <Eyebrow>Total</Eyebrow>
          <div className="mono-num text-[34px] font-semibold leading-none tracking-tighter text-fg">$84.21</div>
          <div className="mono-num text-[13px] text-green">-6% vs last month</div>
        </div>
        <div className="border-t border-line px-7 py-2">
          <Row k="bandwidth · 84 GB" v="$2.10 / day" />
          <Row k="build · 412 min" v="$0.04 / min" />
          <Row k="deploys · 1,412 mtd" v="$0.001 / each" />
          <Row k="edge fn · 698k inv." v="$0.40 / M" last />
        </div>
        <div className="flex items-center gap-4 border-t border-cyan/20 bg-cyan/[0.04] px-7 py-5">
          <div className="min-w-0 space-y-1">
            <div className="text-[14px] text-cyan">Annual prepay saves $214</div>
            <div className="font-mono text-[11px] text-fg-muted">Switch to yearly · 22% off</div>
          </div>
          <button className="ml-auto shrink-0 rounded-md border border-cyan/30 bg-cyan/[0.06] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan hover:bg-cyan/10">
            View
          </button>
        </div>
      </div>
    </section>
  );
}
