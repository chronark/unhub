import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/functions")({
  component: FunctionsList,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  mcstepp: "https://avatars.githubusercontent.com/u/7390124?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function FunctionsList() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <FunctionsTable />
      <Templates />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Functions</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Functions</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">22</strong> functions ·{" "}
          <strong className="text-fg">8.4M</strong> invocations · 24h ·{" "}
          <strong className="text-amber">4 cold-start outliers</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 Runtimes</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New function</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Functions", v: "22", delta: "8 HTTP · 6 Queue · 4 Cron · 4 Hook", spark: "M0,15 L20,15 L40,15 L60,15 L80,15" },
    { lbl: "Invocations · 24h", v: "8.4M", delta: "↑ 14% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,9 L80,6" },
    { lbl: "Avg duration", v: "82", unit: "ms", delta: "p99 312ms", spark: "M0,14 L20,12 L40,15 L60,11 L80,13" },
    { lbl: "Cold starts", v: "412", delta: "4.9% of invocations", color: "amber" as const, spark: "M0,16 L20,15 L40,17 L60,14 L80,16" },
    { lbl: "Errors · 24h", v: "1,284", delta: "0.015% error rate", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Concurrent peak", v: "184", delta: "at 09:42 UTC", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[11px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "red" ? "var(--color-red)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "22", true], ["HTTP", "8"], ["Queue", "6"], ["Cron", "4"], ["Webhook", "4"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name, runtime, or handler path
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
        <option>Any runtime</option>
        <option>Bun 1.1</option>
        <option>Node 20</option>
        <option>Deno 1.42</option>
        <option>Go 1.22</option>
        <option>Python 3.12</option>
        <option>Rust</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region: all</a>
    </div>
  );
}

type Trigger = "HTTP" | "Cron" | "Queue" | "Webhook" | "Schedule";
type Runtime = "Bun" | "Node" | "Deno" | "Go" | "Python" | "Rust";

type Func = {
  name: string;
  desc: string;
  runtime: Runtime;
  rtVersion: string;
  trigger: Trigger;
  triggerNote?: string;
  regions: string[];
  invocations: string;
  spark: string;
  p99: string;
  coldStartRatio: number;
  lastDeploy: string;
  owner: keyof typeof A;
  health: "healthy" | "warning" | "critical";
  expanded?: boolean;
};

