import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/sql")({
  component: SqlPage,
});

function SqlPage() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Hero />
      <Workspace />
      <PerformanceSection />
      <HistorySection />
      <ConnectionsSection />
      <FooterStatus />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <Link to="/v2">Workspace</Link>
            <span>/</span>
            <Link to="/v2/databases">Databases</Link>
            <span>/</span>
            <span className="text-fg">SQL</span>
          </div>
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">SQL editor</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Query{" "}
            <Link to="/v2/databases" className="border-b border-fg-dim pb-px text-fg">
              prod-postgres-iad
            </Link>{" "}
            as <span className="font-mono text-fg">readonly_chronark</span>. Connected and quiet.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Share
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            History
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New tab
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO · single insight + 2 supporting stats
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Last query</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">postgres-15.6 · readonly</span>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <div className="flex flex-col justify-between gap-8 bg-surface p-7 md:col-span-2">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span className="size-1.5 rounded-full bg-amber ring-3 ring-amber/20" />
            Slow query insight
          </div>
          <div>
            <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter">
              8.4M <span className="text-[16px] font-normal text-fg-muted">rows scanned to return 12</span>
            </div>
            <div className="mt-3 max-w-xl text-[14px] leading-relaxed text-fg-muted">
              A partial index on{" "}
              <code className="font-mono text-[12px] text-fg">key_verifications(identity_id, created_at) WHERE result != 'valid'</code>{" "}
              would drop the scan to ~412k rows.
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 font-mono text-[11px] text-amber hover:bg-amber/15">
              Show DDL
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
              Dismiss
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-px bg-line">
          <div className="flex flex-col justify-between gap-6 bg-surface p-7">
            <div className="text-[11px] uppercase tracking-[0.14em] text-fg-dim">Run time</div>
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
              142 <span className="text-[14px] font-normal text-fg-muted">ms</span>
            </div>
            <div className="text-[12px] text-green">12 rows · plan cost 8,142</div>
          </div>
          <div className="flex flex-col justify-between gap-6 bg-surface p-7">
            <div className="text-[11px] uppercase tracking-[0.14em] text-fg-dim">Connection</div>
            <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
              14 <span className="text-[14px] font-normal text-fg-muted">ms latency</span>
            </div>
            <div className="text-[12px] text-fg-muted">SSL verified · session sess_8nR2Tq</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   WORKSPACE · schema + editor + results
   ========================================================================= */

function Workspace() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Editor</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">top consumers · 24h</h2>
          <p className="mt-1 text-[14px] text-fg-muted">3 tabs · 1 unsaved · ⌘↵ to run</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.06] px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">
            Run query
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px]">⌘↵</span>
          </button>
          <button className="inline-flex items-center gap-2 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-1.5 font-mono text-[11px] text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
            read-only
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <SchemaSidebar />
        <div className="flex min-w-0 flex-col gap-6">
          <Editor />
          <Results />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCHEMA SIDEBAR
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
  { name: "Top consumers · 24h", sub: "key_verifications · group by identity" },
  { name: "Stale keys", sub: "no verifications in 30d", tone: "amber" },
  { name: "Failed by region", sub: "result != valid · last 1h" },
  { name: "Members idle 30d", sub: "join sessions on user_id" },
  { name: "Hot identifiers", sub: "remaining = 0 · last 5m", tone: "red" },
];

