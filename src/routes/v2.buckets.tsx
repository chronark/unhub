import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/buckets")({
  component: BucketsPage,
});

function BucketsPage() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      <Header />
      <Hero />
      <BucketsList />
      <ExpandedBucket />
      <StorageClasses />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Object storage
          </div>
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
            Buckets
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Twelve buckets across three regions, all egress free.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/cdn"
            className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            CDN
          </Link>
          <button className="rounded-md border border-line bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Defaults
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New bucket
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight: storage usage
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-10">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Plan capacity
          </div>
          <div className="flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-fg">
              4.2
            </span>
            <span className="text-[20px] text-fg-muted">TB</span>
            <span className="ml-2 text-[16px] text-fg-dim">/ 10 TB plan</span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
              <span className="block h-full rounded-full bg-fg" style={{ width: "42%" }} />
            </div>
            <div className="flex justify-between font-mono text-[11px] text-fg-dim">
              <span>42% used</span>
              <span>5.8 TB headroom</span>
            </div>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-fg-muted">
            Across 12 buckets and 412k objects. You served 284 GB of egress in the last
            24 hours at <span className="text-green">zero charge</span>.
          </p>
        </div>

        <div className="flex flex-col justify-end gap-8">
          <div className="grid grid-cols-2 gap-x-8 gap-y-6">
            <Stat label="Buckets" value="12" detail="10 priv · 2 public" />
            <Stat label="Objects" value="412k" detail="+8.2k today" tone="green" />
            <Stat label="Class A · 24h" value="84k" detail="PUT · COPY · POST" />
            <Stat label="Class B · 24h" value="1.2M" detail="GET · HEAD · LIST" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  detail,
  tone,
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "green";
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
        {label}
      </span>
      <span className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">
        {value}
      </span>
      <span className={`mono-num text-[12px] ${tone === "green" ? "text-green" : "text-fg-muted"}`}>
        {detail}
      </span>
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

function BucketsList() {
  const list = BUCKETS.filter((b) => !b.expanded);
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Inventory
          </div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">
            Your buckets
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            {list.length} buckets shown. Select one to browse objects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Search bucket, prefix, region"
            className="w-[260px] rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg placeholder:text-fg-dim focus:border-line-strong focus:outline-none"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1fr_120px_100px_140px_100px] gap-6 border-b border-line bg-surface px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Name</span>
          <span className="text-right">Size</span>
          <span className="text-right">Objects</span>
          <span>Region</span>
          <span className="text-right">Visibility</span>
        </div>
        {list.map((b) => (
          <BucketRow key={b.id} b={b} />
        ))}
      </div>
    </section>
  );
}

