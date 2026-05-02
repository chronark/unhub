import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/explorer")({
  component: ExplorerPage,
});

function ExplorerPage() {
  return (
    <>
      <Header />
      <SearchBar />
      <KpiStrip />
      <FilterChips />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_360px]">
        <Facets />
        <Results />
        <DetailPane />
      </div>
      <SavedSearches />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TagManager />
        <Orphaned />
      </div>
      <CostAttribution />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AutoDiscovery />
        <ExportCard />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Resource explorer</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          Search <strong className="mono-num font-medium text-fg">47,213</strong> resources across your workspace
          <span className="mx-1.5 text-fg-dim">·</span>
          <span className="font-mono text-[11px]">chronark</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          Sync now
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⤓ Export
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New resource
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   SEARCH BAR (giant)
   ========================================================================= */

function SearchBar() {
  return (
    <section className="mb-4">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="flex items-center gap-3">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="shrink-0 text-fg-dim"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            defaultValue="type:* tag:production"
            className="flex-1 bg-transparent font-mono text-[16px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="mono-num text-fg">2,148</span> matches
          </span>
          <span className="font-mono text-[10px] text-fg-dim">·</span>
          <span className="font-mono text-[11px] text-fg-muted">62 ms</span>
          <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            ⌘S Save
          </button>
          <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">
            ⌘K
          </kbd>
        </div>
        <div className="mt-3 flex items-center gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
          <span className="uppercase tracking-wider">syntax</span>
          {[
            "type:bucket",
            "tag:production",
            "owner:chronark",
            "region:iad1",
            "created:>7d",
            "untagged:true",
            "spend:>$100/mo",
          ].map((s, i) => (
            <code
              key={s}
              className={`rounded border px-1.5 py-px font-mono text-[10px] ${
                i === 1
                  ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
                  : "border-line-strong bg-surface-2 text-fg-muted"
              }`}
            >
              {s}
            </code>
          ))}
          <span className="ml-auto text-fg-dim">use AND, OR, NOT · regex with /…/</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP (5)
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; tone?: "amber" | "red" | "green" }> = [
    { lbl: "Total resources", v: "47,213", delta: "↑ 412 this week" },
    { lbl: "Resource types", v: "47", delta: "across 12 categories" },
    { lbl: "Recently created", v: "412", delta: "this week · 28/day", tone: "green" },
    { lbl: "Untagged", v: "412", delta: "missing required tags", tone: "amber" },
    { lbl: "Orphaned", v: "4", delta: "pointing nowhere", tone: "red" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3 lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-3.5">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div
            className={`mono-num mt-1 text-[22px] font-semibold tracking-tighter ${
              x.tone === "red" ? "text-red" : x.tone === "amber" ? "text-amber" : x.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div
            className={`mono-num mt-0.5 text-[10px] ${
              x.tone === "red" ? "text-red" : x.tone === "amber" ? "text-amber" : x.tone === "green" ? "text-green" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER CHIPS — 47 types
   ========================================================================= */

const TYPE_LIST = [
  "API",
  "Key",
  "Identity",
  "Database",
  "Bucket",
  "Function",
  "Worker",
  "Queue",
  "Topic",
  "Stream",
  "Schema",
  "Webhook",
  "Event-bus",
  "LB",
  "Tunnel",
  "Site",
  "Dashboard",
  "Alert",
  "Incident",
  "Build",
  "Deploy",
  "Pipeline",
  "Customer",
  "Member",
  "Token",
  "Secret",
  "Domain",
  "Cert",
  "DNS",
  "Edge-config",
  "Vector-index",
  "Dataset",
  "Cron",
  "Workflow",
  "Runbook",
  "Agent",
  "Notebook",
  "Trace",
  "Log-stream",
  "Drain",
  "Cluster",
  "KV",
  "Cache",
  "Flag",
  "Budget",
  "SSO-conn",
  "Role",
];

function FilterChips() {
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-3 py-3">
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>filter by type</span>
        <span className="text-fg-dim">·</span>
        <span className="text-fg-dim">{TYPE_LIST.length} types · click to add to query</span>
        <span className="ml-auto flex items-center gap-2 text-fg-dim normal-case tracking-normal">
          <span>•</span>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg-muted hover:text-fg">
            tag
          </button>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg-muted hover:text-fg">
            owner
          </button>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg-muted hover:text-fg">
            region
          </button>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg-muted hover:text-fg">
            modified
          </button>
          <button className="rounded border border-line-strong bg-surface-2 px-2 py-px text-fg-muted hover:text-fg">
            status
          </button>
        </span>
      </div>
      <div className="flex flex-wrap gap-1">
        {TYPE_LIST.map((t, i) => (
          <button
            key={t}
            className={`rounded-full border px-2 py-px font-mono text-[10px] ${
              i === 4 || i === 1
                ? "border-cyan/40 bg-cyan/10 text-cyan"
                : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FACETS (left)
   ========================================================================= */

function Facets() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <FacetGroup label="Type" count={47}>
        {[
          ["API", 14, true, "green"],
          ["Key", 1842, true, "green"],
          ["Identity", 624, true, "purple"],
          ["Bucket", 28, false, "muted"],
          ["Database", 12, true, "muted"],
          ["Function", 248, false, "muted"],
          ["Worker", 84, false, "muted"],
          ["Webhook", 142, false, "muted"],
          ["Deploy", 1284, false, "muted"],
          ["Build", 4287, false, "muted"],
          ["Alert", 184, false, "amber"],
          ["Incident", 28, false, "red"],
          ["Domain", 84, false, "muted"],
          ["Secret", 412, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={t as "muted" | "purple" | "green" | "amber" | "red"}
          />
        ))}
        <button className="mt-1 font-mono text-[10px] text-fg-dim hover:text-fg">+ 33 more types</button>
      </FacetGroup>

      <FacetGroup label="Tags · top 12" count={284}>
        <div className="flex flex-wrap gap-1">
          {[
            ["production", 4128, true],
            ["staging", 1284, false],
            ["customer-data", 412, false],
            ["pii", 184, false],
            ["public", 842, false],
            ["internal", 2148, false],
            ["managed", 1248, false],
            ["legacy", 84, false],
            ["experimental", 142, false],
            ["compliance", 38, false],
            ["high-cost", 12, false],
            ["needs-review", 28, false],
          ].map(([t, c, on]) => (
            <button
              key={t as string}
              className={`rounded-full border px-2 py-px font-mono text-[10px] ${
                on
                  ? "border-cyan/40 bg-cyan/10 text-cyan"
                  : "border-line-strong bg-surface-2 text-fg-muted hover:bg-surface"
              }`}
            >
              {t as string}
              <span className="ml-1 text-[9px] text-fg-dim">{(c as number).toLocaleString()}</span>
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Region">
        {[
          ["iad1", 18412, true],
          ["lhr1", 12842, true],
          ["bom1", 6248, true],
          ["gru1", 2842, false],
          ["cdg1", 4128, true],
          ["nrt1", 2741, false],
        ].map(([r, c, on]) => (
          <FacetItem key={r as string} label={r as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="Owner · top 12">
        <div className="grid grid-cols-6 gap-1.5">
          {[
            "chronark",
            "perkinsjr",
            "dom",
            "andreas",
            "mike",
            "tom",
            "sara",
            "leo",
            "noah",
            "ana",
            "luca",
            "kate",
          ].map((n, i) => (
            <button
              key={n}
              title={n}
              className={`size-7 overflow-hidden rounded-full border ${
                i < 4 ? "border-cyan/40 ring-2 ring-cyan/20" : "border-line-strong"
              }`}
            >
              <img src={`https://avatars.githubusercontent.com/u/${1000 + i * 137}?v=4`} alt={n} className="!size-7 !rounded-full" />
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Age · created">
        {[
          ["last 24h", 142, false],
          ["last 7d", 412, true],
          ["last 30d", 1284, true],
          ["last 90d", 4842, false],
          ["older", 40500, false],
        ].map(([r, c, on]) => (
          <FacetItem key={r as string} label={r as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="Status">
        {[
          ["active", 42184, true, "green"],
          ["paused", 412, false, "amber"],
          ["draft", 248, false, "muted"],
          ["error", 28, false, "red"],
          ["archived", 4341, false, "muted"],
        ].map(([n, c, on, t]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={t as "muted" | "green" | "amber" | "red"}
          />
        ))}
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({ label, count, children }: { label: string; count?: number; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-3 first:border-t-0 first:pt-0">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
        {count !== undefined && <div className="mono-num text-[9px] text-fg-dim">{count}</div>}
      </div>
      {children}
    </div>
  );
}

function FacetItem({
  label,
  count,
  on,
  tone = "muted",
}: {
  label: string;
  count: number;
  on: boolean;
  tone?: "muted" | "green" | "amber" | "red" | "purple";
}) {
  const dot =
    tone === "green"
      ? "bg-green"
      : tone === "amber"
      ? "bg-amber"
      : tone === "red"
      ? "bg-red"
      : tone === "purple"
      ? "bg-purple"
      : "bg-fg-dim";
  return (
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className={`size-1 rounded-full ${dot}`} />
      <span className="flex-1 truncate font-mono text-fg">{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

/* =========================================================================
   RESULTS (center)
   ========================================================================= */

type RKind =
  | "api"
  | "key"
  | "identity"
  | "bucket"
  | "database"
  | "alert"
  | "incident"
  | "build"
  | "deploy"
  | "tunnel"
  | "schema"
  | "function"
  | "queue"
  | "topic"
  | "domain"
  | "vector-index"
  | "cron"
  | "workflow"
  | "secret"
  | "webhook"
  | "dashboard"
  | "drain";

type Resource = {
  kind: RKind;
  id: string;
  label: string;
  owner: string;
  ownerIdx: number;
  region: string;
  tags: string[];
  created: string;
  accessed: string;
  to:
    | "/app"
    | "/app/api"
    | "/app/key"
    | "/app/identity"
    | "/app/buckets"
    | "/app/database"
    | "/app/alert-rules"
    | "/app/incident"
    | "/app/build"
    | "/app/deploy"
    | "/app/tunnels"
    | "/app/functions"
    | "/app/queues"
    | "/app/webhook"
    | "/app/cron"
    | "/app/workflows"
    | "/app/secrets"
    | "/app/dns"
    | "/app/vectors"
    | "/app/drains"
    | "/app/dashboard";
  selected?: boolean;
};

const RESOURCES: Resource[] = [
  {
    kind: "api",
    id: "api_2x8Nm9pQrSt",
    label: "production-api",
    owner: "chronark",
    ownerIdx: 0,
    region: "iad1+3",
    tags: ["production", "managed"],
    created: "Jan 14",
    accessed: "now",
    to: "/app/api",
    selected: true,
  },
  {
    kind: "key",
    id: "k_zk4Kx7QpL2vHrM",
    label: "fireworks-ai · node-32",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "iad1",
    tags: ["production", "high-volume"],
    created: "Mar 02",
    accessed: "12s",
    to: "/app/key",
  },
  {
    kind: "bucket",
    id: "bkt_8nR2Tq",
    label: "unkey-prod-uploads",
    owner: "chronark",
    ownerIdx: 0,
    region: "iad1",
    tags: ["production", "customer-data"],
    created: "Jan 14",
    accessed: "1m",
    to: "/app/buckets",
  },
  {
    kind: "database",
    id: "db_4mKfJa9p",
    label: "prod-postgres-iad",
    owner: "andreas",
    ownerIdx: 3,
    region: "iad1",
    tags: ["production", "pii"],
    created: "Jan 14",
    accessed: "now",
    to: "/app/database",
  },
  {
    kind: "alert",
    id: "rule_5xVnPlFs",
    label: "5xx-spike-rule",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "global",
    tags: ["production", "managed"],
    created: "Feb 04",
    accessed: "2h",
    to: "/app/alert-rules",
  },
  {
    kind: "incident",
    id: "SUP-2147",
    label: "Postgres connection exhaust",
    owner: "andreas",
    ownerIdx: 3,
    region: "iad1",
    tags: ["production", "needs-review"],
    created: "Apr 28",
    accessed: "1d",
    to: "/app/incident",
  },
  {
    kind: "build",
    id: "bld_zk4Kx7nQpL",
    label: "auth-api · v2.0.131",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "iad1",
    tags: ["production"],
    created: "14d",
    accessed: "14d",
    to: "/app/build",
  },
  {
    kind: "deploy",
    id: "dpl_9wQrKnLm",
    label: "auth-api-v2.0.131",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "iad1+3",
    tags: ["production"],
    created: "14d",
    accessed: "now",
    to: "/app/deploy",
  },
  {
    kind: "tunnel",
    id: "tn_3xQv9Lp7",
    label: "prod-postgres-bastion",
    owner: "andreas",
    ownerIdx: 3,
    region: "iad1",
    tags: ["production", "internal"],
    created: "Feb 18",
    accessed: "8m",
    to: "/app/tunnels",
  },
  {
    kind: "schema",
    id: "sch_7zJmRb6k",
    label: "key.created.v3",
    owner: "tom",
    ownerIdx: 5,
    region: "global",
    tags: ["production", "managed"],
    created: "Mar 12",
    accessed: "1h",
    to: "/app/api",
  },
  {
    kind: "function",
    id: "fn_6tNpQrLm",
    label: "verify-key-fn",
    owner: "chronark",
    ownerIdx: 0,
    region: "iad1+5",
    tags: ["production"],
    created: "Jan 22",
    accessed: "2s",
    to: "/app/functions",
  },
  {
    kind: "queue",
    id: "q_2pLnV3Nm",
    label: "audit-events-q",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "iad1",
    tags: ["production", "internal"],
    created: "Feb 28",
    accessed: "12s",
    to: "/app/queues",
  },
  {
    kind: "domain",
    id: "dom_4Lp9Vk",
    label: "api.unkey.com",
    owner: "andreas",
    ownerIdx: 3,
    region: "global",
    tags: ["production", "public"],
    created: "Jan 14",
    accessed: "now",
    to: "/app/dns",
  },
  {
    kind: "vector-index",
    id: "vi_8Lpx7n",
    label: "docs-embeddings",
    owner: "leo",
    ownerIdx: 7,
    region: "iad1",
    tags: ["production", "ai"],
    created: "Mar 18",
    accessed: "4m",
    to: "/app/vectors",
  },
  {
    kind: "cron",
    id: "cr_9Lp4Vk",
    label: "cleanup-expired-keys",
    owner: "chronark",
    ownerIdx: 0,
    region: "iad1",
    tags: ["production", "internal"],
    created: "Feb 14",
    accessed: "12m",
    to: "/app/cron",
  },
  {
    kind: "workflow",
    id: "wf_2Lp4Nm",
    label: "onboarding-flow",
    owner: "sara",
    ownerIdx: 6,
    region: "iad1",
    tags: ["production"],
    created: "Mar 22",
    accessed: "8m",
    to: "/app/workflows",
  },
  {
    kind: "secret",
    id: "sec_4Lp9Vk",
    label: "STRIPE_SECRET_KEY",
    owner: "andreas",
    ownerIdx: 3,
    region: "global",
    tags: ["production", "pii"],
    created: "Jan 14",
    accessed: "now",
    to: "/app/secrets",
  },
  {
    kind: "webhook",
    id: "whk_8Lp4Nm",
    label: "fireworks-ai → slack",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "iad1",
    tags: ["production"],
    created: "Mar 12",
    accessed: "12m",
    to: "/app/webhook",
  },
  {
    kind: "topic",
    id: "tp_9Lp4Vk",
    label: "key.events",
    owner: "tom",
    ownerIdx: 5,
    region: "global",
    tags: ["production", "internal"],
    created: "Feb 18",
    accessed: "now",
    to: "/app/queues",
  },
  {
    kind: "drain",
    id: "drn_4Lp9Vk",
    label: "datadog-logs-drain",
    owner: "andreas",
    ownerIdx: 3,
    region: "global",
    tags: ["production", "managed"],
    created: "Jan 28",
    accessed: "now",
    to: "/app/drains",
  },
  {
    kind: "dashboard",
    id: "dsh_8Lp4Nm",
    label: "production-overview",
    owner: "chronark",
    ownerIdx: 0,
    region: "global",
    tags: ["production"],
    created: "Jan 14",
    accessed: "1m",
    to: "/app/dashboard",
  },
  {
    kind: "identity",
    id: "id_2x8Nm9pQ",
    label: "fireworks-ai",
    owner: "perkinsjr",
    ownerIdx: 1,
    region: "global",
    tags: ["production", "high-volume"],
    created: "Feb 14",
    accessed: "now",
    to: "/app/identity",
  },
];

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <div className="flex items-center gap-2">
          <span>22 of 2,148 results</span>
          <span className="text-fg-dim">·</span>
          <button className="rounded border border-line-strong bg-surface px-1.5 py-px normal-case tracking-normal text-fg-muted hover:text-fg">
            sort: last-accessed ▾
          </button>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-1.5 py-px normal-case tracking-normal text-fg">
            ☰ table
          </button>
          <button className="rounded border border-line-strong bg-surface px-1.5 py-px normal-case tracking-normal text-fg-muted">
            ⊞ grid
          </button>
          <button className="rounded border border-line-strong bg-surface px-1.5 py-px normal-case tracking-normal text-fg-muted">
            🌐 graph
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[28px_1fr_70px_70px_1.4fr_70px_60px] gap-3 border-b border-line bg-surface-2/40 px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span></span>
        <span>resource</span>
        <span>owner</span>
        <span>region</span>
        <span>tags</span>
        <span className="text-right">created</span>
        <span className="text-right">last</span>
      </div>
      <ul>
        {RESOURCES.map((r) => (
          <ResourceRow key={r.id} r={r} />
        ))}
      </ul>
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[10px] text-fg-muted">
        Showing 22 of 2,148 ·{" "}
        <a href="#" className="font-mono text-fg-muted hover:text-fg">
          load more →
        </a>
        <span className="mx-2 text-fg-dim">·</span>
        scan time <strong className="font-mono text-fg">62ms</strong>
        <span className="mx-2 text-fg-dim">·</span>
        last sync <strong className="font-mono text-fg">14m ago</strong>
      </div>
    </div>
  );
}

function ResourceRow({ r }: { r: Resource }) {
  const cls = r.selected ? "bg-surface-2 ring-1 ring-inset ring-fg/20" : "hover:bg-surface-2";
  return (
    <li className={`border-t border-line first:border-t-0 ${cls}`}>
      <Link
        to={r.to}
        className="grid grid-cols-[28px_1fr_70px_70px_1.4fr_70px_60px] items-center gap-3 px-4 py-2 text-[11px]"
      >
        <span>
          <KindIcon kind={r.kind} />
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <code className="truncate font-mono text-[11px] text-fg">{r.id}</code>
            <KindPill kind={r.kind} />
          </div>
          <div className="mt-0.5 truncate text-[10px] text-fg-muted">{r.label}</div>
        </div>
        <span className="flex items-center gap-1.5 truncate font-mono text-[10px] text-fg-muted">
          <img
            src={`https://avatars.githubusercontent.com/u/${1000 + r.ownerIdx * 137}?v=4`}
            alt={r.owner}
            className="!size-4"
          />
          <span className="truncate">{r.owner}</span>
        </span>
        <span className="truncate font-mono text-[10px] text-fg-muted">{r.region}</span>
        <span className="flex flex-wrap gap-1">
          {r.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className={`rounded border px-1.5 py-px font-mono text-[9px] ${
                t === "pii"
                  ? "border-red/30 bg-red/[0.06] text-red"
                  : t === "production"
                  ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
                  : "border-line-strong bg-surface-2 text-fg-muted"
              }`}
            >
              {t}
            </span>
          ))}
        </span>
        <span className="mono-num text-right text-[10px] text-fg-dim">{r.created}</span>
        <span className="mono-num text-right text-[10px] text-fg-muted">{r.accessed}</span>
      </Link>
    </li>
  );
}

function KindPill({ kind }: { kind: RKind }) {
  const tone =
    kind === "key"
      ? "border-green/30 bg-green/[0.08] text-green"
      : kind === "identity"
      ? "border-purple/30 bg-purple/[0.08] text-purple"
      : kind === "alert"
      ? "border-amber/30 bg-amber/[0.08] text-amber"
      : kind === "incident"
      ? "border-red/30 bg-red/[0.08] text-red"
      : kind === "secret"
      ? "border-amber/30 bg-amber/[0.06] text-amber"
      : "border-line-strong bg-surface-2 text-fg-muted";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${tone}`}
    >
      {kind}
    </span>
  );
}

function KindIcon({ kind }: { kind: RKind }) {
  const tone =
    kind === "key"
      ? "border-green/30 bg-green/[0.08] text-green"
      : kind === "identity"
      ? "border-purple/30 bg-purple/[0.08] text-purple"
      : kind === "alert"
      ? "border-amber/30 bg-amber/[0.08] text-amber"
      : kind === "incident"
      ? "border-red/30 bg-red/[0.08] text-red"
      : "border-line-strong bg-surface-2 text-fg-muted";
  return (
    <span className={`grid size-6 place-items-center rounded-md border ${tone}`}>
      <span className="font-mono text-[9px] font-semibold uppercase">{kind[0]}</span>
    </span>
  );
}

/* =========================================================================
   DETAIL PANE
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-fg">api</span>
          <span className="text-fg-dim">· selected</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start gap-3">
          <span className="size-12 shrink-0 rounded-md bg-gradient-to-br from-green/40 to-cyan/40" />
          <div className="min-w-0 flex-1">
            <h3 className="text-[16px] font-semibold leading-tight tracking-tight">production-api</h3>
            <code className="mt-0.5 block font-mono text-[10px] text-fg-dim">api_2x8Nm9pQrSt</code>
            <div className="mt-2 flex flex-wrap gap-1">
              <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] text-cyan">
                production
              </span>
              <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
                managed
              </span>
            </div>
          </div>
        </div>

        <SectionTitle className="mt-4">Identifier</SectionTitle>
        <code className="block break-all rounded border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg">
          arn:unkey:chronark:iad1:api/api_2x8Nm9pQrSt
        </code>

        <SectionTitle className="mt-4">Metadata</SectionTitle>
        <ul className="space-y-px rounded border border-line bg-surface-2">
          <KV k="kind" v="api" />
          <KV k="owner" v="chronark" />
          <KV k="region" v="iad1, lhr1, bom1, gru1" />
          <KV k="created" v="Jan 14, 2026 · 110d ago" />
          <KV k="modified" v="Apr 28, 2026 · 3d ago" />
          <KV k="accessed" v="now · 2.13M req/24h" />
          <KV k="status" v="active" tone="green" />
          <KV k="visibility" v="internal" />
        </ul>

        <SectionTitle className="mt-4">Related resources · 14</SectionTitle>
        <div className="rounded-md border border-line bg-surface-2 p-2">
          <svg viewBox="0 0 320 140" className="h-[120px] w-full">
            {/* center */}
            <circle cx="160" cy="70" r="22" fill="var(--color-surface)" stroke="var(--color-cyan)" strokeWidth="1.5" />
            <text x="160" y="74" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-cyan)">
              api
            </text>
            {/* nodes */}
            {[
              [40, 30, "key", "var(--color-green)"],
              [40, 110, "id", "var(--color-purple)"],
              [110, 20, "schema", "var(--color-fg-muted)"],
              [220, 20, "wh", "var(--color-fg-muted)"],
              [280, 50, "drain", "var(--color-fg-muted)"],
              [280, 100, "alert", "var(--color-amber)"],
              [110, 120, "fn", "var(--color-fg-muted)"],
              [220, 120, "q", "var(--color-fg-muted)"],
            ].map(([x, y, lbl, c]) => (
              <g key={String(lbl) + String(x)}>
                <line x1="160" y1="70" x2={x as number} y2={y as number} stroke="var(--color-line-strong)" strokeWidth="1" />
                <circle cx={x as number} cy={y as number} r="14" fill="var(--color-surface)" stroke={c as string} strokeWidth="1.2" />
                <text x={x as number} y={(y as number) + 3} textAnchor="middle" className="font-mono" fontSize="8" fill={c as string}>
                  {lbl as string}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <SectionTitle className="mt-4">Permissions</SectionTitle>
        <ul className="space-y-1 text-[11px]">
          {[
            ["read", "all members · 12"],
            ["write", "chronark · perkinsjr · andreas"],
            ["delete", "chronark only"],
            ["public", "no"],
          ].map(([k, v]) => (
            <li key={k} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2 py-1">
              <span className="font-mono text-[10px] text-fg-muted">{k}</span>
              <span className="truncate font-mono text-[10px] text-fg">{v}</span>
            </li>
          ))}
        </ul>

        <SectionTitle className="mt-4">Recent activity · 8</SectionTitle>
        <ul className="space-y-px overflow-hidden rounded border border-line bg-surface-2">
          {[
            ["chronark", "raised quota", "12m ago"],
            ["perkinsjr", "added webhook", "1h ago"],
            ["andreas", "rotated secret", "2h ago"],
            ["system", "deployed v2.0.131", "14d ago"],
            ["chronark", "tagged production", "16d ago"],
            ["perkinsjr", "added schema", "Mar 12"],
            ["andreas", "configured drain", "Feb 28"],
            ["chronark", "created resource", "Jan 14"],
          ].map(([who, what, when], i) => (
            <Link
              key={i}
              to="/app/audit"
              className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px] last:border-b-0 hover:bg-surface"
            >
              <span className="font-mono text-[10px] text-fg">{who}</span>
              <span className="truncate text-fg-muted">{what}</span>
              <span className="ml-auto mono-num font-mono text-[10px] text-fg-dim">{when}</span>
            </Link>
          ))}
        </ul>

        <div className="mt-4 flex gap-2 border-t border-line pt-3">
          <Link
            to="/app/api"
            className="flex-1 rounded-md border border-fg bg-fg px-2.5 py-1.5 text-center text-[11px] font-semibold text-canvas hover:bg-fg/90"
          >
            Open
          </Link>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
            Edit tags
          </button>
        </div>
      </div>
    </aside>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}>{children}</div>
  );
}

function KV({ k, v, tone }: { k: string; v: string; tone?: "green" | "amber" | "red" }) {
  const cls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <li className="flex items-baseline justify-between gap-2 border-b border-line px-2.5 py-1.5 last:border-b-0">
      <span className="font-mono text-[10px] text-fg-muted">{k}</span>
      <span className={`truncate font-mono text-[11px] ${cls}`}>{v}</span>
    </li>
  );
}

/* =========================================================================
   SAVED SEARCHES
   ========================================================================= */

function SavedSearches() {
  const queries: Array<[string, string, string]> = [
    ["All untagged production resources", "type:* AND tag:production AND untagged:true", "412 results"],
    ["Resources owned by ex-member", "owner:archived:*", "84 results"],
    ["Resources without backups", "type:database AND backup:none", "8 results"],
    ["Cost > $100 / month", "spend:>100 AND scope:monthly", "62 results"],
    ["Created last 7 days", "created:>7d", "412 results"],
    ["Critical-tier with weak auth", "tier:critical AND auth:basic", "4 results"],
  ];
  return (
    <section className="my-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Saved searches</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 queries · pinned to this workspace</div>
        </div>
        <button className="font-mono text-[11px] text-fg-muted hover:text-fg">+ New</button>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
        {queries.map(([title, q, count]) => (
          <button
            key={title}
            className="rounded-md border border-line bg-surface-2 px-3 py-2.5 text-left hover:bg-surface"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-fg">{title}</span>
              <span className="mono-num text-[10px] text-fg-dim">{count}</span>
            </div>
            <code className="mt-1 block truncate font-mono text-[10px] text-fg-muted">{q}</code>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TAG MANAGER
   ========================================================================= */

function TagManager() {
  return (
    <section className="rounded-xl border border-amber/20 bg-gradient-to-br from-amber/[0.04] via-surface to-surface p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight text-amber">Tag manager</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Enforce tag standards across workspace</div>
        </div>
        <span className="rounded-full border border-amber/40 bg-amber/[0.08] px-2 py-px font-mono text-[10px] text-amber">
          47 violations
        </span>
      </div>
      <div className="rounded-md border border-amber/20 bg-amber/[0.03] px-3 py-2.5 text-[11px]">
        <div className="text-amber">
          <span className="font-mono text-[10px] uppercase tracking-wider">missing required</span>
          <span className="ml-2 text-fg">team</span>
          <span className="text-fg-dim mx-1">tag</span>
          <span className="font-mono text-fg">·</span>
          <span className="ml-2 mono-num text-amber">47 resources</span>
        </div>
        <ul className="mt-2 space-y-px font-mono text-[10px] text-fg-muted">
          {[
            "12 buckets · unkey-prod-uploads, unkey-staging-uploads, …",
            "8 functions · verify-key-fn, ratelimit-fn, …",
            "14 secrets · STRIPE_*, SENTRY_*, …",
            "13 webhooks · slack-alerts, pagerduty-oncall, …",
          ].map((s, i) => (
            <li key={i}>· {s}</li>
          ))}
        </ul>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
        {[
          ["required", "team, env, tier"],
          ["coverage", "94.2%"],
          ["violators", "47"],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{k}</div>
            <div className="mt-0.5 truncate font-mono text-[12px] text-fg">{v}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-1.5 text-[11px] font-medium text-amber hover:bg-amber/[0.12]">
          Bulk-tag missing →
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          Configure rules
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   ORPHANED
   ========================================================================= */

function Orphaned() {
  const items: Array<[string, string, string]> = [
    ["DNS record · _acme-challenge.foo.unkey.com", "Points to deleted cert cert_8Lp4Nm", "TTL 60s · 14d"],
    ["IAM binding · role/db-reader", "Member member_4Lp9Vk no longer in workspace", "94d"],
    ["KV namespace · cache-feature-flags-v1", "Bound to deleted worker wrk_2Lp4Nm", "62d"],
    ["Bucket policy · unkey-archived-2024", "References deleted user user_9Lp4Vk", "184d"],
  ];
  return (
    <section className="rounded-xl border border-red/20 bg-gradient-to-br from-red/[0.03] via-surface to-surface p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight text-red">Orphaned resources</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">References pointing to deleted parents</div>
        </div>
        <span className="rounded-full border border-red/40 bg-red/[0.08] px-2 py-px font-mono text-[10px] text-red">
          4 orphans
        </span>
      </div>
      <div className="space-y-1">
        {items.map(([title, body, when]) => (
          <div key={title} className="rounded-md border border-red/15 bg-red/[0.02] px-3 py-2">
            <div className="flex items-baseline justify-between gap-2">
              <span className="truncate font-mono text-[11px] text-red">{title}</span>
              <span className="mono-num shrink-0 font-mono text-[10px] text-fg-dim">{when}</span>
            </div>
            <div className="mt-0.5 truncate text-[10px] text-fg-muted">{body}</div>
          </div>
        ))}
      </div>
      <button className="mt-3 w-full rounded-md border border-red/30 bg-red/[0.06] px-3 py-1.5 text-[11px] font-medium text-red hover:bg-red/[0.1]">
        Run cleanup wizard →
      </button>
    </section>
  );
}

/* =========================================================================
   COST ATTRIBUTION
   ========================================================================= */

function CostAttribution() {
  const rows: Array<[string, string, string, number, string]> = [
    ["prod-postgres-iad", "database", "$1,842", 100, "iad1"],
    ["unkey-prod-uploads", "bucket", "$842", 46, "iad1"],
    ["docs-embeddings", "vector-index", "$612", 33, "iad1"],
    ["verify-key-fn", "function", "$482", 26, "iad1+5"],
    ["audit-events-q", "queue", "$284", 15, "iad1"],
    ["datadog-logs-drain", "drain", "$248", 13, "global"],
    ["prod-redis-iad", "cache", "$184", 10, "iad1"],
    ["fireworks-staging-db", "database", "$142", 8, "iad1"],
    ["prod-build-cache", "bucket", "$92", 5, "iad1"],
    ["edge-config-flags", "edge-config", "$48", 3, "global"],
  ];
  return (
    <section className="my-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Cost attribution · top 10</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Resources by monthly spend · current billing cycle</div>
        </div>
        <Link to="/app" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          Full cost breakdown →
        </Link>
      </div>
      <div className="grid grid-cols-[24px_1fr_1fr_70px_1fr_60px] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>#</span>
        <span>resource</span>
        <span>kind</span>
        <span className="text-right">spend</span>
        <span>share</span>
        <span>region</span>
      </div>
      {rows.map(([name, kind, spend, share, region], i) => (
        <div
          key={name}
          className="grid grid-cols-[24px_1fr_1fr_70px_1fr_60px] items-center gap-3 border-t border-line py-1.5 text-[11px] hover:bg-surface-2"
        >
          <span className="mono-num text-fg-dim">{i + 1}</span>
          <span className="truncate font-mono text-fg">{name}</span>
          <span className="font-mono text-[10px] text-fg-muted">{kind}</span>
          <span className="mono-num text-right text-fg">{spend}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-fg-muted" style={{ width: `${share}%` }} />
          </span>
          <span className="font-mono text-[10px] text-fg-muted">{region}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   AUTO-DISCOVERY
   ========================================================================= */

function AutoDiscovery() {
  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Auto-discovery</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Continuous scan of workspace, cloud, and integrations</div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] text-green">
          <span className="size-1.5 rounded-full bg-green" />
          synced 14m ago
        </span>
      </div>
      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
        {[
          ["new this week", "412"],
          ["scanned", "47,213"],
          ["sources", "8"],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface px-3 py-2.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</div>
            <div className="mono-num mt-0.5 text-[18px] font-semibold tracking-tight">{v}</div>
          </div>
        ))}
      </div>
      <SectionTitle className="mt-4">Connected sources</SectionTitle>
      <div className="space-y-1">
        {[
          ["Unkey workspace", "internal", "47,184", "ok"],
          ["AWS · iad1, lhr1", "via assume-role", "412", "ok"],
          ["GitHub · chronark", "app", "84", "ok"],
          ["Vercel team", "via api token", "28", "ok"],
          ["Cloudflare zones", "api", "12", "ok"],
          ["Datadog", "metrics + logs", "—", "drift"],
        ].map(([src, kind, count, st]) => (
          <div key={src} className="flex items-center justify-between gap-2 rounded border border-line bg-surface-2 px-2.5 py-1.5 text-[11px]">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${st === "drift" ? "bg-amber" : "bg-green"}`} />
              <span className="text-fg">{src}</span>
              <span className="font-mono text-[10px] text-fg-muted">{kind}</span>
            </div>
            <span className="mono-num font-mono text-[10px] text-fg-muted">{count}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   EXPORT
   ========================================================================= */

function ExportCard() {
  const fmts: Array<[string, string, string]> = [
    ["JSON", "Resource graph as JSON Lines", "47,213 records · 12.4 MB"],
    ["Terraform", "Generate .tf for all selected resources", "tag:production · 2,148 resources"],
    ["Pulumi", "Generate index.ts for stack", "tag:production · 2,148 resources"],
    ["Resource-graph PNG", "Rendered DAG of dependencies", "2 levels deep · 412 nodes"],
  ];
  return (
    <section className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Export</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Snapshot the current view</div>
        </div>
        <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
          2,148 selected
        </span>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {fmts.map(([fmt, body, sub]) => (
          <button
            key={fmt}
            className="rounded-md border border-line bg-surface-2 px-3 py-2.5 text-left hover:bg-surface"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-semibold text-fg">{fmt}</span>
              <span className="font-mono text-[10px] text-fg-dim">⤓</span>
            </div>
            <div className="mt-1 text-[11px] text-fg-muted">{body}</div>
            <div className="mt-1 mono-num font-mono text-[10px] text-fg-dim">{sub}</div>
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-md border border-line bg-surface-2 px-3 py-2 text-[10px] text-fg-muted">
        <span className="font-mono uppercase tracking-wider">tip</span>
        <span className="ml-2">
          Export as Terraform to lift-and-shift your workspace into IaC. Generated files use{" "}
          <code className="font-mono text-fg">unkey_*</code> resource types.
        </span>
      </div>
    </section>
  );
}
