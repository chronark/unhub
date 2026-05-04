import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/deploys")({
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
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Environments />
      <Services />
      <Recent />
      <Frequency />
    </div>
  );
}

/* ---------------- Header ---------------- */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg-muted">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Deployments</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Deployments
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Six services across production, staging, and preview &mdash; all running smoothly today.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Import from Git
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New service
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Hero (the lead insight) ---------------- */

function Hero() {
  return (
    <section>
      <Eyebrow>Live in production</Eyebrow>
      <Link
        to="/v2/deploy"
        className="group mt-3 block rounded-2xl border border-line bg-surface p-8 transition-colors hover:bg-surface-2"
      >
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div className="min-w-0">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-green">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" />
              </span>
              live &middot; production
            </div>
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="font-mono text-[32px] font-semibold tracking-tight text-fg">auth-api</span>
              <span className="mono-num font-mono text-[18px] text-fg-muted">v1.42.3</span>
            </div>
            <div className="mt-3 text-[14px] text-fg-muted">
              Promoted from{" "}
              <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[12px] text-fg">
                staging-rc.4
              </code>{" "}
              by chronark, 14 minutes ago. All four regions healthy.
            </div>
          </div>

          <div className="flex shrink-0 gap-10">
            <Stat label="req / s" value="2,184" />
            <Stat label="p99" value="42ms" />
            <Stat label="regions" value="4 / 4" tone="green" />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end font-mono text-[11px] uppercase tracking-wider text-fg-muted group-hover:text-fg">
          Open deployment &rarr;
        </div>
      </Link>
    </section>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "green" | "amber" | "red" }) {
  const valueCls =
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" :
    tone === "red" ? "text-red" :
    "text-fg";
  return (
    <div className="text-right">
      <div className="mb-1 font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num font-mono text-[28px] font-semibold tracking-tight ${valueCls}`}>{value}</div>
    </div>
  );
}

/* ---------------- Environments ---------------- */

function Environments() {
  return (
    <section>
      <Eyebrow>Environments</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        <EnvCard
          dot="green"
          name="Production"
          headline="4 services"
          metrics={[
            ["status", "all live", "green"],
            ["traffic", "3,847 r/s"],
            ["p99", "42ms"],
          ]}
        />
        <EnvCard
          dot="amber"
          name="Staging"
          headline="6 deployments"
          metrics={[
            ["building", "1", "amber"],
            ["queued", "v1.42.4-rc.2"],
          ]}
        />
        <EnvCard
          dot="muted"
          name="Preview"
          headline="8 active"
          metrics={[
            ["open PRs", "12"],
            ["building", "1"],
            ["failed", "1", "red"],
          ]}
        />
      </div>
    </section>
  );
}

