import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/previews")({
  component: PreviewsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function PreviewsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <HotPreviews />
      <PreviewsTable />
      <ExpandedPanel />
      <CleanupStrip />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_380px]">
        <DomainMapping />
        <CostAnalytics />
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
          <span className="text-fg">Preview deployments</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Preview deployments</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">47</strong> active previews ·{" "}
          <strong className="text-amber">14</strong> stale (&gt;30 days) ·{" "}
          <strong className="text-fg">412</strong> deployed this month
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Configure auto-pause</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Manual preview</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active", v: "47", color: "cyan" as const, delta: "↑ 6 this week", up: true, spark: "M0,18 L20,16 L40,15 L60,12 L80,9" },
    { lbl: "Stale", v: "14", color: "amber" as const, delta: "≥30d · auto-clean Mon", spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Avg lifecycle", v: "8", unit: "d", delta: "median 4d · max 41d", spark: "M0,16 L20,16 L40,15 L60,14 L80,13" },
    { lbl: "Created · 7d", v: "112", delta: "auto · 87 · manual · 25", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Cost MTD", v: "$24", delta: "$0.51 / preview avg", spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "cyan" ? "text-cyan" : x.color === "amber" ? "text-amber" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "cyan" ? "var(--color-cyan)" : x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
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
        {[
          ["All", "47", true],
          ["Live", "29"],
          ["Building", "2"],
          ["Sleeping", "8"],
          ["Stale", "4"],
          ["Failed", "1"],
        ].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search by branch, PR, service or URL
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Type · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Owner · all</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Age · any</a>
    </div>
  );
}

/* =========================================================================
   HOT PREVIEWS
   ========================================================================= */

type Hot = {
  url: string;
  pr: string;
  branch: string;
  status: "live" | "building";
  buildAge: string;
  visitors: string;
  gradient: string;
};

const HOT: Hot[] = [
  { url: "auth-api-pr-5804-fwks.unkey.app", pr: "#5804", branch: "feature/stripe-3ds", status: "live", buildAge: "14m", visitors: "4 · 24h", gradient: "from-cyan/30 via-purple/15 to-transparent" },
  { url: "dashboard-pr-5817-c1qg.unkey.app", pr: "#5817", branch: "feat/keys-bulk-edit", status: "live", buildAge: "2h", visitors: "28 · 24h", gradient: "from-amber/25 via-cyan/10 to-transparent" },
  { url: "gateway-pr-5810-gtw.unkey.app", pr: "#5810", branch: "feature/shadow-rules", status: "live", buildAge: "1d", visitors: "12 · 24h", gradient: "from-purple/30 via-cyan/15 to-transparent" },
  { url: "billing-worker-pr-5821-b3.unkey.app", pr: "#5821", branch: "fix/proration-rounding", status: "building", buildAge: "47s", visitors: "—", gradient: "from-cyan/25 via-fg-dim/10 to-transparent" },
];

function HotPreviews() {
  return (
    <section className="mb-4">
      <div className="mb-2.5 flex items-end justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Hot previews</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Currently being viewed by reviewers</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">View activity →</a>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {HOT.map((h) => <HotCard key={h.url} h={h} />)}
      </div>
    </section>
  );
}

function HotCard({ h }: { h: Hot }) {
  const isLive = h.status === "live";
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className={`relative h-24 bg-gradient-to-br ${h.gradient}`}>
        <div className="absolute inset-0 [background:radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:14px_14px]" />
        <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/80 px-2 py-px backdrop-blur">
          <span className={`relative flex size-1.5`}>
            {isLive && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />}
            <span className={`relative inline-flex size-1.5 rounded-full ${isLive ? "bg-green" : "bg-cyan"}`} />
          </span>
          <span className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${isLive ? "text-green" : "text-cyan"}`}>{h.status}</span>
        </div>
        <div className="absolute right-3 top-3 rounded border border-line bg-surface/80 px-1.5 py-px font-mono text-[10px] text-fg-muted backdrop-blur">{h.pr}</div>
        <div className="absolute bottom-3 right-3 font-mono text-[10px] text-fg-muted">{h.buildAge}</div>
      </div>
      <div className="px-3.5 py-3">
        <div className="truncate font-mono text-[11px] text-fg">{h.url}</div>
        <div className="mt-0.5 flex items-center justify-between text-[10.5px] text-fg-muted">
          <span className="truncate font-mono">{h.branch}</span>
          <span className="font-mono text-fg-dim">{h.visitors}</span>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] hover:bg-surface-2">Open</button>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] hover:bg-surface-2">Share</button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PREVIEWS TABLE
   ========================================================================= */

type PrevStatus = "live" | "building" | "failed" | "sleeping" | "stale" | "live-long";
type Preview = {
  id: string;
  status: PrevStatus;
  url: string;
  branch: string;
  pr?: string;
  who: keyof typeof AV;
  service: string;
  sha: string;
  msg: string;
  build: string;
  age: string;
  lastAccess: string;
  visitors: string;
  noteCls?: "amber" | "red";
  note?: string;
};

const PREVIEWS: Preview[] = [
  { id: "pv1", status: "live", url: "auth-api-pr-5804-fwks.unkey.app", branch: "feature/stripe-3ds", pr: "#5804", who: "perkinsjr", service: "auth-api", sha: "8c1f2a3", msg: "feat: 3DS challenge flow", build: "1m 02s", age: "14m", lastAccess: "now", visitors: "4" },
  { id: "pv2", status: "live", url: "dashboard-pr-5817-c1qg.unkey.app", branch: "feat/keys-bulk-edit", pr: "#5817", who: "chronark", service: "dashboard", sha: "4f12cd0", msg: "feat: bulk edit keys", build: "1m 38s", age: "2h", lastAccess: "1m ago", visitors: "28" },
  { id: "pv3", status: "live", url: "gateway-pr-5810-gtw.unkey.app", branch: "feature/shadow-rules", pr: "#5810", who: "ogzhan", service: "gateway", sha: "a712fe8", msg: "feat: shadow eval mode", build: "0m 44s", age: "1d", lastAccess: "12m ago", visitors: "12" },
  { id: "pv4", status: "live", url: "docs-pr-5820-doc.unkey.app", branch: "docs/keys-rotation", pr: "#5820", who: "flo", service: "docs", sha: "ed1f2a0", msg: "docs: key rotation guide", build: "0m 21s", age: "4h", lastAccess: "6m ago", visitors: "8" },
  { id: "pv5", status: "building", url: "billing-worker-pr-5821-b3.unkey.app", branch: "fix/proration-rounding", pr: "#5821", who: "perkinsjr", service: "billing-worker", sha: "f0c4b12", msg: "fix: proration rounding edge", build: "47s elapsed", age: "47s", lastAccess: "—", visitors: "—" },
  { id: "pv6", status: "building", url: "mail-service-pr-5822-ml.unkey.app", branch: "feat/template-engine-v2", pr: "#5822", who: "ogzhan", service: "mail-service", sha: "12fe48a", msg: "feat: template engine v2", build: "1m 12s elapsed", age: "1m", lastAccess: "—", visitors: "—" },
  { id: "pv7", status: "live-long", url: "e2e-runner.unkey.app", branch: "main", who: "ga", service: "e2e-runner", sha: "main · pinned", msg: "always-live · runs every 5m", build: "0m 38s", age: "always-live", lastAccess: "now", visitors: "—" },
  { id: "pv8", status: "live", url: "auth-api-pr-5798-fwks.unkey.app", branch: "feature/passkeys", pr: "#5798", who: "chronark", service: "auth-api", sha: "8a4f2cb", msg: "feat: passkey enrollment", build: "1m 04s", age: "3d", lastAccess: "1h ago", visitors: "32" },
  { id: "pv9", status: "live", url: "dashboard-pr-5815-c1qg.unkey.app", branch: "fix/sidebar-overflow", pr: "#5815", who: "flo", service: "dashboard", sha: "21cd0a4", msg: "fix: sidebar overflow on iPad", build: "1m 32s", age: "6h", lastAccess: "21m ago", visitors: "6" },
  { id: "pv10", status: "live", url: "gateway-pr-5807-gtw.unkey.app", branch: "perf/jit-cache", pr: "#5807", who: "ogzhan", service: "gateway", sha: "44e2c1b", msg: "perf: JIT compile decision rules", build: "0m 51s", age: "2d", lastAccess: "4h ago", visitors: "9" },
  { id: "pv11", status: "live", url: "billing-worker-pr-5803-b3.unkey.app", branch: "feat/usage-export", pr: "#5803", who: "perkinsjr", service: "billing-worker", sha: "7be1aa0", msg: "feat: usage CSV export", build: "1m 11s", age: "4d", lastAccess: "yesterday", visitors: "3" },
  { id: "pv12", status: "sleeping", url: "auth-api-pr-5742-fwks.unkey.app", branch: "feat/jwt-rotation", pr: "#5742", who: "chronark", service: "auth-api", sha: "3a3e1cb", msg: "feat: JWT rotation overlap", build: "0m 58s", age: "12d", lastAccess: "8d ago", visitors: "0" },
  { id: "pv13", status: "sleeping", url: "dashboard-pr-5728-c1qg.unkey.app", branch: "experiment/heatmap", pr: "#5728", who: "flo", service: "dashboard", sha: "6b22ab4", msg: "experiment: heatmap viz", build: "1m 22s", age: "16d", lastAccess: "11d ago", visitors: "0" },
  { id: "pv14", status: "sleeping", url: "docs-pr-5701-doc.unkey.app", branch: "docs/migration-v2", pr: "#5701", who: "flo", service: "docs", sha: "0c41a02", msg: "docs: v2 migration guide", build: "0m 18s", age: "21d", lastAccess: "12d ago", visitors: "0" },
  { id: "pv15", status: "stale", url: "billing-worker-pr-5612-b3.unkey.app", branch: "spike/clickhouse-rollups", pr: "#5612", who: "perkinsjr", service: "billing-worker", sha: "ae9c4ef", msg: "spike: clickhouse rollups", build: "1m 02s", age: "37d", lastAccess: "32d ago", visitors: "0", noteCls: "amber", note: "auto-delete in 5d" },
  { id: "pv16", status: "stale", url: "gateway-pr-5598-gtw.unkey.app", branch: "spike/wasm-rules", pr: "#5598", who: "ogzhan", service: "gateway", sha: "771fb0a", msg: "spike: WASM rules runtime", build: "1m 41s", age: "44d", lastAccess: "41d ago", visitors: "0", noteCls: "amber", note: "auto-delete in 1d" },
  { id: "pv17", status: "failed", url: "auth-api-pr-5800-fwks.unkey.app", branch: "fix/oauth-state", pr: "#5800", who: "chronark", service: "auth-api", sha: "12be0c0", msg: "fix: oauth state mismatch", build: "0m 12s", age: "2h", lastAccess: "—", visitors: "—", noteCls: "red", note: "build failed · ts error" },
  { id: "pv18", status: "live", url: "dashboard-pr-5819-c1qg.unkey.app", branch: "feat/audit-export", pr: "#5819", who: "chronark", service: "dashboard", sha: "9b00e21", msg: "feat: audit log export", build: "1m 24s", age: "9h", lastAccess: "1h ago", visitors: "11" },
  { id: "pv19", status: "live", url: "docs-pr-5818-doc.unkey.app", branch: "docs/changelog-april", pr: "#5818", who: "flo", service: "docs", sha: "f0a4128", msg: "docs: April changelog", build: "0m 19s", age: "11h", lastAccess: "2h ago", visitors: "5" },
  { id: "pv20", status: "live", url: "ai-inference-pr-5816-ai.unkey.app", branch: "feat/quantize-int8", pr: "#5816", who: "ogzhan", service: "ai-inference", sha: "44a01c2", msg: "feat: int8 weights for inference", build: "8m 12s", age: "1d", lastAccess: "30m ago", visitors: "7" },
  { id: "pv21", status: "live", url: "billing-worker-pr-5814-b3.unkey.app", branch: "feat/dunning-schedule", pr: "#5814", who: "perkinsjr", service: "billing-worker", sha: "ec1c2b4", msg: "feat: dunning schedule v2", build: "1m 04s", age: "1d", lastAccess: "1h ago", visitors: "4" },
  { id: "pv22", status: "live", url: "gateway-pr-5812-gtw.unkey.app", branch: "fix/cors-cache", pr: "#5812", who: "bot", service: "gateway", sha: "00f1eaa", msg: "fix: CORS preflight cache", build: "0m 38s", age: "2d", lastAccess: "12h ago", visitors: "2" },
];

function PreviewsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Previews</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">22 of 47 · click row to inspect</div>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: last accessed</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Group: service</a>
        </div>
      </div>
      <div className="grid grid-cols-[80px_minmax(220px,1.5fr)_140px_70px_120px_minmax(180px,1.6fr)_70px_70px_90px_60px_44px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>status</span>
        <span>url</span>
        <span>branch</span>
        <span>pr</span>
        <span>service</span>
        <span>commit</span>
        <span className="text-right">build</span>
        <span className="text-right">age</span>
        <span className="text-right">last access</span>
        <span className="text-right">24h</span>
        <span></span>
      </div>
      {PREVIEWS.map((p) => <PreviewRow key={p.id} p={p} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">22</strong> of 47 previews</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

function PreviewRow({ p }: { p: Preview }) {
  const cfg = STATUS[p.status];
  const isExpanded = p.id === "pv1";
  return (
    <div className={`grid grid-cols-[80px_minmax(220px,1.5fr)_140px_70px_120px_minmax(180px,1.6fr)_70px_70px_90px_60px_44px] items-center gap-3 border-t border-line px-4 py-2.5 text-[11.5px] hover:bg-surface-2 ${isExpanded ? "bg-cyan/[0.025] ring-1 ring-cyan/15" : ""}`}>
      <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${cfg.text}`}>
        <span className={`relative flex size-1.5`}>
          {p.status === "live" && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />}
          <span className={`relative inline-flex size-1.5 rounded-full ${cfg.dot}`} />
        </span>
        {cfg.label}
      </span>
      <span className="truncate font-mono text-[11px] text-fg">{p.url}</span>
      <span className="truncate font-mono text-[10.5px] text-fg-muted">{p.branch}</span>
      <span className="font-mono text-[10.5px] text-fg-muted">{p.pr || "—"}</span>
      <span className="truncate text-[12px] font-medium text-fg">{p.service}</span>
      <span className="flex min-w-0 items-center gap-2 truncate font-mono text-[10.5px] text-fg-muted">
        <code className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9.5px] text-fg">{p.sha.slice(0, 7)}</code>
        <span className="truncate">{p.msg}</span>
      </span>
      <span className={`mono-num text-right text-[10.5px] ${p.status === "building" ? "text-cyan" : "text-fg-dim"}`}>{p.build}</span>
      <span className={`mono-num text-right text-[10.5px] ${p.noteCls === "amber" ? "text-amber" : "text-fg-dim"}`}>{p.age}</span>
      <span className="mono-num text-right text-[10.5px] text-fg-dim">{p.lastAccess}</span>
      <span className="mono-num text-right text-[10.5px] text-fg-muted">{p.visitors}</span>
      <span className="flex justify-end">
        <img src={AV[p.who]} alt={p.who} className="size-4 rounded-full border border-white/10" />
      </span>
      {p.note && (
        <div className={`col-span-full -mt-1 ml-[92px] inline-flex items-center gap-2 rounded border px-2 py-px font-mono text-[10px] ${p.noteCls === "amber" ? "border-amber/30 bg-amber/[0.04] text-amber" : "border-red/30 bg-red/[0.04] text-red"}`}>
          {p.note}
          {p.status === "failed" && (
            <button className="ml-2 rounded border border-line-strong bg-surface px-1.5 text-[9px] text-fg hover:bg-surface-2">Retry</button>
          )}
        </div>
      )}
    </div>
  );
}

