import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/registry")({
  component: RegistryPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function RegistryPage() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <ReposSection />
      <ExpandedRepoSection />
      <AccessSection />
      <DistributionSection />
    </div>
  );
}

/* ---------- shared ---------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  desc,
  action,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">{title}</h2>
        {desc && <p className="mt-1 text-[13px] text-fg-muted">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

/* ---------- header ---------- */

function Header() {
  return (
    <header className="pt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Registry</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Registry
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Container, package and artifact storage at{" "}
            <span className="font-mono text-fg">registry.unkey.com</span>.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            Pull config
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            New token
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New repository
          </button>
        </div>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

function Hero() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr_1fr]">
        {/* primary insight */}
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="text-[13px] text-fg-muted">Image pulls</div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
              1.2M
            </span>
            <span className="mono-num text-[14px] font-medium text-green">+18%</span>
          </div>
          <p className="mt-3 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Edge cache served <span className="text-fg">84%</span> of requests, saving{" "}
            <span className="text-fg">847 GB</span> of origin bandwidth.
          </p>
          <svg className="mt-4 h-14 w-full" viewBox="0 0 240 56" preserveAspectRatio="none">
            <defs>
              <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.18" />
                <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,42 L20,40 L40,38 L60,32 L80,28 L100,30 L120,22 L140,18 L160,20 L180,14 L200,10 L220,12 L240,6 L240,56 L0,56 Z"
              fill="url(#heroGrad)"
            />
            <path
              d="M0,42 L20,40 L40,38 L60,32 L80,28 L100,30 L120,22 L140,18 L160,20 L180,14 L200,10 L220,12 L240,6"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.6"
            />
          </svg>
        </div>

        {/* supporting stat */}
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="text-[13px] text-fg-muted">Storage</div>
          <div className="mt-2 mono-num text-[28px] font-semibold tracking-tight text-fg">
            412<span className="ml-1 text-[16px] font-normal text-fg-muted">GB</span>
          </div>
          <p className="mt-2 text-[13px] text-fg-muted">
            of 500 GB included
          </p>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "82.4%" }} />
          </div>
          <p className="mt-3 text-[12px] text-amber">Projected full in ~28 days</p>
        </div>

        {/* supporting stat */}
        <div className="rounded-2xl border border-line bg-surface p-7">
          <div className="text-[13px] text-fg-muted">Repositories</div>
          <div className="mt-2 mono-num text-[28px] font-semibold tracking-tight text-fg">
            47
          </div>
          <p className="mt-2 text-[13px] text-fg-muted">
            12 public · 35 private
          </p>
          <div className="mt-4 flex items-center gap-2 text-[12px] text-fg-muted">
            <span className="mono-num text-fg">47</span> pushes today across 14 services
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- repos ---------- */

type Repo = {
  name: string;
  tags: number;
  latest: string;
  size: string;
  pushed: string;
  pulls24h: string;
  visibility: "public" | "private" | "internal";
  base?: boolean;
  expanded?: boolean;
};

const REPOS: Repo[] = [
  { name: "auth-api", tags: 142, latest: "v2.0.132", size: "47 GB", pushed: "14m", pulls24h: "84k", visibility: "private", expanded: true },
  { name: "billing-worker", tags: 84, latest: "v1.19", size: "12 GB", pushed: "2h", pulls24h: "8.4k", visibility: "private" },
  { name: "dashboard", tags: 47, latest: "v4.19", size: "8.2 GB", pushed: "8h", pulls24h: "12k", visibility: "public" },
  { name: "gateway", tags: 28, latest: "v3.5", size: "4.8 GB", pushed: "1d", pulls24h: "44k", visibility: "public" },
  { name: "mail-service", tags: 14, latest: "v0.43", size: "1.2 GB", pushed: "3d", pulls24h: "412", visibility: "private" },
  { name: "kv-controller", tags: 8, latest: "v1.3", size: "412 MB", pushed: "1d", pulls24h: "1.4k", visibility: "internal" },
  { name: "webhook-dispatcher", tags: 12, latest: "v0.85", size: "684 MB", pushed: "8m", pulls24h: "2.8k", visibility: "private" },
  { name: "ai-inference-worker", tags: 6, latest: "v0.12", size: "8.4 GB", pushed: "4d", pulls24h: "284", visibility: "private" },
  { name: "analytics-ingestor", tags: 4, latest: "v0.4.1", size: "248 MB", pushed: "2d", pulls24h: "1.2k", visibility: "private" },
  { name: "unkey-build-runner", tags: 14, latest: "v1.4", size: "1.8 GB", pushed: "8d", pulls24h: "8.4k", visibility: "public" },
  { name: "postgres-base", tags: 8, latest: "16-extensions", size: "412 MB", pushed: "14d", pulls24h: "412", visibility: "internal", base: true },
  { name: "alpine-curl-jq", tags: 4, latest: "1.2", size: "12 MB", pushed: "30d", pulls24h: "84", visibility: "internal", base: true },
  { name: "synthetic-runner", tags: 6, latest: "v0.8", size: "184 MB", pushed: "12d", pulls24h: "412", visibility: "internal" },
  { name: "k8s-cluster-init", tags: 4, latest: "v2.1", size: "84 MB", pushed: "21d", pulls24h: "12", visibility: "internal" },
];

