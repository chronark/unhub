import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/registry")({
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
    <>
      <Header />
      <KpiStrip />
      <Tabs />
      <ReposTable />
      <ExpandedRepo />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <AccessControl />
        <Tokens />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <MirrorCache />
        <Quota />
      </div>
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
          <span className="text-fg">Registry</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Registry</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <span className="font-mono text-fg">registry.unkey.com</span> ·{" "}
          <strong className="text-fg">47</strong> repositories ·{" "}
          <strong className="text-fg">412 GB</strong> ·{" "}
          <strong className="text-fg">1.2M</strong> pulls/24h
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Pull config</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">+ Token</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New repository</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Repositories", v: "47", delta: "12 public · 35 private", spark: "M0,17 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Total size", v: "412", unit: "GB", delta: "+14 GB / 7d", spark: "M0,20 L20,18 L40,16 L60,14 L80,12" },
    { lbl: "Pulls · 24h", v: "1.2", unit: "M", delta: "↑ 18% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Pushes · 24h", v: "47", delta: "across 14 services", spark: "M0,18 L20,17 L40,15 L60,14 L80,13" },
    { lbl: "Bandwidth · 24h", v: "847", unit: "GB", delta: "edge cache hit 84%", color: "cyan" as const, spark: "M0,20 L20,18 L40,16 L60,12 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function Tabs() {
  const tabs = [
    { id: "container", label: "Container", count: "32", active: true },
    { id: "npm", label: "NPM", count: "8" },
    { id: "pip", label: "Pip", count: "3" },
    { id: "go", label: "Go modules", count: "2" },
    { id: "oci", label: "OCI artifacts", count: "2" },
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {tabs.map((t) => (
          <a key={t.id} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${t.active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {t.label}
            <span className={`font-mono text-[10px] ${t.active ? "text-fg-muted" : "text-fg-dim"}`}>{t.count}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search repository · tag · digest
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Visibility</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Sort: pulls</a>
    </div>
  );
}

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

function ReposTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Container repositories</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">32 repositories · click row to expand</div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: pulls</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">View raw API</a>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_140px_80px_80px_80px_90px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>name</span>
        <span className="text-right">tags</span>
        <span>latest</span>
        <span className="text-right">size</span>
        <span>last push</span>
        <span className="text-right">pulls 24h</span>
        <span className="text-right">visibility</span>
      </div>
      {REPOS.map((r) => <RepoRow key={r.name} r={r} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">14</strong> of 32 repositories</span>
        <div className="flex gap-1">
          {["←", "1", "2", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function RepoRow({ r }: { r: Repo }) {
  const visCls =
    r.visibility === "public" ? "text-green" :
    r.visibility === "internal" ? "text-fg-muted" :
    "text-fg-dim";
  return (
    <div className={`grid grid-cols-[1fr_70px_140px_80px_80px_80px_90px] items-center gap-3 border-t border-line px-5 py-2.5 text-xs hover:bg-surface-2 ${r.expanded ? "bg-cyan/[0.03]" : ""}`}>
      <span className="flex min-w-0 items-center gap-2">
        <span className={`size-1.5 rounded-full ${r.expanded ? "bg-cyan ring-3 ring-cyan/15" : "bg-fg-muted"}`} />
        <span className="truncate font-mono text-[12px] font-medium text-fg">{r.name}</span>
        {r.base && <span className="rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">base image</span>}
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{r.tags}</span>
      <span className="truncate font-mono text-[11px] text-fg">{r.latest}</span>
      <span className="mono-num text-right font-mono text-[11px] text-fg-muted">{r.size}</span>
      <span className="font-mono text-[10px] text-fg-dim">{r.pushed}</span>
      <span className="mono-num text-right font-mono text-[11px] text-fg">{r.pulls24h}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${visCls}`}>
        <span className={`size-1 rounded-full ${r.visibility === "public" ? "bg-green" : r.visibility === "internal" ? "bg-fg-muted" : "bg-fg-dim"}`} />
        {r.visibility}
      </span>
    </div>
  );
}

function ExpandedRepo() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[13px] font-medium text-fg">auth-api</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">private</span>
          <span className="font-mono text-[10px] text-fg-dim">142 tags · 47 GB · 84k pulls/24h</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⌥ Settings</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Garbage collect</button>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas hover:bg-fg/90">⤓ Pull config</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_320px]">
        <div className="bg-surface">
          <AllTags />
          <PullInstructions />
          <PushHistory />
          <PullSourceBreakdown />
        </div>
        <aside className="flex flex-col gap-px bg-line">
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">All tags <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">12 of 142 most recent</span></h4>
        <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">view all 142 →</a>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[140px_140px_70px_60px_60px_60px] gap-2 bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>tag</span>
          <span>digest</span>
          <span className="text-right">size</span>
          <span>pushed</span>
          <span className="text-right">pulls</span>
          <span className="text-right">signed</span>
        </div>
        {TAGS.map((t) => (
          <div key={t.tag} className={`grid grid-cols-[140px_140px_70px_60px_60px_60px] items-center gap-2 border-t border-line bg-surface px-3 py-1.5 font-mono text-[11px] ${t.old ? "opacity-60" : ""}`}>
            <span className="flex items-center gap-1.5 truncate">
              <span className={`size-1 rounded-full ${t.current ? "bg-cyan" : "bg-fg-dim"}`} />
              <span className={`truncate ${t.current ? "text-cyan" : "text-fg"}`}>{t.tag}</span>
            </span>
            <span className="truncate text-fg-muted">{t.digest}</span>
            <span className="mono-num text-right text-fg-muted">{t.size}</span>
            <span className="text-fg-dim">{t.pushed}</span>
            <span className="mono-num text-right text-fg-muted">{t.pulls}</span>
            <span className="text-right text-[10px]">{t.signed ? <span className="text-green">cosign</span> : <span className="text-fg-dim">—</span>}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PullInstructions() {
  return (
    <div className="border-b border-line px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Pull instructions</h4>
      <div className="space-y-2">
        <PullCmd label="docker" cmd="docker pull registry.unkey.com/auth-api:v2.0.132" />
        <PullCmd label="kubectl" cmd="kubectl set image deploy/auth-api app=registry.unkey.com/auth-api:v2.0.132" />
        <PullCmd label="cosign verify" cmd="cosign verify registry.unkey.com/auth-api:v2.0.132 --certificate-identity chronark@unkey.com" />
      </div>
    </div>
  );
}

function PullCmd({ label, cmd }: { label: string; cmd: string }) {
  return (
    <div className="flex items-stretch gap-0 overflow-hidden rounded border border-line">
      <span className="flex shrink-0 items-center bg-surface-2 px-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <code className="flex-1 overflow-x-auto bg-surface px-3 py-2 font-mono text-[11px] text-fg-muted whitespace-pre">{cmd}</code>
      <button className="flex shrink-0 items-center bg-surface-2 px-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">copy</button>
    </div>
  );
}

function PushHistory() {
  // 30 days
  const data = [4, 6, 8, 5, 7, 12, 8, 4, 9, 11, 6, 8, 14, 12, 8, 6, 9, 11, 8, 12, 14, 18, 12, 9, 14, 18, 24, 18, 14, 21];
  const max = Math.max(...data);
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Push history · 30d</h4>
        <span className="font-mono text-[10px] text-fg-dim">142 pushes · {Math.round(142 / 30 * 10) / 10}/day avg</span>
      </div>
      <div className="grid h-[60px] items-end gap-0.5" style={{ gridTemplateColumns: `repeat(${data.length}, 1fr)` }}>
        {data.map((n, i) => {
          const pct = (n / max) * 100;
          return (
            <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2" title={`${n} pushes`}>
              <div className="min-h-[2px] w-full rounded-b-[2px] bg-fg-muted" style={{ height: `${pct}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>30d ago</span>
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
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Pull sources · 24h</h4>
        <span className="font-mono text-[10px] text-fg-dim">top 6 of 14 sources</span>
      </div>
      <div className="space-y-1.5">
        {sources.map((s) => (
          <div key={s.who} className="grid grid-cols-[180px_1fr_60px] items-center gap-3 rounded border border-line bg-surface-2/40 px-3 py-1.5 font-mono text-[11px]">
            <span className="flex items-center gap-2 truncate">
              <span className={`size-1 rounded-full ${s.kind === "region" ? "bg-blue/70" : "bg-cyan"}`} />
              <span className="truncate text-fg">{s.who}</span>
            </span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${s.kind === "region" ? "bg-blue/70" : "bg-cyan"}`} style={{ width: `${s.pct}%` }} />
            </span>
            <span className="mono-num text-right text-fg-muted">{s.pulls}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StorageTrend() {
  const data = Array.from({ length: 30 }, (_, i) => 32 + i * 0.5 + (Math.sin(i * 0.4) * 1.4));
  const max = Math.max(...data);
  const w = 280, h = 90;
  const path = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - (v / max) * h * 0.85 - 4}`).join(" L");
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold">Storage · 90d</h4>
      <div className="mb-2 font-mono text-[11px] text-fg-muted">47 GB · ↑ 1.4 GB / 7d</div>
      <svg className="h-[90px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="storageGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
        <path d={`M0,${h} L${path} L${w},${h} Z`} fill="url(#storageGrad)" />
        <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>90d ago</span>
        <span>today</span>
      </div>
    </div>
  );
}

function GarbageCollection() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold">Garbage collection</h4>
      <div className="rounded border border-amber/30 bg-amber/[0.04] px-3 py-2.5">
        <div className="font-mono text-[11px] text-amber">412 MB reclaimable</div>
        <div className="mt-1 font-mono text-[10px] text-fg-muted">147 dangling layers · 84 untagged manifests</div>
      </div>
      <div className="mt-2 grid grid-cols-[80px_1fr] gap-x-2 gap-y-1.5 font-mono text-[10px]">
        <span className="text-fg-dim">last gc</span>
        <span className="text-fg-muted">14 days ago</span>
        <span className="text-fg-dim">policy</span>
        <span className="text-fg-muted">weekly · auto</span>
        <span className="text-fg-dim">next run</span>
        <span className="text-fg-muted">in 4 days</span>
      </div>
      <button className="mt-3 w-full rounded border border-amber/30 bg-amber/[0.06] px-2.5 py-1.5 text-[11px] text-amber hover:bg-amber/10">Run GC now</button>
    </div>
  );
}

function MirrorStatus() {
  const mirrors = [
    { name: "iad", lag: "0ms", ok: true },
    { name: "lhr", lag: "8ms", ok: true },
    { name: "bom", lag: "47ms", ok: true },
    { name: "gru", lag: "1.2s", ok: false, warn: true },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Mirror status</h4>
      <div className="space-y-1.5">
        {mirrors.map((m) => (
          <div key={m.name} className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-1.5 font-mono text-[11px]">
            <span className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${m.warn ? "bg-amber" : "bg-green"}`} />
              <span className="text-fg">{m.name}</span>
            </span>
            <span className={`mono-num ${m.warn ? "text-amber" : "text-fg-muted"}`}>{m.lag}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 font-mono text-[10px] text-fg-dim">replication factor 4 · regional pull preferred</div>
    </div>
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Access control</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Who can push and pull</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Grant access</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Push (4)</div>
          <div className="space-y-1.5">
            {pushers.map((p) => (
              <div key={p.who} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[11px]">
                <img className="size-4 rounded-full border border-white/10" src={p.avatar} alt="" />
                <span className="text-fg truncate">{p.who}</span>
                <span className="ml-auto text-fg-dim">{p.role}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Pull (5)</div>
          <div className="space-y-1.5">
            {pullers.map((p) => (
              <div key={p.who} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[11px]">
                <span className={`size-1.5 rounded-full ${p.kind === "group" ? "bg-fg-muted" : "bg-cyan"}`} />
                <span className="text-fg truncate">{p.who}</span>
                <span className="ml-auto text-fg-dim">{p.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Tokens</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 active · 1 expires soon</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Token</button>
      </div>
      <div className="flex flex-col">
        {tokens.map((t) => (
          <div key={t.name} className="flex items-center gap-3 border-t border-line px-4 py-2 first:border-t-0">
            <span className={`size-1.5 rounded-full ${t.warn ? "bg-amber" : "bg-green"}`} />
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[11px] text-fg truncate">{t.name}</div>
              <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
                <span>{t.scope}</span>
                <span>·</span>
                <span>last used {t.lastUsed}</span>
                <span>·</span>
                <span className={t.warn ? "text-amber" : "text-fg-dim"}>expires {t.expires}</span>
              </div>
            </div>
            <button className="shrink-0 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Rotate</button>
          </div>
        ))}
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Mirror & cache</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Edge cache hit rate per region</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Add mirror</button>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3">
        {edges.map((e) => (
          <div key={e.region} className="bg-surface px-4 py-3.5">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-fg">{e.region}</span>
              {e.new && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">new</span>}
            </div>
            <div className="mono-num font-mono text-[18px] font-semibold text-fg">{e.hit}<span className="ml-px text-[11px] font-normal text-fg-muted">%</span></div>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">{e.requests} requests · 24h</div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-cyan" style={{ width: `${e.hit}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Quota() {
  const used = 412;
  const total = 500;
  const pct = (used / total) * 100;
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Quota</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Storage usage · current plan</div>
      </div>
      <div className="px-5 py-4">
        <div className="mb-3 flex items-baseline justify-between">
          <div className="mono-num text-[28px] font-semibold tracking-tighter text-fg">
            {used}<span className="text-[14px] text-fg-muted"> / {total} GB</span>
          </div>
          <span className="font-mono text-[11px] text-amber">{Math.round(pct)}% used</span>
        </div>
        <div className="mb-2 h-2 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-amber" style={{ width: `${pct}%` }} />
        </div>
        <div className="font-mono text-[11px] text-fg-muted">
          Projected to fill in <strong className="text-amber">~28 days</strong> at current rate (+1.4 GB/7d)
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 font-mono text-[10px]">
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <div className="text-fg-dim">included</div>
            <div className="text-fg">500 GB</div>
          </div>
          <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <div className="text-fg-dim">overage</div>
            <div className="text-fg">$0.04 / GB</div>
          </div>
        </div>
        <button className="mt-3 w-full rounded border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">Upgrade plan →</button>
      </div>
    </section>
  );
}