const STATUS: Record<PrevStatus, { label: string; text: string; dot: string }> = {
  "live": { label: "live", text: "text-green", dot: "bg-green" },
  "live-long": { label: "live · long", text: "text-green", dot: "bg-green" },
  "building": { label: "building", text: "text-cyan", dot: "bg-cyan" },
  "failed": { label: "failed", text: "text-red", dot: "bg-red" },
  "sleeping": { label: "sleeping", text: "text-fg-dim", dot: "bg-fg-dim" },
  "stale": { label: "stale", text: "text-amber", dot: "bg-amber" },
};

/* =========================================================================
   EXPANDED PANEL — auth-api-pr-5804
   ========================================================================= */

function ExpandedPanel() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-surface ring-1 ring-cyan/15">
      <div className="flex items-center justify-between border-b border-cyan/20 bg-cyan/[0.04] px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] font-medium text-cyan">auth-api-pr-5804-fwks.unkey.app</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">#5804</span>
          <span className="font-mono text-[10px] text-fg-muted">feat: 3DS challenge flow · perkinsjr · 14m old</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ Open</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤴ Share</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">📋 Copy URL</button>
          <Link to="/app/deploys" className="rounded border border-cyan bg-cyan/[0.1] px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/15">Promote → staging</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="border-r border-line">
          {/* Big preview screenshot */}
          <div className="relative h-64 overflow-hidden border-b border-line bg-gradient-to-br from-cyan/10 via-surface-2 to-purple/10">
            <div className="absolute inset-0 [background:radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:14px_14px]" />
            <div className="absolute left-4 top-4 rounded-md border border-line bg-surface/85 px-3 py-1.5 font-mono text-[10px] text-fg-muted backdrop-blur">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-red/60" />
                <span className="size-1.5 rounded-full bg-amber/60" />
                <span className="size-1.5 rounded-full bg-green/60" />
                <span className="ml-3 text-fg">auth-api-pr-5804-fwks.unkey.app</span>
              </div>
            </div>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="font-mono text-[44px] font-semibold tracking-tighter text-fg/85">3DS challenge</div>
              <div className="mt-1 font-mono text-[12px] text-fg-muted">/auth/challenge · POST</div>
              <div className="mt-3 inline-flex items-center gap-2 rounded-md border border-cyan/30 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[10.5px] text-cyan">
                <span className="size-1.5 rounded-full bg-cyan" /> live preview · ready for review
              </div>
            </div>
            <div className="absolute right-4 top-4 flex gap-1">
              {[1, 2, 3, 4, 5].map((p) => (
                <span key={p} className={`size-2 rounded-full ${p === 1 ? "bg-cyan" : "bg-line-strong"}`} />
              ))}
            </div>
            <div className="absolute bottom-3 left-4 font-mono text-[10px] text-fg-dim">screenshot · 1280×800 · captured 14m ago</div>
          </div>

          {/* PR comment auto-bot preview */}
          <div className="border-b border-line px-5 py-4">
            <SectionLbl>PR comment · auto-bot preview</SectionLbl>
            <div className="rounded-md border border-line bg-surface-2/50 p-3">
              <div className="flex items-start gap-2.5">
                <img src={AV.bot} alt="" className="size-5 rounded-full border border-white/10" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[12px] font-semibold text-fg">unkey-bot</span>
                    <span className="font-mono text-[10px] text-fg-dim">commented now</span>
                  </div>
                  <div className="mt-2 rounded border border-line bg-surface px-3 py-2.5 text-[11.5px] text-fg-muted">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green">✓ live</span>
                      <span className="font-mono text-[10.5px] text-cyan">auth-api-pr-5804-fwks.unkey.app</span>
                      <span className="text-fg-dim">↗</span>
                    </div>
                    <div className="mt-1.5 grid grid-cols-4 gap-1.5 font-mono text-[10px] text-fg-muted">
                      <span>build · 1m 02s</span>
                      <span>cold · 142ms</span>
                      <span>region · iad1</span>
                      <span>commit · 8c1f2a3</span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-1.5">
                      {["/login", "/challenge", "/success"].map((s) => (
                        <div key={s} className="h-12 rounded border border-line bg-gradient-to-br from-cyan/10 to-purple/5">
                          <div className="px-1.5 py-0.5 font-mono text-[8px] text-fg-dim">{s}</div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-2 font-mono text-[9.5px] text-fg-dim">
                      Updated automatically when 8c1f2a3 changes · <a href="#" className="text-fg-muted hover:text-fg">configure</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviewer activity */}
          <div className="border-b border-line px-5 py-4">
            <SectionLbl>Reviewer activity · live now</SectionLbl>
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5">
                {(["chronark", "ogzhan", "flo", "perkinsjr"] as const).map((u) => (
                  <img key={u} src={AV[u]} alt={u} className="size-7 rounded-full border-2 border-surface" title={u} />
                ))}
              </div>
              <div className="text-[11.5px] text-fg-muted">
                <strong className="text-fg">4 reviewers</strong> viewing now ·{" "}
                <span className="text-fg-muted">avg session 4m 12s</span>
              </div>
              <div className="ml-auto flex gap-1.5 font-mono text-[10px] text-fg-dim">
                <span>chronark · 2m</span>
                <span>·</span>
                <span>ogzhan · 6m</span>
                <span>·</span>
                <span>flo · 1m</span>
              </div>
            </div>
          </div>

          {/* Comments */}
          <div className="px-5 py-4">
            <SectionLbl>Comments on this preview</SectionLbl>
            <div className="space-y-2">
              {COMMENTS.map((c) => (
                <div key={c.i} className="flex items-start gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-2">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-cyan/40 bg-cyan/[0.08] font-mono text-[9px] font-semibold text-cyan">{c.i}</span>
                  <img src={AV[c.who]} alt="" className="size-4 rounded-full border border-white/10" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11.5px] text-fg-muted">
                      <span className="text-fg">{c.who}</span> · <span className="font-mono text-[10px] text-fg-dim">{c.where}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[11.5px] text-fg">{c.text}</div>
                  </div>
                  <span className="font-mono text-[10px] text-fg-dim">{c.when}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-surface-2/30">
          <div className="border-b border-line px-5 py-4">
            <SectionLbl>Lighthouse · vs main</SectionLbl>
            <div className="grid grid-cols-2 gap-2">
              {[
                { lbl: "performance", v: 94, delta: "+3" },
                { lbl: "accessibility", v: 98, delta: "+0" },
                { lbl: "SEO", v: 92, delta: "−1" },
                { lbl: "best practices", v: 100, delta: "+2" },
              ].map((m) => {
                const cls = m.v >= 95 ? "text-green" : m.v >= 85 ? "text-cyan" : "text-amber";
                const dCls = m.delta.startsWith("+") ? "text-green" : m.delta.startsWith("−") ? "text-amber" : "text-fg-dim";
                return (
                  <div key={m.lbl} className="rounded border border-line bg-surface px-3 py-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{m.lbl}</div>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className={`mono-num text-[20px] font-semibold ${cls}`}>{m.v}</span>
                      <span className={`mono-num text-[10px] ${dCls}`}>{m.delta}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-b border-line px-5 py-4">
            <SectionLbl>Smoke tests · 8 / 8 passed</SectionLbl>
            <div className="space-y-1 font-mono text-[10.5px]">
              {[
                "GET / · 200 · 142ms",
                "POST /auth/login · 200 · 184ms",
                "POST /auth/challenge · 200 · 312ms",
                "GET /api/keys · 200 · 88ms",
                "GET /api/identity · 200 · 92ms",
                "POST /api/keys · 200 · 124ms",
                "DELETE /api/keys/:id · 204 · 78ms",
                "GET /healthz · 200 · 12ms",
              ].map((t) => (
                <div key={t} className="flex items-center gap-2 border-b border-line py-1 last:border-b-0">
                  <span className="size-1.5 shrink-0 rounded-full bg-green" />
                  <span className="truncate text-fg-muted">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-b border-line px-5 py-4">
            <SectionLbl>Diff vs production</SectionLbl>
            <div className="rounded border border-line bg-surface px-3 py-2 font-mono text-[10.5px]">
              <div className="text-green">+ /auth/challenge · new endpoint</div>
              <div className="text-amber">~ /auth/login · adds 3ds=required field</div>
              <div className="text-red">− /auth/legacy-login · removed</div>
              <div className="text-fg-dim">~ 14 dependencies bumped</div>
            </div>
            <Link to="/app/replay" className="mt-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-cyan hover:underline">
              open replay diff →
            </Link>
          </div>

          <div className="border-b border-line px-5 py-4">
            <SectionLbl>Custom domains</SectionLbl>
            <div className="space-y-1.5 font-mono text-[10.5px]">
              <div className="flex items-center justify-between rounded border border-line bg-surface px-2.5 py-1.5">
                <span className="text-fg">auth-api-pr-5804-fwks.unkey.app</span>
                <span className="text-fg-dim">primary</span>
              </div>
              <div className="flex items-center justify-between rounded border border-line bg-surface px-2.5 py-1.5">
                <span className="text-fg">pr-5804.fwks.unkey.app</span>
                <span className="text-fg-dim">vanity</span>
              </div>
            </div>
          </div>

          <div className="px-5 py-4">
            <SectionLbl>Auto-pause schedule</SectionLbl>
            <div className="flex items-center justify-between rounded border border-line bg-surface px-3 py-2">
              <div className="text-[11px]">
                <div className="text-fg">Pause if no traffic for 7 days</div>
                <div className="font-mono text-[10px] text-fg-dim">Auto-delete after 30 days</div>
              </div>
              <span className="relative inline-block h-3 w-6 rounded-full bg-green/60">
                <span className="absolute left-[13px] top-[1px] size-2.5 rounded-full bg-fg" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const COMMENTS: { i: number; who: keyof typeof AV; where: string; text: string; when: string }[] = [
  { i: 1, who: "chronark", where: "/challenge · pinned at (412, 280)", text: "clicked here at 14:02 — button opens in new tab, should stay in-context", when: "8m ago" },
  { i: 2, who: "ogzhan", where: "/challenge · pinned at (240, 420)", text: "spinner runs for 2.4s — can we skip animation when prefetched?", when: "11m ago" },
  { i: 3, who: "flo", where: "/success · pinned at (640, 180)", text: "h1 contrast fails AA on the success state", when: "13m ago" },
  { i: 4, who: "perkinsjr", where: "/login · pinned at (320, 620)", text: "tab order skips the password field on Safari", when: "13m ago" },
  { i: 5, who: "chronark", where: "/login · pinned at (480, 80)", text: "logo links to /app instead of /", when: "14m ago" },
];

function SectionLbl({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{children}</div>;
}

/* =========================================================================
   CLEANUP STRIP
   ========================================================================= */

function CleanupStrip() {
  const items = [
    { v: "14", lbl: "stale (≥30d)", action: "Delete all", tone: "red" as const },
    { v: "8", lbl: "sleeping", action: "Pause", tone: "amber" as const },
    { v: "8", lbl: "sleeping", action: "Wake", tone: "cyan" as const },
    { v: "47", lbl: "active", action: "Bulk extend", tone: "muted" as const },
  ];
  return (
    <section className="mb-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {items.map((i) => {
        const valueCls =
          i.tone === "red" ? "text-red"
            : i.tone === "amber" ? "text-amber"
            : i.tone === "cyan" ? "text-cyan"
            : "text-fg";
        const btnCls =
          i.tone === "red" ? "border-red/30 bg-red/[0.05] text-red hover:bg-red/[0.08]"
            : i.tone === "amber" ? "border-amber/30 bg-amber/[0.05] text-amber hover:bg-amber/[0.08]"
            : i.tone === "cyan" ? "border-cyan/30 bg-cyan/[0.05] text-cyan hover:bg-cyan/[0.08]"
            : "border-line-strong bg-surface text-fg-muted hover:text-fg";
        return (
          <div key={i.lbl + i.action} className="flex items-center justify-between bg-surface px-5 py-3.5">
            <div>
              <div className={`mono-num text-[20px] font-semibold tracking-tight ${valueCls}`}>{i.v}</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{i.lbl}</div>
            </div>
            <button className={`rounded-md border px-3 py-1.5 text-[11px] font-medium ${btnCls}`}>{i.action}</button>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   COST ANALYTICS
   ========================================================================= */

function CostAnalytics() {
  const top = [
    { name: "ai-inference-pr-5816", cost: "$4.12", bars: 92 },
    { name: "gateway-pr-5810", cost: "$2.84", bars: 64 },
    { name: "billing-worker-pr-5814", cost: "$1.98", bars: 44 },
    { name: "auth-api-pr-5804", cost: "$1.42", bars: 32 },
    { name: "dashboard-pr-5817", cost: "$0.94", bars: 21 },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Cost analytics</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">$24.12 MTD · top spenders below</div>
      </div>
      <div className="px-5 py-4">
        <div className="space-y-1.5">
          {top.map((t) => (
            <div key={t.name} className="grid grid-cols-[1fr_50px] items-center gap-3">
              <div className="min-w-0">
                <div className="mb-0.5 flex items-center justify-between font-mono text-[10.5px]">
                  <span className="truncate text-fg">{t.name}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${t.bars}%` }} />
                </div>
              </div>
              <span className="mono-num text-right text-[11px] text-fg-muted">{t.cost}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-line bg-amber/[0.04] px-5 py-3">
        <div className="flex items-start gap-2">
          <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-amber" />
          <div>
            <div className="text-[11.5px] text-amber">Auto-pause aggressively</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">Pause idle previews after 24h instead of 7d · save ~ $14 / mo</div>
          </div>
          <button className="ml-auto rounded border border-amber/30 bg-amber/[0.06] px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-amber hover:bg-amber/10">Apply</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DOMAIN MAPPING
   ========================================================================= */

function DomainMapping() {
  const rows = [
    { vanity: "pr-5804.fwks.unkey.app", target: "auth-api-pr-5804-fwks.unkey.app", reviewer: "chronark", live: true },
    { vanity: "pr-5817.dashboard.unkey.app", target: "dashboard-pr-5817-c1qg.unkey.app", reviewer: "perkinsjr", live: true },
    { vanity: "pr-5810.gateway.unkey.app", target: "gateway-pr-5810-gtw.unkey.app", reviewer: "ogzhan", live: true },
    { vanity: "pr-5820.docs.unkey.app", target: "docs-pr-5820-doc.unkey.app", reviewer: "flo", live: true },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Domain mapping</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">PR vanity → preview target · how reviewers reach you</div>
        </div>
        <Link to="/app/dns" className="text-[11px] text-fg-muted hover:text-fg">Manage DNS →</Link>
      </div>
      <div className="grid grid-cols-[1.4fr_1.4fr_100px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>vanity</span>
        <span>target</span>
        <span>reviewer</span>
        <span className="text-right">status</span>
      </div>
      {rows.map((r) => (
        <div key={r.vanity} className="grid grid-cols-[1.4fr_1.4fr_100px_60px] items-center gap-3 border-t border-line px-4 py-2.5 font-mono text-[11px]">
          <span className="truncate text-cyan">{r.vanity}</span>
          <span className="truncate text-fg-muted">{r.target}</span>
          <span className="truncate text-fg-muted">{r.reviewer}</span>
          <span className="text-right text-[10px] uppercase tracking-wider text-green">{r.live ? "live" : "—"}</span>
        </div>
      ))}
    </section>
  );
}
