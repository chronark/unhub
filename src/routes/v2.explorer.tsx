import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/explorer")({
  component: ExplorerPage,
});

function ExplorerPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <ResultsSection />
      <DetailSection />
      <SavedSearches />
      <HygieneSection />
      <CostAttribution />
      <DiscoverySection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Resource explorer</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Search every resource across your workspace, from APIs and keys down to DNS records and cron jobs.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Sync now
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Export
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New resource
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO  — single most important insight: search + match count
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Search</Eyebrow>
      <div className="mt-3 rounded-2xl border border-line bg-surface p-6">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <svg
            width="20"
            height="20"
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
            className="flex-1 bg-transparent font-mono text-[18px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">
            ⌘K
          </kbd>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div>
            <div className="mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">2,148</div>
            <div className="mt-2 text-[13px] text-fg-muted">matching resources</div>
            <div className="mono-num mt-1 text-[11px] text-fg-dim">scanned in 62 ms</div>
          </div>
          <div>
            <div className="mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">47,213</div>
            <div className="mt-2 text-[13px] text-fg-muted">total resources indexed</div>
            <div className="mono-num mt-1 text-[11px] text-green">+412 added this week</div>
          </div>
          <div>
            <div className="mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">47</div>
            <div className="mt-2 text-[13px] text-fg-muted">resource types across 12 categories</div>
            <div className="mono-num mt-1 text-[11px] text-fg-dim">last sync 14m ago</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-line pt-4">
          <span className="mr-1 font-mono text-[11px] uppercase tracking-wider text-fg-dim">syntax</span>
          {[
            ["type:bucket", false],
            ["tag:production", true],
            ["owner:chronark", false],
            ["region:iad1", false],
            ["created:>7d", false],
            ["untagged:true", false],
            ["spend:>$100/mo", false],
          ].map(([s, on]) => (
            <code
              key={s as string}
              className={`rounded border px-2 py-px font-mono text-[11px] ${
                on
                  ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
                  : "border-line-strong bg-surface-2 text-fg-muted"
              }`}
            >
              {s as string}
            </code>
          ))}
          <span className="ml-auto font-mono text-[11px] text-fg-dim">use AND, OR, NOT · regex with /…/</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   RESULTS — center stage table with facet sidebar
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
  accessed: string;
  to:
    | "/v2"
    | "/v2/api"
    | "/v2/key"
    | "/v2/identity"
    | "/v2/buckets"
    | "/v2/database"
    | "/v2/alert-rules"
    | "/v2/incident"
    | "/v2/build"
    | "/v2/deploy"
    | "/v2/tunnels"
    | "/v2/functions"
    | "/v2/queues"
    | "/v2/webhook"
    | "/v2/cron"
    | "/v2/workflows"
    | "/v2/secrets"
    | "/v2/dns"
    | "/v2/vectors"
    | "/v2/drains"
    | "/v2/dashboard";
  selected?: boolean;
};

