import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/vectors")({
  component: VectorsPage,
});

function VectorsPage() {
  return (
    <div className="flex flex-col gap-14 pb-20">
      <Header />
      <Headline />
      <HeadlineStats />
      <Recommendation />
      <IndexesSection />
      <ExpandedSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Vectors</span>
      </div>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
            Vectors
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Eight indexes serving 84k semantic queries a day across two regions, with a p99 of 12ms.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Bulk import
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Create index
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   LEAD INSIGHT
   ========================================================================= */

function Headline() {
  return (
    <section className="flex flex-col gap-4">
      <Eyebrow>This week</Eyebrow>
      <p className="max-w-3xl text-[22px] font-medium leading-snug tracking-tight text-fg">
        Query volume is up <span className="text-green">12%</span> while p99 latency holds at{" "}
        <span className="mono-num">12ms</span>. The largest contributor is{" "}
        <span className="font-mono text-cyan">rag-knowledgebase</span>, now serving 14k queries a day.
      </p>
    </section>
  );
}

/* =========================================================================
   HEADLINE STATS
   ========================================================================= */

function HeadlineStats() {
  return (
    <section className="grid grid-cols-1 gap-12 md:grid-cols-3">
      <Stat
        label="Vectors"
        value="47.2M"
        sub="across 8 indexes"
        accent="↑ 1.8M added today"
        accentTone="green"
      />
      <Stat
        label="Queries · 24h"
        value="84k"
        sub="semantic, hybrid, keyword"
        accent="↑ 12% week over week"
        accentTone="green"
      />
      <Stat
        label="p99 latency"
        value="12ms"
        sub="rag-knowledgebase · iad1"
        accent="84.2 GB of 500 GB plan"
        accentTone="muted"
      />
    </section>
  );
}

function Stat({
  label,
  value,
  sub,
  accent,
  accentTone,
}: {
  label: string;
  value: string;
  sub: string;
  accent: string;
  accentTone: "green" | "muted";
}) {
  return (
    <div className="flex flex-col gap-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </span>
      <span className="mono-num text-[34px] font-semibold leading-none tracking-tighter">
        {value}
      </span>
      <span className="text-[13px] text-fg-muted">{sub}</span>
      <span
        className={`mono-num text-[11px] ${
          accentTone === "green" ? "text-green" : "text-fg-dim"
        }`}
      >
        {accent}
      </span>
    </div>
  );
}

/* =========================================================================
   RECOMMENDATION
   ========================================================================= */

function Recommendation() {
  return (
    <section className="flex flex-col gap-4">
      <Eyebrow>Recommendation</Eyebrow>
      <div className="flex flex-col gap-5 rounded-xl border border-cyan/25 bg-cyan/[0.03] p-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h3 className="text-[18px] font-medium leading-snug tracking-tight">
            Switch <code className="font-mono text-cyan">audit-anomaly-detection</code> from{" "}
            <span className="text-fg-muted">ada-002</span> to{" "}
            <span className="text-cyan">voyage-3</span>
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
            <span className="text-cyan">+23%</span> retrieval@10 on your benchmark,{" "}
            <span className="text-fg">−42% storage</span> from 1024d vectors, and an estimated{" "}
            <span className="text-fg">$84/mo</span> in savings.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Dismiss
          </button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3.5 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.10]">
            Plan migration
          </button>
        </div>
      </div>
    </section>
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

function IndexesSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>Indexes</Eyebrow>
          <h2 className="text-[22px] font-medium tracking-tight">All eight indexes</h2>
        </div>
        <div className="flex max-w-[320px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          Search index, model, region
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.5fr_1.4fr_70px_70px_80px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Index</span>
          <span>Embedding model</span>
          <span className="text-right">Vectors</span>
          <span className="text-right">Q / 24h</span>
          <span className="text-right">Storage</span>
          <span className="text-right">Region</span>
        </div>
        {INDEXES.map((ix) => (
          <IndexRow key={ix.id} ix={ix} />
        ))}
      </div>
    </section>
  );
}

function IndexRow({ ix }: { ix: typeof INDEXES[number] }) {
  const dotCls =
    ix.status === "healthy" ? "bg-green" : ix.status === "indexing" ? "bg-cyan" : "bg-amber";
  const dotRing =
    ix.status === "healthy" ? "ring-green/15" : ix.status === "indexing" ? "ring-cyan/15" : "ring-amber/15";
  return (
    <div className="grid grid-cols-[1.5fr_1.4fr_70px_70px_80px_70px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2">
      <div className="flex min-w-0 items-center gap-3">
        <span className={`size-1.5 shrink-0 rounded-full ring-3 ${dotCls} ${dotRing}`} />
        <span className="truncate text-[14px] font-medium">{ix.name}</span>
        {ix.status === "stale" && (
          <span className="rounded-full border border-amber/30 bg-amber/[0.05] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
            stale
          </span>
        )}
      </div>
      <div className="min-w-0 font-mono text-[12px]">
        <span className="text-cyan">{ix.model}</span>
        <span className="text-fg-dim"> · {ix.dims}d · {ix.metric}</span>
      </div>
      <span className="mono-num text-right text-[14px]">{ix.vectors}</span>
      <span className="mono-num text-right text-[14px] text-fg-muted">{ix.qpd}</span>
      <span className="mono-num text-right text-[13px] text-fg-muted">{ix.storage}</span>
      <span className="text-right font-mono text-[11px] text-fg-dim">{ix.region}</span>
    </div>
  );
}

/* =========================================================================
   EXPANDED INDEX
   ========================================================================= */

function ExpandedSection() {
  const ix = INDEXES.find((i) => i.expanded)!;
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>Inspecting</Eyebrow>
        <div className="flex items-baseline gap-3">
          <h2 className="text-[28px] font-semibold tracking-tighter">{ix.name}</h2>
          <span className="font-mono text-[13px] text-fg-dim">
            {ix.dims}d · <span className="text-cyan">{ix.model}</span> · {ix.region}
          </span>
        </div>
        <p className="text-[14px] text-fg-muted">
          <span className="mono-num text-fg">{ix.vectors}</span> vectors,{" "}
          <span className="mono-num text-fg">{ix.qpd}</span> queries in the last 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
        <div className="flex flex-col gap-10">
          <SampleVectors />
          <QueryPlayground />
        </div>
        <IndexSide />
      </div>
    </section>
  );
}

