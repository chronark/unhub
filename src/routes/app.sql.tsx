import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/sql")({
  component: SqlPage,
});

function SqlPage() {
  return (
    <>
      <Header />
      <Toolbar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr_280px]">
        <SchemaSidebar />
        <EditorAndResults />
        <ContextPanel />
      </div>
      <RecentConnections />
      <FooterStatus />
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
          <Link to="/app/databases">Databases</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">SQL</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">SQL</h1>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">postgres-15.6</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Query your managed databases</span>
          <span className="text-fg-dim">·</span>
          <span><strong className="text-fg mono-num">3</strong> connected</span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-fg">prod-postgres-iad</span>
          <span className="text-fg-dim">active</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤴ Share</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌥ History</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">+ New tab</button>
      </div>
    </section>
  );
}

/* =========================================================================
   TOOLBAR · DB picker / status / RO toggle / Run
   ========================================================================= */

function Toolbar() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[280px_1fr_auto_auto]">
        {/* DB picker */}
        <div className="bg-surface px-4 py-3">
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">database</div>
          <button className="flex w-full items-center justify-between gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-left">
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green ring-2 ring-green/15" />
              <span className="font-mono text-[12px] text-fg">prod-postgres-iad</span>
              <span className="rounded border border-line bg-surface px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">primary</span>
            </span>
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted"><path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
          </button>
          <div className="mt-1.5 flex flex-col gap-1 font-mono text-[10px] text-fg-muted">
            <span className="flex items-center justify-between rounded border border-line/0 px-1">
              <span><span className="mr-1.5 inline-block size-1 rounded-full bg-fg-dim" />events-clickhouse</span>
              <span className="text-fg-dim">12ms · ro</span>
            </span>
            <span className="flex items-center justify-between rounded border border-line/0 px-1">
              <span><span className="mr-1.5 inline-block size-1 rounded-full bg-fg-dim" />staging-mysql</span>
              <span className="text-fg-dim">28ms · rw</span>
            </span>
          </div>
        </div>

        {/* Status */}
        <div className="bg-surface px-4 py-3">
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">connection</div>
          <div className="flex items-center gap-2 font-mono text-[12px]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            <span className="text-fg">connected as</span>
            <span className="text-fg">readonly_chronark</span>
            <span className="text-fg-dim">·</span>
            <span className="mono-num text-green">14ms</span>
            <span className="text-fg-muted">latency</span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <span>db.iad1.unkey.app:5432</span>
            <span className="text-fg-dim">·</span>
            <span>session <span className="text-fg">sess_8nR2Tq</span></span>
            <span className="text-fg-dim">·</span>
            <span>ssl <span className="text-green">verified</span></span>
          </div>
        </div>

        {/* Read-only toggle */}
        <div className="bg-surface px-4 py-3">
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">access mode</div>
          <button className="inline-flex items-center gap-2 rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 font-mono text-[12px] text-amber hover:bg-amber/15">
            <span className="size-1.5 rounded-full bg-amber" />
            read-only
            <span className="ml-1 rounded border border-amber/30 bg-amber/[0.04] px-1 py-px text-[9px] uppercase tracking-wider">on</span>
          </button>
          <div className="mt-1.5 font-mono text-[10px] text-fg-muted">
            switch to <span className="text-fg">read-write</span> requires <span className="text-fg">admin</span> role
          </div>
        </div>

        {/* Run / cancel */}
        <div className="bg-surface px-4 py-3">
          <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">execute</div>
          <div className="flex gap-1.5">
            <button className="inline-flex items-center gap-2 rounded-md border border-cyan/50 bg-cyan/[0.08] px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">
              <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M4 2.75a.75.75 0 0 1 1.13-.65l8.25 5.25a.75.75 0 0 1 0 1.3L5.13 13.9A.75.75 0 0 1 4 13.25Z" /></svg>
              Run query
              <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px]">⌘↵</span>
            </button>
            <button disabled className="inline-flex cursor-not-allowed items-center gap-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg-dim">
              <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor"><rect x="4" y="4" width="8" height="8" rx="1" /></svg>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LEFT · SCHEMA SIDEBAR
   ========================================================================= */

type Col = { name: string; type: string; flag?: "pk" | "fk" | "idx" };
type Tbl = { name: string; rows: string; cols: Col[]; open?: boolean };