const RESOURCES: Resource[] = [
  { kind: "api", id: "api_2x8Nm9pQrSt", label: "production-api", owner: "chronark", ownerIdx: 0, region: "iad1+3", tags: ["production", "managed"], accessed: "now", to: "/v2/api", selected: true },
  { kind: "key", id: "k_zk4Kx7QpL2vHrM", label: "fireworks-ai · node-32", owner: "perkinsjr", ownerIdx: 1, region: "iad1", tags: ["production", "high-volume"], accessed: "12s", to: "/v2/key" },
  { kind: "bucket", id: "bkt_8nR2Tq", label: "unkey-prod-uploads", owner: "chronark", ownerIdx: 0, region: "iad1", tags: ["production", "customer-data"], accessed: "1m", to: "/v2/buckets" },
  { kind: "database", id: "db_4mKfJa9p", label: "prod-postgres-iad", owner: "andreas", ownerIdx: 3, region: "iad1", tags: ["production", "pii"], accessed: "now", to: "/v2/database" },
  { kind: "alert", id: "rule_5xVnPlFs", label: "5xx-spike-rule", owner: "perkinsjr", ownerIdx: 1, region: "global", tags: ["production", "managed"], accessed: "2h", to: "/v2/alert-rules" },
  { kind: "incident", id: "SUP-2147", label: "Postgres connection exhaust", owner: "andreas", ownerIdx: 3, region: "iad1", tags: ["production", "needs-review"], accessed: "1d", to: "/v2/incident" },
  { kind: "build", id: "bld_zk4Kx7nQpL", label: "auth-api · v2.0.131", owner: "perkinsjr", ownerIdx: 1, region: "iad1", tags: ["production"], accessed: "14d", to: "/v2/build" },
  { kind: "deploy", id: "dpl_9wQrKnLm", label: "auth-api-v2.0.131", owner: "perkinsjr", ownerIdx: 1, region: "iad1+3", tags: ["production"], accessed: "now", to: "/v2/deploy" },
  { kind: "tunnel", id: "tn_3xQv9Lp7", label: "prod-postgres-bastion", owner: "andreas", ownerIdx: 3, region: "iad1", tags: ["production", "internal"], accessed: "8m", to: "/v2/tunnels" },
  { kind: "schema", id: "sch_7zJmRb6k", label: "key.created.v3", owner: "tom", ownerIdx: 5, region: "global", tags: ["production", "managed"], accessed: "1h", to: "/v2/api" },
  { kind: "function", id: "fn_6tNpQrLm", label: "verify-key-fn", owner: "chronark", ownerIdx: 0, region: "iad1+5", tags: ["production"], accessed: "2s", to: "/v2/functions" },
  { kind: "queue", id: "q_2pLnV3Nm", label: "audit-events-q", owner: "perkinsjr", ownerIdx: 1, region: "iad1", tags: ["production", "internal"], accessed: "12s", to: "/v2/queues" },
  { kind: "domain", id: "dom_4Lp9Vk", label: "api.unkey.com", owner: "andreas", ownerIdx: 3, region: "global", tags: ["production", "public"], accessed: "now", to: "/v2/dns" },
  { kind: "vector-index", id: "vi_8Lpx7n", label: "docs-embeddings", owner: "leo", ownerIdx: 7, region: "iad1", tags: ["production", "ai"], accessed: "4m", to: "/v2/vectors" },
  { kind: "cron", id: "cr_9Lp4Vk", label: "cleanup-expired-keys", owner: "chronark", ownerIdx: 0, region: "iad1", tags: ["production", "internal"], accessed: "12m", to: "/v2/cron" },
  { kind: "workflow", id: "wf_2Lp4Nm", label: "onboarding-flow", owner: "sara", ownerIdx: 6, region: "iad1", tags: ["production"], accessed: "8m", to: "/v2/workflows" },
  { kind: "secret", id: "sec_4Lp9Vk", label: "STRIPE_SECRET_KEY", owner: "andreas", ownerIdx: 3, region: "global", tags: ["production", "pii"], accessed: "now", to: "/v2/secrets" },
  { kind: "webhook", id: "whk_8Lp4Nm", label: "fireworks-ai → slack", owner: "perkinsjr", ownerIdx: 1, region: "iad1", tags: ["production"], accessed: "12m", to: "/v2/webhook" },
  { kind: "topic", id: "tp_9Lp4Vk", label: "key.events", owner: "tom", ownerIdx: 5, region: "global", tags: ["production", "internal"], accessed: "now", to: "/v2/queues" },
  { kind: "drain", id: "drn_4Lp9Vk", label: "datadog-logs-drain", owner: "andreas", ownerIdx: 3, region: "global", tags: ["production", "managed"], accessed: "now", to: "/v2/drains" },
  { kind: "dashboard", id: "dsh_8Lp4Nm", label: "production-overview", owner: "chronark", ownerIdx: 0, region: "global", tags: ["production"], accessed: "1m", to: "/v2/dashboard" },
  { kind: "identity", id: "id_2x8Nm9pQ", label: "fireworks-ai", owner: "perkinsjr", ownerIdx: 1, region: "global", tags: ["production", "high-volume"], accessed: "now", to: "/v2/identity" },
];