const SAMPLES = [
  { id: "v_4xKfJa6Bv2",  text: "Auth: rotate API keys without downtime by issuing overlapping…",   meta: ["docs", "auth"],     queried: "now" },
  { id: "v_8nR2TqWfPa",  text: "Ratelimit policies — token bucket vs fixed window. When to use…",  meta: ["docs", "ratelimit"], queried: "12s" },
  { id: "v_3pLm7zJaQ4",  text: "Identity model — keys are scoped to identities. Bind metadata at…", meta: ["docs", "identity"], queried: "1m" },
  { id: "v_9wQv2pLmKj",  text: "Webhook retries — exponential backoff up to 24 hours. Verify with…", meta: ["docs", "webhooks"], queried: "8m" },
  { id: "v_2bVnPlKj4t",  text: "SDKs · TypeScript — install with npm i @unkey/api. Verify in…",     meta: ["docs", "sdk"],      queried: "12m" },
  { id: "v_5xYqWp4Ns",   text: "Migrating from Auth0 — equivalency table for keys, identities, and…", meta: ["docs", "migration"], queried: "32m" },
  { id: "v_7zJmRb1xYq",  text: "Self-hosted runbook — provision AWS, Cloudflare DNS, and…",          meta: ["docs", "ops"],      queried: "1h" },
  { id: "v_6kGhFs2rPx",  text: "Audit log schema — events emitted on key creation, verification…",   meta: ["docs", "audit"],    queried: "2h" },
  { id: "v_1aBcDeFgHi",  text: "Bring-your-own KMS — encrypt key material with customer keys via…", meta: ["docs", "security"],  queried: "4h" },
  { id: "v_old_test_42", text: "Deprecated — old verifyKey signature. See v2 docs for replacement.", meta: ["deprecated"],       queried: "—" },
];

