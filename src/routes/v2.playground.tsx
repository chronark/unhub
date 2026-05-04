import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/playground")({
  component: Playground,
});

function Playground() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <RequestSection />
      <ResponseSection />
      <ContextSection />
      <LibrarySection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[11px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Playground</span>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Playground</h1>
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">beta</span>
          </div>
          <p className="max-w-xl text-[16px] leading-relaxed text-fg-muted">
            Build, send, and inspect API requests against your live workspace.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Import</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Export</button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">New request</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — last response is the headline
   ========================================================================= */

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Last response</Eyebrow>

      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Headline */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-green">200 OK</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">12<span className="text-[18px] text-fg-muted">ms</span></span>
            </div>
            <p className="text-[14px] text-fg-muted">
              <span className="font-mono text-cyan">POST /v1/keys.verify</span> succeeded against
              <span className="text-fg"> production</span> from edge <span className="font-mono text-fg">iad1</span>.
            </p>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col gap-2 lg:border-l lg:border-line lg:pl-10">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Response size</span>
            <span className="mono-num text-[28px] font-semibold leading-none tracking-tight text-fg">412<span className="ml-1 text-[14px] text-fg-muted">B</span></span>
            <span className="text-[13px] text-fg-muted">12 keys, gzip · valid JSON</span>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col gap-2 lg:border-l lg:border-line lg:pl-10">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Connection</span>
            <span className="text-[18px] font-semibold leading-tight text-fg">h2 · TLSv1.3</span>
            <span className="font-mono text-[13px] text-fg-muted">X25519 · h3 advertised</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-10 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Timeline · 12.0ms total</span>
            <span className="font-mono text-[11px] text-fg-muted">edge iad1</span>
          </div>
          <Timeline />
        </div>
      </div>
    </section>
  );
}