const FUNCTIONS: Func[] = [
  {
    name: "verify-edge",
    desc: "Hot-path key verification at the edge",
    runtime: "Bun",
    rtVersion: "1.1",
    trigger: "HTTP",
    triggerNote: "POST /v1/keys/verify",
    regions: ["iad", "lhr", "fra", "sfo"],
    invocations: "8.2M",
    spark: "M0,8 L10,8 L20,8 L30,8 L40,8 L50,8 L60,8 L70,8 L80,8",
    p99: "7ms",
    coldStartRatio: 0.4,
    lastDeploy: "14m ago",
    owner: "chronark",
    health: "healthy",
    expanded: true,
  },
  {
    name: "auth-callback",
    desc: "OAuth callback handler · sets session cookie",
    runtime: "Node",
    rtVersion: "20",
    trigger: "HTTP",
    triggerNote: "GET /auth/callback",
    regions: ["iad", "lhr"],
    invocations: "184k",
    spark: "M0,12 L20,11 L40,12 L60,11 L80,12",
    p99: "84ms",
    coldStartRatio: 2.1,
    lastDeploy: "2d ago",
    owner: "ogzhan",
    health: "healthy",
  },
  {
    name: "stripe-webhook",
    desc: "Verifies signature + dispatches to billing queue",
    runtime: "Bun",
    rtVersion: "1.1",
    trigger: "Webhook",
    triggerNote: "stripe.com → /hooks/stripe",
    regions: ["iad"],
    invocations: "1,284",
    spark: "M0,14 L20,13 L40,14 L60,13 L80,14",
    p99: "112ms",
    coldStartRatio: 1.2,
    lastDeploy: "yesterday",
    owner: "perkinsjr",
    health: "healthy",
  },
  {
    name: "image-resize",
    desc: "Sharp · CDN-fronted on-demand image resizing",
    runtime: "Node",
    rtVersion: "20 + Sharp",
    trigger: "HTTP",
    triggerNote: "GET /img/:w/:h/:src",
    regions: ["iad", "fra"],
    invocations: "57.6k",
    spark: "M0,12 L20,14 L40,18 L60,15 L80,20",
    p99: "1.8s",
    coldStartRatio: 18.4,
    lastDeploy: "4h ago",
    owner: "imeyer",
    health: "critical",
  },
  {
    name: "send-email",
    desc: "Pulls send-email queue · resend API integration",
    runtime: "Bun",
    rtVersion: "1.1",
    trigger: "Queue",
    triggerNote: "→ send-email",
    regions: ["iad", "lhr"],
    invocations: "84k",
    spark: "M0,12 L20,11 L40,10 L60,12 L80,11",
    p99: "188ms",
    coldStartRatio: 0.8,
    lastDeploy: "2h ago",
    owner: "ogzhan",
    health: "healthy",
  },
  {
    name: "ai-completion-proxy",
    desc: "Vercel AI SDK · proxies streaming completions",
    runtime: "Bun",
    rtVersion: "1.1 + AI SDK",
    trigger: "HTTP",
    triggerNote: "POST /v1/ai/complete",
    regions: ["iad", "lhr"],
    invocations: "12.4k",
    spark: "M0,14 L20,13 L40,15 L60,14 L80,16",
    p99: "312ms",
    coldStartRatio: 3.2,
    lastDeploy: "6h ago",
    owner: "perkinsjr",
    health: "warning",
  },
  {
    name: "key-leak-scanner",
    desc: "Daily cron · scans gh secret patterns",
    runtime: "Go",
    rtVersion: "1.22",
    trigger: "Cron",
    triggerNote: "0 4 * * *",
    regions: ["iad"],
    invocations: "1",
    spark: "M0,8 L20,8 L40,8 L60,8 L80,8",
    p99: "84s",
    coldStartRatio: 0,
    lastDeploy: "3d ago",
    owner: "imeyer",
    health: "healthy",
  },
  {
    name: "audit-emitter",
    desc: "Pulls audit-emit queue · S3 + ClickHouse fan-out",
    runtime: "Bun",
    rtVersion: "1.1",
    trigger: "Queue",
    triggerNote: "→ audit-emit",
    regions: ["iad", "lhr"],
    invocations: "184k",
    spark: "M0,11 L20,10 L40,11 L60,10 L80,11",
    p99: "98ms",
    coldStartRatio: 0.6,
    lastDeploy: "3d ago",
    owner: "imeyer",
    health: "healthy",
  },
  {
    name: "ratelimit-check",
    desc: "Sliding-window ratelimit at edge",
    runtime: "Rust",
    rtVersion: "stable",
    trigger: "HTTP",
    triggerNote: "POST /v1/ratelimit",
    regions: ["iad", "lhr", "fra", "sfo", "syd"],
    invocations: "412k",
    spark: "M0,9 L20,8 L40,9 L60,8 L80,9",
    p99: "12ms",
    coldStartRatio: 0.2,
    lastDeploy: "5d ago",
    owner: "flo",
    health: "healthy",
  },
  {
    name: "github-installer",
    desc: "GitHub App install + initial sync",
    runtime: "Node",
    rtVersion: "20",
    trigger: "Webhook",
    triggerNote: "github.com → /hooks/gh",
    regions: ["iad"],
    invocations: "84",
    spark: "M0,16 L20,15 L40,16 L60,14 L80,16",
    p99: "412ms",
    coldStartRatio: 12.4,
    lastDeploy: "1w ago",
    owner: "mcstepp",
    health: "warning",
  },
  {
    name: "deploy-finalize",
    desc: "Cleanup hook after a deployment goes live",
    runtime: "Go",
    rtVersion: "1.22",
    trigger: "Webhook",
    triggerNote: "deployment.ready",
    regions: ["iad", "lhr"],
    invocations: "142",
    spark: "M0,10 L20,10 L40,10 L60,10 L80,10",
    p99: "412ms",
    coldStartRatio: 0,
    lastDeploy: "yesterday",
    owner: "ga",
    health: "healthy",
  },
  {
    name: "billing-webhook",
    desc: "Posts usage events to internal billing pipeline",
    runtime: "Bun",
    rtVersion: "1.1",
    trigger: "Webhook",
    triggerNote: "billing.events",
    regions: ["iad"],
    invocations: "47k",
    spark: "M0,12 L20,11 L40,12 L60,11 L80,12",
    p99: "94ms",
    coldStartRatio: 0.4,
    lastDeploy: "2d ago",
    owner: "perkinsjr",
    health: "healthy",
  },
  {
    name: "search-index",
    desc: "Pulls reindex-search queue → typesense",
    runtime: "Node",
    rtVersion: "20",
    trigger: "Queue",
    triggerNote: "→ reindex-search",
    regions: ["iad"],
    invocations: "12.8k",
    spark: "M0,13 L20,12 L40,13 L60,12 L80,13",
    p99: "284ms",
    coldStartRatio: 1.4,
    lastDeploy: "4d ago",
    owner: "chronark",
    health: "healthy",
  },
  {
    name: "snapshot-writer",
    desc: "Hourly DB snapshot · compressed to s3",
    runtime: "Python",
    rtVersion: "3.12",
    trigger: "Cron",
    triggerNote: "0 * * * *",
    regions: ["iad"],
    invocations: "24",
    spark: "M0,10 L20,10 L40,10 L60,10 L80,10",
    p99: "8.4s",
    coldStartRatio: 0,
    lastDeploy: "1w ago",
    owner: "imeyer",
    health: "healthy",
  },
];

function FunctionsTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">All functions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 of 22 shown · click a row to expand</div>
        </div>
        <div className="flex gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: invocations</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Group: trigger</a>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px_140px_140px_120px_70px_80px_90px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>function</span>
        <span>runtime</span>
        <span>trigger</span>
        <span>regions</span>
        <span>24h · spark</span>
        <span className="text-right">p99</span>
        <span className="text-right">cold</span>
        <span>last deploy</span>
        <span className="text-right">owner</span>
      </div>
      {FUNCTIONS.map((f) => <FunctionRow key={f.name} f={f} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">14</strong> of 22</span>
        <span className="font-mono text-[10px] text-fg-dim">cold ratio = invocations needing a cold start / total</span>
      </div>
    </div>
  );
}

function FunctionRow({ f }: { f: Func }) {
  const dot =
    f.health === "healthy" ? "bg-green ring-3 ring-green/15" :
    f.health === "warning" ? "bg-amber" :
    "bg-red";
  const runtimePill =
    f.runtime === "Bun" ? "border-amber/30 text-amber bg-amber/[0.04]" :
    f.runtime === "Node" ? "border-green/30 text-green bg-green/[0.04]" :
    f.runtime === "Go" ? "border-cyan/30 text-cyan bg-cyan/[0.04]" :
    f.runtime === "Rust" ? "border-red/30 text-red bg-red/[0.04]" :
    f.runtime === "Python" ? "border-blue/30 text-blue bg-blue/[0.04]" :
    "border-purple/30 text-purple bg-purple/[0.04]";
  const triggerPill =
    f.trigger === "HTTP" ? "↗ HTTP" :
    f.trigger === "Cron" ? "⏱ Cron" :
    f.trigger === "Queue" ? "◇ Queue" :
    f.trigger === "Webhook" ? "⤓ Webhook" :
    "⏱ Schedule";
  const coldCls =
    f.coldStartRatio > 10 ? "text-red" :
    f.coldStartRatio > 3 ? "text-amber" :
    "text-fg-muted";
  const p99Cls =
    f.health === "warning" ? "text-amber" :
    f.health === "critical" ? "text-red" :
    "text-fg";

  return (
    <>
      <div className="grid grid-cols-[1fr_140px_140px_140px_120px_70px_80px_90px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
            <span className="truncate text-[12.5px] font-medium text-fg">{f.name}</span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-fg-muted">{f.desc}</div>
        </div>
        <div>
          <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${runtimePill}`}>{f.runtime} {f.rtVersion}</span>
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[11px] text-fg">{triggerPill}</div>
          {f.triggerNote && <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{f.triggerNote}</div>}
        </div>
        <div className="flex flex-wrap gap-0.5">
          {f.regions.slice(0, 4).map((r) => (
            <span key={r} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{r}</span>
          ))}
          {f.regions.length > 4 && <span className="font-mono text-[10px] text-fg-dim">+{f.regions.length - 4}</span>}
        </div>
        <div className="flex items-center gap-2">
          <svg className="h-5 w-12" viewBox="0 0 80 22" preserveAspectRatio="none">
            <path d={f.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
          </svg>
          <span className="mono-num text-[11px] font-medium text-fg-muted">{f.invocations}</span>
        </div>
        <span className={`mono-num text-right text-[11px] ${p99Cls}`}>{f.p99}</span>
        <span className={`mono-num text-right text-[11px] ${coldCls}`}>{f.coldStartRatio}%</span>
        <span className="font-mono text-[11px] text-fg-dim">{f.lastDeploy}</span>
        <span className="flex justify-end">
          <img src={A[f.owner]} alt="" className="size-4 rounded-full border border-white/10" title={f.owner} />
        </span>
      </div>
      {f.expanded && <FunctionExpand f={f} />}
    </>
  );
}

function FunctionExpand({ f }: { f: Func }) {
  return (
    <div className="border-t border-line bg-surface-2/50">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">handler.ts · {f.name}</span>
            <span className="font-mono text-[10px] text-fg-dim">2.4 KB · {f.runtime} {f.rtVersion}</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface p-3 font-mono text-[11px] leading-relaxed text-fg-muted">
            <Code />
          </pre>

          <div className="mt-4 mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent invocations</div>
          <div className="overflow-hidden rounded border border-line bg-surface">
            {[
              { ts: "10:42:18.421", method: "POST", path: "/v1/keys/verify", code: 200, lat: "6ms", region: "iad" },
              { ts: "10:42:18.402", method: "POST", path: "/v1/keys/verify", code: 200, lat: "5ms", region: "iad" },
              { ts: "10:42:18.388", method: "POST", path: "/v1/keys/verify", code: 200, lat: "8ms", region: "lhr" },
              { ts: "10:42:18.371", method: "POST", path: "/v1/keys/verify", code: 200, lat: "4ms", region: "iad" },
              { ts: "10:42:18.354", method: "POST", path: "/v1/keys/verify", code: 401, lat: "3ms", region: "fra" },
              { ts: "10:42:18.341", method: "POST", path: "/v1/keys/verify", code: 200, lat: "6ms", region: "iad" },
              { ts: "10:42:18.327", method: "POST", path: "/v1/keys/verify", code: 200, lat: "5ms", region: "sfo" },
              { ts: "10:42:18.311", method: "POST", path: "/v1/keys/verify", code: 200, lat: "7ms", region: "lhr" },
            ].map((r, i) => {
              const sCls = r.code >= 400 && r.code < 500 ? "text-amber" : r.code >= 500 ? "text-red" : "text-fg-muted";
              return (
                <div key={i} className="grid grid-cols-[120px_60px_1fr_60px_60px_70px] items-center gap-3 border-t border-line px-3 py-1.5 font-mono text-[11px] first:border-t-0 hover:bg-surface-2">
                  <span className="text-fg-dim">{r.ts}</span>
                  <span className="text-fg">{r.method}</span>
                  <span className="truncate text-fg-muted">{r.path}</span>
                  <span className={`text-right ${sCls}`}>{r.code}</span>
                  <span className="mono-num text-right text-fg-muted">{r.lat}</span>
                  <span className="text-right text-fg-dim">{r.region}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 p-5">
          <div className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">env vars · 6</div>
            {[
              ["UPSTASH_REDIS_URL", "secret"],
              ["UPSTASH_REDIS_TOKEN", "secret"],
              ["JWT_PUBLIC_KEY", "secret"],
              ["VERIFY_CACHE_TTL", "60"],
              ["LOG_LEVEL", "warn"],
              ["NODE_ENV", "production"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between border-t border-line py-1 text-[11px] first:border-t-0">
                <span className="font-mono text-fg-muted">{k}</span>
                <span className={`font-mono ${v === "secret" ? "text-fg-dim" : "text-fg"}`}>{v === "secret" ? "●●●●●●●" : v}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p99 latency · 24h</span>
              <span className="font-mono text-[10px] text-fg">{f.p99}</span>
            </div>
            <svg viewBox="0 0 240 60" className="h-[60px] w-full" preserveAspectRatio="none">
              <path d="M0,52 L20,50 L40,48 L60,50 L80,48 L100,46 L120,48 L140,46 L160,50 L180,48 L200,46 L220,48 L240,50" stroke="var(--color-fg-dim)" strokeWidth="1.2" fill="none" />
            </svg>
            <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
              <span>-24h</span><span>-12h</span><span>now</span>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">region distribution</div>
            {[
              ["iad", 4218000, 51, false],
              ["lhr", 1842000, 22, false],
              ["fra", 1184000, 14, false],
              ["sfo", 856000, 10, false],
              ["syd", 247000, 3, true],
            ].map(([region, n, pct, slow]) => (
              <div key={region as string} className="grid grid-cols-[40px_1fr_60px] items-center gap-2 py-1 text-[11px]">
                <span className="font-mono text-fg-muted">{region as string}</span>
                <span className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${slow ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${pct as number}%` }} />
                </span>
                <span className={`mono-num text-right text-[10px] ${slow ? "text-amber" : "text-fg-muted"}`}>{((n as number) / 1000).toFixed(0)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Code() {
  return (
    <span>
      <span className="text-fg-dim">// /v1/keys/verify · edge handler</span>
      {"\n"}
      <span className="text-purple">import</span> {"{ "}<span className="text-fg">Hono</span>{" }"} <span className="text-purple">from</span> <span className="text-green">"hono"</span>;
      {"\n"}
      <span className="text-purple">import</span> {"{ "}<span className="text-fg">verifyKey</span>{" }"} <span className="text-purple">from</span> <span className="text-green">"@unkey/keys"</span>;
      {"\n\n"}
      <span className="text-purple">const</span> <span className="text-fg">app</span> = <span className="text-purple">new</span> <span className="text-cyan">Hono</span>();
      {"\n\n"}
      <span className="text-fg">app</span>.<span className="text-cyan">post</span>(<span className="text-green">"/v1/keys/verify"</span>, <span className="text-purple">async</span> (<span className="text-fg">c</span>) =&gt; {"{"}
      {"\n"}
      {"  "}<span className="text-purple">const</span> {"{ "}<span className="text-fg">key</span>, <span className="text-fg">api_id</span>{" }"} = <span className="text-purple">await</span> <span className="text-fg">c</span>.<span className="text-fg">req</span>.<span className="text-cyan">json</span>();
      {"\n"}
      {"  "}<span className="text-purple">const</span> <span className="text-fg">res</span> = <span className="text-purple">await</span> <span className="text-cyan">verifyKey</span>({"{ "}<span className="text-fg">key</span>, <span className="text-fg">api_id</span>{" }"});
      {"\n"}
      {"  "}<span className="text-purple">if</span> (!<span className="text-fg">res</span>.<span className="text-fg">valid</span>) <span className="text-purple">return</span> <span className="text-fg">c</span>.<span className="text-cyan">json</span>({"{ "}<span className="text-fg">valid</span>: <span className="text-amber">false</span>{" }"}, <span className="text-amber">401</span>);
      {"\n"}
      {"  "}<span className="text-purple">return</span> <span className="text-fg">c</span>.<span className="text-cyan">json</span>({"{"}
      {"\n"}
      {"    "}<span className="text-fg">valid</span>: <span className="text-amber">true</span>,
      {"\n"}
      {"    "}<span className="text-fg">key_id</span>: <span className="text-fg">res</span>.<span className="text-fg">id</span>,
      {"\n"}
      {"    "}<span className="text-fg">remaining</span>: <span className="text-fg">res</span>.<span className="text-fg">remaining</span>,
      {"\n"}
      {"  }"});
      {"\n"}
      {"}"});
      {"\n\n"}
      <span className="text-purple">export</span> <span className="text-purple">default</span> <span className="text-fg">app</span>;
    </span>
  );
}

const TEMPLATES: Array<{ name: string; desc: string; runtime: string; trigger: string; glyph: string }> = [
  { name: "HTTP handler", desc: "Hono · returns JSON · region-aware", runtime: "Bun 1.1", trigger: "HTTP", glyph: "↗" },
  { name: "Scheduled job", desc: "Cron-triggered with idempotency token", runtime: "Bun 1.1", trigger: "Cron", glyph: "⏱" },
  { name: "Queue consumer", desc: "Pulls from Redis stream · ack/retry helpers", runtime: "Bun 1.1", trigger: "Queue", glyph: "◇" },
  { name: "Webhook receiver", desc: "Verifies HMAC · enqueues for processing", runtime: "Bun 1.1", trigger: "Webhook", glyph: "⤓" },
  { name: "AI proxy", desc: "Streaming · Vercel AI SDK + provider routing", runtime: "Bun 1.1", trigger: "HTTP", glyph: "✦" },
  { name: "Image processor", desc: "Sharp · resize / convert / watermark", runtime: "Node 20", trigger: "HTTP", glyph: "⚏" },
];

function Templates() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Pick a starter to scaffold a new function — handler, env, trigger pre-wired</div>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">Browse all →</a>
      </div>
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3">
        {TEMPLATES.map((t) => (
          <button key={t.name} className="group flex items-start gap-3 rounded-lg border border-line bg-surface-2 px-3.5 py-3 text-left transition-colors hover:border-line-strong hover:bg-surface">
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface font-mono text-[14px] text-fg-muted">{t.glyph}</span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium text-fg">{t.name}</div>
              <div className="mt-0.5 truncate text-[11px] text-fg-muted">{t.desc}</div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-dim">{t.runtime}</span>
                <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-dim">{t.trigger}</span>
              </div>
            </div>
            <span className="self-center text-fg-dim group-hover:text-fg">→</span>
          </button>
        ))}
      </div>
    </div>
  );
}