function SchemaSidebar() {
  return (
    <aside className="flex flex-col gap-6">
      <div className="rounded-2xl border border-line bg-surface">
        <div className="border-b border-line p-4">
          <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 1 1-1.06 1.06ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg>
            <input placeholder="search tables, columns" className="flex-1 bg-transparent font-mono text-[11px] text-fg outline-none placeholder:text-fg-dim" />
            <kbd className="rounded border border-line-strong px-1 py-px font-mono text-[10px] text-fg-dim">⌘K</kbd>
          </div>
        </div>
        <div className="flex flex-col gap-1 px-3 py-4">
          <div className="flex items-baseline justify-between px-2 pb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span>Schema · public</span>
            <span className="mono-num">{TABLES.length}</span>
          </div>
          {TABLES.map((t) => <SchemaTable key={t.name} t={t} />)}
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-baseline justify-between border-b border-line px-5 py-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Saved</span>
          <span className="font-mono text-[11px] text-fg-dim mono-num">{SAVED.length}</span>
        </div>
        <div className="flex flex-col">
          {SAVED.map((s, i) => (
            <a
              key={s.name}
              href="#"
              className={`flex flex-col gap-0.5 px-5 py-3 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <span className={`text-[13px] ${s.tone === "red" ? "text-red" : s.tone === "amber" ? "text-amber" : "text-fg"}`}>{s.name}</span>
              <span className="font-mono text-[11px] text-fg-dim">{s.sub}</span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}

function SchemaTable({ t }: { t: Tbl }) {
  return (
    <div>
      <button className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-surface-2">
        <span className="font-mono text-[10px] text-fg-dim">{t.open ? "▾" : "▸"}</span>
        <span className="font-mono text-[12px] text-fg">{t.name}</span>
        <span className="ml-auto mono-num font-mono text-[10px] text-fg-dim">{t.rows}</span>
      </button>
      {t.open && (
        <div className="mb-1 ml-3 border-l border-line pl-2">
          {t.cols.map((c) => (
            <div key={c.name} className="flex items-center gap-2 py-0.5 pl-2 pr-1">
              <span className="w-3 text-center font-mono text-[9px]">
                {c.flag === "pk"  && <span className="text-amber">PK</span>}
                {c.flag === "fk"  && <span className="text-cyan">FK</span>}
                {c.flag === "idx" && <span className="text-fg-muted">IX</span>}
                {!c.flag && <span className="text-fg-dim">·</span>}
              </span>
              <span className="font-mono text-[11px] text-fg-muted">{c.name}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{c.type}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   EDITOR
   ========================================================================= */

const TABS = [
  { name: "top consumers · 24h", active: true, dirty: true },
  { name: "stale keys", active: false, dirty: false },
  { name: "untitled · 3", active: false, dirty: true },
];

function Editor() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-1 border-b border-line px-4 py-3">
        {TABS.map((t) => (
          <button
            key={t.name}
            className={`group inline-flex items-center gap-2 rounded-md px-2.5 py-1 font-mono text-[11px] ${
              t.active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            <span>{t.name}</span>
            {t.dirty && <span className="size-1 rounded-full bg-amber" title="unsaved" />}
            <span className="text-fg-dim hover:text-fg">×</span>
          </button>
        ))}
        <button className="ml-1 rounded border border-dashed border-line-strong px-1.5 py-0.5 font-mono text-[11px] text-fg-muted hover:text-fg">
          +
        </button>
        <span className="ml-auto font-mono text-[11px] text-fg-dim">cursor 11:9 · 412 chars</span>
      </div>

      <div className="px-7 py-6 font-mono text-[12px] leading-[1.7]">
        <div className="grid grid-cols-[28px_1fr] gap-4">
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
            <div className="text-fg-dim">{"-- 12 rows · 142ms · ix_key_verif_created_at"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const K = ({ children }: { children: React.ReactNode }) => <span className="text-purple">{children}</span>;
const S = ({ children }: { children: React.ReactNode }) => <span className="text-green">{children}</span>;
const N = ({ children }: { children: React.ReactNode }) => <span className="text-amber">{children}</span>;
const Fn = ({ children }: { children: React.ReactNode }) => <span className="text-cyan">{children}</span>;

/* =========================================================================
   RESULTS
   ========================================================================= */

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
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-7 py-4">
        <div>
          <div className="text-[15px] font-medium tracking-tight">
            <span className="text-green">12 rows</span> in{" "}
            <span className="mono-num">142ms</span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-fg-dim">
            scanned <span className="mono-num text-fg-muted">8,418,294</span> rows · index{" "}
            <code className="text-fg-muted">ix_key_verif_created_at</code>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {(["Table", "JSON", "Chart", "Plan", "Logs"] as const).map((l, i) => (
            <button
              key={l}
              className={`rounded px-2.5 py-1 font-mono text-[11px] ${
                i === 0 ? "bg-surface-2 text-fg border border-line-strong" : "text-fg-muted hover:text-fg"
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="px-7 py-3 text-left font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Identity</th>
              <th className="px-3 py-3 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Verifications</th>
              <th className="px-3 py-3 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Avg latency</th>
              <th className="px-7 py-3 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">Ratelimited</th>
            </tr>
          </thead>
          <tbody>
            {RESULTS.map(([identity, verifs, lat, rl], i) => {
              const rlTone = rl >= 100 ? "text-red" : rl >= 30 ? "text-amber" : "text-fg-muted";
              return (
                <tr key={i} className="border-t border-line hover:bg-surface-2">
                  <td className="px-7 py-3 text-[14px] text-fg">{identity}</td>
                  <td className="mono-num px-3 py-3 text-right font-mono text-[13px] text-fg">{verifs.toLocaleString()}</td>
                  <td className={`mono-num px-3 py-3 text-right font-mono text-[13px] ${lat >= 14 ? "text-amber" : "text-fg-muted"}`}>{lat} ms</td>
                  <td className={`mono-num px-7 py-3 text-right font-mono text-[13px] ${rlTone}`}>{rl.toLocaleString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-7 py-3 font-mono text-[11px] text-fg-muted">
        <span className="text-fg-dim">page 1 of 1 · cap 10,000</span>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">Export CSV</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">Export JSON</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 hover:text-fg">Copy</button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PERFORMANCE
   ========================================================================= */

function PerformanceSection() {
  const plan = [
    { node: "Limit", cost: "8,142", rows: "20", time: "142ms", indent: 0 },
    { node: "Sort · verifications DESC", cost: "8,142", rows: "20", time: "138ms", indent: 1 },
    { node: "HashAggregate · GROUP BY i.name", cost: "7,981", rows: "412", time: "112ms", indent: 2 },
    { node: "Hash Join · (k.id = kv.key_id)", cost: "6,224", rows: "1.42M", time: "98ms", indent: 3 },
    { node: "Hash Join · (i.id = k.identity_id)", cost: "1,418", rows: "1.42M", time: "82ms", indent: 4 },
    { node: "Index Scan · ix_key_verif_created_at", cost: "412", rows: "8.4M", time: "56ms", indent: 5, hot: true },
    { node: "Seq Scan · keys", cost: "184", rows: "1.42M", time: "12ms", indent: 5 },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Performance</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Query plan</h2>
          <p className="mt-1 text-[14px] text-fg-muted">EXPLAIN ANALYZE · buffers 12,418 hit · 412 read · 0 dirtied</p>
        </div>
        <span className="rounded-md border border-green/30 bg-green/[0.05] px-2.5 py-1 font-mono text-[11px] text-green">
          142ms total
        </span>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {plan.map((n, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_auto] items-center gap-6 px-7 py-3.5 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <div className="min-w-0" style={{ paddingLeft: `${n.indent * 14}px` }}>
              <div className={`flex items-center gap-2 font-mono text-[13px] ${n.hot ? "text-amber" : "text-fg"}`}>
                <span className="text-fg-dim">└</span>
                <span className="truncate">{n.node}</span>
              </div>
              <div className="mt-1 ml-4 font-mono text-[11px] text-fg-dim">
                cost {n.cost} · rows {n.rows}
              </div>
            </div>
            <span className={`mono-num font-mono text-[13px] ${n.hot ? "text-amber" : "text-fg-muted"}`}>{n.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   HISTORY + SNIPPETS
   ========================================================================= */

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

const SNIPPETS: Array<{ name: string; sub: string }> = [
  { name: "fn ratelimit_window", sub: "function · 4 args · returns int" },
  { name: "fn last_seen", sub: "function · returns timestamptz" },
  { name: "WHERE active session", sub: "expires_at > now() AND revoked_at IS NULL" },
  { name: "WHERE last 24h", sub: "created_at > now() - interval '24 hours'" },
  { name: "WHERE failing keys", sub: "result IN ('expired','disabled','ratelimit')" },
  { name: "JOIN identity full", sub: "keys → identities (workspace_id check)" },
];

function HistorySection() {
  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">History</div>
            <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Recent queries</h2>
            <p className="mt-1 text-[14px] text-fg-muted">Last hour · 1 failed, 1 cancelled</p>
          </div>
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">View all</a>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {HISTORY.map((r, i) => {
            const dot =
              r.status === "ok" ? "bg-green" :
              r.status === "fail" ? "bg-red" :
              r.status === "running" ? "bg-cyan" : "bg-fg-dim";
            const tone =
              r.status === "fail" ? "text-red" :
              r.status === "cancel" ? "text-amber" : "text-fg-muted";
            return (
              <div
                key={i}
                className={`flex items-center gap-5 px-7 py-3.5 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
              >
                <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
                <span className="w-[72px] shrink-0 font-mono text-[11px] text-fg-dim">{r.ts}</span>
                <span className="flex-1 truncate font-mono text-[12px] text-fg">{r.q}</span>
                <span className={`mono-num w-[72px] shrink-0 text-right font-mono text-[12px] ${tone}`}>{r.ms}</span>
                <span className="mono-num w-[60px] shrink-0 text-right font-mono text-[12px] text-fg-muted">{r.rows}</span>
                <button className="text-fg-dim hover:text-fg">↺</button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Snippets</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Reusable</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Drop into the editor</p>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line bg-surface">
          {SNIPPETS.map((s, i) => (
            <a
              key={s.name}
              href="#"
              className={`flex flex-col gap-1 px-5 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <span className="font-mono text-[12px] text-fg">{s.name}</span>
              <span className="font-mono text-[11px] text-fg-dim">{s.sub}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CONNECTIONS
   ========================================================================= */

function ConnectionsSection() {
  const rows = [
    { user: "readonly_chronark", role: "viewer", from: "dashboard.unkey.com", at: "now",        dur: "active",  q: 14, ok: true },
    { user: "readonly_chronark", role: "viewer", from: "dashboard.unkey.com", at: "8m ago",     dur: "12m",     q: 42, ok: true },
    { user: "rw_chronark",       role: "admin",  from: "psql · localhost",     at: "1h ago",     dur: "44m",     q: 18, ok: true },
    { user: "rw_chronark",       role: "admin",  from: "supabase-cli",         at: "yesterday",  dur: "2m",      q: 4,  ok: true },
    { user: "readonly_perkinsjr",role: "viewer", from: "dashboard.unkey.com", at: "yesterday",  dur: "8m",      q: 12, ok: true },
    { user: "metrics_exporter",  role: "metrics",from: "internal-cron",         at: "yesterday",  dur: "1m",      q: 1,  ok: true },
    { user: "rw_ogzhanolguncu",  role: "admin",  from: "github.com/actions",    at: "2d",         dur: "fail",    q: 0,  ok: false },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Access</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Recent connections</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Workspace-wide · last 7 days · audit-logged</p>
        </div>
        <Link to="/v2/audit" className="text-[13px] text-fg-muted hover:text-fg">Audit log</Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {rows.map((r, i) => (
          <div
            key={i}
            className={`flex items-center gap-6 px-7 py-4 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className={`size-1.5 shrink-0 rounded-full ${r.ok ? "bg-green/70" : "bg-red"}`} />
            <span className="w-[180px] shrink-0 truncate font-mono text-[13px] text-fg">{r.user}</span>
            <span
              className={`shrink-0 rounded border px-2 py-px font-mono text-[10px] uppercase tracking-[0.14em] ${
                r.role === "admin" ? "border-amber/30 bg-amber/[0.04] text-amber" :
                r.role === "metrics" ? "border-cyan/30 bg-cyan/[0.04] text-cyan" :
                "border-line-strong bg-surface text-fg-muted"
              }`}
            >
              {r.role}
            </span>
            <span className="hidden flex-1 truncate font-mono text-[12px] text-fg-muted md:inline">{r.from}</span>
            <span className="mono-num w-[90px] shrink-0 text-right font-mono text-[12px] text-fg-dim">{r.at}</span>
            <span
              className={`mono-num w-[70px] shrink-0 text-right font-mono text-[12px] ${
                r.dur === "fail" ? "text-red" : r.dur === "active" ? "text-green" : "text-fg-muted"
              }`}
            >
              {r.dur}
            </span>
            <span className="mono-num w-[50px] shrink-0 text-right font-mono text-[13px] text-fg">{r.q}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function FooterStatus() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-7 py-4">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green" />
          <span className="text-fg">postgres-15.6</span>
        </span>
        <span>UTF-8</span>
        <span>UTC</span>
        <span>en_US.UTF-8</span>
        <span>cap <span className="text-fg mono-num">10,000</span></span>
        <span>timeout <span className="text-fg mono-num">30s</span></span>
        <span className="ml-auto text-fg-dim">workspace · chronark</span>
      </div>
    </section>
  );
}