function Timeline() {
  const phases = [
    { name: "DNS", left: 0, w: 4, ms: "0.4ms", color: "bg-fg-dim" },
    { name: "TCP", left: 4, w: 8, ms: "0.9ms", color: "bg-fg-dim" },
    { name: "TLS", left: 12, w: 14, ms: "1.6ms", color: "bg-fg-muted" },
    { name: "Sent", left: 26, w: 2, ms: "0.2ms", color: "bg-fg-dim" },
    { name: "Wait (TTFB)", left: 28, w: 56, ms: "6.4ms", color: "bg-cyan/70" },
    { name: "Download", left: 84, w: 16, ms: "1.8ms", color: "bg-fg-muted" },
  ];
  return (
    <div className="flex flex-col gap-2">
      {phases.map((p) => (
        <div key={p.name} className="grid grid-cols-[120px_1fr_60px] items-center gap-4 font-mono text-[11px]">
          <span className="truncate text-fg-muted">{p.name}</span>
          <span className="relative h-1.5 rounded-full bg-surface-2">
            <span className={`absolute inset-y-0 rounded-full ${p.color}`} style={{ left: `${p.left}%`, width: `${p.w}%` }} />
          </span>
          <span className="mono-num text-right text-fg">{p.ms}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   REQUEST SECTION
   ========================================================================= */

function RequestSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <Eyebrow>Request</Eyebrow>
          <h2 className="text-[24px] font-semibold tracking-tight">Verify a Fireworks key</h2>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span className="size-1.5 rounded-full bg-green" />
          auto-saved
        </div>
      </div>

      {/* URL bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 sm:flex-row sm:items-stretch">
        <div className="inline-flex items-center gap-2 self-start rounded-md border border-line-strong bg-surface-2 px-3 py-2">
          <span className="mono-num text-[12px] font-semibold text-cyan">POST</span>
          <span className="text-fg-dim">▾</span>
        </div>
        <div className="flex flex-1 items-center gap-1 rounded-md border border-line-strong bg-surface-2 px-3 py-2 font-mono text-[13px]">
          <span className="text-fg-dim">https://</span>
          <span className="text-fg">api.unkey.com</span>
          <span className="text-fg-dim">/v1/</span>
          <span className="text-cyan">keys.verify</span>
          <span className="ml-auto rounded border border-line-strong bg-surface px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-dim">{"{{baseUrl}}"}</span>
        </div>
        <button className="inline-flex items-center justify-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.08] px-5 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/[0.14]">
          Send
          <span className="font-mono text-[10px] font-normal text-cyan/60">⌘↩</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-6 border-b border-line">
        {[
          { name: "Headers", count: "5", active: true },
          { name: "Body", count: "json" },
          { name: "Params", count: "0" },
          { name: "Auth", note: "Bearer" },
          { name: "Tests", count: "3", green: true },
        ].map((t) => (
          <button
            key={t.name}
            className={`relative inline-flex items-center gap-2 pb-3 text-[13px] ${t.active ? "text-fg" : "text-fg-muted hover:text-fg"}`}
          >
            {t.name}
            {t.count && (
              <span className={`mono-num text-[11px] ${t.green ? "text-green" : "text-fg-dim"}`}>{t.count}</span>
            )}
            {t.note && <span className="font-mono text-[11px] text-fg-dim">{t.note}</span>}
            {t.active && <span className="absolute inset-x-0 -bottom-px h-px bg-fg" />}
          </button>
        ))}
      </div>

      {/* Headers table */}
      <HeadersTable />

      {/* Body editor */}
      <BodyEditor />
    </section>
  );
}

const HEADERS: Array<{ k: string; v: string; on: boolean; auto?: boolean }> = [
  { k: "Authorization", v: "Bearer unkey_3e8…f2a", on: true, auto: true },
  { k: "content-type", v: "application/json", on: true, auto: true },
  { k: "x-trace-id", v: "9c3a1e5d-8b21-4afe-b2c1-71f9d4d2c9c0", on: true, auto: true },
  { k: "x-unkey-region", v: "auto", on: true },
  { k: "user-agent", v: "unkey-playground/0.4 (chronark)", on: false },
];

function HeadersTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[200px_1fr_60px] border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Key</span>
        <span>Value</span>
        <span className="text-right">Active</span>
      </div>
      {HEADERS.map((h, i) => (
        <div
          key={i}
          className={`grid grid-cols-[200px_1fr_60px] items-center border-b border-line/60 px-5 py-3 font-mono text-[12px] last:border-b-0 ${!h.on ? "opacity-50" : ""}`}
        >
          <span className={`truncate ${h.auto ? "text-cyan" : "text-fg"}`}>{h.k}</span>
          <span className="truncate text-fg-muted">{h.v}</span>
          <span className="text-right">
            <span className={`inline-block size-1.5 rounded-full ${h.on ? "bg-green" : "bg-fg-dim"}`} />
          </span>
        </div>
      ))}
    </div>
  );
}

const BODY_LINES: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "{" }],
  [{ t: "  " }, { t: '"key"', cls: "text-purple" }, { t: ": " }, { t: '"user_abc123"', cls: "text-green" }, { t: "," }],
  [{ t: "  " }, { t: '"api_id"', cls: "text-purple" }, { t: ": " }, { t: '"api_4xKf2pNm9bQrSw"', cls: "text-green" }, { t: "," }],
  [{ t: "  " }, { t: '"ratelimit"', cls: "text-purple" }, { t: ": {" }],
  [{ t: "    " }, { t: '"cost"', cls: "text-purple" }, { t: ": " }, { t: "1", cls: "text-amber" }, { t: "," }],
  [{ t: "    " }, { t: '"async"', cls: "text-purple" }, { t: ": " }, { t: "false", cls: "text-cyan" }],
  [{ t: "  }," }],
  [{ t: "  " }, { t: '"context"', cls: "text-purple" }, { t: ": {" }],
  [{ t: "    " }, { t: '"ip"', cls: "text-purple" }, { t: ": " }, { t: '"73.42.18.221"', cls: "text-green" }, { t: "," }],
  [{ t: "    " }, { t: '"user_agent"', cls: "text-purple" }, { t: ": " }, { t: '"curl/8.7.1"', cls: "text-green" }],
  [{ t: "  }" }],
  [{ t: "}" }],
];

function BodyEditor() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Body · raw / json</span>
          <span className="font-mono text-[11px] text-green">valid · 12 keys · 247 B</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-dim">
          <button className="hover:text-fg">format</button>
          <button className="hover:text-fg">copy</button>
        </div>
      </div>
      <div className="grid grid-cols-[44px_1fr] font-mono text-[13px] leading-[1.7]">
        <div className="border-r border-line px-3 py-4 text-right text-[11px] text-fg-dim mono-num">
          {BODY_LINES.map((_, i) => <div key={i}>{i + 1}</div>)}
        </div>
        <div className="overflow-x-auto px-5 py-4 text-fg-muted">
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
   RESPONSE SECTION
   ========================================================================= */

