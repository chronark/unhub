import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/deploys")({
  component: DeploysList,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  mcstepp: "https://avatars.githubusercontent.com/u/7390124?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function DeploysList() {
  return (
    <>
      <Header />
      <LiveStrip />
      <EnvSummary />
      <FilterBar />
      <ServicesGrid />
      <RecentTable />
      <Heatmap />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Deployments</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Deployments</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">4</strong> services ·{" "}
          <strong className="text-fg">18</strong> active deployments ·{" "}
          <strong className="text-fg">142</strong> / day across all
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Import from Git</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New service</button>
      </div>
    </section>
  );
}

function LiveStrip() {
  return (
    <Link to="/app/deploy" className="mb-4 flex flex-wrap items-center gap-3.5 rounded-lg border border-line bg-surface px-4 py-2.5 text-xs text-fg-muted transition-colors hover:bg-surface-2">
      <span className="relative flex size-2 shrink-0">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
        <span className="relative inline-flex size-2 rounded-full bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" />
      </span>
      <span className="font-mono text-[10px] uppercase tracking-wider">Production</span>
      <span className="font-mono text-[13px] font-medium text-fg">auth-api</span>
      <span className="text-fg-dim">/</span>
      <span className="font-mono text-[13px] font-medium text-fg">v1.42.3</span>
      <span>promoted from</span>
      <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-muted">staging-rc.4</code>
      <span>· 4 of 4 regions healthy</span>
      <span>·</span><span><strong className="text-fg">2,184</strong> req/s</span>
      <span>·</span><span><strong className="text-fg">42ms</strong> p99</span>
      <span className="ml-auto text-fg-muted hover:text-fg">Open deployment →</span>
    </Link>
  );
}

function EnvSummary() {
  return (
    <div className="mb-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
      <Tile dot="green" name="Production" v="4 services" meta={<>all live · <strong className="text-fg">3,847</strong> req/s · <span className="text-fg">42ms</span> p99</>} live />
      <Tile dot="amber" name="Staging" v="6 deployments" meta={<>1 building · <strong className="text-fg">v1.42.4-rc.2</strong> queued for promote</>} />
      <Tile dot="muted" name="Preview" v="8 active" meta={<>across 12 open PRs · 1 building · <span className="text-red">1 failed</span></>} />
    </div>
  );
}

function Tile({ dot, name, v, meta, live }: { dot: "green" | "amber" | "muted"; name: string; v: string; meta: React.ReactNode; live?: boolean }) {
  const dotCls = dot === "green" ? "bg-green ring-3 ring-green/15" : dot === "amber" ? "bg-amber" : "bg-fg-muted";
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-4 transition-colors hover:bg-surface-2">
      <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {name}
        {live && <span className="ml-1 text-green">live</span>}
      </div>
      <div className="font-mono text-[22px] font-semibold tracking-tight text-fg">{v}</div>
      <div className="mt-1 text-[11px] text-fg-muted">{meta}</div>
    </div>
  );
}