const TABLES: Tbl[] = [
  { name: "users", rows: "84.2k", open: true, cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "email", type: "varchar(320)", flag: "idx" },
    { name: "workspace_id", type: "uuid", flag: "fk" },
    { name: "name", type: "varchar(128)" },
    { name: "metadata", type: "jsonb" },
    { name: "created_at", type: "timestamptz", flag: "idx" },
    { name: "deleted_at", type: "timestamptz" },
  ]},
  { name: "identities", rows: "412k", open: true, cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "workspace_id", type: "uuid", flag: "fk" },
    { name: "name", type: "varchar(64)", flag: "idx" },
    { name: "external_id", type: "varchar(255)" },
    { name: "ratelimits", type: "jsonb" },
    { name: "created_at", type: "timestamptz" },
  ]},
  { name: "keys", rows: "1.42M", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "identity_id", type: "uuid", flag: "fk" },
    { name: "hash", type: "bytea", flag: "idx" },
    { name: "prefix", type: "varchar(8)" },
    { name: "expires_at", type: "timestamptz" },
    { name: "meta", type: "jsonb" },
    { name: "enabled", type: "boolean" },
  ]},
  { name: "key_verifications", rows: "8.4M / day", open: true, cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "key_id", type: "uuid", flag: "fk" },
    { name: "result", type: "key_result_enum" },
    { name: "latency_ms", type: "int4" },
    { name: "ip", type: "inet" },
    { name: "ua", type: "text" },
    { name: "region", type: "varchar(8)" },
    { name: "created_at", type: "timestamptz", flag: "idx" },
  ]},
  { name: "ratelimit_buckets", rows: "184k", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "namespace", type: "varchar(64)" },
    { name: "identifier", type: "varchar(255)", flag: "idx" },
    { name: "remaining", type: "int4" },
    { name: "reset_at", type: "timestamptz" },
  ]},
  { name: "audit_events", rows: "11.2M", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "actor_id", type: "uuid", flag: "fk" },
    { name: "action", type: "varchar(64)" },
    { name: "resource", type: "varchar(255)" },
    { name: "metadata", type: "jsonb" },
    { name: "created_at", type: "timestamptz", flag: "idx" },
  ]},
  { name: "deployments", rows: "8.4k", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "version", type: "varchar(32)" },
    { name: "status", type: "deploy_status_enum" },
    { name: "image", type: "text" },
    { name: "deployed_at", type: "timestamptz" },
  ]},
  { name: "billing_periods", rows: "412", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "workspace_id", type: "uuid", flag: "fk" },
    { name: "starts_at", type: "date" },
    { name: "ends_at", type: "date" },
    { name: "amount_cents", type: "int8" },
    { name: "status", type: "billing_status_enum" },
  ]},
  { name: "members", rows: "1.4k", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "workspace_id", type: "uuid", flag: "fk" },
    { name: "user_id", type: "uuid", flag: "fk" },
    { name: "role", type: "member_role_enum" },
    { name: "invited_at", type: "timestamptz" },
  ]},
  { name: "sessions", rows: "84.2k", cols: [
    { name: "id", type: "uuid", flag: "pk" },
    { name: "user_id", type: "uuid", flag: "fk" },
    { name: "ua", type: "text" },
    { name: "ip", type: "inet" },
    { name: "expires_at", type: "timestamptz" },
  ]},
];

const SAVED: Array<{ name: string; sub: string; tone?: "amber" | "red" }> = [
  { name: "Top consumers · last 24h", sub: "key_verifications · group by identity" },
  { name: "Stale keys", sub: "no verifications in 30d", tone: "amber" },
  { name: "Failed verifications by region", sub: "result != valid · last 1h" },
  { name: "Members not signed in 30d", sub: "join sessions on user_id" },
  { name: "Ratelimit hot identifiers", sub: "remaining = 0 · last 5m", tone: "red" },
];

