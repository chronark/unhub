import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/playground")({
  component: Playground,
});

function Playground() {
  return (
    <>
      <Header />
      <Toolbar />
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-[240px_1fr_280px]">
        <CollectionsSidebar />
        <CenterPane />
        <ContextPane />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-3 flex items-end justify-between">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Playground</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Playground</h1>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">beta</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
          API explorer · 24 endpoints · 3 environments · last response <span className="text-green">200</span> in <span className="text-fg">12ms</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Import (OpenAPI / cURL)</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤴ Export collection</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">+ New request</button>
      </div>
    </section>
  );
}

/* =========================================================================
   TOOLBAR
   ========================================================================= */

function Toolbar() {
  return (
    <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2">
      <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px]">
        <span className="text-fg-dim">workspace</span>
        <span className="font-mono text-fg">chronark</span>
        <span className="text-fg-dim">▾</span>
      </div>
      <div className="flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.04] px-2.5 py-1 text-[11px]">
        <span className="size-1.5 rounded-full bg-cyan" />
        <span className="text-fg-dim">env</span>
        <span className="font-mono text-cyan">production</span>
        <span className="text-cyan/60">▾</span>
      </div>
      <div className="h-5 w-px bg-line" />
      <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
        <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted"><path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75Z" /></svg>
        Runner
        <span className="font-mono text-[10px] text-fg-dim">7 reqs</span>
      </button>
      <label className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted">
        <span className="relative inline-block h-3 w-6 rounded-full bg-surface-2">
          <span className="absolute left-px top-px h-2.5 w-2.5 rounded-full bg-fg-dim" />
        </span>
        Mock server
      </label>
      <label className="inline-flex items-center gap-2 rounded-md border border-amber/40 bg-amber/[0.04] px-2.5 py-1 text-[11px] text-amber">
        <span className="relative inline-block h-3 w-6 rounded-full bg-amber/30">
          <span className="absolute right-px top-px h-2.5 w-2.5 rounded-full bg-amber" />
        </span>
        Test mode
      </label>
      <div className="ml-auto flex items-center gap-3 font-mono text-[10px] text-fg-dim">
        <span>⌘K commands</span>
        <span>·</span>
        <span>⌘↩ send</span>
        <span>·</span>
        <span>⌘S save</span>
        <span>·</span>
        <span className="text-fg-muted">theme: dark</span>
      </div>
    </div>
  );
}

/* =========================================================================
   LEFT — COLLECTIONS SIDEBAR
   ========================================================================= */

const PROD_KEYS: Array<[string, string]> = [
  ["POST", "verify"],
  ["POST", "create"],
  ["GET", "get"],
  ["PUT", "update"],
  ["DELETE", "delete"],
  ["GET", "list"],
  ["POST", "rotate"],
];
const PROD_IDENTITIES: Array<[string, string]> = [
  ["POST", "create"],
  ["GET", "get"],
  ["GET", "list"],
  ["PUT", "update"],
  ["DELETE", "delete"],
  ["POST", "link-key"],
];
const PROD_RATELIMIT: Array<[string, string]> = [
  ["POST", "limit"],
  ["POST", "reset"],
];
const PROD_APIS: Array<[string, string]> = [
  ["GET", "list"],
  ["GET", "get"],
  ["POST", "create"],
  ["DELETE", "delete"],
];
const PROD_WORKSPACE: Array<[string, string]> = [["GET", "get"]];

const SAVED: Array<{ name: string; method: string; tag?: string }> = [
  { name: "Verify a Fireworks key", method: "POST" },
  { name: "List recent identities", method: "GET" },
  { name: "Test ratelimit overflow", method: "POST", tag: "test" },
  { name: "Rotate worker token", method: "POST" },
  { name: "Bulk revoke (stale)", method: "POST", tag: "bulk" },
];

