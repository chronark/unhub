import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/sites")({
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
    <>
      <Header />
      <KpiStrip />
      <SitesGrid />
      <ExpandedDocs />
      <FrameworkPresets />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <TopByTraffic />
        <CostCard />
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
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Sites</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Sites</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          Static & Jamstack hosting ·{" "}
          <strong className="text-fg">12</strong> sites ·{" "}
          <strong className="text-fg">47</strong> deployments today · global edge served
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Import from Git</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New site</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 6 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Sites", v: "12", delta: "11 prod · 1 internal", spark: "M0,18 L20,17 L40,17 L60,16 L80,16" },
    { lbl: "Deployments · 24h", v: "47", color: "cyan" as const, delta: "↑ 14 vs prev day", up: true, spark: "M0,20 L20,17 L40,15 L60,12 L80,8" },
    { lbl: "Visits · 24h", v: "412", unit: "k", delta: "↑ 6.4% wow", up: true, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Bandwidth · 24h", v: "84", unit: "GB", delta: "$2.10 cost", spark: "M0,17 L20,15 L40,13 L60,12 L80,11" },
    { lbl: "Avg build", v: "47", unit: "s", delta: "p99 · 2m 12s", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "p99 TTFB", v: "84", unit: "ms", color: "green" as const, delta: "edge · 218 PoPs", up: true, spark: "M0,15 L20,14 L40,14 L60,13 L80,13" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${
              x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="pointer-events-none absolute bottom-2.5 right-3 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "cyan" ? "var(--color-cyan)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity="0.7"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SITES GRID — 12 cards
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

function SitesGrid() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">All sites</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 sites · click a card to inspect</div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: traffic</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Group: framework</a>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {SITES.map((s) => <SiteCard key={s.slug} s={s} />)}
      </div>
    </section>
  );
}

function SiteCard({ s }: { s: Site }) {
  const dot =
    s.status === "ready" ? "bg-green ring-3 ring-green/15" :
    s.status === "deploying" ? "bg-cyan" :
    "bg-red";
  const statusText =
    s.status === "ready" ? "text-green" :
    s.status === "deploying" ? "text-cyan" :
    "text-red";
  const vCls = (n: number) => n >= 95 ? "text-green" : n >= 85 ? "text-cyan" : "text-amber";
  return (
    <Link
      to="/app/cdn"
      className={`group relative flex flex-col gap-2.5 bg-surface px-4 py-3.5 transition-colors hover:bg-surface-2 ${s.featured ? "ring-1 ring-cyan/20" : ""}`}
    >
      {s.featured && (
        <span className="absolute right-3 top-3 rounded border border-cyan/40 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">featured</span>
      )}
      <div className="flex items-center gap-2">
        <span className={`relative flex size-2 shrink-0`}>
          {s.status === "deploying" && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />}
          <span className={`relative inline-flex size-2 rounded-full ${dot}`} />
        </span>
        <span className="truncate text-[13.5px] font-medium text-fg">{s.slug}</span>
      </div>
      <div className="-mt-1 flex items-center gap-1.5 text-[10.5px] text-fg-muted">
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px]">{s.framework}</span>
        <span className="font-mono text-[10px] text-fg-dim">{s.fwkVersion}</span>
      </div>
      <div className={`truncate font-mono text-[11px] ${s.domainStyle === "internal" ? "text-fg-dim" : s.domainStyle === "subdomain" ? "text-fg-muted" : "text-fg"}`}>
        {s.domain}
      </div>
      <div className="grid grid-cols-2 gap-2 border-t border-line pt-2.5">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">last deploy</div>
          <div className="mt-0.5 flex items-center gap-1.5">
            <code className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[10px] text-fg-muted">{s.sha}</code>
            <img src={A[s.who]} alt="" className="size-4 rounded-full border border-white/10" />
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">24h views</div>
          <div className="mono-num mt-0.5 text-[12.5px] font-semibold text-fg">{s.views}</div>
        </div>
      </div>
      <div className="flex items-center gap-3 border-t border-line pt-2.5 font-mono text-[10px]">
        <span className={`uppercase tracking-wider ${statusText}`}>
          {s.status === "deploying" && s.branch ? `deploying · ${s.branch}` : s.status}
        </span>
        <Link to="/app/web-vitals" className="ml-auto inline-flex items-center gap-2 text-fg-dim hover:text-fg">
          <span className={vCls(s.vitals.p)}>{s.vitals.p}</span>
          <span className="text-fg-dim">·</span>
          <span className={vCls(s.vitals.a)}>{s.vitals.a}</span>
          <span className="text-fg-dim">·</span>
          <span className={vCls(s.vitals.s)}>{s.vitals.s}</span>
        </Link>
      </div>
    </Link>
  );
}