function SchemaSidebar() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      {/* search */}
      <div className="border-b border-line p-3">
        <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 1 1-1.06 1.06ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
          <input placeholder="search tables, columns..." className="flex-1 bg-transparent font-mono text-[11px] text-fg outline-none placeholder:text-fg-dim" />
          <span className="rounded border border-line bg-surface px-1 py-px font-mono text-[9px] text-fg-dim">⌘K</span>
        </div>
      </div>

      {/* tree */}
      <div className="px-2 py-2">
        <div className="mb-1.5 flex items-center gap-1.5 px-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M4.427 9.573 7.823 6.177a.25.25 0 0 1 .354 0l3.396 3.396a.25.25 0 0 1-.177.427H4.604a.25.25 0 0 1-.177-.427Z" /></svg>
          <span>schemas</span>
          <span className="ml-auto text-fg-dim normal-case tracking-normal">1</span>
        </div>
        <div className="px-2 font-mono text-[11px]">
          <div className="flex items-center gap-1.5 py-1 text-fg">
            <span className="text-fg-dim">▾</span>
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-purple/80"><path d="M0 1.75A.75.75 0 0 1 .75 1h14.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75H.75A.75.75 0 0 1 0 5.25Zm.75 4.5h14.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75H.75a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 .75-.75Zm0 5h14.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-.75.75H.75a.75.75 0 0 1-.75-.75v-3.5a.75.75 0 0 1 .75-.75Z" /></svg>
            public
            <span className="ml-auto text-fg-dim">{TABLES.length}</span>
          </div>
          <div className="ml-3 border-l border-line">
            {TABLES.map((t) => <SchemaTable key={t.name} t={t} />)}
          </div>
        </div>
      </div>

      {/* saved queries */}
      <div className="border-t border-line px-2 py-2">
        <div className="mb-1.5 flex items-center gap-1.5 px-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" /></svg>
          <span>saved queries</span>
          <span className="ml-auto text-fg-dim normal-case tracking-normal">{SAVED.length}</span>
        </div>
        <div className="flex flex-col gap-px font-mono text-[11px]">
          {SAVED.map((s) => (
            <a
              key={s.name}
              href="#"
              className="rounded px-2 py-1.5 hover:bg-surface-2"
            >
              <div className={`text-[11px] ${s.tone === "red" ? "text-red" : s.tone === "amber" ? "text-amber" : "text-fg"}`}>{s.name}</div>
              <div className="text-[10px] text-fg-dim normal-case">{s.sub}</div>
            </a>
          ))}
        </div>
      </div>

      <div className="border-t border-line bg-surface-2 px-3 py-2 font-mono text-[10px] text-fg-muted">
        <span>schema cached <span className="text-fg-dim">2m ago</span> · <a href="#" className="hover:text-fg">refresh</a></span>
      </div>
    </aside>
  );
}

