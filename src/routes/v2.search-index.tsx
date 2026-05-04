import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/search-index")({
  component: SearchIndexPage,
});

function SearchIndexPage() {
  return (
    <div className="space-y-16">
      <Header />
      <Hero />
      <IndexesSection />
      <SelectedIndexSection />
      <SavedSearchesSection />
      <BulkImportSection />
      <CostSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="space-y-6">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg-muted">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Search</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Search</h1>
          <p className="text-[16px] leading-relaxed text-fg-muted">
            Full-text search-as-a-service across 14 indexes. Queries return in 12ms at the 99th percentile.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/v2/vectors" className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Vectors
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Import</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New index</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single dominant insight
   ========================================================================= */

function Hero() {
  return (
    <section className="space-y-6">
      <Eyebrow>At a glance</Eyebrow>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        {/* Lead stat — p99 latency is the single most important insight */}
        <div className="rounded-2xl border border-line bg-surface p-8">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-fg-dim">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            <span>Live · p99 query latency</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="mono-num text-[72px] font-semibold leading-none tracking-tighter text-green">12</span>
            <span className="text-[20px] text-fg-muted">ms</span>
          </div>
          <p className="mt-5 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Across all 14 indexes, in the last 24 hours. Healthy across every engine.
          </p>
        </div>

        {/* Two supporting stats stacked */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          <BigStat
            label="Documents indexed"
            value="4.2"
            unit="M"
            note="+184k today"
            tone="up"
          />
          <BigStat
            label="Searches · 24h"
            value="84"
            unit="k"
            note="+18% vs prev. week"
            tone="up"
          />
        </div>
      </div>

      {/* Secondary supporting metrics — just three, looser */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <SmallStat label="Active indexes" value="14" note="across 4 engines" />
        <SmallStat label="Index size" value="4.2 GB" note="of 50 GB plan · 8% used" />
        <SmallStat label="Indexer lag · p95" value="4 s" note="across all CDC streams" tone="amber" />
      </div>
    </section>
  );
}

function BigStat({ label, value, unit, note, tone }: { label: string; value: string; unit?: string; note: string; tone?: "up" | "amber" }) {
  return (
    <div className="bg-surface p-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter">{value}</span>
        {unit && <span className="text-[16px] text-fg-muted">{unit}</span>}
      </div>
      <div className={`mt-3 text-[13px] ${tone === "up" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted"}`}>{note}</div>
    </div>
  );
}

function SmallStat({ label, value, note, tone }: { label: string; value: string; note: string; tone?: "amber" }) {
  return (
    <div className="bg-surface p-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mt-2 mono-num text-[28px] font-semibold leading-none tracking-tighter ${tone === "amber" ? "text-amber" : ""}`}>{value}</div>
      <div className="mt-2 text-[13px] text-fg-muted">{note}</div>
    </div>
  );
}

/* =========================================================================
   INDEXES TABLE
   ========================================================================= */

type Status = "healthy" | "indexing" | "stale" | "error";
type Engine = "Meilisearch" | "Typesense" | "OpenSearch" | "Custom";

const INDEXES: Array<{
  id: string;
  name: string;
  engine: Engine;
  docs: string;
  qpd: string;
  p99: string;
  lastSync: string;
  source: string;
  status: Status;
  selected?: boolean;
}> = [
  { id: "ix_4xKf2pNm", name: "docs-search",            engine: "Meilisearch", docs: "412k", qpd: "8.4k",  p99: "12ms", lastSync: "12s",  source: "Postgres CDC",  status: "healthy", selected: true },
  { id: "ix_8nR2TqWf", name: "support-tickets",        engine: "Typesense",   docs: "12k",  qpd: "1.2k",  p99: "4ms",  lastSync: "1m",   source: "Postgres CDC",  status: "healthy" },
  { id: "ix_3pLm7zJa", name: "code-search",            engine: "Custom",      docs: "84k",  qpd: "642",   p99: "28ms", lastSync: "8m",   source: "S3 · ndjson",   status: "healthy" },
  { id: "ix_9wQv2pLm", name: "customer-knowledgebase", engine: "Meilisearch", docs: "184k", qpd: "412",   p99: "8ms",  lastSync: "3h",   source: "API push",      status: "healthy" },
  { id: "ix_2bVnPlKj", name: "errors-search",          engine: "OpenSearch",  docs: "1.8M", qpd: "12k",   p99: "42ms", lastSync: "2s",   source: "Logs CDC",      status: "healthy" },
  { id: "ix_5xYqWp4N", name: "audit-events-search",    engine: "OpenSearch",  docs: "842k", qpd: "2.1k",  p99: "38ms", lastSync: "4s",   source: "Postgres CDC",  status: "indexing" },
  { id: "ix_7zJmRb1x", name: "changelog-search",       engine: "Meilisearch", docs: "412",  qpd: "84",    p99: "2ms",  lastSync: "1d",   source: "API push",      status: "healthy" },
  { id: "ix_6kGhFs2r", name: "users-search",           engine: "Typesense",   docs: "14k",  qpd: "4.2k",  p99: "6ms",  lastSync: "1m",   source: "Postgres CDC",  status: "healthy" },
  { id: "ix_1aBcDe9F", name: "policy-rules-search",    engine: "Custom",      docs: "3.2k", qpd: "184",   p99: "18ms", lastSync: "12h",  source: "API push",      status: "stale"   },
  { id: "ix_8tBxKn1j", name: "incident-search",        engine: "Meilisearch", docs: "284",  qpd: "42",    p99: "3ms",  lastSync: "8h",   source: "Postgres CDC",  status: "healthy" },
];

function statusPill(s: Status) {
  const m: Record<Status, string> = {
    healthy:  "border-green/30 bg-green/[0.06] text-green",
    indexing: "border-cyan/30 bg-cyan/[0.06] text-cyan",
    stale:    "border-amber/30 bg-amber/[0.06] text-amber",
    error:    "border-red/30 bg-red/[0.06] text-red",
  };
  return m[s];
}

function engineColor(e: Engine) {
  const m: Record<Engine, string> = {
    Meilisearch: "text-cyan",
    Typesense:   "text-blue",
    OpenSearch:  "text-amber",
    Custom:      "text-purple",
  };
  return m[e];
}

function IndexesSection() {
  return (
    <section className="space-y-6">
      <SectionHead
        eyebrow="Indexes"
        title="All indexes"
        sub="14 indexes across 4 engines. Click any to inspect, query, and tune."
      />

      <FilterBar />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_1fr_90px_90px_80px_120px] gap-6 border-b border-line bg-surface px-7 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Name</span>
          <span>Engine</span>
          <span className="text-right">Docs</span>
          <span className="text-right">Q / 24h</span>
          <span className="text-right">p99</span>
          <span className="text-right">Status</span>
        </div>

        {INDEXES.map((ix) => (
          <div
            key={ix.id}
            className={`grid grid-cols-[2fr_1fr_90px_90px_80px_120px] items-center gap-6 border-t border-line px-7 py-4 hover:bg-surface-2 ${ix.selected ? "bg-cyan/[0.03]" : ""}`}
          >
            <div className="flex min-w-0 items-center gap-3">
              {ix.selected && <span className="size-1.5 shrink-0 rounded-full bg-cyan ring-3 ring-cyan/15" />}
              <div className="min-w-0">
                <div className="truncate font-mono text-[13px] font-medium text-fg">{ix.name}</div>
                <div className="truncate font-mono text-[11px] text-fg-dim">{ix.id} · {ix.source} · synced {ix.lastSync}</div>
              </div>
            </div>
            <span className={`font-mono text-[12px] ${engineColor(ix.engine)}`}>{ix.engine}</span>
            <span className="mono-num text-right text-[13px] text-fg">{ix.docs}</span>
            <span className="mono-num text-right text-[13px] text-fg-muted">{ix.qpd}</span>
            <span className={`mono-num text-right text-[13px] ${parseInt(ix.p99) > 30 ? "text-amber" : "text-green"}`}>{ix.p99}</span>
            <span className="text-right">
              <span className={`inline-block rounded border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${statusPill(ix.status)}`}>{ix.status}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "14", true], ["Meilisearch", "5"], ["Typesense", "3"], ["OpenSearch", "3"], ["Custom", "3"]].map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-[13px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search index, engine, or sync source
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-dim">/</kbd>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED INDEX
   ========================================================================= */

function SelectedIndexSection() {
  return (
    <section className="space-y-6">
      <SectionHead
        eyebrow="Selected"
        title="docs-search"
        sub="Meilisearch · 412k documents · 8.4k queries / 24h · region iad1"
      />

      <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
        <SelectedSummaryBar />
        <LiveSearchDemo />
      </div>

      {/* Configuration */}
      <div className="space-y-6 pt-4">
        <Eyebrow>Configuration</Eyebrow>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
          <SchemaCard />
          <SynonymsCard />
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          <StopWordsCard />
          <TypoToleranceCard />
          <RankingRulesCard />
        </div>

        <HybridSearchCard />
      </div>

      {/* Activity */}
      <div className="space-y-6 pt-4">
        <Eyebrow>Activity</Eyebrow>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
          <LiveQueriesStream />
          <TopQueriesCard />
        </div>
      </div>

      {/* Operations */}
      <div className="space-y-6 pt-4">
        <Eyebrow>Operations</Eyebrow>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          <IndexerHealthCard />
          <PersonalizationCard />
          <ABTestCard />
        </div>
      </div>
    </section>
  );
}

function SelectedSummaryBar() {
  return (
    <div className="flex flex-wrap items-center gap-4 bg-surface px-7 py-5">
      <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
      <span className="text-[15px] font-medium">docs-search</span>
      <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-cyan">Meilisearch</span>
      <span className="font-mono text-[12px] text-fg-dim">ix_4xKf2pNm · iad1</span>
      <span className="ml-auto font-mono text-[12px] text-fg-muted">
        412k docs · 8.4k q/24h · p99 <span className="text-green">12ms</span>
      </span>
    </div>
  );
}

/* ---------- Live search demo ---------- */

const FACET_CATEGORIES = [
  { l: "Guides", n: 142, on: true },
  { l: "API ref", n: 84, on: true },
  { l: "SDK", n: 62, on: false },
  { l: "Tutorials", n: 41, on: false },
  { l: "Blog", n: 38, on: false },
  { l: "Changelog", n: 24, on: false },
];
const FACET_LANG = [
  { l: "en", n: 412, on: true },
  { l: "es", n: 84, on: false },
  { l: "ja", n: 62, on: false },
  { l: "de", n: 41, on: false },
];
const FACET_VERSION = [
  { l: "v2", n: 284, on: true },
  { l: "v1", n: 92, on: false },
  { l: "next", n: 36, on: false },
];

const SEARCH_RESULTS = [
  { title: "Rate limit", titleHi: ["Rate limit"], snippet: "Configure ratelimits per identity, per key, or globally. Token bucket and fixed window are supported.", section: "Guides › Rate limiting", updated: "2d", popularity: 92 },
  { title: "Sliding window rate limiting", titleHi: ["rate limit", "Sliding window"], snippet: "Sliding window ratelimit smooths out burst traffic compared to fixed window. Best for chatty clients.", section: "Guides › Rate limiting", updated: "5d", popularity: 84 },
  { title: "ratelimit.limit() — TypeScript SDK", titleHi: ["ratelimit"], snippet: "import { Ratelimit } from '@unkey/api'; const r = await ratelimit.limit('user_42'); if (!r.success) ...", section: "SDK › TypeScript", updated: "1d", popularity: 76 },
  { title: "Tuning rate limit thresholds", titleHi: ["rate limit"], snippet: "Choose thresholds based on p95 traffic plus 30% headroom. Tune per identity rather than per key when…", section: "Guides › Best practices", updated: "8d", popularity: 64 },
  { title: "Errors · RATELIMIT_EXCEEDED", titleHi: [], snippet: "Returned when an identity exceeds its configured ratelimit. Includes retry-after header and limit metadata.", section: "API ref › Errors", updated: "12d", popularity: 58 },
  { title: "Bypassing rate limits with override keys", titleHi: ["rate limit"], snippet: "Override keys skip ratelimits for trusted internal callers. Use sparingly and audit via /app/audit.", section: "Guides › Advanced", updated: "18d", popularity: 42 },
  { title: "Throttling vs rate limiting", titleHi: ["rate limit", "Throttling"], snippet: "Throttling slows requests; rate limiting rejects them. Pick rate limiting for billing-relevant calls.", section: "Blog › Concepts", updated: "1mo", popularity: 38 },
  { title: "Ratelimit headers · X-RateLimit-*", titleHi: ["Ratelimit"], snippet: "Every response includes X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset headers.", section: "API ref › Headers", updated: "2mo", popularity: 32 },
];

function highlight(text: string, terms: string[]) {
  if (terms.length === 0) return <>{text}</>;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
  const parts = text.split(re);
  return (
    <>
      {parts.map((p, i) =>
        terms.some((t) => p.toLowerCase() === t.toLowerCase()) ? (
          <mark key={i} className="bg-cyan/15 px-px text-cyan">{p}</mark>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function LiveSearchDemo() {
  return (
    <div className="bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-7 py-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Live search</span>
        <span className="font-mono text-[12px] text-fg-muted">instant · 12ms · 412k docs</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr]">
        <aside className="border-b border-line px-6 py-6 lg:border-b-0 lg:border-r">
          <div className="space-y-5">
            <FacetGroup name="Category" items={FACET_CATEGORIES} />
            <FacetGroup name="Language" items={FACET_LANG} />
            <FacetGroup name="Version" items={FACET_VERSION} />
          </div>
        </aside>

        <div>
          <div className="border-b border-line px-7 py-5">
            <div className="flex items-center gap-2 rounded-md border border-cyan/40 bg-surface-2 px-3 py-2.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                defaultValue="rate limit"
                className="flex-1 bg-transparent font-mono text-[14px] text-fg outline-none"
                placeholder="Search docs…"
              />
              <kbd className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg-dim">⌘ K</kbd>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-fg-dim">8 results · 11.8ms</span>
              <span className="text-fg-dim">·</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">category:Guides</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">category:API ref</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">lang:en</span>
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">version:v2</span>
            </div>
          </div>

          <div>
            {SEARCH_RESULTS.map((r, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_140px] items-start gap-6 border-b border-line px-7 py-4 last:border-b-0 hover:bg-surface-2"
              >
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-fg">{highlight(r.title, r.titleHi)}</div>
                  <div className="mt-1 font-mono text-[12px] leading-relaxed text-fg-muted">
                    {highlight(r.snippet, ["rate limit", "ratelimit", "Ratelimit", "Throttling"])}
                  </div>
                </div>
                <div className="text-right font-mono text-[11px]">
                  <div className="truncate text-cyan">{r.section}</div>
                  <div className="mt-1 text-fg-dim">{r.updated} ago · score {r.popularity}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FacetGroup({ name, items }: { name: string; items: Array<{ l: string; n: number; on: boolean }> }) {
  return (
    <div>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">{name}</div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((it) => (
          <span
            key={it.l}
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px] ${
              it.on ? "border-cyan/30 bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted"
            }`}
          >
            {it.l}
            <span className="text-fg-dim">{it.n}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Schema card ---------- */

function SchemaCard() {
  return (
    <div className="bg-surface p-7">
      <CardHead title="Index schema" sub="JSON · editable" />
      <pre className="mt-5 overflow-x-auto rounded-md border border-line bg-canvas px-5 py-4 font-mono text-[12px] leading-[1.65]">
        <code>
{`{
  `}<span className="text-purple">"name"</span>{`: `}<span className="text-green">"docs-search"</span>{`,
  `}<span className="text-purple">"primary_key"</span>{`: `}<span className="text-green">"id"</span>{`,
  `}<span className="text-purple">"fields"</span>{`: {
    `}<span className="text-purple">"id"</span>{`: `}<span className="text-cyan">"string"</span>{`,
    `}<span className="text-purple">"title"</span>{`: `}<span className="text-cyan">"string"</span>{`,
    `}<span className="text-purple">"body"</span>{`: `}<span className="text-cyan">"text"</span>{`,
    `}<span className="text-purple">"category"</span>{`: `}<span className="text-cyan">"string"</span>{`,
    `}<span className="text-purple">"language"</span>{`: `}<span className="text-cyan">"string"</span>{`,
    `}<span className="text-purple">"version"</span>{`: `}<span className="text-cyan">"string"</span>{`,
    `}<span className="text-purple">"updated_at"</span>{`: `}<span className="text-cyan">"timestamp"</span>{`,
    `}<span className="text-purple">"popularity"</span>{`: `}<span className="text-cyan">"int"</span>{`
  },
  `}<span className="text-purple">"searchable_attributes"</span>{`: [`}<span className="text-green">"title"</span>{`, `}<span className="text-green">"body"</span>{`],
  `}<span className="text-purple">"filterable_attributes"</span>{`: [`}<span className="text-green">"category"</span>{`, `}<span className="text-green">"language"</span>{`, `}<span className="text-green">"version"</span>{`],
  `}<span className="text-purple">"sortable_attributes"</span>{`: [`}<span className="text-green">"updated_at"</span>{`, `}<span className="text-green">"popularity"</span>{`],
  `}<span className="text-purple">"ranking_rules"</span>{`: [`}<span className="text-green">"typo"</span>{`, `}<span className="text-green">"words"</span>{`, `}<span className="text-green">"proximity"</span>{`, `}<span className="text-green">"attribute"</span>{`, `}<span className="text-green">"exactness"</span>{`, `}<span className="text-green">"popularity:desc"</span>{`]
}`}
        </code>
      </pre>
    </div>
  );
}

/* ---------- Synonyms card ---------- */

const SYNONYM_GROUPS: string[][] = [
  ["rate limit", "ratelimit", "throttling", "throttle"],
  ["api key", "apikey", "key", "token"],
  ["user", "identity", "principal"],
  ["sdk", "client", "library"],
  ["docs", "documentation", "guide"],
  ["error", "exception", "failure"],
  ["log", "event", "record"],
  ["region", "datacenter", "dc"],
  ["webhook", "callback", "hook"],
  ["billing", "invoice", "subscription"],
  ["dashboard", "console", "ui"],
  ["cache", "cached", "memoize"],
];

function SynonymsCard() {
  return (
    <div className="bg-surface p-7">
      <CardHead title="Synonyms" sub="12 groups · applied bidirectionally" action="Add synonym" />
      <div className="mt-5 space-y-2">
        {SYNONYM_GROUPS.map((g, i) => (
          <div key={i} className="flex flex-wrap items-center gap-1.5 rounded-md border border-line bg-surface-2 px-3 py-2">
            {g.map((t, j) => (
              <span key={j} className="inline-flex items-center gap-1 rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-fg">
                {t}
                {j < g.length - 1 && <span className="text-fg-dim">↔</span>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Stop words card ---------- */

const STOP_WORDS = [
  "a", "an", "and", "are", "as", "at", "be", "by", "for", "from",
  "has", "he", "in", "is", "it", "its", "of", "on", "that", "the",
  "to", "was", "will", "with",
];

function StopWordsCard() {
  return (
    <div className="bg-surface p-7">
      <CardHead title="Stop words" sub="24 words removed from queries" action="Edit" />
      <div className="mt-5 flex flex-wrap gap-1.5">
        {STOP_WORDS.map((w) => (
          <span key={w} className="inline-block rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Typo tolerance card ---------- */

function TypoToleranceCard() {
  return (
    <div className="bg-surface p-7">
      <CardHead title="Typo tolerance" sub="Edit-distance fuzzy matching" />
      <div className="mt-5 space-y-4 font-mono text-[12px]">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-fg-muted">Edit distance</span>
            <span className="mono-num text-fg">2</span>
          </div>
          <div className="flex h-1.5 overflow-hidden rounded bg-surface-2">
            <span className="block bg-cyan" style={{ width: "66%" }} />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-fg-dim">
            <span>0</span><span>1</span><span>2</span><span>3</span>
          </div>
        </div>
        <Setting k="Min word length" v="4 chars" />
        <Setting k="Prefix search" v="enabled" tone="green" />
        <Setting k="Exact-on-uppercase" v="enabled" tone="green" />
        <Setting k="Disable on" v="numbers, ids" />
        <Setting k="Two-typo threshold" v="≥ 8 chars" />
      </div>
    </div>
  );
}

/* ---------- Ranking rules card ---------- */

const RANKING_RULES = [
  { name: "typo",              desc: "fewer typos rank higher" },
  { name: "words",             desc: "matched query words" },
  { name: "proximity",         desc: "match proximity" },
  { name: "attribute",         desc: "title over body" },
  { name: "exactness",         desc: "exact-match boost" },
  { name: "custom:popularity", desc: "popularity desc" },
];

function RankingRulesCard() {
  return (
    <div className="bg-surface p-7">
      <CardHead title="Ranking rules" sub="Drag to reorder · top → bottom" />
      <div className="mt-5 space-y-1.5">
        {RANKING_RULES.map((r, i) => (
          <div key={r.name} className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-2">
            <span className="mono-num text-[11px] text-fg-dim">{i + 1}</span>
            <span className="font-mono text-[12px] text-fg">{r.name}</span>
            <span className="ml-auto font-mono text-[11px] text-fg-dim">{r.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hybrid search card ---------- */

function HybridSearchCard() {
  return (
    <div className="rounded-2xl border border-purple/30 bg-purple/[0.03] p-7">
      <div className="flex items-center gap-3">
        <h4 className="text-[16px] font-semibold">Hybrid search</h4>
        <span className="rounded border border-purple/30 bg-purple/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-purple">Beta</span>
        <Link to="/v2/vectors" className="ml-auto font-mono text-[12px] text-cyan hover:underline">
          Linked vectors → ix_4xKf2pNm-vec
        </Link>
      </div>
      <p className="mt-3 max-w-3xl text-[14px] leading-relaxed text-fg-muted">
        Combines keyword (BM25) and semantic (vector) retrieval, fused with reciprocal-rank-fusion (k=60).
        Queries automatically embed via <span className="text-cyan">text-embedding-3-large</span>.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-3">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">BM25 weight</span>
            <span className="mono-num text-[14px] font-medium">0.70</span>
          </div>
          <input type="range" min={0} max={100} defaultValue={70} className="w-full accent-cyan" />
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">keyword</div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Vector weight</span>
            <span className="mono-num text-[14px] font-medium">0.30</span>
          </div>
          <input type="range" min={0} max={100} defaultValue={30} className="w-full accent-purple" />
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">semantic · 3072d</div>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded border border-purple/30 bg-purple/[0.06] px-2 py-1 font-mono text-[12px] text-purple">+8.4% NDCG@10</span>
          <button className="ml-auto rounded-md border border-purple/40 bg-purple/[0.06] px-3 py-1.5 font-mono text-[12px] text-purple hover:bg-purple/[0.10]">
            Try hybrid
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Live queries stream ---------- */

const LIVE_QUERIES = [
  { ts: "now",  q: "rate limit",                    n: 8,   ms: 11.8 },
  { ts: "1s",   q: "verify key typescript",         n: 12,  ms: 9.2 },
  { ts: "2s",   q: "ratelimit override",            n: 6,   ms: 12.4 },
  { ts: "3s",   q: "webhooks signature",            n: 14,  ms: 8.6 },
  { ts: "4s",   q: "self host docker",              n: 4,   ms: 6.2 },
  { ts: "5s",   q: "throttling vs ratelimit",       n: 2,   ms: 14.2 },
  { ts: "6s",   q: "rotate api key",                n: 9,   ms: 10.4 },
  { ts: "7s",   q: "kv namespace ttl",              n: 5,   ms: 7.2 },
  { ts: "8s",   q: "rbac wildcards",                n: 3,   ms: 8.8 },
  { ts: "9s",   q: "audit log schema",              n: 6,   ms: 11.2 },
  { ts: "10s",  q: "import csv bulk",               n: 8,   ms: 9.6 },
  { ts: "11s",  q: "billing invoice download",      n: 4,   ms: 12.2 },
];

function LiveQueriesStream() {
  return (
    <div className="bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-7 py-4">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-1.5 rounded-full bg-green" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Live queries</span>
        <span className="ml-auto font-mono text-[12px] text-fg-muted">avg <span className="text-fg">9.8ms</span> · ctr <span className="text-green">38%</span></span>
      </div>
      <div className="grid grid-cols-[60px_1fr_60px_70px] gap-4 border-b border-line px-7 py-2.5 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Ago</span>
        <span>Query</span>
        <span className="text-right">Hits</span>
        <span className="text-right">ms</span>
      </div>
      <div className="max-h-[400px] overflow-y-auto">
        {LIVE_QUERIES.map((q, i) => (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_60px_70px] items-center gap-4 border-t border-line px-7 py-2.5 font-mono text-[12px] hover:bg-surface-2"
          >
            <span className="text-fg-dim">{q.ts}</span>
            <span className="truncate text-fg">{q.q}</span>
            <span className={`mono-num text-right ${q.n === 0 ? "text-red" : q.n < 4 ? "text-amber" : "text-fg-muted"}`}>{q.n}</span>
            <span className={`mono-num text-right ${q.ms > 12 ? "text-amber" : "text-green"}`}>{q.ms.toFixed(1)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Top queries card ---------- */

const TOP_QUERIES = [
  { q: "rate limit",            n: 1842, noResult: false },
  { q: "verify key",            n: 1284, noResult: false },
  { q: "webhooks",              n: 942,  noResult: false },
  { q: "ratelimit override",    n: 642,  noResult: false },
  { q: "rbac",                  n: 542,  noResult: false },
  { q: "self host",             n: 412,  noResult: false },
  { q: "rust sdk",              n: 184,  noResult: true  },
  { q: "audit api",             n: 142,  noResult: false },
  { q: "react hook",            n: 124,  noResult: false },
  { q: "graphql",               n: 84,   noResult: true  },
  { q: "deno deploy",           n: 62,   noResult: true  },
  { q: "rotate keys",           n: 48,   noResult: false },
];

function TopQueriesCard() {
  return (
    <div className="bg-surface">
      <div className="border-b border-line px-7 py-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Top queries · 7d</span>
        <div className="mt-1 text-[13px] text-fg-muted">
          12 shown · <span className="text-amber">3 with no results</span> — synonym opportunities
        </div>
      </div>
      <div className="px-3 py-3">
        {TOP_QUERIES.map((t, i) => (
          <div
            key={i}
            className="grid grid-cols-[28px_1fr_70px] items-center gap-3 px-4 py-2 font-mono text-[12px] hover:bg-surface-2"
          >
            <span className="mono-num text-fg-dim">{i + 1}</span>
            <span className={`truncate ${t.noResult ? "text-amber" : "text-fg"}`}>{t.q}</span>
            <span className="mono-num text-right text-fg-muted">{t.n.toLocaleString()}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-amber/[0.03] px-7 py-3 text-[12px] text-amber">
        <span className="text-fg-muted">Add synonyms for</span> rust sdk, graphql, deno · <a href="#" className="text-amber hover:underline">create</a>
      </div>
    </div>
  );
}

/* ---------- Indexer health card ---------- */

function IndexerHealthCard() {
  return (
    <div className="bg-surface p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Indexer health</span>
        <span className="rounded border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[11px] text-green">Healthy</span>
      </div>
      <div className="mt-5 space-y-4 font-mono text-[12px]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-fg-muted">Ingestion · docs/min</span>
            <span className="mono-num text-fg">412</span>
          </div>
          <svg className="h-9 w-full" viewBox="0 0 200 32" preserveAspectRatio="none">
            <path d="M0,18 L20,16 L40,20 L60,12 L80,14 L100,8 L120,10 L140,6 L160,12 L180,8 L200,4" fill="none" stroke="var(--color-green)" strokeWidth="1.4" />
            <path d="M0,18 L20,16 L40,20 L60,12 L80,14 L100,8 L120,10 L140,6 L160,12 L180,8 L200,4 L200,32 L0,32 Z" fill="rgba(52,211,153,0.06)" />
          </svg>
        </div>
        <Setting k="Lag · current" v="4 sec" tone="green" />
        <Setting k="Lag · p95 24h" v="8 sec" />
        <Setting k="Backlog" v="0 docs" tone="green" />
        <Setting k="Last full reindex" v="3d 4h ago" />
        <div className="border-t border-line pt-3">
          <div className="mb-1.5 text-fg-muted">Last error · 12d ago</div>
          <div className="rounded border border-line bg-surface-2 px-3 py-2 text-[11px] text-fg-muted">
            CDC slot replication paused — repaired automatically
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Personalization card ---------- */

function PersonalizationCard() {
  return (
    <div className="bg-cyan/[0.03] p-7">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Personalization</span>
        <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan">Beta</span>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">
        Re-rank results per user using their <span className="text-cyan">click history</span> from the past 30 days.
        Affinity vectors stored in <Link to="/v2/vectors" className="text-cyan hover:underline">vectors</Link>.
      </p>
      <div className="mt-5 space-y-2.5 font-mono text-[12px]">
        <Setting k="Strategy" v="click-affinity · 0.4" />
        <Setting k="Cold start" v="popularity fallback" />
        <Setting k="Active users" v="8.4k / 30d" />
        <Setting k="NDCG lift" v="+6.2%" tone="green" />
      </div>
      <button className="mt-5 w-full rounded-md border border-cyan/40 bg-cyan/[0.06] py-2 font-mono text-[12px] text-cyan hover:bg-cyan/[0.10]">
        Enable for production
      </button>
    </div>
  );
}

/* ---------- A/B test card ---------- */

function ABTestCard() {
  return (
    <div className="bg-surface p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">A/B test · ranking</span>
        <span className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">Day 4</span>
      </div>
      <div className="mt-5 space-y-3 font-mono text-[12px]">
        <div className="rounded-md border border-line bg-surface-2 px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-fg">Variant A · control</span>
            <span className="mono-num text-fg-muted">50%</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-fg-muted">CTR@1</span>
            <span className="mono-num text-[16px] text-fg">28.4%</span>
          </div>
        </div>
        <div className="rounded-md border border-green/30 bg-green/[0.04] px-4 py-3">
          <div className="flex items-center justify-between">
            <span className="text-green">Variant B · candidate</span>
            <span className="mono-num text-fg-muted">50%</span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-fg-muted">CTR@1</span>
            <span className="mono-num text-[16px] text-green">32.6%</span>
            <span className="ml-auto rounded border border-green/30 bg-green/[0.06] px-1.5 py-0.5 text-[11px] text-green">+4.2pp</span>
          </div>
        </div>
        <div className="border-t border-line pt-3 text-[11px] text-fg-dim">
          Confidence <span className="text-green">98.2%</span> · 12.4k samples · <a href="#" className="text-cyan hover:underline">promote variant B</a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Setting helper ---------- */

function Setting({ k, v, tone }: { k: string; v: string; tone?: "green" | "amber" | "red" }) {
  const toneCls =
    tone === "green" ? "text-green" :
    tone === "amber" ? "text-amber" :
    tone === "red"   ? "text-red"   : "text-fg";
  return (
    <div className="flex items-center justify-between">
      <span className="text-fg-muted">{k}</span>
      <span className={`font-mono ${toneCls}`}>{v}</span>
    </div>
  );
}

/* =========================================================================
   SAVED SEARCHES + ALERTS
   ========================================================================= */

const SAVED_SEARCHES = [
  { q: "error AND severity:critical",      idx: "errors-search",        threshold: "> 50/min",  triggered: "12m",  audit: true },
  { q: "RATELIMIT_EXCEEDED",                idx: "errors-search",        threshold: "> 200/h",   triggered: "1h",   audit: true },
  { q: "checkout AND status:failed",        idx: "audit-events-search",  threshold: "> 5/min",   triggered: "2h",   audit: true },
  { q: "auth.failed AND ip:!internal",      idx: "audit-events-search",  threshold: "> 20/min",  triggered: "8h",   audit: true },
  { q: "key.create AND scopes:admin",       idx: "audit-events-search",  threshold: "any",       triggered: "1d",   audit: true },
  { q: "deploy AND status:rolled_back",     idx: "audit-events-search",  threshold: "any",       triggered: "2d",   audit: true },
  { q: "support: refund",                   idx: "support-tickets",      threshold: "> 10/d",    triggered: "—",    audit: false },
  { q: "support: outage",                   idx: "support-tickets",      threshold: "> 3/h",     triggered: "12h",  audit: false },
  { q: "policy:violation",                  idx: "policy-rules-search",  threshold: "any",       triggered: "—",    audit: true },
  { q: "incident:p0",                       idx: "incident-search",      threshold: "any",       triggered: "—",    audit: true },
  { q: "user.deleted_at:!null",             idx: "users-search",         threshold: "> 20/d",    triggered: "4d",   audit: true },
  { q: "code-search: TODO",                 idx: "code-search",          threshold: "weekly",    triggered: "—",    audit: false },
];

function SavedSearchesSection() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead
          eyebrow="Alerting"
          title="Saved searches"
          sub="12 saved alerts deliver to audit log, Slack, and email."
        />
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
          New saved search
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_1fr_140px_100px] gap-6 border-b border-line px-7 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Query</span>
          <span>Index</span>
          <span>Threshold</span>
          <span className="text-right">Last fired</span>
        </div>
        {SAVED_SEARCHES.map((s, i) => (
          <div
            key={i}
            className="grid grid-cols-[2fr_1fr_140px_100px] items-center gap-6 border-t border-line px-7 py-3.5 font-mono text-[12px] hover:bg-surface-2"
          >
            <span className="truncate text-fg">{s.q}</span>
            {s.audit ? (
              <Link to="/v2/audit" className="truncate text-cyan hover:underline">{s.idx}</Link>
            ) : (
              <span className="truncate text-cyan">{s.idx}</span>
            )}
            <span className="text-fg-muted">{s.threshold}</span>
            <span className={`text-right ${s.triggered === "—" ? "text-fg-dim" : "text-amber"}`}>{s.triggered}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BULK IMPORT WIZARD
   ========================================================================= */

function BulkImportSection() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHead
          eyebrow="Import"
          title="Bulk import"
          sub="CSV, NDJSON, Postgres CDC, or S3. Step 2 of 3 — preview."
        />
        <Link to="/v2/datasets" className="font-mono text-[13px] text-cyan hover:underline">
          Browse datasets →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <ImportStep
          n={1}
          title="Source"
          done
          body={
            <>
              <div className="space-y-2.5 font-mono text-[12px]">
                <Setting k="Type" v="Postgres CDC" />
                <Setting k="Connection" v="primary.iad1" />
                <Setting k="Schema" v="public.documents" />
                <Setting k="Filter" v="published = true" />
              </div>
              <div className="mt-4 rounded-md border border-green/30 bg-green/[0.04] px-3 py-1.5 font-mono text-[11px] text-green">
                Connected · 412k rows match
              </div>
            </>
          }
        />
        <ImportStep
          n={2}
          title="Mapping"
          active
          body={
            <pre className="rounded-md border border-line bg-canvas px-3 py-2.5 font-mono text-[11px] leading-[1.7]">
{`source.id        → id
source.title     → title          (searchable)
source.body_md   → body           (searchable, html-strip)
source.tags[0]   → category       (filterable)
source.locale    → language       (filterable)
source.version   → version        (filterable)
source.updated   → updated_at     (sortable)
source.views_30d → popularity     (sortable, custom-rank)`}
            </pre>
          }
        />
        <ImportStep
          n={3}
          title="Schedule"
          body={
            <div className="space-y-2.5 font-mono text-[12px]">
              <Setting k="Mode" v="streaming · CDC" />
              <Setting k="Initial backfill" v="412k · ~8 min" />
              <Setting k="Indexer batch" v="1,000 docs" />
              <Setting k="Conflict policy" v="upsert by id" />
              <Setting k="Tombstone" v="soft-delete" />
              <button className="mt-3 w-full rounded-md border border-fg bg-fg py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">
                Start import
              </button>
            </div>
          }
        />
      </div>
    </section>
  );
}

function ImportStep({ n, title, body, active, done }: { n: number; title: string; body: React.ReactNode; active?: boolean; done?: boolean }) {
  return (
    <div className={`bg-surface p-7 ${active ? "ring-1 ring-inset ring-cyan/30" : ""}`}>
      <div className="mb-5 flex items-center gap-3">
        <span className={`flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
          done ? "border border-green/30 bg-green/[0.06] text-green" :
          active ? "border border-cyan/30 bg-cyan/[0.06] text-cyan" :
          "border border-line-strong bg-surface-2 text-fg-muted"
        }`}>{done ? "✓" : n}</span>
        <h4 className="text-[15px] font-semibold">{title}</h4>
        {active && <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.04] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-cyan">Editing</span>}
      </div>
      {body}
    </div>
  );
}

/* =========================================================================
   COST SECTION
   ========================================================================= */

function CostSection() {
  return (
    <section className="space-y-6">
      <SectionHead
        eyebrow="Billing"
        title="Cost · this month"
        sub="Cycle Apr 1 – Apr 30 · per-1M searches and per-GB indexed, prorated."
      />

      {/* Lead total — single dominant number */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="bg-surface p-8">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Total · April</div>
          <div className="mt-4 mono-num text-[44px] font-semibold leading-none tracking-tighter">$138.60</div>
          <div className="mt-3 text-[13px] text-amber">Forecast $148 by month-end · +$22 vs March</div>
        </div>
        <CostTile lbl="Searches"     v="$84.20" sub="2.1M @ $0.40/1M" delta="+$12.40" />
        <CostTile lbl="Indexed data" v="$42.00" sub="4.2 GB @ $10/GB" delta="+$8.00" />
      </div>

      {/* Breakdown */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-7">
          <CardHead title="Top indexes by cost" sub="Six indexes account for the full bill" />
          <div className="mt-5 space-y-3">
            {[
              { n: "errors-search",       c: 42.40, p: 100 },
              { n: "docs-search",         c: 28.20, p: 66 },
              { n: "audit-events-search", c: 22.80, p: 53 },
              { n: "support-tickets",     c: 14.40, p: 33 },
              { n: "code-search",         c: 12.20, p: 28 },
              { n: "users-search",        c: 8.40,  p: 19 },
            ].map((r) => (
              <div key={r.n} className="grid grid-cols-[180px_1fr_70px] items-center gap-4 font-mono text-[12px]">
                <span className="truncate text-fg">{r.n}</span>
                <span className="h-1.5 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${r.p}%` }} />
                </span>
                <span className="mono-num text-right text-fg-muted">${r.c.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-7">
          <CardHead title="Related" sub="Workspace resources connected to search" />
          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              { to: "/v2",          l: "Workspace",   d: "All resources" },
              { to: "/v2/vectors",  l: "Vectors",     d: "Embeddings · 8 indexes" },
              { to: "/v2/datasets", l: "Datasets",    d: "Managed sources" },
              { to: "/v2/audit",    l: "Audit",       d: "Alert delivery" },
              { to: "/v2/customer", l: "Customer",    d: "Search by tenant" },
              { to: "/v2/api",      l: "API",         d: "Search endpoints" },
              { to: "/v2/buckets",  l: "Buckets",     d: "S3 import sources" },
            ].map((c) => (
              <Link
                key={c.to}
                to={c.to}
                className="flex items-center justify-between rounded-md border border-line bg-surface-2 px-3.5 py-3 hover:border-line-strong hover:bg-line"
              >
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-fg">{c.l}</div>
                  <div className="font-mono text-[11px] text-fg-dim">{c.d}</div>
                </div>
                <span className="text-fg-dim">→</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CostTile({ lbl, v, sub, delta }: { lbl: string; v: string; sub: string; delta: string }) {
  return (
    <div className="bg-surface p-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{lbl}</div>
      <div className="mt-3 mono-num text-[28px] font-semibold leading-none tracking-tighter">{v}</div>
      <div className="mt-2 font-mono text-[11px] text-fg-dim">{sub}</div>
      <div className="mt-2 font-mono text-[12px] text-fg-muted">{delta} vs Mar</div>
    </div>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>;
}

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="space-y-2">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-[24px] font-semibold leading-tight tracking-tight">{title}</h2>
      <p className="max-w-2xl text-[14px] text-fg-muted">{sub}</p>
    </div>
  );
}

function CardHead({ title, sub, action }: { title: string; sub?: string; action?: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h4 className="text-[15px] font-semibold">{title}</h4>
        {sub && <div className="mt-1 font-mono text-[11px] text-fg-dim">{sub}</div>}
      </div>
      {action && (
        <button className="shrink-0 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider hover:bg-surface-2">
          {action}
        </button>
      )}
    </div>
  );
}