/* =========================================================================
   EXPANDED — docs site (the showpiece)
   ========================================================================= */

function ExpandedDocs() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-surface ring-1 ring-cyan/15">
      <div className="flex items-center justify-between border-b border-cyan/20 bg-cyan/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[12px] font-semibold text-cyan">docs</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">Astro 4 · Starlight</span>
          <span className="font-mono text-[10px] text-fg-muted">docs.unkey.com · 94k visits / 24h</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ Open production</button>
          <Link to="/app/build" className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">View build</Link>
          <button className="rounded border border-cyan bg-cyan/[0.1] px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/15">Rollback</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        {/* LEFT */}
        <div className="border-r border-line">
          <ProductionDeployCard />
          <DomainsList />
          <RecentDeploysTable />
          <BuildPipelineCanvas />
          <BranchPreviewsStrip />
          <WebVitalsRow />
          <Telemetry />
        </div>
        {/* RIGHT */}
        <div className="bg-surface-2/30">
          <EdgeFunctions />
          <BuildEnvironment />
          <HeadersConfig />
          <BotProtection />
          <RollbackCard />
        </div>
      </div>
    </section>
  );
}

function SectionLbl({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{children}</div>;
}

function ProductionDeployCard() {
  return (
    <div className="border-b border-line px-5 py-4">
      <SectionLbl>Production deployment</SectionLbl>
      <div className="rounded-md border border-line bg-surface-2/50 p-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <code className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg">prod-d4f7c2</code>
              <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green">live</span>
              <span className="font-mono text-[10px] text-fg-dim">deployed 14m ago</span>
            </div>
            <div className="mt-1.5 truncate text-[12px] text-fg-muted">
              docs: add Identity API reference page
            </div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <img src={A.perkinsjr} alt="" className="size-4 rounded-full border border-white/10" />
              <span className="font-mono text-[10.5px] text-fg-muted">perkinsjr</span>
              <span className="font-mono text-[10px] text-fg-dim">·</span>
              <code className="rounded bg-surface px-1 py-px font-mono text-[10px] text-fg-muted">main</code>
              <code className="rounded bg-surface px-1 py-px font-mono text-[10px] text-fg-muted">7be1aa0</code>
            </div>
          </div>
          <a href="#" className="shrink-0 rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface-2 hover:text-fg">
            Open ↗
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Domains</SectionLbl>
        <Link to="/app/dns" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Manage DNS →</Link>
      </div>
      <div className="space-y-1.5">
        {items.map((d) => (
          <div key={d.d} className="flex items-center justify-between rounded border border-line bg-surface px-3 py-2">
            <div className="min-w-0">
              <div className="truncate font-mono text-[11px] text-fg">{d.d}</div>
              <div className="font-mono text-[10px] text-fg-dim">{d.role}</div>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-fg-muted">{d.tls}</span>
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
    <div className="border-b border-line px-5 py-4">
      <SectionLbl>Recent deploys · 12</SectionLbl>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[80px_1fr_70px_60px_60px_70px_60px_50px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted">
          <span>status</span>
          <span>commit</span>
          <span>branch</span>
          <span>env</span>
          <span className="text-right">build</span>
          <span className="text-right">deploy</span>
          <span className="text-right">when</span>
          <span></span>
        </div>
        {DEPLOYS.map((d) => <DeployRowItem key={d.sha} d={d} />)}
      </div>
    </div>
  );
}

function DeployRowItem({ d }: { d: DeployRow }) {
  const cfg = {
    live: { dot: "bg-green ring-3 ring-green/15", text: "text-green", label: "live" },
    ready: { dot: "bg-fg-muted", text: "text-fg-muted", label: "ready" },
    deploying: { dot: "bg-cyan", text: "text-cyan", label: "deploying" },
    failed: { dot: "bg-red", text: "text-red", label: "failed" },
    canceled: { dot: "bg-fg-dim", text: "text-fg-dim", label: "canceled" },
  }[d.status];
  const isDeploying = d.status === "deploying";
  return (
    <div className={`grid grid-cols-[80px_1fr_70px_60px_60px_70px_60px_50px] items-center gap-2 border-t border-line px-3 py-2 text-[10.5px] hover:bg-surface-2 ${isDeploying ? "bg-cyan/[0.025] ring-1 ring-cyan/20" : ""}`}>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-wider ${cfg.text}`}>
        <span className={`size-1.5 rounded-full ${cfg.dot}`} />
        {cfg.label}
      </span>
      <span className="flex min-w-0 items-center gap-2 truncate font-mono">
        <code className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9.5px] text-fg">{d.sha}</code>
        <span className="truncate text-fg-muted">{d.msg}</span>
      </span>
      <span className="truncate font-mono text-[9.5px] text-fg-dim">{d.branch}</span>
      <span className="font-mono text-[9.5px] uppercase tracking-wider text-fg-muted">{d.env}</span>
      <span className={`mono-num text-right text-[10px] ${isDeploying ? "text-cyan" : "text-fg-dim"}`}>{d.build}</span>
      <span className="mono-num text-right text-[10px] text-fg-dim">{d.deploy}</span>
      <span className="mono-num text-right text-[10px] text-fg-dim">{d.when}</span>
      <span className="flex justify-end">
        <img src={A[d.who]} alt={d.who} className="size-4 rounded-full border border-white/10" />
      </span>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Build pipeline · current</SectionLbl>
        <span className="font-mono text-[10px] text-fg-dim">runtime · Bun 1.1.34</span>
      </div>
      <div className="rounded border border-line bg-surface px-4 py-3">
        <div className="flex items-stretch gap-2">
          {stages.map((s, i) => {
            const isActive = s.state === "active";
            const isDone = s.state === "done";
            const cls =
              isActive ? "border-cyan bg-cyan/[0.06] text-cyan ring-1 ring-cyan/30" :
              isDone ? "border-green/40 bg-green/[0.06] text-green" :
              "border-line bg-surface-2 text-fg-dim";
            return (
              <div key={s.name} className="flex flex-1 items-center gap-2">
                <div className={`flex flex-1 flex-col items-start rounded border px-3 py-2 ${cls}`}>
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider">
                    {isActive && (
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                      </span>
                    )}
                    {isDone && <span className="text-green">✓</span>}
                    <span>{s.name}</span>
                  </div>
                  <div className="mono-num mt-1 text-[11px]">{s.t}</div>
                </div>
                {i < stages.length - 1 && <span className="font-mono text-[10px] text-fg-dim">→</span>}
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Branch deploys · 8 active</SectionLbl>
        <Link to="/app/previews" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">View all previews →</Link>
      </div>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {previews.map((p) => (
          <Link key={p.pr} to="/app/previews" className="flex items-center gap-2 rounded border border-line bg-surface px-2.5 py-2 hover:bg-surface-2">
            <img src={A[p.who]} alt="" className="size-4 rounded-full border border-white/10" />
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[10px] text-fg-muted">{p.pr}</div>
              <div className="truncate font-mono text-[10.5px] text-fg">{p.branch}</div>
            </div>
            <span className="size-1.5 shrink-0 rounded-full bg-green ring-2 ring-green/15" />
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
  const tone = (n: number, good: number, ok: number, dir: "lower" = "lower") => {
    const okIfLower = dir === "lower" ? n <= ok : n >= ok;
    const goodIfLower = dir === "lower" ? n <= good : n >= good;
    return goodIfLower ? "text-green" : okIfLower ? "text-amber" : "text-red";
  };
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Web vitals · top routes · p75</SectionLbl>
        <Link to="/app/web-vitals" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Open report →</Link>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted">
          <span>route</span>
          <span className="text-right">LCP</span>
          <span className="text-right">INP</span>
          <span className="text-right">CLS</span>
          <span className="text-right">TTFB</span>
        </div>
        {routes.map((r) => (
          <div key={r.r} className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-2 border-t border-line px-3 py-1.5 font-mono text-[10.5px]">
            <span className="truncate text-fg">{r.r}</span>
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
  // 24 bars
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
    <div className="px-5 py-4">
      <SectionLbl>Telemetry · 24h</SectionLbl>
      <div className="rounded border border-line bg-surface px-4 py-3">
        <div className="mb-2 flex items-baseline justify-between">
          <div className="font-mono text-[10px] text-fg-muted">page loads · 94,184 total</div>
          <div className="mono-num text-[10px] text-green">↑ 6.4% vs prev</div>
        </div>
        <div className="grid h-16 items-end gap-[3px]" style={{ gridTemplateColumns: "repeat(24, 1fr)" }}>
          {bars.map((n, i) => (
            <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2" title={`${n} k`}>
              <div className="w-full rounded-b-[2px] bg-fg-muted" style={{ height: `${(n / max) * 100}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
        </div>
      </div>
      <div className="mt-3">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Top routes by visits</div>
        <div className="space-y-1">
          {top.map((t) => (
            <div key={t.r} className="grid grid-cols-[1fr_60px] items-center gap-3">
              <div>
                <div className="mb-0.5 flex items-center justify-between font-mono text-[10px]">
                  <span className="truncate text-fg">{t.r}</span>
                </div>
                <div className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${t.w}%` }} />
                </div>
              </div>
              <span className="mono-num text-right text-[10.5px] text-fg-muted">{t.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function EdgeFunctions() {
  const fns = [
    { name: "auth-redirect", runs: "412k / 24h", p99: "1.2ms", region: "global" },
    { name: "geo-rewrite", runs: "94k / 24h", p99: "1.6ms", region: "global" },
    { name: "ab-split", runs: "184k / 24h", p99: "0.9ms", region: "global" },
    { name: "og-image-gen", runs: "8.4k / 24h", p99: "84ms", region: "global · cache" },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Edge functions · 4 deployed</SectionLbl>
        <Link to="/app/functions" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">→</Link>
      </div>
      <div className="space-y-1.5">
        {fns.map((f) => (
          <div key={f.name} className="rounded border border-line bg-surface px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] text-fg">{f.name}</span>
              <span className="mono-num text-[10px] text-fg-dim">p99 · {f.p99}</span>
            </div>
            <div className="mt-0.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
              <span>{f.runs}</span>
              <span className="text-fg-dim">{f.region}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BuildEnvironment() {
  return (
    <div className="border-b border-line px-5 py-4">
      <SectionLbl>Build environment</SectionLbl>
      <div className="space-y-2 font-mono text-[10.5px]">
        <Row k="bun version" v="1.1.34" />
        <Row k="node version" v="20.18.0" />
        <Row k="install command" v="bun install" />
        <Row k="build command" v="bun run build" />
        <Row k="output directory" v="dist/" />
        <Row k="env vars" v={
          <Link to="/app/settings/env-vars" className="text-cyan hover:underline">14 synced ↗</Link>
        } />
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-1 last:border-b-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{k}</span>
      <span className="truncate text-right text-fg-muted">{v}</span>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Headers · redirects · rewrites</SectionLbl>
        <span className="font-mono text-[10px] text-fg-dim">8 rules</span>
      </div>
      <div className="rounded border border-line bg-surface px-3 py-2 font-mono text-[10px] leading-[1.7]">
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>DDoS · bot protection</SectionLbl>
        <Link to="/app/bots" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Configure →</Link>
      </div>
      <div className="rounded border border-line bg-surface px-3 py-2.5">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green ring-2 ring-green/15" />
          <span className="text-[11px] text-fg">Managed challenge · enabled</span>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-2 font-mono text-[10px] text-fg-muted">
          <div>
            <div className="text-fg-dim">requests · 24h</div>
            <div className="mono-num text-fg">412k</div>
          </div>
          <div>
            <div className="text-fg-dim">blocked</div>
            <div className="mono-num text-amber">2.4k</div>
          </div>
          <div>
            <div className="text-fg-dim">challenged</div>
            <div className="mono-num text-fg">894</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RollbackCard() {
  return (
    <div className="px-5 py-4">
      <SectionLbl>Rollback</SectionLbl>
      <div className="rounded border border-line bg-surface px-3 py-3">
        <div className="text-[11px] text-fg-muted">
          1-click rollback to the previous deploy.
        </div>
        <div className="mt-2 flex items-center justify-between rounded border border-line bg-surface-2 px-2.5 py-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <code className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[10px] text-fg">21cd0a4</code>
              <span className="font-mono text-[10px] text-fg-dim">1h ago</span>
            </div>
            <div className="truncate font-mono text-[10px] text-fg-muted">docs: fix typo in ratelimit page</div>
          </div>
          <button className="shrink-0 rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-fg hover:bg-surface-2">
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
    { name: "Next.js", desc: "React · App Router · SSG / ISR", c: "from-fg/30 via-surface-2 to-transparent" },
    { name: "Astro", desc: "MPA · zero-JS by default", c: "from-purple/30 via-surface-2 to-transparent" },
    { name: "SvelteKit", desc: "Svelte 5 · runes", c: "from-red/30 via-surface-2 to-transparent" },
    { name: "Vite", desc: "React · Vue · Svelte · vanilla", c: "from-amber/30 via-surface-2 to-transparent" },
    { name: "Remix", desc: "React · loaders · actions", c: "from-cyan/30 via-surface-2 to-transparent" },
    { name: "Hugo", desc: "Go · static · fast builds", c: "from-green/30 via-surface-2 to-transparent" },
  ];
  return (
    <section className="mb-4">
      <div className="mb-2.5 flex items-end justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Framework presets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-detected on import · customize anytime</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Browse all 41 frameworks →</a>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {presets.map((p) => (
          <button key={p.name} className="overflow-hidden rounded-xl border border-line bg-surface text-left hover:bg-surface-2">
            <div className={`relative h-16 bg-gradient-to-br ${p.c}`}>
              <div className="absolute inset-0 [background:radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:12px_12px]" />
              <div className="absolute bottom-2 left-3 font-mono text-[14px] font-semibold text-fg">{p.name}</div>
            </div>
            <div className="px-3 py-2.5">
              <div className="font-mono text-[10px] text-fg-muted">{p.desc}</div>
              <div className="mt-1.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                deploy → <span className="text-fg">+ new</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TOP BY TRAFFIC
   ========================================================================= */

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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Top sites by traffic</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Visits · last 24h · 412k total</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Compare →</a>
      </div>
      <div className="px-5 py-4">
        <div className="space-y-1.5">
          {top.map((t) => (
            <div key={t.name} className="grid grid-cols-[1fr_60px] items-center gap-3">
              <div className="min-w-0">
                <div className="mb-0.5 flex items-center justify-between font-mono text-[10.5px]">
                  <span className="truncate text-fg">{t.name}</span>
                  <span className="text-fg-dim">{t.dom}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${t.w}%` }} />
                </div>
              </div>
              <span className="mono-num text-right text-[11px] text-fg-muted">{t.visits}</span>
            </div>
          ))}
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Cost · MTD</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Sites + bandwidth + build minutes</div>
      </div>
      <div className="border-b border-line px-5 py-4">
        <div className="mono-num text-[28px] font-semibold tracking-tighter text-fg">$84.21</div>
        <div className="mono-num mt-1 text-[11px] text-green">↓ 6% vs last month</div>
      </div>
      <div className="space-y-2 border-b border-line px-5 py-4 font-mono text-[10.5px]">
        <Row k="bandwidth · 84 GB" v={<span className="mono-num text-fg-muted">$2.10 / day</span>} />
        <Row k="build · 412 min" v={<span className="mono-num text-fg-muted">$0.04 / min</span>} />
        <Row k="deploys · 1,412 mtd" v={<span className="mono-num text-fg-muted">$0.001 / each</span>} />
        <Row k="edge fn · 698k invocations" v={<span className="mono-num text-fg-muted">$0.40 / M</span>} />
      </div>
      <div className="bg-cyan/[0.04] px-5 py-3">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-cyan" />
          <div>
            <div className="text-[11.5px] text-cyan">Annual prepay saves $214</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">Switch to yearly · 22% off · invoice now</div>
          </div>
          <button className="ml-auto rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan hover:bg-cyan/10">View</button>
        </div>
      </div>
    </section>
  );
}