function SchemaTable({ t }: { t: Tbl }) {
  return (
    <div className="ml-1 py-px">
      <div className="flex items-center gap-1.5 rounded px-1.5 py-1 hover:bg-surface-2">
        <span className="text-fg-dim">{t.open ? "▾" : "▸"}</span>
        <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-cyan/80"><path d="M0 1.75A.75.75 0 0 1 .75 1h6.5a.75.75 0 0 1 0 1.5h-5.75v11.25a.75.75 0 0 1-1.5 0Zm15 0v12.5a.75.75 0 0 1-1.5 0V2.5h-5.75a.75.75 0 0 1 0-1.5h6.5a.75.75 0 0 1 .75.75ZM4.5 5.5h7v1.5h-7Zm0 3h7v1.5h-7Z" /></svg>
        <span className="text-fg">{t.name}</span>
        <span className="ml-auto text-[9px] text-fg-dim">{t.rows}</span>
      </div>
      {t.open && (
        <div className="ml-3 border-l border-line/60 py-px">
          {t.cols.map((c) => (
            <div key={c.name} className="flex items-center gap-1.5 py-px pl-2 pr-1.5">
              <span className="w-3 text-center text-[9px]">
                {c.flag === "pk"  && <span className="rounded border border-amber/30 bg-amber/[0.06] px-1 font-mono text-amber">P</span>}
                {c.flag === "fk"  && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1 font-mono text-cyan">F</span>}
                {c.flag === "idx" && <span className="rounded border border-line-strong bg-surface px-1 font-mono text-fg-muted">I</span>}
                {!c.flag && <span className="text-fg-dim">·</span>}
              </span>
              <span className="text-fg-muted">{c.name}</span>
              <span className="ml-auto rounded border border-line bg-surface-2 px-1 py-px font-mono text-[9px] text-fg-dim">{c.type}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   CENTER · EDITOR + RESULTS
   ========================================================================= */

function EditorAndResults() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <Editor />
      <Results />
    </div>
  );
}

const TABS = [
  { name: "top consumers · 24h", active: true, dirty: true },
  { name: "stale keys", active: false, dirty: false },
  { name: "untitled · 3", active: false, dirty: true },
];

function Editor() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {/* tabs row (window-chrome) */}
      <div className="flex items-center gap-1 border-b border-line bg-surface-2 px-3 py-2">
        <div className="mr-2 flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
        </div>
        {TABS.map((t) => (
          <button
            key={t.name}
            className={`group flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              t.active
                ? "border-line-strong bg-surface text-fg"
                : "border-transparent bg-transparent text-fg-muted hover:text-fg"
            }`}
          >
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className={t.active ? "text-cyan" : "text-fg-dim"}><path d="M0 1.75A.75.75 0 0 1 .75 1h6.5a.75.75 0 0 1 .53.22l1.5 1.5a.75.75 0 0 0 .53.22h5.94a.75.75 0 0 1 .75.75v9.5a.75.75 0 0 1-.75.75H.75a.75.75 0 0 1-.75-.75Z" /></svg>
            <span>{t.name}</span>
            {t.dirty && <span className="size-1 rounded-full bg-amber/80" title="unsaved" />}
            <span className="ml-1 text-fg-dim hover:text-fg">×</span>
          </button>
        ))}
        <button className="ml-1 rounded border border-dashed border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">+</button>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">postgres-15.6 · readonly</span>
      </div>

      {/* SQL body */}
      <div className="bg-surface-2/30 px-4 py-3 font-mono text-[12px] leading-[1.65]">
        <div className="grid grid-cols-[36px_1fr] gap-3">
          <div className="select-none text-right text-[10px] text-fg-dim">
            {Array.from({ length: 13 }).map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <div>
            <div><K>SELECT</K></div>
            <div className="pl-4">
              <span className="text-fg">i</span><span className="text-fg-dim">.</span><span className="text-fg">name</span>{" "}
              <K>AS</K>{" "}<span className="text-fg">identity</span><span className="text-fg-muted">,</span>
            </div>
            <div className="pl-4">
              <Fn>COUNT</Fn>(<span className="text-fg-muted">*</span>){" "}
              <K>AS</K>{" "}<span className="text-fg">verifications</span><span className="text-fg-muted">,</span>
            </div>
            <div className="pl-4">
              <Fn>AVG</Fn>(<span className="text-fg">kv</span><span className="text-fg-dim">.</span><span className="text-fg">latency_ms</span>){" "}
              <K>AS</K>{" "}<span className="text-fg">avg_latency</span><span className="text-fg-muted">,</span>
            </div>
            <div className="pl-4">
              <Fn>SUM</Fn>(<K>CASE WHEN</K>{" "}
              <span className="text-fg">kv</span><span className="text-fg-dim">.</span><span className="text-fg">result</span>{" "}
              <span className="text-fg-muted">=</span>{" "}
              <S>'ratelimit'</S>{" "}
              <K>THEN</K>{" "}<N>1</N>{" "}<K>ELSE</K>{" "}<N>0</N>{" "}<K>END</K>){" "}
              <K>AS</K>{" "}<span className="text-fg">ratelimited</span>
            </div>
            <div><K>FROM</K>{" "}<span className="text-fg">key_verifications</span>{" "}<span className="text-fg-muted">kv</span></div>
            <div>
              <K>JOIN</K>{" "}<span className="text-fg">keys</span>{" "}<span className="text-fg-muted">k</span>{" "}
              <K>ON</K>{" "}<span className="text-fg">k</span><span className="text-fg-dim">.</span><span className="text-fg">id</span>{" "}
              <span className="text-fg-muted">=</span>{" "}<span className="text-fg">kv</span><span className="text-fg-dim">.</span><span className="text-fg">key_id</span>
            </div>
            <div>
              <K>JOIN</K>{" "}<span className="text-fg">identities</span>{" "}<span className="text-fg-muted">i</span>{" "}
              <K>ON</K>{" "}<span className="text-fg">i</span><span className="text-fg-dim">.</span><span className="text-fg">id</span>{" "}
              <span className="text-fg-muted">=</span>{" "}<span className="text-fg">k</span><span className="text-fg-dim">.</span><span className="text-fg">identity_id</span>
            </div>
            <div>
              <K>WHERE</K>{" "}<span className="text-fg">kv</span><span className="text-fg-dim">.</span><span className="text-fg">created_at</span>{" "}
              <span className="text-fg-muted">{">"}</span>{" "}<Fn>now</Fn>(){" "}<span className="text-fg-muted">-</span>{" "}
              <K>interval</K>{" "}<S>'24 hours'</S>
            </div>
            <div><K>GROUP BY</K>{" "}<span className="text-fg">i</span><span className="text-fg-dim">.</span><span className="text-fg">name</span></div>
            <div><K>ORDER BY</K>{" "}<span className="text-fg">verifications</span>{" "}<K>DESC</K></div>
            <div><K>LIMIT</K>{" "}<N>20</N><span className="text-fg-muted">;</span></div>
            <div className="text-fg-dim">{"-- 12 rows · 142ms · scanned 8.4M · ix_key_verif_created_at"}</div>
          </div>
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center gap-3 border-t border-line bg-surface-2 px-4 py-2 font-mono text-[10px] text-fg-muted">
        <span className="text-green">● ready</span>
        <span className="text-fg-dim">·</span>
        <span>13 lines · 412 chars</span>
        <span className="text-fg-dim">·</span>
        <span>postgres dialect</span>
        <span className="text-fg-dim">·</span>
        <span>cursor 11:9</span>
        <span className="ml-auto inline-flex items-center gap-2">
          <span>autocomplete <span className="text-fg">on</span></span>
          <span>·</span>
          <a href="#" className="hover:text-fg">⌥ format</a>
          <a href="#" className="hover:text-fg">⌘E explain</a>
        </span>
      </div>
    </div>
  );
}

const K = ({ children }: { children: React.ReactNode }) => <span className="text-purple">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-green">{children}</span>;
const N = ({ children }: { children: React.ReactNode }) => <span className="text-amber">{children}</span>;
const Fn = ({ children }: { children: React.ReactNode }) => <span className="text-cyan">{children}</span>;

/* RESULTS PANEL */

const RESULTS: Array<[string, number, number, number]> = [
  ["fireworks-ai",  412384, 8,  412],
  ["cal.com",       284812, 11, 87],
  ["midday",        84218,  12, 247],
  ["dub",           62482,  9,  41],
  ["mintlify",      48214,  14, 22],
  ["papermark",     32814,  10, 8],
  ["formbricks",    24121,  13, 18],
  ["resend",        18412,  9,  12],
  ["plain",         14218,  11, 6],
  ["openstatus",    9214,   8,  4],
  ["upstash",       7420,   12, 3],
  ["cron-internal", 4218,   18, 87],
];

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
        <span className="font-mono text-xs">
          <strong className="font-medium text-green">✓ 12 rows</strong>
          <span className="text-fg-muted"> · </span>
          <span className="mono-num text-fg">142ms</span>
          <span className="text-fg-muted"> · scanned </span>
          <span className="mono-num text-fg">8,418,294</span>
          <span className="text-fg-muted"> rows · used index </span>
          <code className="rounded border border-line bg-surface px-1 py-px text-[10px] text-fg">ix_key_verif_created_at</code>
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
          <span>session 14ms latency</span>
          <span>·</span>
          <span>plan cost <span className="text-fg">8,142</span></span>
        </span>
      </div>

      {/* Result tabs */}
      <div className="flex items-center gap-1 border-b border-line bg-surface px-3 py-1.5 font-mono text-[10px]">
        {[
          ["Table", true],
          ["JSON", false],
          ["Chart", false],
          ["Plan", false],
          ["Logs", false],
        ].map(([l, active]) => (
          <button
            key={l as string}
            className={`rounded px-2 py-1 ${active ? "bg-surface-2 text-fg border border-line-strong" : "text-fg-muted hover:text-fg"}`}
          >
            {l}
          </button>
        ))}
        <span className="ml-auto text-[10px] text-fg-dim">right-click cell to copy / export</span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full font-mono text-[12px]">
          <thead>
            <tr className="border-b border-line bg-surface-2">
              {[
                ["#", "44px", false],
                ["identity", "auto", true],
                ["verifications", "120px", true],
                ["avg_latency", "100px", true],
                ["ratelimited", "100px", true],
              ].map(([l, w, sortable], i) => (
                <th
                  key={i}
                  style={{ width: w as string }}
                  className={`px-3 py-2 text-left text-[10px] uppercase tracking-wider text-fg-muted ${i > 1 ? "text-right" : ""}`}
                >
                  <span className="inline-flex items-center gap-1">
                    {l}
                    {sortable && i === 2 && <span className="text-fg">↓</span>}
                    {sortable && i !== 2 && <span className="text-fg-dim">⇅</span>}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RESULTS.map(([identity, verifs, lat, rl], i) => {
              const rlTone = rl >= 100 ? "text-red" : rl >= 30 ? "text-amber" : "text-fg-muted";
              return (
                <tr key={i} className="border-b border-line last:border-b-0 hover:bg-surface-2">
                  <td className="px-3 py-1.5 text-[10px] text-fg-dim">{i + 1}</td>
                  <td className="px-3 py-1.5 text-fg">{identity}</td>
                  <td className="mono-num px-3 py-1.5 text-right text-fg">{verifs.toLocaleString()}</td>
                  <td className={`mono-num px-3 py-1.5 text-right ${lat >= 14 ? "text-amber" : "text-fg-muted"}`}>{lat}ms</td>
                  <td className={`mono-num px-3 py-1.5 text-right ${rlTone}`}>{rl.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* result footer */}
      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-surface-2 px-4 py-2 text-xs text-fg-muted">
        <span className="font-mono text-[10px]">page 1 of 1 · max-rows-cap 10,000</span>
        <span className="text-fg-dim">·</span>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">‹ prev</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">next ›</button>
        <span className="ml-auto flex items-center gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">⤓ Export CSV</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">⤓ Export JSON</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">⌘C Copy</button>
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT · QUERY HISTORY + PERFORMANCE + SLOW INSIGHT + SNIPPETS
   ========================================================================= */

function ContextPanel() {
  return (
    <aside className="flex flex-col gap-4">
      <QueryHistory />
      <PerformancePanel />
      <SlowQueryCallout />
      <Snippets />
    </aside>
  );
}

const HISTORY: Array<{
  ts: string;
  q: string;
  ms: string;
  rows: string;
  status: "ok" | "fail" | "running" | "cancel";
}> = [
  { ts: "11:38:12", q: "SELECT i.name AS identity, COUNT(*)…",     ms: "142ms",  rows: "12",     status: "ok" },
  { ts: "11:31:41", q: "SELECT * FROM keys WHERE expires_at <…",   ms: "84ms",   rows: "412",    status: "ok" },
  { ts: "11:24:18", q: "EXPLAIN ANALYZE SELECT … key_verifications",ms: "318ms",  rows: "—",      status: "ok" },
  { ts: "11:22:09", q: "UPDATE keys SET enabled = false WHERE…",   ms: "—",      rows: "—",      status: "fail" },
  { ts: "11:18:44", q: "SELECT region, COUNT(*) FROM key_veri…",   ms: "84ms",   rows: "6",      status: "ok" },
  { ts: "11:14:02", q: "SELECT * FROM ratelimit_buckets WHERE…",   ms: "12ms",   rows: "84",     status: "ok" },
  { ts: "11:08:18", q: "SELECT COUNT(*) FROM audit_events …",      ms: "247ms",  rows: "1",      status: "ok" },
  { ts: "11:02:11", q: "SELECT * FROM members LIMIT 100",          ms: "8ms",    rows: "100",    status: "ok" },
  { ts: "10:58:44", q: "SELECT … FROM sessions WHERE expires…",    ms: "22ms",   rows: "8,412",  status: "ok" },
  { ts: "10:42:18", q: "VACUUM ANALYZE key_verifications",         ms: "—",      rows: "—",      status: "cancel" },
];

function QueryHistory() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Query history</h4>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">all →</a>
      </div>
      <div className="max-h-[260px] overflow-y-auto">
        {HISTORY.map((r, i) => {
          const dot =
            r.status === "ok" ? "bg-green" :
            r.status === "fail" ? "bg-red" :
            r.status === "running" ? "bg-cyan" : "bg-fg-dim";
          return (
            <div key={i} className="grid grid-cols-[1fr_auto] items-center gap-2 border-b border-line px-3 py-1.5 last:border-b-0 hover:bg-surface-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`size-1 shrink-0 rounded-full ${dot}`} />
                  <span className="truncate font-mono text-[11px] text-fg">{r.q}</span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
                  <span>{r.ts}</span>
                  <span>·</span>
                  <span className={r.status === "fail" ? "text-red" : r.status === "cancel" ? "text-amber" : ""}>
                    {r.ms}
                  </span>
                  <span>·</span>
                  <span>{r.rows} rows</span>
                </div>
              </div>
              <button className="text-[10px] text-fg-dim hover:text-fg">↺</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PerformancePanel() {
  const plan = [
    { node: "Limit", cost: "8,142", rows: "20", time: "142ms", indent: 0 },
    { node: "Sort  · verifications DESC", cost: "8,142", rows: "20", time: "138ms", indent: 1 },
    { node: "HashAggregate · GROUP BY i.name", cost: "7,981", rows: "412", time: "112ms", indent: 2 },
    { node: "Hash Join · (k.id = kv.key_id)", cost: "6,224", rows: "1.42M", time: "98ms", indent: 3 },
    { node: "Hash Join · (i.id = k.identity_id)", cost: "1,418", rows: "1.42M", time: "82ms", indent: 4 },
    { node: "Index Scan · ix_key_verif_created_at", cost: "412", rows: "8.4M", time: "56ms", indent: 5, hot: true },
    { node: "Seq Scan · keys", cost: "184", rows: "1.42M", time: "12ms", indent: 5 },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div>
          <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Performance</h4>
          <div className="mt-0.5 text-[10px] text-fg-dim">EXPLAIN ANALYZE · current query</div>
        </div>
        <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[9px] text-green">142ms</span>
      </div>
      <div className="px-3 py-3">
        {plan.map((n, i) => (
          <div key={i} className="grid grid-cols-[1fr_60px] items-start gap-2 border-b border-line py-1.5 last:border-b-0">
            <div className="min-w-0" style={{ paddingLeft: `${n.indent * 8}px` }}>
              <div className={`flex items-center gap-1.5 font-mono text-[11px] ${n.hot ? "text-amber" : "text-fg"}`}>
                <span className="text-fg-dim">└</span>
                <span className="truncate">{n.node}</span>
              </div>
              <div className="mt-0.5 ml-3 font-mono text-[10px] text-fg-dim">
                cost={n.cost} · rows={n.rows}
              </div>
            </div>
            <span className={`mono-num text-right font-mono text-[10px] ${n.hot ? "text-amber" : "text-fg-muted"}`}>{n.time}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-4 py-2 font-mono text-[10px] text-fg-muted">
        <span>buffers <span className="text-fg">12,418</span> hit · <span className="text-fg">412</span> read · <span className="text-fg">0</span> dirtied</span>
      </div>
    </div>
  );
}

function SlowQueryCallout() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.04] px-4 py-3.5">
      <div className="mb-1.5 flex items-center gap-2">
        <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-amber">
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767ZM8 5c.535 0 .954.462.9.995l-.35 3.507a.553.553 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5Zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
        </svg>
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-amber">slow query insight</span>
      </div>
      <div className="text-[12px] text-fg">
        This query scanned <strong className="font-mono text-amber mono-num">8.4M</strong> rows to return 12.
      </div>
      <div className="mt-1 text-[11px] text-fg-muted">
        Consider a partial index on <code className="font-mono text-[10px] text-fg">key_verifications(identity_id, created_at) WHERE result != 'valid'</code> — would drop scan to ~412k rows.
      </div>
      <div className="mt-2.5 flex items-center gap-1.5">
        <button className="rounded border border-amber/30 bg-amber/[0.06] px-2 py-1 font-mono text-[10px] text-amber hover:bg-amber/15">show DDL</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">dismiss</button>
      </div>
    </div>
  );
}

function Snippets() {
  const snips: Array<{ name: string; sub: string }> = [
    { name: "fn ratelimit_window", sub: "function · 4 args · returns int" },
    { name: "fn last_seen", sub: "function · returns timestamptz" },
    { name: "WHERE active session", sub: "expires_at > now() AND revoked_at IS NULL" },
    { name: "WHERE last 24h", sub: "created_at > now() - interval '24 hours'" },
    { name: "WHERE failing keys", sub: "result IN ('expired','disabled','ratelimit')" },
    { name: "JOIN identity full", sub: "keys → identities (workspace_id check)" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Snippets</h4>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">+ add</a>
      </div>
      <div className="px-2 py-1.5">
        {snips.map((s) => (
          <a key={s.name} href="#" className="flex flex-col rounded px-2 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg">{s.name}</span>
            <span className="text-[10px] text-fg-dim">{s.sub}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   RECENT CONNECTIONS
   ========================================================================= */

function RecentConnections() {
  const rows = [
    { user: "readonly_chronark", role: "viewer", from: "dashboard.unkey.com", ip: "147.182.231.4", at: "now",        dur: "active",  q: 14, ok: true },
    { user: "readonly_chronark", role: "viewer", from: "dashboard.unkey.com", ip: "147.182.231.4", at: "8m ago",     dur: "12m",     q: 42, ok: true },
    { user: "rw_chronark",       role: "admin",  from: "psql · localhost",     ip: "—",              at: "1h ago",     dur: "44m",     q: 18, ok: true },
    { user: "rw_chronark",       role: "admin",  from: "supabase-cli",         ip: "—",              at: "yesterday",  dur: "2m",      q: 4,  ok: true },
    { user: "readonly_perkinsjr",role: "viewer", from: "dashboard.unkey.com", ip: "203.0.113.42",  at: "yesterday",  dur: "8m",      q: 12, ok: true },
    { user: "metrics_exporter",  role: "metrics",from: "internal-cron",         ip: "10.0.0.4",      at: "yesterday",  dur: "1m",      q: 1,  ok: true },
    { user: "rw_ogzhanolguncu",  role: "admin",  from: "github.com/actions",    ip: "—",              at: "2d",         dur: "fail",    q: 0,  ok: false },
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent connections</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Workspace-wide · last 7 days · audit-logged</div>
        </div>
        <Link to="/app/audit" className="text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="grid grid-cols-[180px_80px_180px_140px_90px_70px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>user</span>
        <span>role</span>
        <span>source</span>
        <span>ip</span>
        <span className="text-right">at</span>
        <span className="text-right">duration</span>
        <span className="text-right">queries</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[180px_80px_180px_140px_90px_70px_60px] items-center gap-3 border-b border-line px-5 py-2 font-mono text-[11px] last:border-b-0 hover:bg-surface-2">
          <span className="flex items-center gap-2 truncate">
            <span className={`size-1.5 rounded-full ${r.ok ? "bg-green/70" : "bg-red"}`} />
            <span className="text-fg">{r.user}</span>
          </span>
          <span className={`rounded border px-1.5 py-px text-[10px] uppercase tracking-wider ${
            r.role === "admin" ? "border-amber/30 bg-amber/[0.04] text-amber w-fit" :
            r.role === "metrics" ? "border-cyan/30 bg-cyan/[0.04] text-cyan w-fit" :
            "border-line-strong bg-surface text-fg-muted w-fit"
          }`}>{r.role}</span>
          <span className="truncate text-fg-muted">{r.from}</span>
          <span className="truncate text-fg-dim">{r.ip}</span>
          <span className="mono-num text-right text-fg-dim">{r.at}</span>
          <span className={`mono-num text-right ${r.dur === "fail" ? "text-red" : r.dur === "active" ? "text-green" : "text-fg-muted"}`}>{r.dur}</span>
          <span className="mono-num text-right text-fg">{r.q}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FOOTER STATUS BAR
   ========================================================================= */

function FooterStatus() {
  return (
    <section className="mt-4 mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-fg">postgres-15.6</span>
        </span>
        <span className="text-fg-dim">·</span>
        <span>encoding <span className="text-fg">UTF-8</span></span>
        <span className="text-fg-dim">·</span>
        <span>tz <span className="text-fg">UTC</span></span>
        <span className="text-fg-dim">·</span>
        <span>collation <span className="text-fg">en_US.UTF-8</span></span>
        <span className="text-fg-dim">·</span>
        <span>max-rows-cap <span className="text-fg mono-num">10,000</span></span>
        <span className="text-fg-dim">·</span>
        <span>statement-timeout <span className="text-fg mono-num">30s</span></span>
        <span className="text-fg-dim">·</span>
        <span>session <code className="rounded border border-line bg-surface-2 px-1 py-px text-[10px] text-fg">sess_8nR2Tq_412</code></span>
        <span className="ml-auto text-fg-dim">workspace · chronark</span>
      </div>
    </section>
  );
}