function ReposSection() {
  const tabs = [
    { id: "container", label: "Container", count: "32", active: true },
    { id: "npm", label: "NPM", count: "8" },
    { id: "pip", label: "Pip", count: "3" },
    { id: "go", label: "Go modules", count: "2" },
    { id: "oci", label: "OCI artifacts", count: "2" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Catalog"
        title="Repositories"
        desc="32 container repositories. Click any row to drill in."
        action={
          <div className="flex max-w-[320px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Search
            <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
          </div>
        }
      />

      <div className="mb-5 flex flex-wrap gap-1">
        {tabs.map((t) => (
          <a
            key={t.id}
            href="#"
            className={`inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-[13px] font-medium ${
              t.active
                ? "bg-surface-2 text-fg"
                : "text-fg-muted hover:bg-surface hover:text-fg"
            }`}
          >
            {t.label}
            <span className="font-mono text-[11px] text-fg-dim">{t.count}</span>
          </a>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_100px_100px_110px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
          <span>Name</span>
          <span>Latest</span>
          <span className="text-right">Size</span>
          <span className="text-right">Pulls 24h</span>
          <span className="text-right">Visibility</span>
        </div>
        {REPOS.map((r) => <RepoRow key={r.name} r={r} />)}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>
            Showing <span className="text-fg">14</span> of 32 repositories
          </span>
          <div className="flex gap-1">
            {["←", "1", "2", "→"].map((p, i) => (
              <a
                key={p + i}
                href="#"
                className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                  i === 1
                    ? "border-fg bg-fg text-canvas"
                    : "border-line-strong bg-surface text-fg-muted hover:text-fg"
                }`}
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

function RepoRow({ r }: { r: Repo }) {
  const visCls =
    r.visibility === "public"
      ? "text-green"
      : r.visibility === "internal"
      ? "text-fg-muted"
      : "text-fg-dim";
  return (
    <div
      className={`grid grid-cols-[1fr_140px_100px_100px_110px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${
        r.expanded ? "bg-cyan/[0.04]" : ""
      }`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`size-1.5 rounded-full ${
            r.expanded ? "bg-cyan ring-3 ring-cyan/15" : "bg-fg-dim"
          }`}
        />
        <span className="flex min-w-0 flex-col">
          <span className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] font-medium text-fg">{r.name}</span>
            {r.base && (
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">
                base
              </span>
            )}
          </span>
          <span className="font-mono text-[11px] text-fg-dim">
            {r.tags} tags · pushed {r.pushed}
          </span>
        </span>
      </span>
      <span className="truncate font-mono text-[12px] text-fg">{r.latest}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg-muted">{r.size}</span>
      <span className="mono-num text-right font-mono text-[12px] text-fg">{r.pulls24h}</span>
      <span className={`text-right font-mono text-[11px] uppercase tracking-wider ${visCls}`}>
        {r.visibility}
      </span>
    </div>
  );
}

/* ---------- expanded repo ---------- */

function ExpandedRepoSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Drilldown"
        title="auth-api"
        desc="Most-pulled private repository. 142 tags · 47 GB · 84k pulls / 24h."
        action={
          <div className="flex shrink-0 gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Settings
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Garbage collect
            </button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
              Pull config
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6">
          <AllTags />
          <PullInstructions />
          <PushHistory />
          <PullSourceBreakdown />
        </div>
        <aside className="flex flex-col gap-6">
          <StorageTrend />
          <GarbageCollection />
          <MirrorStatus />
        </aside>
      </div>
    </section>
  );
}

const TAGS: Array<{ tag: string; digest: string; size: string; pushed: string; pulls: string; signed?: boolean; current?: boolean; old?: boolean }> = [
  { tag: "v2.0.132", digest: "sha256:7zJ2cKx", size: "142 MB", pushed: "14m", pulls: "4,213", signed: true, current: true },
  { tag: "v2.0.131", digest: "sha256:f1e8c3b", size: "144 MB", pushed: "1d", pulls: "28k", signed: true },
  { tag: "v2.0.130", digest: "sha256:a3f1c2d", size: "144 MB", pushed: "3d", pulls: "8.4k", signed: true },
  { tag: "v2.0.129", digest: "sha256:b4e7f2a", size: "144 MB", pushed: "5d", pulls: "412", signed: true },
  { tag: "v2.0.128", digest: "sha256:c8d4e2f", size: "143 MB", pushed: "7d", pulls: "12", signed: true },
  { tag: "latest", digest: "sha256:7zJ2cKx", size: "142 MB", pushed: "14m", pulls: "12k", signed: true },
  { tag: "main", digest: "sha256:7zJ2cKx", size: "142 MB", pushed: "14m", pulls: "4.4k", signed: true },
  { tag: "v2.0.127", digest: "sha256:d2c1f4e", size: "143 MB", pushed: "9d", pulls: "8" },
  { tag: "v2.0.126", digest: "sha256:e3a8b1c", size: "143 MB", pushed: "12d", pulls: "4", old: true },
  { tag: "v2.0.125", digest: "sha256:9pLrKn8", size: "142 MB", pushed: "14d", pulls: "2", old: true },
  { tag: "v1.42.3", digest: "sha256:6qZf3t1", size: "142 MB", pushed: "30d", pulls: "—", old: true },
  { tag: "rc-2.0.132", digest: "sha256:1jHsKn2", size: "144 MB", pushed: "1h", pulls: "12" },
];

function AllTags() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <Eyebrow>Tags</Eyebrow>
          <h3 className="mt-1 text-[14px] font-semibold text-fg">12 most recent of 142</h3>
        </div>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">View all 142</a>
      </div>
      <div className="grid grid-cols-[1.4fr_1.4fr_70px_70px_70px] gap-3 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
        <span>Tag</span>
        <span>Digest</span>
        <span className="text-right">Size</span>
        <span className="text-right">Pulls</span>
        <span className="text-right">Signed</span>
      </div>
      {TAGS.map((t) => (
        <div
          key={t.tag}
          className={`grid grid-cols-[1.4fr_1.4fr_70px_70px_70px] items-center gap-3 border-t border-line px-5 py-3 font-mono text-[12px] ${
            t.old ? "opacity-50" : ""
          }`}
        >
          <span className="flex items-center gap-2 truncate">
            {t.current && <span className="size-1.5 rounded-full bg-cyan" />}
            <span className={`truncate ${t.current ? "text-cyan" : "text-fg"}`}>{t.tag}</span>
          </span>
          <span className="truncate text-fg-muted">{t.digest}</span>
          <span className="mono-num text-right text-fg-muted">{t.size}</span>
          <span className="mono-num text-right text-fg-muted">{t.pulls}</span>
          <span className="text-right text-[11px]">
            {t.signed ? <span className="text-green">cosign</span> : <span className="text-fg-dim">—</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

function PullInstructions() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Pull instructions</Eyebrow>
      <h3 className="mt-1 mb-4 text-[14px] font-semibold text-fg">Use this image</h3>
      <div className="space-y-2.5">
        <PullCmd label="docker" cmd="docker pull registry.unkey.com/auth-api:v2.0.132" />
        <PullCmd label="kubectl" cmd="kubectl set image deploy/auth-api app=registry.unkey.com/auth-api:v2.0.132" />
        <PullCmd label="cosign" cmd="cosign verify registry.unkey.com/auth-api:v2.0.132 --certificate-identity chronark@unkey.com" />
      </div>
    </div>
  );
}

function PullCmd({ label, cmd }: { label: string; cmd: string }) {
  return (
    <div className="flex items-stretch overflow-hidden rounded-md border border-line">
      <span className="flex shrink-0 items-center bg-surface-2 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </span>
      <code className="flex-1 overflow-x-auto bg-surface px-3 py-2.5 font-mono text-[12px] text-fg whitespace-pre">
        {cmd}
      </code>
      <button className="flex shrink-0 items-center bg-surface-2 px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
        copy
      </button>
    </div>
  );
}

function PushHistory() {
  const data = [4, 6, 8, 5, 7, 12, 8, 4, 9, 11, 6, 8, 14, 12, 8, 6, 9, 11, 8, 12, 14, 18, 12, 9, 14, 18, 24, 18, 14, 21];
  const max = Math.max(...data);
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Push history</Eyebrow>
          <h3 className="mt-1 text-[14px] font-semibold text-fg">142 pushes · last 30 days</h3>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">~4.7 / day</span>
      </div>
      <div className="grid h-[72px] items-end gap-0.5" style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}>
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          return (
            <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2" title={`${n} pushes`}>
              <div className="min-h-[2px] w-full rounded-b-[2px] bg-fg-muted" style={{ height: `${pct}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>30 days ago</span>
        <span>today</span>
      </div>
    </div>
  );
}

function PullSourceBreakdown() {
  const sources = [
    { who: "production · iad", pct: 38, pulls: "31.9k", kind: "region" as const },
    { who: "production · lhr", pct: 24, pulls: "20.1k", kind: "region" as const },
    { who: "production · bom", pct: 18, pulls: "15.2k", kind: "region" as const },
    { who: "production · gru", pct: 8, pulls: "6.8k", kind: "region" as const },
    { who: "github-actions (CI)", pct: 7, pulls: "5.8k", kind: "user" as const },
    { who: "k8s-cluster-cred", pct: 5, pulls: "4.2k", kind: "user" as const },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <Eyebrow>Pull sources · 24h</Eyebrow>
          <h3 className="mt-1 text-[14px] font-semibold text-fg">Top 6 of 14 sources</h3>
        </div>
      </div>
      <div className="space-y-3">
        {sources.map((s) => (
          <div key={s.who} className="grid grid-cols-[200px_1fr_70px] items-center gap-4 font-mono text-[12px]">
            <span className="truncate text-fg">{s.who}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span
                className={`block h-full ${s.kind === "region" ? "bg-blue/70" : "bg-cyan"}`}
                style={{ width: `${s.pct}%` }}
              />
            </span>
            <span className="mono-num text-right text-fg-muted">{s.pulls}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StorageTrend() {
  const data = Array.from({ length: 30 }, (_, i) => 32 + i * 0.5 + Math.sin(i * 0.4) * 1.4);
  const max = Math.max(...data);
  const w = 280, h = 90;
  const path = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h * 0.85 - 4}`).join(" L");
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <Eyebrow>Storage · 90d</Eyebrow>
      <div className="mt-2 mono-num text-[20px] font-semibold tracking-tight text-fg">
        47<span className="ml-1 text-[13px] font-normal text-fg-muted">GB</span>
      </div>
      <div className="mt-1 font-mono text-[11px] text-green">+1.4 GB / 7d</div>
      <svg className="mt-3 h-[80px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="storageGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`M0,${h} L${path} L${w},${h} Z`} fill="url(#storageGrad)" />
        <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

function GarbageCollection() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <Eyebrow>Garbage collection</Eyebrow>
      <div className="mt-2 mono-num text-[20px] font-semibold tracking-tight text-amber">
        412<span className="ml-1 text-[13px] font-normal text-fg-muted">MB reclaimable</span>
      </div>
      <p className="mt-2 font-mono text-[11px] text-fg-muted">
        147 dangling layers · 84 untagged manifests
      </p>
      <div className="mt-4 grid grid-cols-[80px_1fr] gap-y-1.5 font-mono text-[11px]">
        <span className="text-fg-dim">Last gc</span>
        <span className="text-fg-muted">14 days ago</span>
        <span className="text-fg-dim">Policy</span>
        <span className="text-fg-muted">Weekly · auto</span>
        <span className="text-fg-dim">Next run</span>
        <span className="text-fg-muted">In 4 days</span>
      </div>
      <button className="mt-4 w-full rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-2 text-[12px] font-medium text-amber hover:bg-amber/10">
        Run GC now
      </button>
    </div>
  );
}

function MirrorStatus() {
  const mirrors = [
    { name: "iad", lag: "0ms", warn: false },
    { name: "lhr", lag: "8ms", warn: false },
    { name: "bom", lag: "47ms", warn: false },
    { name: "gru", lag: "1.2s", warn: true },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <Eyebrow>Mirror status</Eyebrow>
      <h3 className="mt-1 mb-4 text-[14px] font-semibold text-fg">Replication lag</h3>
      <div className="space-y-2.5">
        {mirrors.map((m) => (
          <div key={m.name} className="flex items-center justify-between font-mono text-[12px]">
            <span className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${m.warn ? "bg-amber" : "bg-green"}`} />
              <span className="text-fg">{m.name}</span>
            </span>
            <span className={`mono-num ${m.warn ? "text-amber" : "text-fg-muted"}`}>{m.lag}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-fg-dim">
        Replication factor 4 · regional pull preferred
      </p>
    </div>
  );
}

/* ---------- access ---------- */

function AccessSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Access"
        title="Permissions and tokens"
        desc="Who can push or pull from the registry, and which credentials are active."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
        <AccessControl />
        <Tokens />
      </div>
    </section>
  );
}

function AccessControl() {
  const pushers = [
    { who: "chronark", role: "admin", avatar: A.chronark, kind: "human" as const },
    { who: "perkinsjr", role: "maintainer", avatar: A.perkinsjr, kind: "human" as const },
    { who: "github-actions", role: "ci-token", avatar: A.ga, kind: "service" as const },
    { who: "unkey-build-runner", role: "internal-builder", avatar: A.bot, kind: "service" as const },
  ];
  const pullers = [
    { who: "workspace · chronark", count: "12 humans", kind: "group" as const },
    { who: "github-actions", count: "external", kind: "service" as const },
    { who: "vercel-deploy-hook", count: "external", kind: "service" as const },
    { who: "fly-launcher", count: "external", kind: "service" as const },
    { who: "k8s-cluster-cred", count: "internal · 4 clusters", kind: "service" as const },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h3 className="text-[14px] font-semibold text-fg">Access control</h3>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Grant access
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="border-b border-line px-6 py-5 md:border-b-0 md:border-r">
          <Eyebrow>Push · 4</Eyebrow>
          <div className="mt-3 space-y-2.5">
            {pushers.map((p) => (
              <div key={p.who} className="flex items-center gap-3 font-mono text-[12px]">
                <img className="size-5 rounded-full border border-white/10" src={p.avatar} alt="" />
                <span className="truncate text-fg">{p.who}</span>
                <span className="ml-auto text-fg-dim">{p.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="px-6 py-5">
          <Eyebrow>Pull · 5</Eyebrow>
          <div className="mt-3 space-y-2.5">
            {pullers.map((p) => (
              <div key={p.who} className="flex items-center gap-3 font-mono text-[12px]">
                <span className={`size-1.5 rounded-full ${p.kind === "group" ? "bg-fg-muted" : "bg-cyan"}`} />
                <span className="truncate text-fg">{p.who}</span>
                <span className="ml-auto text-fg-dim">{p.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Tokens() {
  const tokens = [
    { name: "ci-github-actions", scope: "push,pull", lastUsed: "2m", expires: "60d", warn: false },
    { name: "k8s-iad-puller", scope: "pull", lastUsed: "now", expires: "180d", warn: false },
    { name: "k8s-lhr-puller", scope: "pull", lastUsed: "now", expires: "180d", warn: false },
    { name: "k8s-bom-puller", scope: "pull", lastUsed: "now", expires: "180d", warn: false },
    { name: "k8s-gru-puller", scope: "pull", lastUsed: "now", expires: "12d", warn: true },
    { name: "vercel-deploy", scope: "pull", lastUsed: "1h", expires: "84d", warn: false },
    { name: "fly-launcher", scope: "pull", lastUsed: "8h", expires: "84d", warn: false },
    { name: "chronark-personal", scope: "push,pull", lastUsed: "2d", expires: "never", warn: false },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <div>
          <h3 className="text-[14px] font-semibold text-fg">Tokens</h3>
          <p className="mt-0.5 text-[12px] text-fg-muted">8 active · 1 expires soon</p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          New
        </button>
      </div>
      <div className="flex flex-col">
        {tokens.map((t) => (
          <div key={t.name} className="flex items-center gap-3 border-t border-line px-5 py-3 first:border-t-0">
            <span className={`size-1.5 rounded-full ${t.warn ? "bg-amber" : "bg-green"}`} />
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[12px] text-fg">{t.name}</div>
              <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-fg-dim">
                <span>{t.scope}</span>
                <span>·</span>
                <span>{t.lastUsed}</span>
                <span>·</span>
                <span className={t.warn ? "text-amber" : "text-fg-dim"}>expires {t.expires}</span>
              </div>
            </div>
            <button className="shrink-0 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted hover:text-fg">
              Rotate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- distribution ---------- */

function DistributionSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Distribution"
        title="Edge cache and quota"
        desc="Cache hit rate per region and storage usage on the current plan."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <MirrorCache />
        <Quota />
      </div>
    </section>
  );
}

function MirrorCache() {
  const edges = [
    { region: "iad", hit: 92, requests: "412k" },
    { region: "lhr", hit: 88, requests: "318k" },
    { region: "bom", hit: 81, requests: "247k" },
    { region: "gru", hit: 74, requests: "84k" },
    { region: "syd", hit: 68, requests: "48k", new: true },
    { region: "fra", hit: 89, requests: "184k" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div>
          <h3 className="text-[14px] font-semibold text-fg">Mirror &amp; cache</h3>
          <p className="mt-0.5 text-[12px] text-fg-muted">Edge cache hit rate per region</p>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Add mirror
        </button>
      </div>
      <div className="divide-y divide-line">
        {edges.map((e) => (
          <div key={e.region} className="grid grid-cols-[60px_70px_1fr_90px] items-center gap-4 px-6 py-4">
            <span className="font-mono text-[13px] font-medium text-fg">{e.region}</span>
            <span className="mono-num font-mono text-[15px] font-semibold text-fg">
              {e.hit}<span className="ml-px text-[11px] font-normal text-fg-muted">%</span>
            </span>
            <span className="h-1.5 overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: `${e.hit}%` }} />
            </span>
            <span className="flex items-center justify-end gap-2 font-mono text-[11px] text-fg-dim">
              {e.new && (
                <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                  new
                </span>
              )}
              {e.requests}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Quota() {
  const used = 412;
  const total = 500;
  const pct = (used / total) * 100;
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <h3 className="text-[14px] font-semibold text-fg">Quota</h3>
        <p className="mt-0.5 text-[12px] text-fg-muted">Storage usage on current plan</p>
      </div>
      <div className="px-6 py-6">
        <div className="flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
            {used}
          </span>
          <span className="text-[15px] text-fg-muted">/ {total} GB</span>
          <span className="ml-auto font-mono text-[12px] text-amber">{Math.round(pct)}% used</span>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-surface-2">
          <span className="block h-full bg-amber" style={{ width: `${pct}%` }} />
        </div>
        <p className="mt-3 text-[13px] text-fg-muted">
          Projected to fill in <span className="text-amber">~28 days</span> at current rate
          (+1.4 GB / 7d).
        </p>
        <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
          <div className="bg-surface px-4 py-3">
            <Eyebrow>Included</Eyebrow>
            <div className="mt-1 font-mono text-[14px] text-fg">500 GB</div>
          </div>
          <div className="bg-surface px-4 py-3">
            <Eyebrow>Overage</Eyebrow>
            <div className="mt-1 font-mono text-[14px] text-fg">$0.04 / GB</div>
          </div>
        </div>
        <button className="mt-5 w-full rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Upgrade plan
        </button>
      </div>
    </div>
  );
}
