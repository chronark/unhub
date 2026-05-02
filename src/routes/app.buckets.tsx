import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/buckets")({
  component: BucketsPage,
});

function BucketsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <BucketsGrid />
      <ExpandedBucket />
      <StorageClasses />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-6">
      <div>
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-tighter">Buckets</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">12 buckets</strong> · <strong className="text-fg">4.2 TB</strong> total ·{" "}
          <strong className="text-fg">412k</strong> objects · <span className="text-green">zero egress fees</span>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
        <Link to="/app/cdn" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ CDN</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New bucket</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 6 tiles
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Buckets", v: "12", delta: "10 priv · 2 public", spark: "M0,18 L20,18 L40,18 L60,16 L80,16" },
    { lbl: "Total objects", v: "412", unit: "k", delta: "↑ 8.2k today", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Storage", v: "4.2", unit: "TB", delta: "of 10 TB plan · 42%", spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "Egress · 24h", v: "284", unit: "GB", delta: "free · zero charges", color: "green" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Class A ops · 24h", v: "84", unit: "k", delta: "PUT · COPY · POST", spark: "M0,16 L20,14 L40,15 L60,12 L80,11" },
    { lbl: "Class B ops · 24h", v: "1.2", unit: "M", delta: "GET · HEAD · LIST", spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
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
        {[["All", "12", true], ["Public", "2"], ["Private", "8"], ["Signed", "2"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search bucket · prefix · region
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Storage class</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Lifecycle</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   BUCKETS DATA
   ========================================================================= */

type Bucket = {
  id: string;
  name: string;
  region: string;
  size: string;
  sizePct: number;
  objects: string;
  visibility: "public" | "private" | "signed";
  lifecycle: number;
  encryption: "AES-256" | "customer-managed";
  cors: boolean;
  publicWarn?: boolean;
  expanded?: boolean;
};

const BUCKETS: Bucket[] = [
  { id: "bkt_4xKf2pNm", name: "unkey-prod-uploads", region: "iad / lhr / multi-region", size: "1.8 TB", sizePct: 42, objects: "184k", visibility: "private", lifecycle: 4, encryption: "customer-managed", cors: true, expanded: true },
  { id: "bkt_8nR2TqWf", name: "unkey-cdn-images", region: "multi-region", size: "842 GB", sizePct: 19, objects: "92k", visibility: "public", lifecycle: 2, encryption: "AES-256", cors: true },
  { id: "bkt_3pLm7zJa", name: "unkey-backups-daily", region: "iad", size: "612 GB", sizePct: 14, objects: "8.4k", visibility: "private", lifecycle: 3, encryption: "customer-managed", cors: false },
  { id: "bkt_9wQv2pLm", name: "unkey-staging-tmp", region: "lhr", size: "84 GB", sizePct: 2, objects: "12k", visibility: "private", lifecycle: 1, encryption: "AES-256", cors: false },
  { id: "bkt_7zJmRb4x", name: "customer-fwks-exports", region: "iad", size: "184 GB", sizePct: 4, objects: "4.2k", visibility: "signed", lifecycle: 2, encryption: "customer-managed", cors: false },
  { id: "bkt_1aBcDe2f", name: "policy-templates", region: "multi-region", size: "412 MB", sizePct: 0.01, objects: "418", visibility: "public", lifecycle: 1, encryption: "AES-256", cors: true, publicWarn: true },
  { id: "bkt_5xVnPlKn", name: "signed-binaries", region: "iad", size: "47 GB", sizePct: 1, objects: "284", visibility: "signed", lifecycle: 2, encryption: "customer-managed", cors: false },
  { id: "bkt_6kGhFs3t", name: "audit-archive-2025", region: "iad", size: "284 GB", sizePct: 6, objects: "84k", visibility: "private", lifecycle: 1, encryption: "customer-managed", cors: false },
  { id: "bkt_2pLwSm8n", name: "audit-archive-2024", region: "iad", size: "412 GB", sizePct: 9, objects: "412k", visibility: "private", lifecycle: 1, encryption: "customer-managed", cors: false },
  { id: "bkt_4mKfJa9p", name: "static-assets", region: "multi-region", size: "84 GB", sizePct: 2, objects: "12k", visibility: "public", lifecycle: 0, encryption: "AES-256", cors: true },
];

function BucketsGrid() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Your buckets</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 buckets · click any to browse objects · 2 hidden by filter</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Cards", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
        {BUCKETS.filter((b) => !b.expanded).map((b) => <BucketCard key={b.id} b={b} />)}
      </div>
    </div>
  );
}

function BucketCard({ b }: { b: Bucket }) {
  const visTone =
    b.visibility === "public" ? "text-green border-green/30 bg-green/[0.05]" :
    b.visibility === "signed" ? "text-amber border-amber/30 bg-amber/[0.06]" :
    "text-fg-muted border-line-strong bg-surface-2";
  const sizeTone = b.sizePct >= 30 ? "bg-fg-muted" : "bg-fg-dim";
  return (
    <div className="group flex flex-col gap-3 bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-green" />
        <span className="font-mono text-[12px] font-medium text-fg">{b.name}</span>
        {b.publicWarn && <span className="rounded border border-amber/40 bg-amber/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">public</span>}
        <span className={`ml-auto inline-flex items-center gap-1 rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${visTone}`}>
          <span className={`size-1 rounded-full ${b.visibility === "public" ? "bg-green" : b.visibility === "signed" ? "bg-amber" : "bg-fg-muted"}`} />
          {b.visibility}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">size</div>
          <div className="mono-num text-sm font-semibold text-fg">{b.size}</div>
          <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2"><span className={`block h-full ${sizeTone}`} style={{ width: `${Math.min(b.sizePct * 2, 100)}%` }} /></div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">objects</div>
          <div className="mono-num text-sm font-semibold text-fg">{b.objects}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">region</div>
          <div className="text-[11px] text-fg truncate">{b.region}</div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">
          <span className="text-fg-dim">lifecycle</span> <span className="text-fg">{b.lifecycle}</span>
        </span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">
          {b.encryption === "customer-managed"
            ? <Link to="/app/secrets" className="text-cyan">CMK</Link>
            : <span className="text-fg">AES-256</span>}
        </span>
        {b.cors && <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-fg">CORS</span>}
        <button className="ml-auto rounded border border-line-strong bg-surface px-2 py-1 text-[10px] uppercase tracking-wider hover:bg-surface-2">browse →</button>
      </div>
    </div>
  );
}

/* =========================================================================
   EXPANDED BUCKET — unkey-prod-uploads
   ========================================================================= */

function ExpandedBucket() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[13px] font-medium text-fg">unkey-prod-uploads</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">private</span>
          <span className="font-mono text-[10px] text-fg-dim">multi-region · 1.8 TB · 184k objects</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⌥ Settings</button>
          <Link to="/app/audit" className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↗ Audit log</Link>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas hover:bg-fg/90">+ Upload</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_320px]">
        <div className="bg-surface">
          <ObjectBrowser />
          <UploadZone />
          <LifecycleRules />
        </div>
        <aside className="flex flex-col gap-px bg-line">
          <Permissions />
          <SignedUrlGenerator />
          <ReplicationStrip />
          <Webhooks />
        </aside>
      </div>
    </section>
  );
}

/* ---------------- Object browser ---------------- */

type ObjectRow = {
  name: string;
  type: "folder" | "image" | "doc" | "json" | "archive" | "csv";
  size: string;
  modified: string;
};

const OBJECTS: ObjectRow[] = [
  { name: "uploads/2026-04/", type: "folder", size: "412 GB", modified: "1d ago" },
  { name: "uploads/2026-05/", type: "folder", size: "284 GB", modified: "14m ago" },
  { name: "exports/", type: "folder", size: "84 GB", modified: "4h ago" },
  { name: "legal-holds/", type: "folder", size: "1.2 GB", modified: "30d ago" },
  { name: "uploads/2026-05/k_3xQv9Lp-avatar.png", type: "image", size: "847 KB", modified: "8m ago" },
  { name: "uploads/2026-05/k_8nR2Tq-logo.png", type: "image", size: "1.4 MB", modified: "12m ago" },
  { name: "uploads/2026-05/onboard-guide.pdf", type: "doc", size: "4.2 MB", modified: "18m ago" },
  { name: "uploads/2026-05/dashboard-export.json", type: "json", size: "184 KB", modified: "32m ago" },
  { name: "exports/audit-2026-04.csv", type: "csv", size: "47 MB", modified: "4h ago" },
  { name: "exports/usage-2026-04.csv", type: "csv", size: "32 MB", modified: "4h ago" },
  { name: "uploads/2026-05/release-v2.0.132.tar.gz", type: "archive", size: "142 MB", modified: "14m ago" },
  { name: "uploads/2026-05/k_4mKfJa-cert.pdf", type: "doc", size: "284 KB", modified: "1h ago" },
  { name: "uploads/2026-05/profile-banner.png", type: "image", size: "2.4 MB", modified: "2h ago" },
  { name: "uploads/2026-05/data-export.json", type: "json", size: "12 MB", modified: "3h ago" },
  { name: "uploads/2026-05/snapshot-2026-04-30.tar.gz", type: "archive", size: "1.2 GB", modified: "8h ago" },
  { name: "uploads/2026-05/runbook-template.pdf", type: "doc", size: "184 KB", modified: "12h ago" },
];

const UPLOADS = [
  { name: "uploads/2026-05/customer-data-fwks.tar.gz", pct: 84, total: "412 MB" },
  { name: "uploads/2026-05/runbook-template-v2.pdf", pct: 47, total: "8.4 MB" },
  { name: "uploads/2026-05/audit-export-april.csv", pct: 28, total: "84 MB" },
  { name: "uploads/2026-05/k_9pLrKn-cert-v2.pdf", pct: 14, total: "1.2 MB" },
];

function ObjectBrowser() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="text-fg-dim">/</span>
          <span className="text-fg-muted">unkey-prod-uploads</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">uploads</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">2026-05</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">+ New folder</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">↻ Refresh</button>
        </div>
      </div>

      {/* in-flight uploads */}
      <div className="border-b border-line bg-surface-2/40 px-5 py-3">
        <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          uploading · 4 files · multipart
        </div>
        <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2">
          {UPLOADS.map((u) => (
            <div key={u.name} className="flex items-center gap-2 rounded border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px]">
              <span className="truncate text-fg-muted">{u.name}</span>
              <span className="ml-auto shrink-0 mono-num text-fg">{u.pct}%</span>
              <div className="ml-1 h-1 w-12 shrink-0 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-cyan" style={{ width: `${u.pct}%` }} />
              </div>
              <span className="shrink-0 text-fg-dim">/ {u.total}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-[20px_1fr_90px_90px_70px] gap-3 border-b border-line bg-surface-2 px-5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>name</span>
        <span className="text-right">size</span>
        <span className="text-right">modified</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {OBJECTS.map((o, i) => (
          <ObjectRowEl key={i} o={o} />
        ))}
      </div>
    </div>
  );
}

function ObjectRowEl({ o }: { o: ObjectRow }) {
  const isFolder = o.type === "folder";
  return (
    <div className="grid grid-cols-[20px_1fr_90px_90px_70px] items-center gap-3 border-t border-line px-5 py-1.5 font-mono text-[11px] hover:bg-surface-2">
      <TypeIcon type={o.type} />
      <span className={`truncate ${isFolder ? "text-fg" : "text-fg-muted"}`}>{o.name}</span>
      <span className="mono-num text-right text-fg-muted">{o.size}</span>
      <span className="text-right text-fg-dim">{o.modified}</span>
      <span className="text-right">
        {!isFolder ? (
          <button className="rounded border border-line-strong bg-surface px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-muted hover:text-fg">sign url</button>
        ) : (
          <span className="text-fg-dim">→</span>
        )}
      </span>
    </div>
  );
}

function TypeIcon({ type }: { type: ObjectRow["type"] }) {
  const cmn = "size-3 shrink-0";
  if (type === "folder") {
    return (
      <svg className={`${cmn} text-amber`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M.75 2.5h4.5l1.5 1.5h8.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75H.75A.75.75 0 0 1 0 14.25V3.25a.75.75 0 0 1 .75-.75Z" />
      </svg>
    );
  }
  if (type === "image") {
    return (
      <svg className={`${cmn} text-cyan`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M.75 2h14.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75H.75A.75.75 0 0 1 0 13.25V2.75A.75.75 0 0 1 .75 2Zm9 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-7.5 5.5h11.5l-3.5-4.5L7.5 11l-2-2.5L1.5 12.5Z" />
      </svg>
    );
  }
  if (type === "doc") {
    return (
      <svg className={`${cmn} text-red`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M2 1.75A1.75 1.75 0 0 1 3.75 0h6.586a1.75 1.75 0 0 1 1.237.513l2.914 2.914A1.75 1.75 0 0 1 15 4.664V14.25A1.75 1.75 0 0 1 13.25 16H3.75A1.75 1.75 0 0 1 2 14.25Z" />
      </svg>
    );
  }
  if (type === "json") {
    return (
      <svg className={`${cmn} text-green`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M3.75 1A1.75 1.75 0 0 0 2 2.75v10.5A1.75 1.75 0 0 0 3.75 15h8.5A1.75 1.75 0 0 0 14 13.25V4.664a1.75 1.75 0 0 0-.513-1.237l-2.914-2.914A1.75 1.75 0 0 0 9.336 1H3.75ZM5 7h2v5H5V7Zm4 0h2v5H9V7Z" />
      </svg>
    );
  }
  if (type === "csv") {
    return (
      <svg className={`${cmn} text-blue`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M2 1.75A1.75 1.75 0 0 1 3.75 0h8.5A1.75 1.75 0 0 1 14 1.75v12.5A1.75 1.75 0 0 1 12.25 16h-8.5A1.75 1.75 0 0 1 2 14.25V1.75ZM4 5h8v1H4V5Zm0 3h8v1H4V8Zm0 3h6v1H4v-1Z" />
      </svg>
    );
  }
  // archive
  return (
    <svg className={`${cmn} text-purple`} viewBox="0 0 16 16" fill="currentColor">
      <path d="M.75 1.5a.75.75 0 0 0-.75.75v2.5c0 .414.336.75.75.75h.25v9.25c0 .414.336.75.75.75h12.5a.75.75 0 0 0 .75-.75V5.5h.25a.75.75 0 0 0 .75-.75v-2.5a.75.75 0 0 0-.75-.75H.75ZM6 7h4v1.5H6V7Z" />
    </svg>
  );
}

function UploadZone() {
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="rounded-lg border-2 border-dashed border-line-strong bg-surface-2/40 px-4 py-6 text-center">
        <div className="mb-1 font-mono text-[12px] text-fg">Drop files to upload</div>
        <div className="font-mono text-[10px] text-fg-dim">multipart upload · 5 GB part size · resumable · max 5 TB per object</div>
        <div className="mt-3 flex justify-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">browse files</button>
          <button className="rounded border border-line-strong bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">paste url</button>
        </div>
      </div>
    </div>
  );
}

function LifecycleRules() {
  const rules = [
    { name: "Delete temp/ after 7 days", trigger: "prefix · temp/", action: "delete", age: "7d", on: true },
    { name: "Move uploads/ to Archive after 90 days", trigger: "prefix · uploads/", action: "transition · archive", age: "90d", on: true },
    { name: "Permanent retention on legal-holds/", trigger: "prefix · legal-holds/", action: "lock · forever", age: "—", on: true },
    { name: "Versioning kept 30 days", trigger: "all noncurrent versions", action: "expire", age: "30d", on: true },
  ];
  return (
    <div className="px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Lifecycle rules <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">{rules.length} active</span></h4>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">+ Add rule</button>
      </div>
      <div className="overflow-hidden rounded border border-line">
        <div className="grid grid-cols-[1fr_180px_140px_60px_50px] gap-2 bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>name</span>
          <span>trigger</span>
          <span>action</span>
          <span className="text-right">age</span>
          <span className="text-right">on</span>
        </div>
        {rules.map((r) => (
          <div key={r.name} className="grid grid-cols-[1fr_180px_140px_60px_50px] items-center gap-2 border-t border-line bg-surface px-3 py-1.5 font-mono text-[11px]">
            <span className="truncate text-fg">{r.name}</span>
            <span className="truncate text-fg-muted">{r.trigger}</span>
            <span className="truncate text-fg-muted">{r.action}</span>
            <span className="mono-num text-right text-fg-muted">{r.age}</span>
            <span className="text-right">
              <span className={`inline-block size-1.5 rounded-full ${r.on ? "bg-green" : "bg-fg-dim"}`} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function Permissions() {
  const policies = [
    { name: "prod-api-uploader", action: "PutObject", scope: "uploads/*" },
    { name: "audit-archiver", action: "PutObject + GetObject", scope: "exports/*" },
    { name: "support-readonly", action: "GetObject", scope: "uploads/*" },
    { name: "legal-hold-lock", action: "Lock + Restore", scope: "legal-holds/*" },
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Permissions <span className="ml-1 font-mono text-[10px] font-normal text-fg-dim">4 IAM policies</span></h4>
      <div className="space-y-1.5">
        {policies.map((p) => (
          <div key={p.name} className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5 font-mono text-[10px]">
            <div className="text-[11px] text-fg">{p.name}</div>
            <div className="mt-0.5 flex items-center gap-1.5 text-fg-dim">
              <span className="text-cyan">{p.action}</span>
              <span>·</span>
              <span className="text-fg-muted">{p.scope}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-[100px_1fr] gap-x-2 gap-y-1.5 border-t border-line pt-3 font-mono text-[10px]">
        <span className="text-fg-dim">public read</span>
        <span className="text-red">disabled</span>
        <span className="text-fg-dim">signed urls</span>
        <span className="text-fg">enabled · 15m TTL default</span>
        <span className="text-fg-dim">block public</span>
        <span className="text-green">enforced</span>
      </div>
    </div>
  );
}

function SignedUrlGenerator() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Signed URL generator</h4>
      <div className="space-y-2">
        <input
          type="text"
          defaultValue="uploads/2026-05/k_3xQv9Lp-avatar.png"
          className="w-full rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
        />
        <div className="flex gap-1.5">
          <select className="flex-1 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
          </select>
          <select className="flex-1 rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted focus:outline-none">
            <option>GET</option>
            <option>PUT</option>
          </select>
        </div>
        <button className="w-full rounded border border-cyan/30 bg-cyan/10 px-2.5 py-1.5 font-mono text-[11px] text-cyan hover:bg-cyan/20">Generate signed URL</button>
        <div className="flex items-center gap-1.5 rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px]">
          <span className="text-fg-dim shrink-0">URL</span>
          <span className="truncate text-fg-muted">https://buckets.unkey.app/sign/eyJhbGciOi••••••••</span>
          <button className="ml-auto shrink-0 rounded border border-line-strong px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-dim hover:text-fg">copy</button>
        </div>
        <div className="font-mono text-[10px] text-fg-dim">expires in 14m 58s · single-use enabled</div>
      </div>
    </div>
  );
}

function ReplicationStrip() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Replication</h4>
      <div className="rounded border border-green/30 bg-green/[0.04] px-3 py-2.5">
        <div className="font-mono text-[11px] text-green">replicating · 3 regions</div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-muted">iad1 + lhr1 + bom1 · eventually consistent</div>
      </div>
      <div className="mt-3 space-y-1.5">
        {[
          { r: "iad1", lag: "0ms", primary: true },
          { r: "lhr1", lag: "84ms" },
          { r: "bom1", lag: "412ms" },
        ].map((x) => (
          <div key={x.r} className="grid grid-cols-[60px_1fr_50px] items-center gap-2 font-mono text-[10px]">
            <span className="flex items-center gap-1.5 text-fg">
              {x.primary && <span className="rounded border border-fg-dim bg-surface-2 px-1 py-px text-[8px] uppercase tracking-wider text-fg-dim">primary</span>}
              {!x.primary && <span>{x.r}</span>}
              {x.primary && <span>{x.r}</span>}
            </span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: x.primary ? "100%" : x.lag === "84ms" ? "84%" : "62%" }} />
            </span>
            <span className="mono-num text-right text-fg-muted">{x.lag}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 font-mono text-[10px] text-fg-dim">async · ~last 30s window</div>
    </div>
  );
}

function Webhooks() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-3 text-[12px] font-semibold">Object events</h4>
      <div className="space-y-1.5">
        {[
          { ev: "s3:ObjectCreated:*", to: "/app/webhooks", lbl: "→ slack#uploads" },
          { ev: "s3:ObjectRemoved:*", to: "/app/audit", lbl: "→ audit.deletes" },
          { ev: "s3:LifecycleExpiration", to: "/app/incidents", lbl: "→ paged on-call" },
        ].map((w) => (
          <Link key={w.ev} to={w.to} className="flex items-center gap-2 rounded border border-line bg-surface-2/40 px-2.5 py-1.5 hover:bg-surface-2">
            <span className="font-mono text-[10px] text-cyan truncate">{w.ev}</span>
            <span className="ml-auto font-mono text-[10px] text-fg-dim shrink-0">{w.lbl}</span>
          </Link>
        ))}
      </div>
      <div className="mt-3 font-mono text-[10px] text-fg-dim">412 events fanned out · last hour</div>
    </div>
  );
}

/* =========================================================================
   STORAGE CLASSES
   ========================================================================= */

function StorageClasses() {
  const classes = [
    { name: "Hot", desc: "frequently accessed", price: "$0.018", retrieval: "free", durability: "11 nines", color: "text-cyan", bar: "bg-cyan", pct: 92 },
    { name: "Warm", desc: "accessed weekly", price: "$0.010", retrieval: "$0.01 / GB", durability: "11 nines", color: "text-fg", bar: "bg-fg-muted", pct: 64 },
    { name: "Cold", desc: "accessed monthly", price: "$0.004", retrieval: "$0.02 / GB", durability: "11 nines", color: "text-fg-muted", bar: "bg-fg-dim", pct: 32 },
    { name: "Archive", desc: "accessed yearly · 12h retrieval", price: "$0.0014", retrieval: "$0.05 / GB", durability: "4 nines", color: "text-amber", bar: "bg-amber", pct: 12 },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Storage classes</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-object pricing · zero egress on all classes</div>
        </div>
        <Link to="/app/cost" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">View costs →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {classes.map((c) => (
          <div key={c.name} className="bg-surface px-5 py-4">
            <div className="mb-2 flex items-center justify-between">
              <span className={`font-mono text-[12px] font-semibold ${c.color}`}>{c.name}</span>
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-dim">{c.durability}</span>
            </div>
            <div className="mb-2 font-mono text-[10px] text-fg-muted">{c.desc}</div>
            <div className="mono-num font-mono text-[20px] font-semibold tracking-tighter text-fg">{c.price}<span className="text-[11px] text-fg-muted"> / GB·mo</span></div>
            <div className="mt-2 grid grid-cols-[80px_1fr] gap-x-2 gap-y-1 font-mono text-[10px]">
              <span className="text-fg-dim">retrieval</span>
              <span className="text-fg-muted">{c.retrieval}</span>
              <span className="text-fg-dim">egress</span>
              <span className="text-green">free</span>
            </div>
            <div className="mt-3 border-t border-line pt-2.5">
              <div className="mb-1 flex justify-between font-mono text-[10px]">
                <span className="text-fg-dim">your usage</span>
                <span className="text-fg-muted">{c.pct}%</span>
              </div>
              <div className="h-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${c.bar}`} style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