function SampleVectors() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h3 className="text-[16px] font-medium tracking-tight">Sample vectors</h3>
        <span className="font-mono text-[11px] text-fg-dim">
          10 of <span className="mono-num">1,842,184</span> · last queried
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_1fr_120px_70px] gap-4 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Id</span>
          <span>Text</span>
          <span>Metadata</span>
          <span className="text-right">Queried</span>
        </div>
        {SAMPLES.map((s) => (
          <div
            key={s.id}
            className="grid grid-cols-[160px_1fr_120px_70px] items-center gap-4 border-t border-line px-5 py-3 hover:bg-surface-2"
          >
            <span className="truncate font-mono text-[12px] text-fg">{s.id}</span>
            <span className="truncate text-[13px] text-fg-muted">{s.text}</span>
            <span className="flex flex-wrap gap-1">
              {s.meta.map((m) => (
                <span
                  key={m}
                  className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted"
                >
                  {m}
                </span>
              ))}
            </span>
            <span className="text-right font-mono text-[11px] text-fg-dim">{s.queried}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function QueryPlayground() {
  const results = [
    { id: "v_4xKfJa6Bv2", score: 0.942, text: "Auth: rotate API keys without downtime by issuing overlapping…" },
    { id: "v_3pLm7zJaQ4", score: 0.881, text: "Identity model — keys are scoped to identities. Bind metadata at…" },
    { id: "v_2bVnPlKj4t", score: 0.842, text: "SDKs · TypeScript — install with npm i @unkey/api. Verify in…" },
    { id: "v_8tBxKn1jHs", score: 0.821, text: "Roles & permissions — wildcards, RBAC, and the difference between…" },
    { id: "v_7zJmRb1xYq", score: 0.802, text: "Self-hosted runbook — provision AWS, Cloudflare DNS, and…" },
  ];
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between">
        <h3 className="text-[16px] font-medium tracking-tight">Query playground</h3>
        <span className="font-mono text-[11px] text-fg-dim">
          last query · <span className="mono-num text-fg">12ms</span> · 5 results
        </span>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_140px_120px]">
          <input
            type="text"
            defaultValue="how do I rotate keys without downtime?"
            className="rounded-md border border-line-strong bg-canvas px-3 py-2 font-mono text-[12px] text-fg outline-none focus:border-cyan/50"
            placeholder="search for..."
          />
          <div className="flex items-center gap-2 rounded-md border border-line-strong bg-canvas px-3 py-2 font-mono text-[12px] text-fg-muted">
            <span className="text-fg-dim">k</span>
            <input type="range" min={5} max={100} defaultValue={5} className="flex-1 accent-cyan" />
            <span className="mono-num text-fg">5</span>
          </div>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.10]">
            Search
          </button>
        </div>
        <div className="font-mono text-[11px] text-fg-dim">
          filter · <span className="text-fg-muted">meta.tag IN ['docs']</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[60px_160px_1fr] gap-4 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span className="text-right">Score</span>
          <span>Id</span>
          <span>Text</span>
        </div>
        {results.map((r, i) => (
          <div
            key={r.id}
            className="grid grid-cols-[60px_160px_1fr] items-center gap-4 border-t border-line px-5 py-3 hover:bg-surface-2"
          >
            <span
              className={`mono-num text-right text-[13px] ${
                i === 0 ? "text-cyan" : "text-fg-muted"
              }`}
            >
              {r.score.toFixed(3)}
            </span>
            <span className="truncate font-mono text-[12px] text-fg">{r.id}</span>
            <span className="truncate text-[13px] text-fg-muted">{r.text}</span>
          </div>
        ))}
      </div>

      <div className="font-mono text-[11px] text-fg-dim">
        latency <span className="mono-num text-fg">11.8ms</span> · scanned{" "}
        <span className="mono-num text-fg">12.4k</span> candidates · returned 5 of 1.8M
      </div>
    </div>
  );
}

/* =========================================================================
   SIDE PANEL
   ========================================================================= */