function EnvCard({
  dot,
  name,
  headline,
  metrics,
}: {
  dot: "green" | "amber" | "muted";
  name: string;
  headline: string;
  metrics: Array<[string, string, ("green" | "amber" | "red")?]>;
}) {
  const dotCls =
    dot === "green" ? "bg-green ring-3 ring-green/15" :
    dot === "amber" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <div className="bg-surface px-6 py-6 transition-colors hover:bg-surface-2">
      <div className="mb-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {name}
      </div>
      <div className="text-[28px] font-semibold tracking-tight text-fg">{headline}</div>
      <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
        {metrics.map(([k, v, tone]) => {
          const valueCls =
            tone === "green" ? "text-green" :
            tone === "amber" ? "text-amber" :
            tone === "red" ? "text-red" :
            "text-fg";
          return (
            <div key={k} className="flex items-baseline gap-1.5">
              <dt className="text-fg-dim">{k}</dt>
              <dd className={`mono-num font-mono ${valueCls}`}>{v}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/* ---------------- Services ---------------- */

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

function Services() {
  const filters: Array<[string, string, boolean?]> = [
    ["All", "18", true],
    ["Production", "4"],
    ["Staging", "6"],
    ["Preview", "8"],
    ["Failed", "1"],
  ];
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Services</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            Six services in production
          </h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {filters.map(([label, n, active]) => (
              <a
                key={label}
                href="#"
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {label}
                <span className={`mono-num font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {SERVICES.map((s) => <ServiceCard key={s.name} s={s} />)}
      </div>
    </section>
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
  return (
    <Link
      to="/v2/deploy"
      className="group flex flex-col gap-5 bg-surface px-6 py-6 transition-colors hover:bg-surface-2"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <span className={`size-2 rounded-full ${dotCls}`} />
          <span className="text-[16px] font-semibold tracking-tight text-fg">{s.name}</span>
          <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${healthCls}`}>{s.health}</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span>{s.framework}</span>
          <span className="text-fg-dim">&middot;</span>
          <span>{s.kind}</span>
          {s.url && (
            <>
              <span className="text-fg-dim">&middot;</span>
              <span className="truncate">{s.url}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <dl className="flex gap-7">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">version</dt>
            <dd className="mono-num mt-1 font-mono text-[15px] font-semibold text-fg">{s.version}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">regions</dt>
            <dd className="mono-num mt-1 font-mono text-[15px] font-semibold text-fg">{s.regions}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">req / s</dt>
            <dd className="mono-num mt-1 font-mono text-[15px] font-semibold text-fg">{s.rps}</dd>
          </div>
        </dl>
        <svg className="h-9 w-24" viewBox="0 0 80 28" preserveAspectRatio="none">
          <path
            d={s.spark}
            fill="none"
            stroke={s.health === "degraded" ? "var(--color-amber)" : "var(--color-fg-muted)"}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="flex items-center gap-2 border-t border-line pt-4 font-mono text-[11px] text-fg-dim">
        <img className="size-4 rounded-full border border-white/10" src={A[s.deployer]} alt="" />
        <span className="text-fg-muted">{s.deployer}</span>
        <span>deployed</span>
        <span className="text-fg-muted">{s.last}</span>
        <span className="ml-auto text-fg-muted group-hover:text-fg">&rarr;</span>
      </div>
    </Link>
  );
}

/* ---------------- Recent deployments ---------------- */

type RecentItem = {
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

const RECENT: RecentItem[] = [
  {
    status: "live",
    statusLabel: "live",
    env: "Production",
    service: "auth-api",
    version: "v1.42.3",
    src: <>promoted <span className="text-fg">staging-rc.4</span> &middot; <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">a3f1c2d</code></>,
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
    src: <>tagged from <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> &middot; <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">b4e7f2a</code></>,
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
    src: <><span className="text-fg">#184</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">flo/jwt-rotation</code> &rarr; pr-184.auth.unkey.app</>,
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
    src: <>merged <span className="text-fg">#92</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(stripe): retry idempotency conflicts</>,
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
    src: <><span className="text-fg">#217</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">og/template-engine</code> &middot; build error in handler.ts</>,
    who: "ogzhanolguncu",
    whoAvatar: A.ogzhan,
    regions: ["empty", "empty", "empty", "empty"],
    build: "12s",
    when: "2h",
  },
  {
    status: "ready",
    statusLabel: "ready &middot; degraded",
    env: "Production",
    service: "mail-service",
    version: "v2.1.0",
    src: <>merged <span className="text-fg">#212</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> feat: switch to Resend</>,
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
    src: <>merged <span className="text-fg">#41</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> perf: batch deliveries by destination</>,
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
    src: <><span className="text-fg">#181</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">imeyer/audit-log</code></>,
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
    src: <>merged <span className="text-fg">#74</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> chore: bump clickhouse client</>,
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
    src: <>tagged from <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> &middot; <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">f1e8c3b</code></>,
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
    src: <><span className="text-fg">#87</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">dependabot/stripe-13</code></>,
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
    src: <>merged <span className="text-fg">#22</span> <code className="rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[11px] text-fg-muted">main</code> fix(invoices): handle TZ for monthly rollups</>,
    who: "mcstepp",
    whoAvatar: A.mcstepp,
    regions: ["ok", "empty", "empty", "empty"],
    build: "27s",
    when: "5d",
  },
];

function Recent() {
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Recent activity</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            Last 7 days
          </h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            142 deployments per day on average across all services.
          </p>
        </div>
        <div className="flex items-center gap-3 text-[12px] text-fg-muted">
          <a href="#" className="hover:text-fg">Export</a>
          <span className="text-fg-dim">&middot;</span>
          <a href="#" className="hover:text-fg">View all &rarr;</a>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_140px_90px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-dim">
          <span>Status</span>
          <span>Deployment</span>
          <span>Author</span>
          <span>Build</span>
          <span className="text-right">When</span>
        </div>
        {RECENT.map((d, i) => <RecentRow key={i} d={d} />)}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>
            Showing <span className="mono-num font-mono text-fg">12</span> of{" "}
            <span className="mono-num font-mono">994</span> deployments
          </span>
          <div className="flex gap-1">
            {["←", "1", "2", "3", "…", "84", "→"].map((p, i) => (
              <a
                key={p + i}
                href="#"
                className={`mono-num rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}
              >
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function RecentRow({ d }: { d: RecentItem }) {
  const statusCls =
    d.status === "live" ? "text-green" :
    d.status === "ready" ? "text-fg-muted" :
    d.status === "building" ? "text-amber" :
    "text-red";
  const dotCls =
    d.status === "live" ? "bg-green ring-3 ring-green/15" :
    d.status === "ready" ? "bg-fg-dim" :
    d.status === "building" ? "bg-amber" :
    "bg-red";
  const envCls =
    d.env === "Production" ? "text-fg" :
    d.env === "Staging" ? "text-amber" :
    "text-fg-muted";
  return (
    <Link
      to="/v2/deploy"
      className="grid grid-cols-[110px_1fr_140px_90px_70px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] transition-colors hover:bg-surface-2"
    >
      <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {d.statusLabel}
      </span>

      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
          <span className={`font-mono text-[11px] uppercase tracking-wider ${envCls}`}>{d.env}</span>
          <span className="truncate text-[14px] font-semibold text-fg">{d.service}</span>
          <span className={`mono-num font-mono text-[12px] ${d.ver_dim ? "text-fg-muted" : "text-fg"}`}>{d.version}</span>
          <span className="inline-flex gap-[3px]">
            {d.regions.map((r, i) => (
              <span
                key={i}
                className={`size-1.5 rounded-full ${r === "ok" ? "bg-fg-muted" : r === "amber" ? "bg-amber" : "border border-line-strong"}`}
              />
            ))}
          </span>
        </div>
        <div className="mt-1 truncate text-[12px] text-fg-muted">{d.src}</div>
      </div>

      <span className="inline-flex items-center gap-2 truncate text-[12px] text-fg-muted">
        <img className="size-5 rounded-full border border-white/10" src={d.whoAvatar} alt="" />
        <span className="truncate">{d.who}</span>
      </span>

      <span className="mono-num font-mono text-[12px] text-fg-muted">{d.build}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg-dim">{d.when}</span>
    </Link>
  );
}

/* ---------------- Frequency ---------------- */

function Frequency() {
  const data = [98, 142, 124, 156, 187, 201, 88, 134, 162, 119, 178, 145, 158, 167];
  const max = Math.max(...data);
  return (
    <section>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>Deploy frequency</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            Last 14 days
          </h2>
        </div>
        <dl className="flex flex-wrap gap-x-8 gap-y-2 text-[13px]">
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">deploys</dt>
            <dd className="mono-num mt-0.5 font-mono text-[18px] font-semibold text-fg">1,994</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">success</dt>
            <dd className="mono-num mt-0.5 font-mono text-[18px] font-semibold text-green">99.2%</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">median build</dt>
            <dd className="mono-num mt-0.5 font-mono text-[18px] font-semibold text-fg">52s</dd>
          </div>
          <div>
            <dt className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">median TTM</dt>
            <dd className="mono-num mt-0.5 font-mono text-[18px] font-semibold text-fg">3.8h</dd>
          </div>
        </dl>
      </div>

      <div className="rounded-xl border border-line bg-surface px-6 py-6">
        <div
          className="grid h-28 items-end gap-1.5"
          style={{ gridTemplateColumns: "repeat(14, 1fr)" }}
        >
          {data.map((n, i) => {
            const pct = (n / max) * 100;
            const isLive = i === data.length - 1;
            return (
              <div
                key={i}
                className="flex h-full cursor-pointer items-end overflow-hidden rounded-[3px] bg-surface-2 transition-colors hover:bg-line-strong"
                title={`${n} deploys`}
              >
                <div
                  className={`min-h-[2px] w-full rounded-b-[3px] ${isLive ? "bg-fg" : "bg-fg-muted"}`}
                  style={{ height: `${pct}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Apr 18</span>
          <span>Today</span>
        </div>
      </div>
    </section>
  );
}

/* ---------------- shared ---------------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-dim">
      {children}
    </div>
  );
}