function ResultsSection() {
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <Eyebrow>Results</Eyebrow>
        <div className="font-mono text-[11px] text-fg-dim">
          showing 22 of <span className="mono-num text-fg">2,148</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <Facets />
        <Results />
      </div>
    </section>
  );
}

function Facets() {
  return (
    <aside className="space-y-8">
      <FacetGroup label="Type">
        {[
          ["API", 14, true, "green"],
          ["Key", 1842, true, "green"],
          ["Identity", 624, true, "purple"],
          ["Bucket", 28, false, "muted"],
          ["Database", 12, true, "muted"],
          ["Function", 248, false, "muted"],
          ["Webhook", 142, false, "muted"],
          ["Alert", 184, false, "amber"],
          ["Incident", 28, false, "red"],
        ].map(([n, c, on, t]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={t as "muted" | "purple" | "green" | "amber" | "red"}
          />
        ))}
        <button className="mt-2 font-mono text-[11px] text-fg-dim hover:text-fg">+ 38 more types</button>
      </FacetGroup>

      <FacetGroup label="Tags">
        <div className="flex flex-wrap gap-1">
          {[
            ["production", 4128, true],
            ["staging", 1284, false],
            ["pii", 184, false],
            ["public", 842, false],
            ["internal", 2148, false],
            ["managed", 1248, false],
            ["legacy", 84, false],
          ].map(([t, c, on]) => (
            <button
              key={t as string}
              className={`rounded-full border px-2 py-0.5 font-mono text-[11px] ${
                on
                  ? "border-cyan/40 bg-cyan/10 text-cyan"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {t as string}
              <span className="ml-1.5 text-[10px] text-fg-dim">{(c as number).toLocaleString()}</span>
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Region">
        {[
          ["iad1", 18412, true],
          ["lhr1", 12842, true],
          ["bom1", 6248, true],
          ["cdg1", 4128, true],
          ["gru1", 2842, false],
          ["nrt1", 2741, false],
        ].map(([r, c, on]) => (
          <FacetItem key={r as string} label={r as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="Owner">
        <div className="grid grid-cols-6 gap-2">
          {["chronark", "perkinsjr", "dom", "andreas", "mike", "tom", "sara", "leo", "noah", "ana", "luca", "kate"].map(
            (n, i) => (
              <button
                key={n}
                title={n}
                className={`size-7 overflow-hidden rounded-full border ${
                  i < 4 ? "border-cyan/40 ring-2 ring-cyan/20" : "border-line-strong"
                }`}
              >
                <img
                  src={`https://avatars.githubusercontent.com/u/${1000 + i * 137}?v=4`}
                  alt={n}
                  className="!size-7 !rounded-full"
                />
              </button>
            ),
          )}
        </div>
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

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="space-y-1.5">{children}</div>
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
    <label className="flex cursor-pointer items-center gap-2.5 text-[13px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className={`size-1.5 rounded-full ${dot}`} />
      <span className="flex-1 truncate font-mono text-[12px] text-fg">{label}</span>
      <span className="mono-num text-[11px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

function Results() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="grid grid-cols-[1fr_90px_90px_1.2fr_70px] gap-4 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>resource</span>
        <span>owner</span>
        <span>region</span>
        <span>tags</span>
        <span className="text-right">last seen</span>
      </div>
      <ul>
        {RESOURCES.map((r) => (
          <ResourceRow key={r.id} r={r} />
        ))}
      </ul>
      <div className="border-t border-line px-5 py-3 text-[12px] text-fg-muted">
        <a href="#" className="font-mono text-fg-muted hover:text-fg">
          load more →
        </a>
        <span className="mx-3 text-fg-dim">·</span>
        <span className="font-mono text-[11px]">
          scan <span className="mono-num text-fg">62 ms</span>
        </span>
        <span className="mx-3 text-fg-dim">·</span>
        <span className="font-mono text-[11px]">
          last sync <span className="mono-num text-fg">14m ago</span>
        </span>
      </div>
    </div>
  );
}

function ResourceRow({ r }: { r: Resource }) {
  const cls = r.selected ? "bg-surface-2" : "hover:bg-surface-2";
  return (
    <li className={`border-t border-line first:border-t-0 ${cls}`}>
      <Link
        to={r.to}
        className="grid grid-cols-[1fr_90px_90px_1.2fr_70px] items-center gap-4 px-5 py-3 text-[13px]"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <KindPill kind={r.kind} />
            <code className="truncate font-mono text-[13px] text-fg">{r.label}</code>
          </div>
          <code className="mt-1 block truncate font-mono text-[11px] text-fg-dim">{r.id}</code>
        </div>
        <span className="flex items-center gap-2 truncate font-mono text-[12px] text-fg-muted">
          <img
            src={`https://avatars.githubusercontent.com/u/${1000 + r.ownerIdx * 137}?v=4`}
            alt={r.owner}
            className="!size-5 !rounded-full"
          />
          <span className="truncate">{r.owner}</span>
        </span>
        <span className="truncate font-mono text-[12px] text-fg-muted">{r.region}</span>
        <span className="flex flex-wrap gap-1">
          {r.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${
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
        <span className="mono-num text-right text-[11px] text-fg-dim">{r.accessed}</span>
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
      className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}
    >
      {kind}
    </span>
  );
}

/* =========================================================================
   DETAIL — selected resource, full-width section
   ========================================================================= */

function DetailSection() {
  return (
    <section>
      <Eyebrow>Selected resource</Eyebrow>
      <div className="mt-3 rounded-2xl border border-line bg-surface p-6">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="size-14 shrink-0 rounded-lg bg-gradient-to-br from-green/40 to-cyan/40" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-green" />
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">api · active</span>
              </div>
              <h3 className="mt-2 text-[28px] font-semibold leading-tight tracking-tight">production-api</h3>
              <code className="mt-1 block font-mono text-[12px] text-fg-dim">api_2x8Nm9pQrSt</code>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] text-cyan">
                  production
                </span>
                <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">
                  managed
                </span>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to="/v2/api"
              className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
            >
              Open
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Edit tags
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr_1.2fr]">
          <div>
            <Eyebrow>Metadata</Eyebrow>
            <ul className="mt-3 space-y-3">
              <KV k="kind" v="api" />
              <KV k="owner" v="chronark" />
              <KV k="region" v="iad1, lhr1, bom1, gru1" />
              <KV k="created" v="Jan 14, 2026 · 110d ago" />
              <KV k="modified" v="Apr 28, 2026 · 3d ago" />
              <KV k="accessed" v="now · 2.13M req/24h" />
              <KV k="status" v="active" tone="green" />
              <KV k="visibility" v="internal" />
            </ul>

            <div className="mt-6">
              <Eyebrow>Identifier</Eyebrow>
              <code className="mt-3 block break-all rounded border border-line bg-surface-2 px-3 py-2 font-mono text-[11px] text-fg">
                arn:unkey:chronark:iad1:api/api_2x8Nm9pQrSt
              </code>
            </div>
          </div>

          <div>
            <Eyebrow>Permissions</Eyebrow>
            <ul className="mt-3 space-y-3">
              {[
                ["read", "all members · 12"],
                ["write", "chronark · perkinsjr · andreas"],
                ["delete", "chronark only"],
                ["public", "no"],
              ].map(([k, v]) => (
                <KV key={k} k={k} v={v} />
              ))}
            </ul>

            <div className="mt-6">
              <Eyebrow>Related · 14</Eyebrow>
              <div className="mt-3 rounded-md border border-line bg-surface-2 p-3">
                <svg viewBox="0 0 320 140" className="h-[120px] w-full">
                  <circle cx="160" cy="70" r="22" fill="var(--color-surface)" stroke="var(--color-cyan)" strokeWidth="1.5" />
                  <text x="160" y="74" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-cyan)">
                    api
                  </text>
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
                      <line
                        x1="160"
                        y1="70"
                        x2={x as number}
                        y2={y as number}
                        stroke="var(--color-line-strong)"
                        strokeWidth="1"
                      />
                      <circle
                        cx={x as number}
                        cy={y as number}
                        r="14"
                        fill="var(--color-surface)"
                        stroke={c as string}
                        strokeWidth="1.2"
                      />
                      <text
                        x={x as number}
                        y={(y as number) + 3}
                        textAnchor="middle"
                        className="font-mono"
                        fontSize="8"
                        fill={c as string}
                      >
                        {lbl as string}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>

          <div>
            <Eyebrow>Recent activity</Eyebrow>
            <ul className="mt-3 divide-y divide-line border-y border-line">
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
                <li key={i}>
                  <Link
                    to="/v2/audit"
                    className="flex items-center gap-3 py-3 text-[13px] hover:bg-surface-2"
                  >
                    <span className="font-mono text-[12px] text-fg">{who}</span>
                    <span className="truncate text-fg-muted">{what}</span>
                    <span className="ml-auto mono-num font-mono text-[11px] text-fg-dim">{when}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function KV({ k, v, tone }: { k: string; v: string; tone?: "green" | "amber" | "red" }) {
  const cls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <li className="flex items-baseline justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{k}</span>
      <span className={`truncate text-right font-mono text-[13px] ${cls}`}>{v}</span>
    </li>
  );
}