const RESPONSE_LINES: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "{" }],
  [{ t: "  " }, { t: '"valid"', cls: "text-purple" }, { t: ": " }, { t: "true", cls: "text-cyan" }, { t: "," }],
  [{ t: "  " }, { t: '"key_id"', cls: "text-purple" }, { t: ": " }, { t: '"k_3xQv9LpZ8nFx72mV"', cls: "text-green" }, { t: "," }],
  [{ t: "  " }, { t: '"owner_id"', cls: "text-purple" }, { t: ": " }, { t: '"user_abc123"', cls: "text-green" }, { t: "," }],
  [{ t: "  " }, { t: '"identity"', cls: "text-purple" }, { t: ": {" }],
  [{ t: "    " }, { t: '"id"', cls: "text-purple" }, { t: ": " }, { t: '"id_fireworks_ai_prod"', cls: "text-green" }, { t: "," }],
  [{ t: "    " }, { t: '"external_id"', cls: "text-purple" }, { t: ": " }, { t: '"fireworks-ai"', cls: "text-green" }],
  [{ t: "  }," }],
  [{ t: "  " }, { t: '"meta"', cls: "text-purple" }, { t: ": {" }],
  [{ t: "    " }, { t: '"plan"', cls: "text-purple" }, { t: ": " }, { t: '"enterprise"', cls: "text-green" }, { t: "," }],
  [{ t: "    " }, { t: '"region"', cls: "text-purple" }, { t: ": " }, { t: '"us-east-1"', cls: "text-green" }],
  [{ t: "  }," }],
  [{ t: "  " }, { t: '"ratelimit"', cls: "text-purple" }, { t: ": {" }],
  [{ t: "    " }, { t: '"limit"', cls: "text-purple" }, { t: ": " }, { t: "5000", cls: "text-amber" }, { t: "," }],
  [{ t: "    " }, { t: '"remaining"', cls: "text-purple" }, { t: ": " }, { t: "4783", cls: "text-amber" }, { t: "," }],
  [{ t: "    " }, { t: '"reset"', cls: "text-purple" }, { t: ": " }, { t: "1714571520", cls: "text-amber" }],
  [{ t: "  }," }],
  [{ t: "  " }, { t: '"expires_at"', cls: "text-purple" }, { t: ": " }, { t: "null", cls: "text-fg-dim" }],
  [{ t: "}" }],
];