function BucketRow({ b }: { b: Bucket }) {
  const visTone =
    b.visibility === "public" ? "text-green" :
    b.visibility === "signed" ? "text-amber" :
    "text-fg-muted";
  return (
    <div className="grid grid-cols-[1fr_120px_100px_140px_100px] items-center gap-6 border-t border-line bg-surface px-6 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-3 min-w-0">
        <span className="size-1.5 shrink-0 rounded-full bg-green" />
        <span className="font-mono text-[13px] text-fg truncate">{b.name}</span>
        {b.publicWarn && (
          <span className="rounded border border-amber/40 bg-amber/10 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
            review
          </span>
        )}
      </div>
      <div className="text-right">
        <div className="mono-num text-[13px] text-fg">{b.size}</div>
        <div className="mt-1 ml-auto h-[2px] w-16 overflow-hidden rounded bg-surface-2">
          <span
            className="block h-full bg-fg-dim"
            style={{ width: `${Math.min(b.sizePct * 2, 100)}%` }}
          />
        </div>
      </div>
      <span className="mono-num text-right text-[13px] text-fg-muted">{b.objects}</span>
      <span className="font-mono text-[12px] text-fg-muted truncate">{b.region}</span>
      <span className={`text-right font-mono text-[12px] ${visTone}`}>{b.visibility}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED BUCKET — unkey-prod-uploads
   ========================================================================= */

function ExpandedBucket() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Selected bucket
          </div>
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-cyan ring-4 ring-cyan/15" />
            <h2 className="font-mono text-[22px] font-medium tracking-tight text-fg">
              unkey-prod-uploads
            </h2>
          </div>
          <p className="mt-3 text-[14px] text-fg-muted">
            Private · multi-region · 1.8 TB · 184k objects · CMK encrypted
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/audit"
            className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Audit log
          </Link>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Settings
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
            Upload
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-10">
          <ObjectBrowser />
          <UploadZone />
          <LifecycleRules />
        </div>
        <aside className="flex flex-col gap-10">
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
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Objects
          </div>
          <div className="flex items-center gap-1.5 font-mono text-[13px]">
            <span className="text-fg-muted">unkey-prod-uploads</span>
            <span className="text-fg-dim">/</span>
            <span className="text-fg-muted">uploads</span>
            <span className="text-fg-dim">/</span>
            <span className="text-fg">2026-05</span>
          </div>
        </div>
        <button className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          New folder
        </button>
      </div>

      {/* in-flight uploads */}
      <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface px-5 py-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-cyan">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          Uploading 4 files · multipart
        </div>
        <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
          {UPLOADS.map((u) => (
            <div key={u.name} className="flex items-center gap-3 font-mono text-[11px]">
              <span className="truncate text-fg-muted">{u.name}</span>
              <span className="ml-auto shrink-0 mono-num text-fg">{u.pct}%</span>
              <div className="h-[3px] w-14 shrink-0 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-cyan" style={{ width: `${u.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[20px_1fr_100px_100px] gap-4 border-b border-line bg-surface px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span />
          <span>Name</span>
          <span className="text-right">Size</span>
          <span className="text-right">Modified</span>
        </div>
        <div className="max-h-[480px] overflow-y-auto bg-surface">
          {OBJECTS.map((o, i) => (
            <ObjectRowEl key={i} o={o} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ObjectRowEl({ o }: { o: ObjectRow }) {
  const isFolder = o.type === "folder";
  return (
    <div className="grid grid-cols-[20px_1fr_100px_100px] items-center gap-4 border-t border-line px-5 py-3 font-mono text-[12px] hover:bg-surface-2">
      <TypeIcon type={o.type} />
      <span className={`truncate ${isFolder ? "text-fg" : "text-fg-muted"}`}>{o.name}</span>
      <span className="mono-num text-right text-fg-muted">{o.size}</span>
      <span className="text-right text-fg-dim">{o.modified}</span>
    </div>
  );
}

function TypeIcon({ type }: { type: ObjectRow["type"] }) {
  const cmn = "size-3 shrink-0";
  if (type === "folder") {
    return (
      <svg className={`${cmn} text-fg-muted`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M.75 2.5h4.5l1.5 1.5h8.5a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75H.75A.75.75 0 0 1 0 14.25V3.25a.75.75 0 0 1 .75-.75Z" />
      </svg>
    );
  }
  if (type === "image") {
    return (
      <svg className={`${cmn} text-fg-dim`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M.75 2h14.5a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75H.75A.75.75 0 0 1 0 13.25V2.75A.75.75 0 0 1 .75 2Zm9 4.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-7.5 5.5h11.5l-3.5-4.5L7.5 11l-2-2.5L1.5 12.5Z" />
      </svg>
    );
  }
  if (type === "doc") {
    return (
      <svg className={`${cmn} text-fg-dim`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M2 1.75A1.75 1.75 0 0 1 3.75 0h6.586a1.75 1.75 0 0 1 1.237.513l2.914 2.914A1.75 1.75 0 0 1 15 4.664V14.25A1.75 1.75 0 0 1 13.25 16H3.75A1.75 1.75 0 0 1 2 14.25Z" />
      </svg>
    );
  }
  if (type === "json") {
    return (
      <svg className={`${cmn} text-fg-dim`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M3.75 1A1.75 1.75 0 0 0 2 2.75v10.5A1.75 1.75 0 0 0 3.75 15h8.5A1.75 1.75 0 0 0 14 13.25V4.664a1.75 1.75 0 0 0-.513-1.237l-2.914-2.914A1.75 1.75 0 0 0 9.336 1H3.75ZM5 7h2v5H5V7Zm4 0h2v5H9V7Z" />
      </svg>
    );
  }
  if (type === "csv") {
    return (
      <svg className={`${cmn} text-fg-dim`} viewBox="0 0 16 16" fill="currentColor">
        <path d="M2 1.75A1.75 1.75 0 0 1 3.75 0h8.5A1.75 1.75 0 0 1 14 1.75v12.5A1.75 1.75 0 0 1 12.25 16h-8.5A1.75 1.75 0 0 1 2 14.25V1.75ZM4 5h8v1H4V5Zm0 3h8v1H4V8Zm0 3h6v1H4v-1Z" />
      </svg>
    );
  }
  // archive
  return (
    <svg className={`${cmn} text-fg-dim`} viewBox="0 0 16 16" fill="currentColor">
      <path d="M.75 1.5a.75.75 0 0 0-.75.75v2.5c0 .414.336.75.75.75h.25v9.25c0 .414.336.75.75.75h12.5a.75.75 0 0 0 .75-.75V5.5h.25a.75.75 0 0 0 .75-.75v-2.5a.75.75 0 0 0-.75-.75H.75ZM6 7h4v1.5H6V7Z" />
    </svg>
  );
}

function UploadZone() {
  return (
    <div className="rounded-lg border border-dashed border-line-strong bg-surface px-6 py-10 text-center">
      <div className="text-[14px] text-fg">Drop files to upload</div>
      <div className="mt-2 font-mono text-[11px] text-fg-dim">
        Multipart · 5 GB part size · resumable · 5 TB max per object
      </div>
      <div className="mt-5 flex justify-center gap-2">
        <button className="rounded border border-line bg-surface-2 px-4 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Browse files
        </button>
        <button className="rounded border border-line bg-surface-2 px-4 py-1.5 text-[12px] text-fg-muted hover:text-fg">
          Paste URL
        </button>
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
    <div className="flex flex-col gap-4">
      <div className="flex items-end justify-between">
        <div>
          <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Lifecycle
          </div>
          <h3 className="text-[16px] font-semibold tracking-tight">{rules.length} active rules</h3>
        </div>
        <button className="rounded border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          Add rule
        </button>
      </div>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[1fr_180px_80px] gap-4 border-b border-line bg-surface px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Rule</span>
          <span>Action</span>
          <span className="text-right">Age</span>
        </div>
        {rules.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-[1fr_180px_80px] items-center gap-4 border-t border-line bg-surface px-5 py-3.5 font-mono text-[12px]"
          >
            <div>
              <div className="text-fg">{r.name}</div>
              <div className="mt-1 text-[11px] text-fg-dim">{r.trigger}</div>
            </div>
            <span className="truncate text-fg-muted">{r.action}</span>
            <span className="mono-num text-right text-fg-muted">{r.age}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Aside cards ---------------- */

function AsideEyebrow({ label }: { label: string }) {
  return (
    <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {label}
    </div>
  );
}

function Permissions() {
  const policies = [
    { name: "prod-api-uploader", action: "PutObject", scope: "uploads/*" },
    { name: "audit-archiver", action: "PutObject + GetObject", scope: "exports/*" },
    { name: "support-readonly", action: "GetObject", scope: "uploads/*" },
    { name: "legal-hold-lock", action: "Lock + Restore", scope: "legal-holds/*" },
  ];
  return (
    <div className="flex flex-col">
      <AsideEyebrow label="Permissions" />
      <h3 className="mb-4 text-[16px] font-semibold tracking-tight">4 IAM policies</h3>
      <div className="flex flex-col gap-3">
        {policies.map((p) => (
          <div key={p.name} className="flex flex-col gap-1 font-mono text-[12px]">
            <div className="text-fg">{p.name}</div>
            <div className="flex items-center gap-1.5 text-[11px] text-fg-dim">
              <span className="text-cyan">{p.action}</span>
              <span>·</span>
              <span className="text-fg-muted">{p.scope}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-[110px_1fr] gap-x-3 gap-y-2 border-t border-line pt-4 font-mono text-[11px]">
        <span className="text-fg-dim">public read</span>
        <span className="text-red">disabled</span>
        <span className="text-fg-dim">signed urls</span>
        <span className="text-fg">enabled · 15m TTL</span>
        <span className="text-fg-dim">block public</span>
        <span className="text-green">enforced</span>
      </div>
    </div>
  );
}

function SignedUrlGenerator() {
  return (
    <div className="flex flex-col">
      <AsideEyebrow label="Signed URL" />
      <h3 className="mb-4 text-[16px] font-semibold tracking-tight">Generate</h3>
      <div className="flex flex-col gap-2">
        <input
          type="text"
          defaultValue="uploads/2026-05/k_3xQv9Lp-avatar.png"
          className="w-full rounded border border-line bg-surface px-3 py-2 font-mono text-[11px] text-fg placeholder:text-fg-dim focus:border-line-strong focus:outline-none"
        />
        <div className="flex gap-2">
          <select className="flex-1 rounded border border-line bg-surface px-2.5 py-2 font-mono text-[11px] text-fg-muted focus:outline-none">
            <option>15m</option>
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
          </select>
          <select className="flex-1 rounded border border-line bg-surface px-2.5 py-2 font-mono text-[11px] text-fg-muted focus:outline-none">
            <option>GET</option>
            <option>PUT</option>
          </select>
        </div>
        <button className="mt-1 w-full rounded border border-cyan/30 bg-cyan/10 px-3 py-2 font-mono text-[12px] text-cyan hover:bg-cyan/20">
          Generate signed URL
        </button>
        <div className="mt-3 flex items-center gap-2 font-mono text-[11px]">
          <span className="shrink-0 text-fg-dim">URL</span>
          <span className="truncate text-fg-muted">https://buckets.unkey.app/sign/eyJhbGciOi••••••••</span>
        </div>
        <div className="font-mono text-[11px] text-fg-dim">expires in 14m 58s · single-use</div>
      </div>
    </div>
  );
}

function ReplicationStrip() {
  const regions = [
    { r: "iad1", lag: "0ms", primary: true, w: "100%" },
    { r: "lhr1", lag: "84ms", w: "84%" },
    { r: "bom1", lag: "412ms", w: "62%" },
  ];
  return (
    <div className="flex flex-col">
      <AsideEyebrow label="Replication" />
      <div className="mb-4 flex items-baseline gap-2">
        <h3 className="text-[16px] font-semibold tracking-tight text-green">Healthy</h3>
        <span className="font-mono text-[11px] text-fg-dim">3 regions</span>
      </div>
      <div className="flex flex-col gap-3">
        {regions.map((x) => (
          <div key={x.r} className="grid grid-cols-[80px_1fr_60px] items-center gap-3 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-fg">
              {x.primary && (
                <span className="text-[10px] uppercase tracking-wider text-fg-dim">primary</span>
              )}
              <span>{x.r}</span>
            </span>
            <span className="h-[3px] overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: x.w }} />
            </span>
            <span className="mono-num text-right text-fg-muted">{x.lag}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 font-mono text-[11px] text-fg-dim">async · last 30s window</div>
    </div>
  );
}

function Webhooks() {
  return (
    <div className="flex flex-col">
      <AsideEyebrow label="Object events" />
      <h3 className="mb-4 text-[16px] font-semibold tracking-tight">3 subscribers</h3>
      <div className="flex flex-col gap-3">
        {[
          { ev: "s3:ObjectCreated:*", to: "/v2/webhooks", lbl: "slack#uploads" },
          { ev: "s3:ObjectRemoved:*", to: "/v2/audit", lbl: "audit.deletes" },
          { ev: "s3:LifecycleExpiration", to: "/v2/incidents", lbl: "paged on-call" },
        ].map((w) => (
          <Link key={w.ev} to={w.to} className="flex flex-col gap-1 hover:opacity-80">
            <span className="font-mono text-[12px] text-cyan truncate">{w.ev}</span>
            <span className="font-mono text-[11px] text-fg-dim">{w.lbl}</span>
          </Link>
        ))}
      </div>
      <div className="mt-4 font-mono text-[11px] text-fg-dim">412 events · last hour</div>
    </div>
  );
}

/* =========================================================================
   STORAGE CLASSES
   ========================================================================= */

function StorageClasses() {
  const classes = [
    { name: "Hot", desc: "Frequently accessed", price: "$0.018", retrieval: "free", durability: "11 nines", pct: 92 },
    { name: "Warm", desc: "Accessed weekly", price: "$0.010", retrieval: "$0.01 / GB", durability: "11 nines", pct: 64 },
    { name: "Cold", desc: "Accessed monthly", price: "$0.004", retrieval: "$0.02 / GB", durability: "11 nines", pct: 32 },
    { name: "Archive", desc: "Yearly · 12h retrieval", price: "$0.0014", retrieval: "$0.05 / GB", durability: "4 nines", pct: 12 },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Pricing
          </div>
          <h2 className="text-[22px] font-semibold leading-tight tracking-tight">
            Storage classes
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Per-object pricing. Egress is free on every class.
          </p>
        </div>
        <Link to="/v2/cost" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          View costs
        </Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1fr_140px_140px_120px_140px] gap-6 border-b border-line bg-surface px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Class</span>
          <span className="text-right">Price / GB·mo</span>
          <span className="text-right">Retrieval</span>
          <span className="text-right">Durability</span>
          <span className="text-right">Your usage</span>
        </div>
        {classes.map((c) => (
          <div
            key={c.name}
            className="grid grid-cols-[1fr_140px_140px_120px_140px] items-center gap-6 border-t border-line bg-surface px-6 py-5"
          >
            <div>
              <div className="text-[15px] font-semibold tracking-tight text-fg">{c.name}</div>
              <div className="mt-1 font-mono text-[11px] text-fg-dim">{c.desc}</div>
            </div>
            <span className="mono-num text-right text-[18px] font-semibold tracking-tight text-fg">
              {c.price}
            </span>
            <span className="mono-num text-right font-mono text-[12px] text-fg-muted">
              {c.retrieval === "free" ? <span className="text-green">free</span> : c.retrieval}
            </span>
            <span className="text-right font-mono text-[12px] text-fg-muted">{c.durability}</span>
            <div className="flex items-center justify-end gap-3">
              <span className="mono-num font-mono text-[12px] text-fg-muted">{c.pct}%</span>
              <div className="h-[3px] w-20 overflow-hidden rounded bg-surface-2">
                <span className="block h-full bg-fg-muted" style={{ width: `${c.pct}%` }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