/* =========================================================================
   SAVED SEARCHES
   ========================================================================= */

function SavedSearches() {
  const queries: Array<[string, string, string]> = [
    ["All untagged production resources", "type:* AND tag:production AND untagged:true", "412"],
    ["Resources owned by ex-member", "owner:archived:*", "84"],
    ["Resources without backups", "type:database AND backup:none", "8"],
    ["Cost > $100 / month", "spend:>100 AND scope:monthly", "62"],
    ["Created last 7 days", "created:>7d", "412"],
    ["Critical-tier with weak auth", "tier:critical AND auth:basic", "4"],
  ];
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <Eyebrow>Saved searches</Eyebrow>
        <button className="font-mono text-[12px] text-fg-muted hover:text-fg">+ New</button>
      </div>
      <p className="mt-2 text-[13px] text-fg-muted">Six queries pinned to this workspace.</p>
      <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {queries.map(([title, q, count]) => (
          <button
            key={title}
            className="rounded-xl border border-line bg-surface px-5 py-4 text-left hover:bg-surface-2"
          >
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{title}</span>
              <span className="mono-num shrink-0 text-[12px] text-fg-dim">{count}</span>
            </div>
            <code className="mt-2 block truncate font-mono text-[11px] text-fg-muted">{q}</code>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   HYGIENE — tag manager + orphans
   ========================================================================= */

function HygieneSection() {
  return (
    <section>
      <Eyebrow>Hygiene</Eyebrow>
      <p className="mt-2 text-[13px] text-fg-muted">Resources missing required tags or pointing to deleted parents.</p>
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <TagManager />
        <Orphaned />
      </div>
    </section>
  );
}

function TagManager() {
  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[18px] font-semibold tracking-tight text-fg">Tag coverage</h3>
        <span className="rounded-full border border-amber/40 bg-amber/[0.08] px-2 py-0.5 font-mono text-[11px] text-amber">
          47 violations
        </span>
      </div>
      <p className="mt-1.5 text-[13px] text-fg-muted">Enforce required tags across the workspace.</p>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">94.2%</div>
          <div className="mt-2 text-[12px] text-fg-muted">coverage</div>
        </div>
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-amber">47</div>
          <div className="mt-2 text-[12px] text-fg-muted">violators</div>
        </div>
        <div>
          <div className="font-mono text-[16px] text-fg">team, env, tier</div>
          <div className="mt-2 text-[12px] text-fg-muted">required tags</div>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Missing required tag · team</div>
        <ul className="mt-3 space-y-2 font-mono text-[12px] text-fg-muted">
          {[
            "12 buckets · unkey-prod-uploads, unkey-staging-uploads, …",
            "8 functions · verify-key-fn, ratelimit-fn, …",
            "14 secrets · STRIPE_*, SENTRY_*, …",
            "13 webhooks · slack-alerts, pagerduty-oncall, …",
          ].map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex gap-2">
        <button className="flex-1 rounded-md border border-amber/40 bg-amber/[0.08] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/[0.12]">
          Bulk-tag missing →
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Configure rules
        </button>
      </div>
    </article>
  );
}

function Orphaned() {
  const items: Array<[string, string, string]> = [
    ["DNS record · _acme-challenge.foo.unkey.com", "Points to deleted cert cert_8Lp4Nm", "14d"],
    ["IAM binding · role/db-reader", "Member member_4Lp9Vk no longer in workspace", "94d"],
    ["KV namespace · cache-feature-flags-v1", "Bound to deleted worker wrk_2Lp4Nm", "62d"],
    ["Bucket policy · unkey-archived-2024", "References deleted user user_9Lp4Vk", "184d"],
  ];
  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[18px] font-semibold tracking-tight text-fg">Orphaned references</h3>
        <span className="rounded-full border border-red/40 bg-red/[0.08] px-2 py-0.5 font-mono text-[11px] text-red">
          4 orphans
        </span>
      </div>
      <p className="mt-1.5 text-[13px] text-fg-muted">References pointing to deleted parents.</p>

      <ul className="mt-6 divide-y divide-line border-y border-line">
        {items.map(([title, body, when]) => (
          <li key={title} className="py-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="truncate font-mono text-[13px] text-red">{title}</span>
              <span className="mono-num shrink-0 font-mono text-[11px] text-fg-dim">{when}</span>
            </div>
            <div className="mt-1.5 truncate text-[12px] text-fg-muted">{body}</div>
          </li>
        ))}
      </ul>

      <button className="mt-6 w-full rounded-md border border-red/30 bg-red/[0.06] px-3 py-2 text-[13px] font-medium text-red hover:bg-red/[0.1]">
        Run cleanup wizard →
      </button>
    </article>
  );
}

/* =========================================================================
   COST ATTRIBUTION
   ========================================================================= */

function CostAttribution() {
  const rows: Array<[string, string, string, number]> = [
    ["prod-postgres-iad", "database", "$1,842", 100],
    ["unkey-prod-uploads", "bucket", "$842", 46],
    ["docs-embeddings", "vector-index", "$612", 33],
    ["verify-key-fn", "function", "$482", 26],
    ["audit-events-q", "queue", "$284", 15],
    ["datadog-logs-drain", "drain", "$248", 13],
    ["prod-redis-iad", "cache", "$184", 10],
    ["fireworks-staging-db", "database", "$142", 8],
    ["prod-build-cache", "bucket", "$92", 5],
    ["edge-config-flags", "edge-config", "$48", 3],
  ];
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <Eyebrow>Cost attribution</Eyebrow>
        <Link to="/v2" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          Full breakdown →
        </Link>
      </div>
      <p className="mt-2 text-[13px] text-fg-muted">Top 10 resources by monthly spend, current billing cycle.</p>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[24px_1.4fr_1fr_90px_1fr] gap-4 border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>#</span>
          <span>resource</span>
          <span>kind</span>
          <span className="text-right">spend</span>
          <span>share</span>
        </div>
        {rows.map(([name, kind, spend, share], i) => (
          <div
            key={name}
            className="grid grid-cols-[24px_1.4fr_1fr_90px_1fr] items-center gap-4 border-t border-line px-5 py-3 text-[13px] hover:bg-surface-2"
          >
            <span className="mono-num text-[12px] text-fg-dim">{i + 1}</span>
            <span className="truncate font-mono text-fg">{name}</span>
            <span className="font-mono text-[12px] text-fg-muted">{kind}</span>
            <span className="mono-num text-right text-fg">{spend}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${share}%` }} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   DISCOVERY — auto-discovery + export
   ========================================================================= */

function DiscoverySection() {
  return (
    <section>
      <Eyebrow>Discovery & export</Eyebrow>
      <p className="mt-2 text-[13px] text-fg-muted">Continuous scan of connected sources, plus snapshot exports.</p>
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AutoDiscovery />
        <ExportCard />
      </div>
    </section>
  );
}

function AutoDiscovery() {
  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[18px] font-semibold tracking-tight text-fg">Auto-discovery</h3>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[11px] text-green">
          <span className="size-1.5 rounded-full bg-green" />
          synced 14m ago
        </span>
      </div>
      <p className="mt-1.5 text-[13px] text-fg-muted">Continuous scan across workspace, cloud, and integrations.</p>

      <div className="mt-6 grid grid-cols-3 gap-6">
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">412</div>
          <div className="mt-2 text-[12px] text-fg-muted">new this week</div>
        </div>
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">47,213</div>
          <div className="mt-2 text-[12px] text-fg-muted">scanned</div>
        </div>
        <div>
          <div className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">8</div>
          <div className="mt-2 text-[12px] text-fg-muted">sources</div>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Connected sources</div>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {[
            ["Unkey workspace", "internal", "47,184", "ok"],
            ["AWS · iad1, lhr1", "via assume-role", "412", "ok"],
            ["GitHub · chronark", "app", "84", "ok"],
            ["Vercel team", "via api token", "28", "ok"],
            ["Cloudflare zones", "api", "12", "ok"],
            ["Datadog", "metrics + logs", "—", "drift"],
          ].map(([src, kind, count, st]) => (
            <li key={src} className="flex items-center gap-3 py-3 text-[13px]">
              <span className={`size-1.5 rounded-full ${st === "drift" ? "bg-amber" : "bg-green"}`} />
              <span className="text-fg">{src}</span>
              <span className="font-mono text-[12px] text-fg-muted">{kind}</span>
              <span className="mono-num ml-auto font-mono text-[12px] text-fg-muted">{count}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function ExportCard() {
  const fmts: Array<[string, string, string]> = [
    ["JSON", "Resource graph as JSON Lines", "47,213 records · 12.4 MB"],
    ["Terraform", "Generate .tf for all selected resources", "tag:production · 2,148 resources"],
    ["Pulumi", "Generate index.ts for stack", "tag:production · 2,148 resources"],
    ["Resource-graph PNG", "Rendered DAG of dependencies", "2 levels deep · 412 nodes"],
  ];
  return (
    <article className="rounded-2xl border border-line bg-surface p-6">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-[18px] font-semibold tracking-tight text-fg">Export</h3>
        <span className="rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">
          2,148 selected
        </span>
      </div>
      <p className="mt-1.5 text-[13px] text-fg-muted">Snapshot the current view.</p>

      <ul className="mt-6 divide-y divide-line border-y border-line">
        {fmts.map(([fmt, body, sub]) => (
          <li key={fmt}>
            <button className="flex w-full items-baseline justify-between gap-4 py-4 text-left hover:bg-surface-2">
              <div className="min-w-0">
                <div className="text-[14px] font-semibold text-fg">{fmt}</div>
                <div className="mt-1 text-[12px] text-fg-muted">{body}</div>
                <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">{sub}</div>
              </div>
              <span className="font-mono text-[12px] text-fg-muted">↓</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-md border border-line bg-surface-2 px-4 py-3 text-[12px] text-fg-muted">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">tip</span>
        <span className="ml-2">
          Export as Terraform to lift-and-shift your workspace into IaC. Generated files use{" "}
          <code className="font-mono text-fg">unkey_*</code> resource types.
        </span>
      </div>
    </article>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>;
}