function IndexSide() {
  return (
    <aside className="flex flex-col gap-10">
      <SidePanel label="Performance">
        <div className="flex flex-col gap-4 text-[13px]">
          <PerfRow label="p99 latency" value="11.8ms" tone="green" />
          <PerfRow label="p50 latency" value="4.2ms" tone="fg" />
          <svg className="h-9 w-full" viewBox="0 0 200 28" preserveAspectRatio="none">
            <path
              d="M0,16 L20,15 L40,17 L60,16 L80,18 L100,16 L120,15 L140,17 L160,16 L180,15 L200,16"
              fill="none"
              stroke="var(--color-green)"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </SidePanel>

      <SidePanel label="Query mix">
        <div className="flex flex-col gap-3 text-[13px]">
          <div className="flex h-1.5 overflow-hidden rounded bg-surface-2">
            <span className="bg-cyan" style={{ width: "62%" }} />
            <span className="bg-fg-muted" style={{ width: "28%" }} />
            <span className="bg-fg-dim" style={{ width: "10%" }} />
          </div>
          <div className="flex flex-col gap-1.5 font-mono text-[12px]">
            <MixRow color="text-cyan" label="semantic" value="62%" />
            <MixRow color="text-fg-muted" label="hybrid" value="28%" />
            <MixRow color="text-fg-dim" label="keyword" value="10%" />
          </div>
        </div>
      </SidePanel>

      <SidePanel label="Hybrid search">
        <div className="flex flex-col gap-4 text-[13px]">
          <Slider label="BM25 weight" value="0.40" defaultValue={40} />
          <Slider label="Dense weight" value="0.60" defaultValue={60} />
          <div className="font-mono text-[11px] text-fg-dim">
            ranker · reciprocal-rank-fusion · k=60
          </div>
        </div>
      </SidePanel>

      <SidePanel label="Sharding">
        <div className="flex flex-col gap-2 text-[13px]">
          <Setting k="Shards" v="8" />
          <Setting k="Replicas" v="2 per shard" />
          <Setting k="Regions" v="iad1 (primary), lhr1" />
          <Setting k="Strategy" v="hash · vector_id" />
        </div>
      </SidePanel>

      <SidePanel label="Top filters">
        <div className="flex flex-col gap-2 font-mono text-[12px]">
          {[
            { f: "meta.tag IN ['docs']", n: 8412 },
            { f: "meta.lang = 'en'", n: 4218 },
            { f: "meta.tag = 'auth'", n: 1842 },
          ].map((x) => (
            <div key={x.f} className="flex items-center justify-between gap-3">
              <span className="truncate text-fg">{x.f}</span>
              <span className="mono-num text-fg-dim">{x.n.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </SidePanel>

      <SidePanel label="Recent imports">
        <div className="flex flex-col gap-3 font-mono text-[12px]">
          {[
            { src: "s3://docs-export/2026-04-29.jsonl", n: "412k", dur: "8m 12s" },
            { src: "postgres://primary/articles", n: "84k", dur: "2m 41s" },
            { src: "api · /v1/upsert", n: "12k", dur: "ongoing" },
            { src: "huggingface://docs-corpus", n: "182k", dur: "12m 22s" },
          ].map((b) => (
            <div key={b.src} className="flex flex-col gap-1">
              <div className="truncate text-fg">{b.src}</div>
              <div className="flex items-center justify-between text-[11px] text-fg-dim">
                <span>
                  <span className="mono-num text-fg-muted">{b.n}</span> rows
                </span>
                <span>{b.dur}</span>
              </div>
            </div>
          ))}
        </div>
      </SidePanel>

      <SidePanel label="Reindex">
        <div className="flex flex-col gap-3 text-[13px]">
          <p className="font-mono text-[12px] text-fg-muted">
            last reindex · <span className="text-fg">3d 4h ago</span>
          </p>
          <p className="text-[13px] leading-relaxed text-fg-dim">
            Will rebuild the HNSW graph. Estimated 18 minutes at the current size.
          </p>
          <button className="self-start rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2">
            Trigger reindex
          </button>
        </div>
      </SidePanel>
    </aside>
  );
}

function SidePanel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4">
      <Eyebrow>{label}</Eyebrow>
      {children}
    </div>
  );
}

function PerfRow({ label, value, tone }: { label: string; value: string; tone: "green" | "fg" }) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-fg-muted">{label}</span>
      <span className={`mono-num text-[16px] ${tone === "green" ? "text-green" : "text-fg"}`}>
        {value}
      </span>
    </div>
  );
}

function MixRow({ color, label, value }: { color: string; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className={color}>{label}</span>
      <span className="mono-num text-fg">{value}</span>
    </div>
  );
}

function Slider({
  label,
  value,
  defaultValue,
}: {
  label: string;
  value: string;
  defaultValue: number;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="text-fg-muted">{label}</span>
        <span className="mono-num text-fg">{value}</span>
      </div>
      <input type="range" min={0} max={100} defaultValue={defaultValue} className="w-full accent-cyan" />
    </div>
  );
}

function Setting({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <span className="text-fg-muted">{k}</span>
      <span className="text-right text-fg">{v}</span>
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </span>
  );
}