const HISTORY: Array<{ ts: string; method: string; path: string; code: number }> = [
  { ts: "10:42:18", method: "POST", path: "/v1/keys.verify", code: 200 },
  { ts: "10:41:54", method: "POST", path: "/v1/keys.verify", code: 401 },
  { ts: "10:41:22", method: "POST", path: "/v1/ratelimit.limit", code: 200 },
  { ts: "10:39:01", method: "GET", path: "/v1/identities.list", code: 200 },
  { ts: "10:37:48", method: "POST", path: "/v1/keys.create", code: 200 },
  { ts: "10:36:11", method: "POST", path: "/v1/keys.verify", code: 429 },
  { ts: "10:34:22", method: "GET", path: "/v1/apis.get", code: 200 },
  { ts: "10:31:08", method: "PUT", path: "/v1/keys.update", code: 200 },
  { ts: "10:28:45", method: "DELETE", path: "/v1/keys.delete", code: 204 },
  { ts: "10:24:12", method: "POST", path: "/v1/keys.verify", code: 500 },
];

function CollectionsSidebar() {
  return (
    <aside className="flex h-fit flex-col rounded-xl border border-line bg-surface">
      {/* search */}
      <div className="border-b border-line px-3 py-2.5">
        <div className="flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[11px] text-fg-muted">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <input placeholder="filter requests…" className="flex-1 bg-transparent placeholder-fg-dim outline-none" />
          <kbd className="rounded border border-line-strong px-1 font-mono text-[9px] text-fg-dim">/</kbd>
        </div>
        <button className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md border border-dashed border-line-strong px-2 py-1 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          <span className="text-cyan">+</span> New request
        </button>
      </div>

      {/* PRODUCTION */}
      <div className="px-2 py-1.5">
        <FolderRow open dot="green" name="Production" sub="production-api" count={20} />
        <SubFolder name="Keys" count={7} open>
          {PROD_KEYS.map(([m, n], i) => (
            <RequestItem key={n} method={m} name={n} active={n === "verify"} unsaved={n === "verify"} sub={`/v1/keys.${n}`} />
          ))}
        </SubFolder>
        <SubFolder name="Identities" count={6}>
          {PROD_IDENTITIES.map(([m, n]) => (
            <RequestItem key={n} method={m} name={n} sub={`/v1/identities.${n}`} />
          ))}
        </SubFolder>
        <SubFolder name="Ratelimit" count={2}>
          {PROD_RATELIMIT.map(([m, n]) => (
            <RequestItem key={n} method={m} name={n} sub={`/v1/ratelimit.${n}`} />
          ))}
        </SubFolder>
        <SubFolder name="APIs" count={4}>
          {PROD_APIS.map(([m, n]) => (
            <RequestItem key={n} method={m} name={n} sub={`/v1/apis.${n}`} />
          ))}
        </SubFolder>
        <SubFolder name="Workspace" count={1}>
          {PROD_WORKSPACE.map(([m, n]) => (
            <RequestItem key={n} method={m} name={n} sub={`/v1/workspace.${n}`} />
          ))}
        </SubFolder>
      </div>

      {/* STAGING */}
      <div className="border-t border-line px-2 py-1.5">
        <FolderRow dot="amber" name="Staging" sub="staging-api" count={18} />
      </div>

      {/* SAVED */}
      <div className="border-t border-line px-2 py-1.5">
        <FolderRow open name="Saved" count={SAVED.length} icon="star" />
        <div className="ml-2 border-l border-line pl-1.5">
          {SAVED.map((s) => (
            <button key={s.name} className="group flex w-full items-center gap-2 rounded px-1.5 py-1 text-[11px] hover:bg-surface-2">
              <MethodBadge method={s.method} />
              <span className="truncate text-fg-muted group-hover:text-fg">{s.name}</span>
              {s.tag && <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1 font-mono text-[9px] text-fg-dim">{s.tag}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* HISTORY */}
      <div className="border-t border-line px-2 py-1.5">
        <FolderRow open name="History" count={HISTORY.length} icon="clock" />
        <div className="ml-2 border-l border-line pl-1.5">
          {HISTORY.map((h, i) => {
            const codeCls =
              h.code >= 500 ? "text-red" :
              h.code >= 400 ? "text-amber" :
              "text-green";
            return (
              <button key={i} className="group flex w-full items-center gap-2 rounded px-1.5 py-1 text-left">
                <MethodBadge method={h.method} />
                <span className="truncate font-mono text-[10.5px] text-fg-muted group-hover:text-fg">{h.path}</span>
                <span className={`ml-auto mono-num text-[10px] ${codeCls}`}>{h.code}</span>
                <span className="mono-num text-[9px] text-fg-dim">{h.ts.slice(0, 5)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* footer */}
      <div className="border-t border-line bg-surface-2 px-3 py-2 text-[10px] text-fg-dim">
        <span>local · synced 12s ago</span>
      </div>
    </aside>
  );
}

function FolderRow({ open, name, sub, count, dot, icon }: { open?: boolean; name: string; sub?: string; count?: number; dot?: "green" | "amber" | "red"; icon?: "star" | "clock" }) {
  return (
    <div className="flex items-center gap-1.5 rounded px-1 py-1 text-[11px] hover:bg-surface-2">
      <span className={`text-fg-dim ${open ? "rotate-90" : ""} transition-transform`}>▸</span>
      {dot && <span className={`size-1.5 rounded-full bg-${dot}`} />}
      {icon === "star" && <span className="text-amber">★</span>}
      {icon === "clock" && <span className="text-fg-dim">⌚</span>}
      <span className="font-medium text-fg">{name}</span>
      {sub && <span className="truncate font-mono text-[10px] text-fg-dim">· {sub}</span>}
      {count !== undefined && <span className="ml-auto font-mono text-[10px] text-fg-dim">{count}</span>}
    </div>
  );
}

function SubFolder({ name, count, open, children }: { name: string; count: number; open?: boolean; children: React.ReactNode }) {
  return (
    <div className="ml-3 border-l border-line">
      <div className="flex items-center gap-1.5 px-2 py-1 text-[11px] hover:bg-surface-2">
        <span className={`text-fg-dim ${open ? "rotate-90" : ""} transition-transform`}>▸</span>
        <span className="text-fg-muted">{name}</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">{count}</span>
      </div>
      {open && <div className="mb-1.5 ml-2 border-l border-line/70 pl-1">{children}</div>}
    </div>
  );
}

function RequestItem({ method, name, active, unsaved, sub }: { method: string; name: string; active?: boolean; unsaved?: boolean; sub?: string }) {
  return (
    <div className={`group flex items-center gap-2 rounded px-1.5 py-1 text-[11px] ${active ? "bg-cyan/[0.07] ring-1 ring-cyan/30" : "hover:bg-surface-2"}`}>
      <MethodBadge method={method} />
      <span className={`truncate ${active ? "text-cyan" : "text-fg group-hover:text-fg"}`}>{name}</span>
      {unsaved && <span className="ml-auto size-1.5 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" title="unsaved" />}
    </div>
  );
}

function MethodBadge({ method }: { method: string }) {
  const tone =
    method === "GET" ? "text-green" :
    method === "POST" ? "text-cyan" :
    method === "PUT" ? "text-amber" :
    method === "PATCH" ? "text-purple" :
    method === "DELETE" ? "text-red" :
    "text-fg-muted";
  return (
    <span className={`mono-num inline-block w-[44px] shrink-0 text-[9px] font-semibold uppercase tracking-wider ${tone}`}>{method}</span>
  );
}

/* =========================================================================
   CENTER — REQUEST BUILDER + RESPONSE
   ========================================================================= */

function CenterPane() {
  return (
    <div className="flex flex-col gap-3 min-w-0">
      <Tabs />
      <RequestBuilder />
      <ResponsePanel />
      <Timeline />
    </div>
  );
}

function Tabs() {
  const tabs = [
    { name: "verify", method: "POST", active: true, unsaved: true },
    { name: "create-key", method: "POST", active: false },
    { name: "ratelimit-overflow", method: "POST", active: false, tag: "test" },
  ];
  return (
    <div className="flex items-center gap-px overflow-hidden rounded-xl border border-line bg-surface">
      {tabs.map((t) => (
        <button key={t.name} className={`group flex items-center gap-2 border-r border-line px-3 py-2 text-[11px] ${t.active ? "bg-surface text-fg" : "bg-surface-2 text-fg-muted hover:text-fg"}`}>
          <MethodBadge method={t.method} />
          <span className="font-mono">{t.name}</span>
          {t.unsaved && <span className="size-1.5 rounded-full bg-red" />}
          {t.tag && <span className="rounded border border-amber/30 bg-amber/[0.05] px-1 font-mono text-[9px] uppercase tracking-wider text-amber">{t.tag}</span>}
          <span className="text-fg-dim hover:text-fg">×</span>
        </button>
      ))}
      <button className="px-2.5 py-2 text-[12px] text-fg-dim hover:text-fg">+</button>
      <div className="ml-auto flex items-center gap-2 px-3 text-[10px] text-fg-dim">
        <span>auto-save</span>
        <span className="size-1.5 rounded-full bg-green" />
      </div>
    </div>
  );
}

function RequestBuilder() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      {/* method+url+send */}
      <div className="flex items-stretch gap-2 border-b border-line p-2.5">
        <div className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface-2 px-2.5">
          <span className="mono-num text-[11px] font-semibold text-cyan">POST</span>
          <span className="text-fg-dim">▾</span>
        </div>
        <div className="flex flex-1 items-center gap-1 rounded-md border border-line-strong bg-surface-2 px-2.5 font-mono text-[12px]">
          <span className="text-fg-dim">https://</span>
          <span className="text-fg">api.unkey.com</span>
          <span className="text-fg-dim">/v1/</span>
          <span className="text-cyan">keys.verify</span>
          <span className="ml-auto rounded border border-line-strong bg-surface px-1 py-px text-[9px] uppercase tracking-wider text-fg-dim">{"{{baseUrl}}"}</span>
        </div>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/[0.07] px-4 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/[0.13]">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M1.93 1.13l13 6.5a.75.75 0 0 1 0 1.34l-13 6.5a.75.75 0 0 1-1.05-.84l1.6-5.51a.5.5 0 0 1 .42-.36L8 8 2.9 7.24a.5.5 0 0 1-.42-.36l-1.6-5.51a.75.75 0 0 1 1.05-.84z" /></svg>
          Send
          <span className="font-mono text-[9px] font-normal text-cyan/60">⌘↩</span>
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 text-[11px] text-fg-muted hover:text-fg" title="Save">⌘S</button>
      </div>

      {/* sub-tabs */}
      <SubTabs />

      {/* headers tab content */}
      <HeadersTab />

      {/* JSON body section */}
      <BodyEditor />
    </div>
  );
}

function SubTabs() {
  const tabs = [
    { name: "Params", count: "0" },
    { name: "Headers", count: "5", active: true },
    { name: "Body", count: "json" },
    { name: "Auth", note: "Bearer" },
    { name: "Tests", count: "3", green: true },
    { name: "Pre-request script" },
  ];
  return (
    <div className="flex items-center gap-1 border-b border-line bg-surface-2 px-2.5">
      {tabs.map((t) => (
        <button key={t.name} className={`relative inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] ${t.active ? "text-fg" : "text-fg-muted hover:text-fg"}`}>
          {t.name}
          {t.count && <span className={`mono-num rounded border border-line-strong bg-surface px-1 text-[9px] ${t.green ? "text-green" : "text-fg-dim"}`}>{t.count}</span>}
          {t.note && <span className="font-mono text-[9px] text-fg-dim">· {t.note}</span>}
          {t.active && <span className="absolute inset-x-2 bottom-0 h-px bg-cyan" />}
        </button>
      ))}
      <span className="ml-auto font-mono text-[10px] text-fg-dim">⌘1-6</span>
    </div>
  );
}

const HEADERS: Array<{ k: string; v: string; desc: string; on: boolean; reveal?: boolean; auto?: boolean }> = [
  { k: "Authorization", v: "Bearer unkey_3e8…f2a", desc: "workspace root key (production)", on: true, reveal: true, auto: true },
  { k: "content-type", v: "application/json", desc: "auto-set from body type", on: true, auto: true },
  { k: "x-trace-id", v: "9c3a1e5d-8b21-4afe-b2c1-71f9d4d2c9c0", desc: "echoed back for trace lookup", on: true, auto: true },
  { k: "x-unkey-region", v: "auto", desc: "let edge pick (override: iad1, lhr1, …)", on: true },
  { k: "user-agent", v: "unkey-playground/0.4 (chronark)", desc: "", on: false },
];

function HeadersTab() {
  return (
    <div className="border-b border-line">
      <div className="grid grid-cols-[28px_180px_1fr_1fr_24px] gap-2 border-b border-line bg-surface px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>key</span>
        <span>value</span>
        <span>description</span>
        <span />
      </div>
      {HEADERS.map((h, i) => (
        <div key={i} className={`grid grid-cols-[28px_180px_1fr_1fr_24px] items-center gap-2 border-b border-line/70 px-3 py-1.5 font-mono text-[11px] last:border-b-0 ${!h.on ? "opacity-50" : ""}`}>
          <input type="checkbox" defaultChecked={h.on} className="size-3 rounded border-line-strong" />
          <span className={`truncate ${h.auto ? "text-cyan" : "text-fg"}`}>{h.k}</span>
          <div className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-fg">{h.v}</span>
            {h.reveal && (
              <button className="shrink-0 text-fg-dim hover:text-fg" title="reveal">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M1.679 7.932c.412-.621 1.242-1.75 2.366-2.717C5.175 4.242 6.527 3.5 8 3.5c1.473 0 2.824.742 3.955 1.715 1.124.967 1.954 2.096 2.366 2.717a.119.119 0 0 1 0 .136c-.412.621-1.242 1.75-2.366 2.717C10.825 11.758 9.473 12.5 8 12.5c-1.473 0-2.824-.742-3.955-1.715C2.92 9.818 2.09 8.69 1.679 8.068a.119.119 0 0 1 0-.136Zm.793-1.715C1.246 7.293.336 8.51 0 9 .337 9.49 1.246 10.707 2.472 11.783 3.665 12.83 5.443 14 8 14c2.557 0 4.335-1.17 5.527-2.217C14.755 10.707 15.665 9.49 16 9c-.336-.49-1.246-1.707-2.473-2.783C12.336 5.17 10.557 4 8 4c-2.557 0-4.336 1.17-5.527 2.217ZM8 6a2 2 0 1 1 0 4 2 2 0 0 1 0-4Z" /></svg>
              </button>
            )}
          </div>
          <span className="truncate text-fg-dim">{h.desc}</span>
          <button className="text-fg-dim hover:text-red">×</button>
        </div>
      ))}
      <button className="block w-full px-3 py-1.5 text-left font-mono text-[10px] text-fg-dim hover:bg-surface-2 hover:text-fg-muted">+ add header</button>
    </div>
  );
}

const BODY_LINES: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "{" }],
  [
    { t: "  " },
    { t: '"key"', cls: "text-purple" },
    { t: ": " },
    { t: '"user_abc123"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "  " },
    { t: '"api_id"', cls: "text-purple" },
    { t: ": " },
    { t: '"api_4xKf2pNm9bQrSw"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "  " },
    { t: '"ratelimit"', cls: "text-purple" },
    { t: ": {" },
  ],
  [
    { t: "    " },
    { t: '"cost"', cls: "text-purple" },
    { t: ": " },
    { t: "1", cls: "text-amber" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"async"', cls: "text-purple" },
    { t: ": " },
    { t: "false", cls: "text-cyan" },
  ],
  [{ t: "  }," }],
  [
    { t: "  " },
    { t: '"context"', cls: "text-purple" },
    { t: ": {" },
  ],
  [
    { t: "    " },
    { t: '"ip"', cls: "text-purple" },
    { t: ": " },
    { t: '"73.42.18.221"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"user_agent"', cls: "text-purple" },
    { t: ": " },
    { t: '"curl/8.7.1"', cls: "text-green" },
  ],
  [{ t: "  }" }],
  [{ t: "}" }],
];

function BodyEditor() {
  return (
    <div>
      <div className="flex items-center gap-2 border-b border-line bg-surface px-3 py-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">body</span>
        <div className="flex gap-px rounded border border-line-strong bg-surface-2 p-px font-mono text-[10px]">
          {["none", "form-data", "x-www-form-url", "raw / json", "binary"].map((s, i) => (
            <span key={s} className={`px-1.5 py-px ${i === 3 ? "rounded bg-fg text-canvas" : "text-fg-muted"}`}>{s}</span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-fg-dim">JSON</span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <button className="hover:text-fg">⌘⇧F format</button>
          <span>·</span>
          <button className="hover:text-fg">copy</button>
          <span>·</span>
          <span className="text-green">valid · 12 keys · 247 bytes</span>
        </span>
      </div>
      <div className="grid grid-cols-[40px_1fr] font-mono text-[12px] leading-[1.55]">
        <div className="border-r border-line bg-surface-2 px-2 py-3 text-right text-[10px] text-fg-dim mono-num">
          {BODY_LINES.map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <div className="overflow-x-auto bg-surface-2/50 px-3 py-3 text-fg-muted">
          {BODY_LINES.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line.map((tok, j) => (
                <span key={j} className={tok.cls}>{tok.t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   RESPONSE PANEL
   ========================================================================= */

const RESPONSE_LINES: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "{" }],
  [
    { t: "  " },
    { t: '"valid"', cls: "text-purple" },
    { t: ": " },
    { t: "true", cls: "text-cyan" },
    { t: "," },
  ],
  [
    { t: "  " },
    { t: '"key_id"', cls: "text-purple" },
    { t: ": " },
    { t: '"k_3xQv9LpZ8nFx72mV"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "  " },
    { t: '"owner_id"', cls: "text-purple" },
    { t: ": " },
    { t: '"user_abc123"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "  " },
    { t: '"identity"', cls: "text-purple" },
    { t: ": {" },
  ],
  [
    { t: "    " },
    { t: '"id"', cls: "text-purple" },
    { t: ": " },
    { t: '"id_fireworks_ai_prod"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"external_id"', cls: "text-purple" },
    { t: ": " },
    { t: '"fireworks-ai"', cls: "text-green" },
  ],
  [{ t: "  }," }],
  [
    { t: "  " },
    { t: '"meta"', cls: "text-purple" },
    { t: ": {" },
  ],
  [
    { t: "    " },
    { t: '"plan"', cls: "text-purple" },
    { t: ": " },
    { t: '"enterprise"', cls: "text-green" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"region"', cls: "text-purple" },
    { t: ": " },
    { t: '"us-east-1"', cls: "text-green" },
  ],
  [{ t: "  }," }],
  [
    { t: "  " },
    { t: '"ratelimit"', cls: "text-purple" },
    { t: ": {" },
  ],
  [
    { t: "    " },
    { t: '"limit"', cls: "text-purple" },
    { t: ": " },
    { t: "5000", cls: "text-amber" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"remaining"', cls: "text-purple" },
    { t: ": " },
    { t: "4783", cls: "text-amber" },
    { t: "," },
  ],
  [
    { t: "    " },
    { t: '"reset"', cls: "text-purple" },
    { t: ": " },
    { t: "1714571520", cls: "text-amber" },
  ],
  [{ t: "  }," }],
  [
    { t: "  " },
    { t: '"expires_at"', cls: "text-purple" },
    { t: ": " },
    { t: "null", cls: "text-fg-dim" },
  ],
  [{ t: "}" }],
];

function ResponsePanel() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      {/* status bar */}
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-3 py-2">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] font-semibold uppercase tracking-wider text-green">
            <span className="size-1.5 rounded-full bg-green" />
            200 OK
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="text-fg-dim">latency</span> <span className="mono-num font-semibold text-fg">12ms</span>
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="text-fg-dim">size</span> <span className="mono-num text-fg">412 B</span>
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="text-fg-dim">region</span> <span className="text-fg">iad1</span>
          </span>
          <span className="font-mono text-[11px] text-fg-muted">
            <span className="text-fg-dim">edge</span> <span className="text-fg">v2.0.132</span>
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[10px] text-fg-dim">
          <button className="rounded px-1.5 py-px hover:bg-surface hover:text-fg">copy</button>
          <span>·</span>
          <button className="rounded px-1.5 py-px hover:bg-surface hover:text-fg">save as example</button>
          <span>·</span>
          <button className="rounded px-1.5 py-px hover:bg-surface hover:text-fg">diff vs last</button>
        </div>
      </div>

      {/* response sub-tabs */}
      <div className="flex items-center gap-1 border-b border-line bg-surface px-2.5">
        {[
          { name: "Body", count: "12", active: true },
          { name: "Headers", count: "8" },
          { name: "Cookies", count: "0" },
          { name: "Tests", count: "3", green: true },
        ].map((t) => (
          <button key={t.name} className={`relative inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] ${t.active ? "text-fg" : "text-fg-muted hover:text-fg"}`}>
            {t.name}
            <span className={`mono-num rounded border border-line-strong bg-surface-2 px-1 text-[9px] ${t.green ? "text-green" : "text-fg-dim"}`}>{t.count}</span>
            {t.active && <span className="absolute inset-x-2 bottom-0 h-px bg-cyan" />}
          </button>
        ))}
        <span className="ml-auto font-mono text-[10px] text-fg-dim">pretty · raw · preview</span>
      </div>

      {/* body */}
      <div className="grid grid-cols-[40px_1fr] font-mono text-[12px] leading-[1.55]">
        <div className="border-r border-line bg-surface-2 px-2 py-3 text-right text-[10px] text-fg-dim mono-num">
          {RESPONSE_LINES.map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <div className="overflow-x-auto bg-surface px-3 py-3 text-fg-muted">
          {RESPONSE_LINES.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line.map((tok, j) => (
                <span key={j} className={tok.cls}>{tok.t}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   TIMELINE (DNS → TCP → TLS → wait → download)
   ========================================================================= */

function Timeline() {
  const phases = [
    { name: "DNS lookup", left: 0, w: 4, ms: "0.4ms", color: "bg-fg-dim" },
    { name: "TCP connect", left: 4, w: 8, ms: "0.9ms", color: "bg-fg-dim" },
    { name: "TLS handshake", left: 12, w: 14, ms: "1.6ms", color: "bg-fg-muted" },
    { name: "Request sent", left: 26, w: 2, ms: "0.2ms", color: "bg-fg-dim" },
    { name: "Waiting (TTFB)", left: 28, w: 56, ms: "6.4ms", color: "bg-cyan/60" },
    { name: "Download", left: 84, w: 16, ms: "1.8ms", color: "bg-fg-muted" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">timeline</span>
        <span className="font-mono text-[11px] text-fg">total <span className="mono-num font-semibold">12.0ms</span></span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">edge: iad1 · h2 · TLSv1.3 · X25519 · h3 advertised</span>
      </div>
      <div className="px-4 py-3">
        {phases.map((p) => (
          <div key={p.name} className="grid grid-cols-[140px_1fr_60px] items-center gap-3 py-1 font-mono text-[10px]">
            <span className="truncate text-fg-muted">{p.name}</span>
            <span className="relative h-2 rounded bg-surface-2">
              <span className={`absolute inset-y-0 rounded ${p.color}`} style={{ left: `${p.left}%`, width: `${p.w}%` }} />
            </span>
            <span className="mono-num text-right text-fg">{p.ms}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   RIGHT — CONTEXT PANE
   ========================================================================= */

function ContextPane() {
  return (
    <aside className="flex flex-col gap-3">
      <EnvironmentCard />
      <RequestSettings />
      <GeneratedCode />
      <ActionsCard />
    </aside>
  );
}

function EnvironmentCard() {
  const envs = ["Production", "Staging", "Local"];
  const vars = [
    { k: "baseUrl", v: "https://api.unkey.com", scope: "global" },
    { k: "rootKey", v: "unkey_3e8…f2a", scope: "production", secret: true },
    { k: "apiId", v: "api_4xKf2pNm9bQrSw", scope: "production" },
    { k: "workspace", v: "ws_chronark_main", scope: "global" },
    { k: "testKey", v: "user_abc123", scope: "production" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">environment</span>
        <button className="font-mono text-[10px] text-fg-dim hover:text-fg">edit →</button>
      </div>
      <div className="px-3 py-2.5">
        <div className="grid grid-cols-3 gap-1 rounded-md border border-line-strong bg-surface-2 p-[3px] text-[10px]">
          {envs.map((e, i) => (
            <button key={e} className={`rounded px-1 py-1 font-mono ${i === 0 ? "bg-cyan/[0.1] text-cyan ring-1 ring-cyan/30" : "text-fg-muted hover:text-fg"}`}>{e}</button>
          ))}
        </div>
        <div className="mt-3">
          <div className="mb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">vars · 5 active</div>
          <div className="space-y-1">
            {vars.map((v) => (
              <div key={v.k} className="flex items-baseline gap-1.5 font-mono text-[10.5px]">
                <span className="truncate text-cyan">{`{{${v.k}}}`}</span>
                <span className="ml-auto truncate text-right text-fg-muted">
                  {v.secret ? <span className="text-fg">••••••</span> : v.v}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RequestSettings() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">settings</div>
      <div className="px-3 py-2.5 text-[11px]">
        <SettingRow k="Timeout" v="30s" />
        <SettingRow k="Retries" v="2 · exponential" />
        <SettingRow k="Follow redirects" v="on (max 5)" />
        <SettingRow k="Verify TLS" v="strict" />
        <SettingRow k="Encoding" v="auto · gzip · br" />
        <SettingRow k="HTTP version" v="h2 prefer h3" />
      </div>
    </div>
  );
}

function SettingRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-t border-line/70 py-1.5 first:border-t-0">
      <span className="text-fg-muted">{k}</span>
      <span className="font-mono text-[10.5px] text-fg">{v}</span>
    </div>
  );
}

const CODE_TABS: Array<{ name: string; lang: string }> = [
  { name: "cURL", lang: "sh" },
  { name: "Node", lang: "ts" },
  { name: "Go", lang: "go" },
  { name: "Python", lang: "py" },
  { name: "Rust", lang: "rs" },
  { name: "TS-SDK", lang: "ts" },
];

const CURL_SNIPPET: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "curl ", cls: "text-cyan" }, { t: "-X POST ", cls: "text-fg-muted" }, { t: "\\" }],
  [{ t: '  https://api.unkey.com/v1/keys.verify', cls: "text-green" }, { t: " \\" }],
  [{ t: "  -H ", cls: "text-fg-muted" }, { t: "'Authorization: Bearer unkey_3e8…f2a'", cls: "text-amber" }, { t: " \\" }],
  [{ t: "  -H ", cls: "text-fg-muted" }, { t: "'content-type: application/json'", cls: "text-amber" }, { t: " \\" }],
  [{ t: "  -d ", cls: "text-fg-muted" }, { t: "'{", cls: "text-amber" }],
  [{ t: '    ', cls: "text-amber" }, { t: '"key"', cls: "text-purple" }, { t: ': ', cls: "text-amber" }, { t: '"user_abc123"', cls: "text-green" }, { t: ',', cls: "text-amber" }],
  [{ t: '    ', cls: "text-amber" }, { t: '"api_id"', cls: "text-purple" }, { t: ': ', cls: "text-amber" }, { t: '"api_4xKf2pNm9bQrSw"', cls: "text-green" }],
  [{ t: "  }'", cls: "text-amber" }],
];

function GeneratedCode() {
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-3 py-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">generated code</span>
        <button className="font-mono text-[10px] text-cyan hover:underline">copy</button>
      </div>
      <div className="flex flex-wrap gap-px border-b border-line bg-surface-2 px-1.5 py-1">
        {CODE_TABS.map((t, i) => (
          <button key={t.name} className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}>
            {t.name}
          </button>
        ))}
      </div>
      <div className="font-mono text-[10.5px] leading-[1.6]">
        <div className="border-b border-line bg-surface-2/40 px-3 py-2 text-fg-muted">
          {CURL_SNIPPET.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line.map((tok, j) => <span key={j} className={tok.cls}>{tok.t}</span>)}
            </div>
          ))}
        </div>
        <div className="px-3 py-2">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">also available</span>
            <span className="font-mono text-[9px] text-fg-dim">5 more</span>
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1 font-mono text-[10px] text-fg-muted">
            <span>↳ Node fetch</span>
            <span>↳ Go net/http</span>
            <span>↳ Python httpx</span>
            <span>↳ Rust reqwest</span>
            <span>↳ Deno fetch</span>
            <span>↳ <span className="text-cyan">@unkey/api</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActionsCard() {
  return (
    <div className="rounded-xl border border-line bg-surface px-3 py-3">
      <div className="flex flex-col gap-2">
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-2 text-[12px] hover:bg-line">
          ⤓ Save to collection
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-2 text-[12px] hover:bg-line">
          ↗ Share request
          <span className="ml-1.5 font-mono text-[9px] text-fg-dim">link · 7 day</span>
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-2 text-[12px] hover:bg-line">
          ⌖ Convert to test
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-2 text-[12px] hover:bg-line">
          ⎘ Generate SDK call
        </button>
        <div className="border-t border-line pt-2 font-mono text-[9px] text-fg-dim">
          synced to <span className="text-fg-muted">chronark/playground</span> · 12s ago
        </div>
      </div>
    </div>
  );
}