function FilterBar() {
  const filters: Array<[string, string, boolean?]> = [
    ["All", "18", true],
    ["Production", "4"],
    ["Staging", "6"],
    ["Preview", "8"],
    ["Failed", "1"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {filters.map(([label, n, active]) => (
          <a key={label} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {label}
            <span className={`font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by service, branch, PR, or commit
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg hover:bg-surface-2">Region: all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg hover:bg-surface-2">Framework: all</a>
    </div>
  );
}

type Service = {
  name: string;
  framework: string;
  kind: "http" | "worker" | "cron";
  env: "production";
  version: string;
  health: "healthy" | "degraded" | "down";
  url?: string;
  regions: number;
  rps: string;
  spark: string;
  last: string;
  deployer: keyof typeof A;
};

const SERVICES: Service[] = [
  {
    name: "auth-api",
    framework: "Hono",
    kind: "http",
    env: "production",
    version: "v1.42.3",
    health: "healthy",
    url: "auth-api.chronark.unkey.app",
    regions: 4,
    rps: "2,184",
    spark: "M0,22 L8,20 L16,18 L24,21 L32,16 L40,18 L48,14 L56,12 L64,11 L72,9 L80,7",
    last: "14m",
    deployer: "chronark",
  },
  {
    name: "billing-worker",
    framework: "Bun",
    kind: "worker",
    env: "production",
    version: "v0.18.2",
    health: "healthy",
    regions: 2,
    rps: "412",
    spark: "M0,18 L20,17 L40,16 L60,14 L80,13",
    last: "1h",
    deployer: "perkinsjr",
  },
  {
    name: "mail-service",
    framework: "Next.js",
    kind: "http",
    env: "production",
    version: "v2.1.0",
    health: "degraded",
    url: "mail.chronark.unkey.app",
    regions: 3,
    rps: "184",
    spark: "M0,18 L20,16 L40,18 L60,14 L80,18",
    last: "3h",
    deployer: "ogzhan",
  },
  {
    name: "webhook-dispatcher",
    framework: "Go",
    kind: "worker",
    env: "production",
    version: "v0.7.4",
    health: "healthy",
    regions: 4,
    rps: "812",
    spark: "M0,16 L20,14 L40,15 L60,12 L80,10",
    last: "yesterday",
    deployer: "flo",
  },
  {
    name: "analytics-ingestor",
    framework: "Go",
    kind: "worker",
    env: "production",
    version: "v0.4.1",
    health: "healthy",
    regions: 4,
    rps: "1,472",
    spark: "M0,18 L20,17 L40,15 L60,13 L80,12",
    last: "2d",
    deployer: "imeyer",
  },
  {
    name: "billing-cron",
    framework: "FastAPI",
    kind: "cron",
    env: "production",
    version: "v0.3.7",
    health: "healthy",
    regions: 1,
    rps: "—",
    spark: "M0,18 L20,18 L40,18 L60,17 L80,18",
    last: "5d",
    deployer: "mcstepp",
  },
];

function ServicesGrid() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Services</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 services · 18 active deployments · last 24h</div>
        </div>
        <div className="flex gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: last deploy</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Group: env</a>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {SERVICES.map((s) => <ServiceCard key={s.name} s={s} />)}
      </div>
    </div>
  );
}

function ServiceCard({ s }: { s: Service }) {
  const dotCls =
    s.health === "healthy" ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" :
    s.health === "degraded" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" :
    "bg-red";
  const healthCls =
    s.health === "healthy" ? "text-green" :
    s.health === "degraded" ? "text-amber" :
    "text-red";
  const kindGlyph = s.kind === "worker" ? "◇" : s.kind === "cron" ? "⏱" : "↗";
  return (
    <Link
      to="/app/deploy"
      className="group flex flex-col gap-2.5 bg-surface px-5 py-4 transition-colors hover:bg-surface-2"
    >
      <div className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${dotCls}`} />
        <span className="text-[14px] font-medium text-fg">{s.name}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{s.framework}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim" title={s.kind}>{kindGlyph} {s.kind}</span>
        <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${healthCls}`}>{s.health}</span>
      </div>
      {s.url && (
        <div className="-mt-0.5 truncate font-mono text-[11px] text-fg-muted">
          {s.url}
        </div>
      )}
      <div className="grid grid-cols-[1fr_auto] items-end gap-3">
        <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">version</div>
            <div className="mono-num text-sm font-semibold text-fg">{s.version}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">regions</div>
            <div className="mono-num text-sm font-semibold text-fg">{s.regions}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">req/s</div>
            <div className="mono-num text-sm font-semibold text-fg">{s.rps}</div>
          </div>
        </div>
        <svg className="h-7 w-20" viewBox="0 0 80 28" preserveAspectRatio="none">
          <path d={s.spark} fill="none" stroke={s.health === "degraded" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="mt-1 flex items-center gap-1.5 border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
        <span>last deploy</span>
        <span className="text-fg-muted">{s.last}</span>
        <span>·</span>
        <img className="size-4 rounded-full border border-white/10" src={A[s.deployer]} alt="" />
        <span className="text-fg-muted">{s.deployer}</span>
        <span className="ml-auto text-fg-muted group-hover:text-fg">→</span>
      </div>
    </Link>
  );
}

type Recent = {
  status: "live" | "ready" | "building" | "failed";
  statusLabel: string;
  env: "Production" | "Staging" | "Preview";
  service: string;
  version: string;
  ver_dim?: boolean;
  src: React.ReactNode;
  who: string;
  whoAvatar: string;
  regions: ("ok" | "amber" | "empty")[];
  build: string;
  when: string;
};

const RECENT: Recent[] = [
  {
    status: "live",
    statusLabel: "live",
    env: "Production",
    service: "auth-api",
    version: "v1.42.3",
    src: <>promoted <span className="text-fg">staging-rc.4</span> · <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">a3f1c2d</code></>,
    who: "chronark",
    whoAvatar: A.chronark,
    regions: ["ok", "ok", "ok", "ok"],
    build: "1m 42s",
    when: "14m",
  },
  {
    status: "building",
    statusLabel: "building 1m 12s",
    env: "Staging",
    service: "auth-api",
    version: "v1.42.4-rc.2",
    ver_dim: true,
    src: <>tagged from <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> · <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">b4e7f2a</code></>,
    who: "github-actions",
    whoAvatar: A.ga,
    regions: ["empty", "empty", "empty", "empty"],
    build: "—",
    when: "just now",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Preview",
    service: "auth-api",
    version: "pr-184",
    ver_dim: true,
    src: <><span className="text-fg">#184</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">flo/jwt-rotation</code> → pr-184.auth.unkey.app</>,
    who: "Flo4604",
    whoAvatar: A.flo,
    regions: ["ok", "empty", "empty", "empty"],
    build: "48s",
    when: "22m",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Production",
    service: "billing-worker",
    version: "v0.18.2",
    src: <>merged <span className="text-fg">#92</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(stripe): retry idempotency conflicts</>,
    who: "perkinsjr",
    whoAvatar: A.perkinsjr,
    regions: ["ok", "ok", "empty", "empty"],
    build: "58s",
    when: "1h",
  },
  {
    status: "failed",
    statusLabel: "failed",
    env: "Preview",
    service: "mail-service",
    version: "pr-217",
    ver_dim: true,
    src: <><span className="text-fg">#217</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">og/template-engine</code> · build error in handler.ts</>,
    who: "ogzhanolguncu",
    whoAvatar: A.ogzhan,
    regions: ["empty", "empty", "empty", "empty"],
    build: "12s",
    when: "2h",
  },
  {
    status: "ready",
    statusLabel: "ready · degraded",
    env: "Production",
    service: "mail-service",
    version: "v2.1.0",
    src: <>merged <span className="text-fg">#212</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> feat: switch to Resend</>,
    who: "ogzhanolguncu",
    whoAvatar: A.ogzhan,
    regions: ["ok", "ok", "amber", "empty"],
    build: "1m 18s",
    when: "3h",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Production",
    service: "webhook-dispatcher",
    version: "v0.7.4",
    src: <>merged <span className="text-fg">#41</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> perf: batch deliveries by destination</>,
    who: "Flo4604",
    whoAvatar: A.flo,
    regions: ["ok", "ok", "ok", "ok"],
    build: "42s",
    when: "yesterday",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Preview",
    service: "auth-api",
    version: "pr-181",
    ver_dim: true,
    src: <><span className="text-fg">#181</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">imeyer/audit-log</code></>,
    who: "imeyer",
    whoAvatar: A.imeyer,
    regions: ["ok", "empty", "empty", "empty"],
    build: "51s",
    when: "yesterday",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Production",
    service: "analytics-ingestor",
    version: "v0.4.1",
    src: <>merged <span className="text-fg">#74</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> chore: bump clickhouse client</>,
    who: "imeyer",
    whoAvatar: A.imeyer,
    regions: ["ok", "ok", "ok", "ok"],
    build: "38s",
    when: "2d",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Staging",
    service: "auth-api",
    version: "v1.42.2",
    src: <>tagged from <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> · <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">f1e8c3b</code></>,
    who: "github-actions",
    whoAvatar: A.ga,
    regions: ["empty", "empty", "empty", "empty"],
    build: "1m 33s",
    when: "2d",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Preview",
    service: "billing-worker",
    version: "pr-87",
    ver_dim: true,
    src: <><span className="text-fg">#87</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">dependabot/stripe-13</code></>,
    who: "dependabot",
    whoAvatar: A.bot,
    regions: ["ok", "empty", "empty", "empty"],
    build: "44s",
    when: "3d",
  },
  {
    status: "ready",
    statusLabel: "ready",
    env: "Production",
    service: "billing-cron",
    version: "v0.3.7",
    src: <>merged <span className="text-fg">#22</span> <code className="rounded bg-surface-2 border border-line-strong px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(invoices): handle TZ for monthly rollups</>,
    who: "mcstepp",
    whoAvatar: A.mcstepp,
    regions: ["ok", "empty", "empty", "empty"],
    build: "27s",
    when: "5d",
  },
];

function RecentTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent deployments</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">All services · last 7 days · 142 / day average</div>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Export</a>
          <a href="#" className="text-xs text-fg-muted hover:text-fg">View all →</a>
        </div>
      </div>
      <div className="grid grid-cols-[100px_110px_140px_120px_1fr_120px_70px_80px_80px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span>Status</span>
        <span>Env</span>
        <span>Service</span>
        <span>Version</span>
        <span>Source</span>
        <span>Author</span>
        <span>Regions</span>
        <span>Build</span>
        <span className="text-right">Deployed</span>
      </div>
      {RECENT.map((d, i) => <RecentRow key={i} d={d} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">12</strong> of 994 deployments</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "84", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecentRow({ d }: { d: Recent }) {
  const statusCls =
    d.status === "live" ? "text-fg font-medium" :
    d.status === "ready" ? "text-fg-muted" :
    d.status === "building" ? "text-amber" :
    "text-red";
  const dotCls =
    d.status === "live" ? "bg-green ring-3 ring-green/15" :
    d.status === "ready" ? "bg-fg-muted" :
    d.status === "building" ? "bg-amber" :
    "bg-red";
  return (
    <Link to="/app/deploy" className="grid grid-cols-[100px_110px_140px_120px_1fr_120px_70px_80px_80px] items-center gap-3 border-t border-line px-5 py-3 text-xs text-fg-muted transition-colors hover:bg-surface-2">
      <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} /> {d.statusLabel}
      </span>
      <span className="inline-flex w-max items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{d.env}</span>
      <span className="truncate text-[12.5px] font-medium text-fg">{d.service}</span>
      <span className={`truncate font-mono text-[12px] ${d.ver_dim ? "text-fg-muted" : "text-fg"}`}>{d.version}</span>
      <span className="truncate text-xs text-fg-muted">{d.src}</span>
      <span className="inline-flex items-center gap-1.5 text-xs">
        <img className="size-4 rounded-full border border-white/10" src={d.whoAvatar} alt="" />
        <span className="truncate">{d.who}</span>
      </span>
      <span className="inline-flex gap-[3px]">
        {d.regions.map((r, i) => (
          <span key={i} className={`size-1.5 rounded-full ${r === "ok" ? "bg-fg-muted" : r === "amber" ? "bg-amber" : "border border-line-strong"}`} />
        ))}
      </span>
      <span className="font-mono text-[11px] text-fg-dim mono-num">{d.build}</span>
      <span className="text-right font-mono text-[11px] text-fg-dim mono-num">{d.when}</span>
    </Link>
  );
}

function Heatmap() {
  // 14 days of deploy counts; day 14 is today
  const data = [98, 142, 124, 156, 187, 201, 88, 134, 162, 119, 178, 145, 158, 167];
  const max = Math.max(...data);
  return (
    <div className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3.5 flex items-center justify-between">
        <div>
          <div className="text-[13px] font-medium">Deploy frequency · last 14 days</div>
          <div className="mt-0.5 text-[11px] text-fg-muted">Across all services and environments</div>
        </div>
        <div className="flex gap-3.5 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg">1,994</strong> deploys</span>
          <span><strong className="text-fg">99.2%</strong> success</span>
          <span><strong className="text-fg">52s</strong> median build</span>
          <span><strong className="text-fg">3.8h</strong> median TTM</span>
        </div>
      </div>
      <div className="grid h-20 items-end gap-1" style={{ gridTemplateColumns: "repeat(14, 1fr)" }}>
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          const isLive = i === data.length - 1;
          return (
            <div key={i} className="flex h-full cursor-pointer items-end overflow-hidden rounded-[3px] border border-white/[0.02] bg-surface-2 transition-colors hover:border-line-strong" title={`${n} deploys`}>
              <div className={`min-h-[2px] w-full rounded-b-[3px] ${isLive ? "bg-fg" : "bg-fg-muted"}`} style={{ height: `${pct}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Apr 18</span>
        <span>today</span>
      </div>
    </div>
  );
}