function ResponseSection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <Eyebrow>Response body</Eyebrow>
          <h2 className="text-[24px] font-semibold tracking-tight">Body · 12 keys</h2>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
          <button className="hover:text-fg">copy</button>
          <button className="hover:text-fg">save as example</button>
          <button className="hover:text-fg">diff vs last</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-6 border-b border-line px-5 py-3">
          {[
            { name: "Body", count: "12", active: true },
            { name: "Headers", count: "8" },
            { name: "Cookies", count: "0" },
            { name: "Tests", count: "3", green: true },
          ].map((t) => (
            <button
              key={t.name}
              className={`relative inline-flex items-center gap-2 py-1 text-[12px] ${t.active ? "text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {t.name}
              <span className={`mono-num text-[11px] ${t.green ? "text-green" : "text-fg-dim"}`}>{t.count}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-[44px_1fr] font-mono text-[13px] leading-[1.7]">
          <div className="border-r border-line px-3 py-4 text-right text-[11px] text-fg-dim mono-num">
            {RESPONSE_LINES.map((_, i) => <div key={i}>{i + 1}</div>)}
          </div>
          <div className="overflow-x-auto px-5 py-4 text-fg-muted">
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
    </section>
  );
}

/* =========================================================================
   CONTEXT — environment + settings
   ========================================================================= */

function ContextSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Context</Eyebrow>
      <div className="grid gap-4 lg:grid-cols-2">
        <EnvironmentCard />
        <SettingsCard />
      </div>
    </section>
  );
}

function EnvironmentCard() {
  const envs = ["Production", "Staging", "Local"];
  const vars = [
    { k: "baseUrl", v: "https://api.unkey.com" },
    { k: "rootKey", v: "••••••", secret: true },
    { k: "apiId", v: "api_4xKf2pNm9bQrSw" },
    { k: "workspace", v: "ws_chronark_main" },
    { k: "testKey", v: "user_abc123" },
  ];
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight">Environment</h3>
        <button className="font-mono text-[11px] text-fg-muted hover:text-fg">edit</button>
      </div>

      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-cyan" />
        <span className="font-mono text-[12px] text-cyan">production</span>
        <span className="text-fg-dim">·</span>
        <span className="font-mono text-[12px] text-fg-muted">chronark</span>
      </div>

      <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-1 text-[12px]">
        {envs.map((e, i) => (
          <button
            key={e}
            className={`flex-1 rounded px-2 py-1.5 font-mono ${i === 0 ? "bg-cyan/[0.1] text-cyan" : "text-fg-muted hover:text-fg"}`}
          >
            {e}
          </button>
        ))}
      </div>

      <div className="flex flex-col">
        <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Vars · 5 active</div>
        <div className="flex flex-col">
          {vars.map((v, i) => (
            <div
              key={v.k}
              className={`flex items-center justify-between py-2.5 font-mono text-[12px] ${i > 0 ? "border-t border-line/60" : ""}`}
            >
              <span className="text-cyan">{`{{${v.k}}}`}</span>
              <span className={`truncate text-right ${v.secret ? "text-fg-muted" : "text-fg"}`}>{v.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsCard() {
  const settings: Array<[string, string]> = [
    ["Timeout", "30s"],
    ["Retries", "2 · exponential"],
    ["Follow redirects", "on (max 5)"],
    ["Verify TLS", "strict"],
    ["Encoding", "auto · gzip · br"],
    ["HTTP version", "h2 prefer h3"],
    ["Mock server", "off"],
    ["Test mode", "on"],
  ];
  return (
    <div className="flex flex-col gap-5 rounded-xl border border-line bg-surface p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-[16px] font-semibold tracking-tight">Settings</h3>
        <span className="font-mono text-[11px] text-fg-muted">defaults</span>
      </div>
      <div className="flex flex-col">
        {settings.map(([k, v], i) => (
          <div
            key={k}
            className={`flex items-center justify-between py-2.5 text-[13px] ${i > 0 ? "border-t border-line/60" : ""}`}
          >
            <span className="text-fg-muted">{k}</span>
            <span className="font-mono text-[12px] text-fg">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   LIBRARY — collections, history, generated code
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

function LibrarySection() {
  return (
    <section className="flex flex-col gap-10">
      <Collections />
      <History />
      <GeneratedCode />
    </section>
  );
}

function Collections() {
  const groups = [
    { name: "Keys", items: PROD_KEYS, prefix: "/v1/keys" },
    { name: "Identities", items: PROD_IDENTITIES, prefix: "/v1/identities" },
    { name: "Ratelimit", items: PROD_RATELIMIT, prefix: "/v1/ratelimit" },
    { name: "APIs", items: PROD_APIS, prefix: "/v1/apis" },
    { name: "Workspace", items: PROD_WORKSPACE, prefix: "/v1/workspace" },
  ];
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <Eyebrow>Collections</Eyebrow>
          <h2 className="text-[24px] font-semibold tracking-tight">Production · 20 endpoints</h2>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">
          <span>Staging · 18</span>
          <span className="text-fg-dim">·</span>
          <button className="hover:text-fg">manage</button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.name} className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold tracking-tight">{g.name}</h3>
              <span className="mono-num text-[11px] text-fg-dim">{g.items.length}</span>
            </div>
            <div className="flex flex-col">
              {g.items.map(([m, n], i) => (
                <div
                  key={n}
                  className={`flex items-center gap-3 py-2 text-[12px] ${i > 0 ? "border-t border-line/60" : ""} ${n === "verify" && g.name === "Keys" ? "" : ""}`}
                >
                  <MethodBadge method={m} />
                  <span className={`truncate font-mono ${n === "verify" && g.name === "Keys" ? "text-cyan" : "text-fg-muted"}`}>{g.prefix}.{n}</span>
                  {n === "verify" && g.name === "Keys" && (
                    <span className="ml-auto size-1.5 shrink-0 rounded-full bg-red" title="unsaved" />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-[15px] font-semibold tracking-tight">Saved</h3>
            <span className="mono-num text-[11px] text-fg-dim">{SAVED.length}</span>
          </div>
          <div className="flex flex-col">
            {SAVED.map((s, i) => (
              <div
                key={s.name}
                className={`flex items-center gap-3 py-2 text-[12px] ${i > 0 ? "border-t border-line/60" : ""}`}
              >
                <MethodBadge method={s.method} />
                <span className="truncate text-fg-muted">{s.name}</span>
                {s.tag && (
                  <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 font-mono text-[10px] text-fg-dim">
                    {s.tag}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function History() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <Eyebrow>Recent activity</Eyebrow>
          <h2 className="text-[24px] font-semibold tracking-tight">Last 10 requests</h2>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">today · 10:24 – 10:42</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[80px_80px_1fr_80px] border-b border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>Method</span>
          <span>Path</span>
          <span className="text-right">Status</span>
        </div>
        {HISTORY.map((h, i) => {
          const codeCls =
            h.code >= 500 ? "text-red" : h.code >= 400 ? "text-amber" : "text-green";
          return (
            <div
              key={i}
              className="grid grid-cols-[80px_80px_1fr_80px] items-center border-b border-line/60 px-5 py-3.5 text-[13px] last:border-b-0 hover:bg-surface-2"
            >
              <span className="mono-num text-[12px] text-fg-dim">{h.ts.slice(0, 5)}</span>
              <MethodBadge method={h.method} />
              <span className="truncate font-mono text-fg-muted">{h.path}</span>
              <span className={`mono-num text-right text-[13px] font-semibold ${codeCls}`}>{h.code}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const CODE_TABS = ["cURL", "Node", "Go", "Python", "Rust", "TS-SDK"];

const CURL_SNIPPET: Array<Array<{ t: string; cls?: string }>> = [
  [{ t: "curl ", cls: "text-cyan" }, { t: "-X POST ", cls: "text-fg-muted" }, { t: "\\" }],
  [{ t: "  https://api.unkey.com/v1/keys.verify", cls: "text-green" }, { t: " \\" }],
  [{ t: "  -H ", cls: "text-fg-muted" }, { t: "'Authorization: Bearer unkey_3e8…f2a'", cls: "text-amber" }, { t: " \\" }],
  [{ t: "  -H ", cls: "text-fg-muted" }, { t: "'content-type: application/json'", cls: "text-amber" }, { t: " \\" }],
  [{ t: "  -d ", cls: "text-fg-muted" }, { t: "'{", cls: "text-amber" }],
  [{ t: "    ", cls: "text-amber" }, { t: '"key"', cls: "text-purple" }, { t: ": ", cls: "text-amber" }, { t: '"user_abc123"', cls: "text-green" }, { t: ",", cls: "text-amber" }],
  [{ t: "    ", cls: "text-amber" }, { t: '"api_id"', cls: "text-purple" }, { t: ": ", cls: "text-amber" }, { t: '"api_4xKf2pNm9bQrSw"', cls: "text-green" }],
  [{ t: "  }'", cls: "text-amber" }],
];

function GeneratedCode() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-2">
          <Eyebrow>Generated code</Eyebrow>
          <h2 className="text-[24px] font-semibold tracking-tight">Drop into any client</h2>
        </div>
        <button className="font-mono text-[11px] text-cyan hover:underline">copy snippet</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-wrap gap-1 border-b border-line px-4 py-3">
          {CODE_TABS.map((name, i) => (
            <button
              key={name}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${i === 0 ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="px-6 py-5 font-mono text-[12px] leading-[1.7] text-fg-muted">
          {CURL_SNIPPET.map((line, i) => (
            <div key={i} className="whitespace-pre">
              {line.map((tok, j) => (
                <span key={j} className={tok.cls}>{tok.t}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line px-6 py-4 font-mono text-[11px] text-fg-muted">
          <span className="text-fg-dim">also available</span>
          <span>Node fetch</span>
          <span>Go net/http</span>
          <span>Python httpx</span>
          <span>Rust reqwest</span>
          <span>Deno fetch</span>
          <span className="text-cyan">@unkey/api</span>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</span>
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
    <span className={`mono-num inline-block w-[52px] shrink-0 text-[10px] font-semibold uppercase tracking-wider ${tone}`}>
      {method}
    </span>
  );
}
