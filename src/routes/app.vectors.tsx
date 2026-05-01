import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/vectors")({
  component: VectorsPage,
});

function VectorsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <IndexesGrid />
      <ModelRecommendations />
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
          <span className="text-fg">Vectors</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Vectors</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono">
            <strong className="text-fg mono-num">8</strong>
            <span className="text-fg-dim"> indexes</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">47.2M</span>
            <span className="text-fg-dim"> vectors</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-fg">84k</span>
            <span className="text-fg-dim"> queries / day</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 mono-num text-green">12ms</span>
            <span className="text-fg-dim"> p99 query</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Bulk import</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Create index</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Indexes", v: "8", delta: "across 4 regions", spark: "M0,18 L20,18 L40,18 L60,16 L80,16" },
    { lbl: "Vectors total", v: "47.2", unit: "M", delta: "↑ 1.8M today", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Avg dimensions", v: "1,584", delta: "weighted by index size", spark: "M0,18 L20,17 L40,17 L60,16 L80,15" },
    { lbl: "Queries · 24h", v: "84k", delta: "↑ 12% vs prev wk", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "p99 query", v: "12", unit: "ms", delta: "rag-knowledgebase · iad1", spark: "M0,12 L20,11 L40,12 L60,11 L80,10" },
    { lbl: "Storage", v: "84.2", unit: "GB", delta: "of 500 GB plan · 17%", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className="mono-num text-[26px] font-semibold leading-none tracking-tighter">
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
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
        {[["All", "8", true], ["text", "5"], ["code", "1"], ["image", "1"], ["other", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search index · embedding model · region
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Metric</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   INDEXES
   ========================================================================= */

const INDEXES: Array<{
  id: string;
  name: string;
  model: string;
  dims: number;
  metric: "cosine" | "euclidean" | "dot";
  vectors: string;
  qpd: string;
  storage: string;
  region: string;
  status: "healthy" | "indexing" | "stale";
  expanded?: boolean;
}> = [
  { id: "ix_4xKf2pNm", name: "docs-search",            model: "text-embedding-3-large", dims: 3072, metric: "cosine", vectors: "412k",   qpd: "8.4k",  storage: "4.8 GB", region: "iad1", status: "healthy" },
  { id: "ix_8nR2TqWf", name: "support-tickets",        model: "voyage-3",               dims: 1024, metric: "cosine", vectors: "1.2M",   qpd: "12k",   storage: "5.2 GB", region: "iad1", status: "healthy" },
  { id: "ix_3pLm7zJa", name: "code-search",            model: "voyage-code-3",          dims: 1024, metric: "cosine", vectors: "84k",    qpd: "4.2k",  storage: "412 MB", region: "lhr1", status: "healthy" },
  { id: "ix_9wQv2pLm", name: "image-similarity",       model: "clip-vit-l-14",          dims: 768,  metric: "cosine", vectors: "142k",   qpd: "1.8k",  storage: "1.1 GB", region: "iad1", status: "healthy" },
  { id: "ix_2bVnPlKj", name: "semantic-cache",         model: "text-embedding-3-small", dims: 1536, metric: "cosine", vectors: "4.8M",   qpd: "42k",   storage: "28.4 GB", region: "iad1", status: "healthy" },
  { id: "ix_5xYqWp4N", name: "user-clustering",        model: "sentence-transformers/all-mpnet", dims: 768, metric: "euclidean", vectors: "8.2k", qpd: "284", storage: "62 MB", region: "iad1", status: "healthy" },
  { id: "ix_7zJmRb1x", name: "audit-anomaly-detection", model: "ada-002",               dims: 1536, metric: "cosine", vectors: "412k",   qpd: "1.2k",  storage: "2.4 GB", region: "iad1", status: "stale" },
  { id: "ix_6kGhFs2r", name: "rag-knowledgebase",      model: "voyage-3-large",         dims: 1024, metric: "cosine", vectors: "1.8M",   qpd: "14k",   storage: "8.4 GB", region: "iad1", status: "healthy", expanded: true },
];

function IndexesGrid() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Indexes</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 indexes · click any to inspect, query, and tune</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Cards", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {INDEXES.filter((i) => !i.expanded).map((i) => <IndexCard key={i.id} ix={i} />)}
      </div>
      {INDEXES.filter((i) => i.expanded).map((i) => <ExpandedIndex key={i.id} ix={i} />)}
    </div>
  );
}

function IndexCard({ ix }: { ix: typeof INDEXES[number] }) {
  const dotCls = ix.status === "healthy" ? "bg-green" : ix.status === "indexing" ? "bg-cyan" : "bg-amber";
  const dotRing = ix.status === "healthy" ? "ring-green/15" : ix.status === "indexing" ? "ring-cyan/15" : "ring-amber/15";
  return (
    <div className="group flex flex-col gap-3 bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        <span className={`size-1.5 rounded-full ring-3 ${dotCls} ${dotRing}`} />
        <span className="text-[13px] font-medium">{ix.name}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{ix.metric}</span>
        <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{ix.region}</span>
      </div>
      <div className="font-mono text-[10px] text-fg-dim">
        embed model · <span className="text-cyan">{ix.model}</span> · {ix.dims}d
      </div>
      <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">vectors</div>
          <div className="mono-num text-sm font-semibold text-fg">{ix.vectors}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">queries / 24h</div>
          <div className="mono-num text-sm font-semibold text-fg">{ix.qpd}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">storage</div>
          <div className="mono-num text-sm font-semibold text-fg">{ix.storage}</div>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <span>id <code className="text-fg-dim">{ix.id}</code></span>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] uppercase tracking-wider hover:bg-surface-2">inspect →</button>
      </div>
    </div>
  );
}

function ExpandedIndex({ ix }: { ix: typeof INDEXES[number] }) {
  return (
    <div className="border-t border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
          <span className="text-[13px] font-medium">{ix.name}</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{ix.metric}</span>
          <span className="font-mono text-[10px] text-fg-dim">expanded</span>
          <span className="ml-3 font-mono text-[10px] text-fg-dim">
            {ix.dims}d · <span className="text-cyan">{ix.model}</span> · {ix.region}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-fg-muted">{ix.vectors} vectors · {ix.qpd} q/24h</span>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.5fr_1fr]">
        <div className="bg-surface">
          <SampleVectors />
          <QueryPlayground />
        </div>
        <IndexSide />
      </div>
    </div>
  );
}

const SAMPLES = [
  { id: "v_4xKfJa6Bv2",  text: "Auth: rotate API keys without downtime by issuing overlapping…",   meta: ["docs", "auth", "guide"], dims: [42, 18, 64, 28, 84, 12, 92, 41, 38, 22, 64, 18, 24, 84, 41, 12], upserted: "1h",  queried: "now" },
  { id: "v_8nR2TqWfPa",  text: "Ratelimit policies — token bucket vs fixed window. When to use…",  meta: ["docs", "ratelimit"],     dims: [18, 64, 28, 12, 84, 22, 38, 92, 12, 64, 28, 14, 84, 32, 18, 64], upserted: "3h",  queried: "12s" },
  { id: "v_3pLm7zJaQ4",  text: "Identity model — keys are scoped to identities. Bind metadata at…", meta: ["docs", "identity"],     dims: [28, 18, 12, 84, 64, 22, 38, 12, 38, 64, 18, 14, 32, 18, 64, 22], upserted: "8h",  queried: "1m" },
  { id: "v_9wQv2pLmKj",  text: "Webhook retries — exponential backoff up to 24 hours. Verify with…", meta: ["docs", "webhooks"],    dims: [64, 28, 38, 22, 12, 18, 84, 64, 22, 14, 32, 18, 84, 22, 12, 64], upserted: "12h", queried: "8m" },
  { id: "v_2bVnPlKj4t",  text: "SDKs · TypeScript — install with npm i @unkey/api. Verify in…",     meta: ["docs", "sdk", "ts"],    dims: [12, 38, 18, 64, 28, 22, 14, 92, 38, 18, 84, 32, 22, 64, 28, 14], upserted: "1d",  queried: "12m" },
  { id: "v_5xYqWp4Ns",   text: "Migrating from Auth0 — equivalency table for keys, identities, and…", meta: ["docs", "migration"],   dims: [38, 22, 12, 18, 84, 64, 28, 22, 84, 64, 22, 18, 12, 28, 84, 38], upserted: "2d",  queried: "32m" },
  { id: "v_7zJmRb1xYq",  text: "Self-hosted runbook — provision AWS, Cloudflare DNS, and…",          meta: ["docs", "ops"],         dims: [22, 12, 84, 18, 64, 28, 38, 14, 22, 12, 64, 28, 84, 18, 12, 38], upserted: "3d",  queried: "1h" },
  { id: "v_6kGhFs2rPx",  text: "Audit log schema — events emitted on key creation, verification…",   meta: ["docs", "audit"],       dims: [64, 28, 22, 38, 18, 12, 64, 22, 38, 84, 22, 12, 18, 64, 28, 22], upserted: "4d",  queried: "2h" },
  { id: "v_1aBcDeFgHi",  text: "Bring-your-own KMS — encrypt key material with customer keys via…", meta: ["docs", "security"],     dims: [18, 38, 22, 12, 64, 84, 22, 28, 18, 14, 32, 38, 22, 12, 18, 84], upserted: "5d",  queried: "4h" },
  { id: "v_old_test_42", text: "Deprecated — old verifyKey signature. See v2 docs for replacement.", meta: ["deprecated"],           dims: [22, 12, 18, 12, 22, 12, 18, 14, 22, 12, 18, 14, 22, 12, 18, 14], upserted: "12d", queried: "—" },
  { id: "v_4mKfJa6Bv2x", text: "Cost optimization · cache verifications and tune ratelimits…",       meta: ["docs", "guide"],       dims: [38, 22, 12, 84, 64, 18, 22, 38, 64, 28, 22, 84, 18, 12, 38, 22], upserted: "8d",  queried: "8h" },
  { id: "v_8tBxKn1jHs", text: "Roles & permissions — wildcards, RBAC, and the difference between…", meta: ["docs", "rbac"],         dims: [18, 84, 22, 38, 12, 22, 64, 28, 22, 18, 12, 38, 22, 14, 64, 28], upserted: "10d", queried: "1d" },
];

function SampleVectors() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="text-[13px] font-medium">Sample vectors</span>
        <span className="font-mono text-[11px] text-fg-muted">12 of {1_842_184} · sorted by last queried</span>
        <div className="ml-auto flex max-w-[260px] items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <span className="truncate">filter · meta.tag</span>
        </div>
      </div>
      <div className="grid grid-cols-[140px_1.4fr_1fr_140px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>text preview</span>
        <span>dims · first 16</span>
        <span>metadata</span>
        <span className="text-right">upserted</span>
        <span className="text-right">queried</span>
      </div>
      <div className="max-h-[320px] overflow-y-auto">
        {SAMPLES.map((s) => (
          <div key={s.id} className="grid grid-cols-[140px_1.4fr_1fr_140px_70px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="truncate text-fg">{s.id}</span>
            <span className="truncate text-fg-muted">{s.text}</span>
            <span className="flex h-5 items-end gap-px">
              {s.dims.map((d, i) => (
                <span key={i} className="block w-[3px] bg-cyan/60" style={{ height: `${d}%` }} />
              ))}
            </span>
            <span className="flex flex-wrap gap-1">
              {s.meta.map((m) => (
                <span key={m} className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9px] uppercase tracking-wider text-fg-muted">{m}</span>
              ))}
            </span>
            <span className="text-right text-fg-dim">{s.upserted}</span>
            <span className="text-right text-fg-dim">{s.queried}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QueryPlayground() {
  const results = [
    { id: "v_4xKfJa6Bv2", score: 0.942, text: "Auth: rotate API keys without downtime by issuing overlapping…", meta: ["docs", "auth", "guide"] },
    { id: "v_3pLm7zJaQ4", score: 0.881, text: "Identity model — keys are scoped to identities. Bind metadata at…", meta: ["docs", "identity"] },
    { id: "v_2bVnPlKj4t", score: 0.842, text: "SDKs · TypeScript — install with npm i @unkey/api. Verify in…", meta: ["docs", "sdk", "ts"] },
    { id: "v_8tBxKn1jHs", score: 0.821, text: "Roles & permissions — wildcards, RBAC, and the difference between…", meta: ["docs", "rbac"] },
    { id: "v_7zJmRb1xYq", score: 0.802, text: "Self-hosted runbook — provision AWS, Cloudflare DNS, and…", meta: ["docs", "ops"] },
  ];
  return (
    <div>
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="text-[13px] font-medium">Query playground</span>
        <span className="font-mono text-[10px] text-fg-dim">live · billed at $0.0001/q</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">last query · 12ms · 5 results</span>
      </div>

      <div className="grid grid-cols-[1fr_140px_140px_90px] gap-2 border-b border-line bg-surface-2 px-4 py-3">
        <input
          type="text"
          defaultValue="how do I rotate keys without downtime?"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg outline-none focus:border-cyan/50"
          placeholder="search for..."
        />
        <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted">
          <span className="text-fg-dim">k</span>
          <input type="range" min={5} max={100} defaultValue={5} className="flex-1 accent-cyan" />
          <span className="mono-num text-fg">5</span>
        </div>
        <input
          type="text"
          defaultValue="meta.tag IN ['docs']"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[10px] text-fg-muted outline-none focus:border-cyan/50"
          placeholder="filter expr"
        />
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/[0.10]">
          Search
        </button>
      </div>

      <div className="grid grid-cols-[60px_140px_1.5fr_140px] gap-3 border-b border-line bg-surface px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span className="text-right">score</span>
        <span>id</span>
        <span>text</span>
        <span>metadata</span>
      </div>
      {results.map((r, i) => (
        <div key={r.id} className="grid grid-cols-[60px_140px_1.5fr_140px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
          <span className={`mono-num text-right ${i === 0 ? "text-cyan" : "text-fg-muted"}`}>{r.score.toFixed(3)}</span>
          <span className="truncate text-fg">{r.id}</span>
          <span className="truncate text-fg-muted">{r.text}</span>
          <span className="flex flex-wrap gap-1">
            {r.meta.map((m) => (
              <span key={m} className="rounded border border-line-strong bg-surface-2 px-1 py-px text-[9px] uppercase tracking-wider text-fg-muted">{m}</span>
            ))}
          </span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-5 py-2 font-mono text-[10px] text-fg-muted">
        latency · <span className="mono-num text-fg">11.8ms</span> · scanned <span className="mono-num text-fg">12.4k</span> candidates · returned 5 / 1.8M
      </div>
    </div>
  );
}

function IndexSide() {
  return (
    <aside className="flex flex-col gap-px bg-line">
      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Performance · last 24h</h4>
        <div className="space-y-3 font-mono text-[11px]">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-fg-muted">p99 query latency</span>
              <span className="mono-num text-green">11.8ms</span>
            </div>
            <svg className="h-7 w-full" viewBox="0 0 200 28" preserveAspectRatio="none">
              <path d="M0,16 L20,15 L40,17 L60,16 L80,18 L100,16 L120,15 L140,17 L160,16 L180,15 L200,16" fill="none" stroke="var(--color-green)" strokeWidth="1.4" />
            </svg>
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-fg-muted">p50 query latency</span>
              <span className="mono-num text-fg">4.2ms</span>
            </div>
          </div>
          <div className="border-t border-line pt-2">
            <div className="mb-1 text-fg-muted">top filters used</div>
            <div className="space-y-1">
              {[
                { f: "meta.tag IN ['docs']", n: 8412 },
                { f: "meta.lang = 'en'", n: 4218 },
                { f: "meta.tag = 'auth'", n: 1842 },
              ].map((x) => (
                <div key={x.f} className="flex items-center justify-between gap-2 text-[10px]">
                  <span className="truncate text-fg">{x.f}</span>
                  <span className="mono-num text-fg-dim">{x.n.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-line pt-2">
            <div className="mb-1 text-fg-muted">query types</div>
            <div className="flex h-1.5 overflow-hidden rounded bg-surface-2">
              <span className="bg-cyan" style={{ width: "62%" }} />
              <span className="bg-fg-muted" style={{ width: "28%" }} />
              <span className="bg-fg-dim" style={{ width: "10%" }} />
            </div>
            <div className="mt-1 flex items-center gap-3 text-[10px]">
              <span><span className="text-cyan">semantic</span> 62%</span>
              <span><span className="text-fg-muted">hybrid</span> 28%</span>
              <span><span className="text-fg-dim">keyword</span> 10%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Hybrid search</h4>
        <div className="space-y-3 font-mono text-[11px]">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-fg-muted">BM25 weight</span>
              <span className="mono-num text-fg">0.40</span>
            </div>
            <input type="range" min={0} max={100} defaultValue={40} className="w-full accent-cyan" />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-fg-muted">dense weight</span>
              <span className="mono-num text-fg">0.60</span>
            </div>
            <input type="range" min={0} max={100} defaultValue={60} className="w-full accent-cyan" />
          </div>
          <div className="border-t border-line pt-2 text-[10px] text-fg-dim">
            ranker · reciprocal-rank-fusion · k=60
          </div>
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Sharding</h4>
        <div className="space-y-1.5 font-mono text-[11px]">
          <Setting k="Shards" v="8" />
          <Setting k="Replicas" v="2 per shard" />
          <Setting k="Regions" v="iad1 (primary) · lhr1" />
          <Setting k="Strategy" v="hash · vector_id" />
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Imports · recent</h4>
        <div className="space-y-1.5 font-mono text-[11px]">
          {[
            { src: "s3://docs-export/2026-04-29.jsonl", n: "412k", dur: "8m 12s" },
            { src: "postgres://primary/articles", n: "84k", dur: "2m 41s" },
            { src: "api · /v1/upsert", n: "12k", dur: "ongoing" },
            { src: "huggingface://docs-corpus", n: "182k", dur: "12m 22s" },
          ].map((b) => (
            <div key={b.src} className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
              <div className="truncate text-fg">{b.src}</div>
              <div className="mt-0.5 flex items-center justify-between text-[10px] text-fg-dim">
                <span><span className="mono-num text-fg-muted">{b.n}</span> rows</span>
                <span>{b.dur}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Reindex</h4>
        <div className="font-mono text-[10px] text-fg-muted">
          last reindex · <span className="text-fg">3d 4h ago</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim">
          will rebuild HNSW graph · estimated 18m at current size
        </div>
        <button className="mt-3 w-full rounded-md border border-line-strong bg-surface-2 py-1.5 text-[11px] text-fg-muted hover:bg-line">
          Trigger reindex
        </button>
      </div>
    </aside>
  );
}

function Setting({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-fg-muted">{k}</span>
      <span className="text-fg">{v}</span>
    </div>
  );
}

/* =========================================================================
   MODEL RECOMMENDATIONS
   ========================================================================= */

function ModelRecommendations() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/20 bg-cyan/[0.03] px-5 py-4">
      <div className="flex items-center gap-3">
        <span className="flex size-7 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06]">
          <span className="font-mono text-xs text-cyan">↑</span>
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[13px] font-medium">Switch <code className="font-mono text-cyan">audit-anomaly-detection</code> from <span className="text-fg-muted">ada-002</span> to <span className="text-cyan">voyage-3</span></span>
            <span className="rounded-full border border-cyan/30 bg-cyan/[0.04] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">recommendation</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-muted">
            <strong className="text-cyan">+23%</strong> retrieval@10 on your benchmark · <strong className="text-fg">−42% storage</strong> (1024d vs 1536d) · est. <strong className="text-fg">$84/mo</strong> savings
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] font-medium hover:bg-surface-2">Dismiss</button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[11px] font-semibold text-cyan hover:bg-cyan/[0.10]">Plan migration →</button>
        </div>
      </div>
    </section>
  );
}
