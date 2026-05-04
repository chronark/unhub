import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/functions")({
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
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Section eyebrow="Overview" title="Last 24 hours">
        <Stats />
      </Section>
      <Section
        eyebrow="Inventory"
        title="All functions"
        aside="14 of 22 shown"
        toolbar={<FilterBar />}
      >
        <FunctionsTable />
      </Section>
      <Section eyebrow="Get started" title="Templates" aside="Pre-wired starters">
        <Templates />
      </Section>
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Functions</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Functions</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Twenty-two serverless functions powering your edge, queue, cron, and webhook traffic.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Export</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Runtimes</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New function</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-green/30 bg-green/[0.06] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-green">
            <span className="size-1.5 rounded-full bg-green ring-3 ring-green/20" />
            All systems healthy
          </div>
          <div className="mono-num text-[60px] font-semibold leading-none tracking-tighter text-fg">8.4M</div>
          <div className="mt-4 text-[16px] text-fg-muted">
            invocations across <span className="text-fg">22 functions</span> in the last 24 hours
          </div>
          <div className="mt-2 text-[14px] text-fg-muted">
            <span className="text-green">+14% vs prior 24h</span>
            <span className="mx-2 text-fg-dim">·</span>
            <span>0.015% error rate</span>
          </div>
        </div>

        <div className="rounded-xl border border-amber/20 bg-amber/[0.04] px-5 py-4">
          <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Needs attention</div>
          <div className="mt-2 text-[15px] leading-relaxed text-fg">
            <span className="font-semibold">4 cold-start outliers</span> are driving p99 above target on warm regions.
          </div>
          <div className="mt-3 text-[13px] text-fg-muted">
            <span className="text-fg">image-resize</span>, <span className="text-fg">github-installer</span>, and 2 more.
          </div>
          <a href="#" className="mt-4 inline-block text-[13px] font-medium text-fg hover:underline">Investigate cold starts &rarr;</a>
        </div>
      </div>
    </section>
  );
}

function Section({
  eyebrow,
  title,
  aside,
  toolbar,
  children,
}: {
  eyebrow: string;
  title: string;
  aside?: string;
  toolbar?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{eyebrow}</div>
          <h2 className="mt-1.5 text-[22px] font-semibold tracking-tight">{title}</h2>
        </div>
        {aside && <div className="text-[13px] text-fg-muted">{aside}</div>}
      </div>
      {toolbar && <div className="mb-5">{toolbar}</div>}
      {children}
    </section>
  );
}

function Stats() {
  const stats = [
    {
      lbl: "Avg duration",
      v: "82",
      unit: "ms",
      sub: "p99 312ms",
      tone: "neutral" as const,
    },
    {
      lbl: "Cold starts",
      v: "412",
      unit: "",
      sub: "4.9% of invocations",
      tone: "amber" as const,
    },
    {
      lbl: "Concurrent peak",
      v: "184",
      unit: "",
      sub: "at 09:42 UTC",
      tone: "neutral" as const,
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {stats.map((s) => (
        <div key={s.lbl} className="rounded-xl border border-line bg-surface px-6 py-6">
          <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{s.lbl}</div>
          <div className={`mono-num mt-3 text-[32px] font-semibold leading-none tracking-tighter ${s.tone === "amber" ? "text-amber" : "text-fg"}`}>
            {s.v}
            {s.unit && <span className="ml-1 text-[14px] font-normal text-fg-muted">{s.unit}</span>}
          </div>
          <div className={`mt-3 text-[13px] ${s.tone === "amber" ? "text-amber" : "text-fg-muted"}`}>{s.sub}</div>
        </div>
      ))}
    </div>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "22", true], ["HTTP", "8"], ["Queue", "6"], ["Cron", "4"], ["Webhook", "4"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name, runtime, or handler path
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2">
        <option>Any runtime</option>
        <option>Bun 1.1</option>
        <option>Node 20</option>
        <option>Deno 1.42</option>
        <option>Go 1.22</option>
        <option>Python 3.12</option>
        <option>Rust</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] hover:bg-surface-2">Region: all</a>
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
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1fr_120px_140px_90px_80px_90px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <span>function</span>
        <span>runtime</span>
        <span>invocations · 24h</span>
        <span className="text-right">p99</span>
        <span className="text-right">cold</span>
        <span className="text-right">owner</span>
      </div>
      {FUNCTIONS.map((f) => <FunctionRow key={f.name} f={f} />)}
      <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
        <span>Showing <span className="text-fg">14</span> of 22</span>
        <span className="font-mono text-[11px] text-fg-dim">cold ratio = invocations needing a cold start / total</span>
      </div>
    </div>
  );
}

function FunctionRow({ f }: { f: Func }) {
  const dot =
    f.health === "healthy" ? "bg-green ring-3 ring-green/15" :
    f.health === "warning" ? "bg-amber" :
    "bg-red";
  const runtimeTone =
    f.runtime === "Bun" ? "text-amber" :
    f.runtime === "Node" ? "text-green" :
    f.runtime === "Go" ? "text-cyan" :
    f.runtime === "Rust" ? "text-red" :
    f.runtime === "Python" ? "text-blue" :
    "text-purple";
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
      <div className="grid grid-cols-[1fr_120px_140px_90px_80px_90px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
            <span className="truncate text-[14px] font-medium text-fg">{f.name}</span>
            <span className="hidden font-mono text-[11px] text-fg-dim md:inline">{f.trigger}</span>
          </div>
          <div className="mt-1 truncate text-[12px] text-fg-muted">{f.desc}</div>
        </div>
        <div className={`font-mono text-[12px] ${runtimeTone}`}>
          {f.runtime} <span className="text-fg-dim">{f.rtVersion}</span>
        </div>
        <div className="flex items-center gap-2.5">
          <svg className="h-5 w-12 shrink-0" viewBox="0 0 80 22" preserveAspectRatio="none">
            <path d={f.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
          </svg>
          <span className="mono-num text-[12px] text-fg">{f.invocations}</span>
        </div>
        <span className={`mono-num text-right text-[12px] ${p99Cls}`}>{f.p99}</span>
        <span className={`mono-num text-right text-[12px] ${coldCls}`}>{f.coldStartRatio}%</span>
        <span className="flex items-center justify-end gap-2">
          <span className="font-mono text-[11px] text-fg-dim">{f.lastDeploy}</span>
          <img src={A[f.owner]} alt="" className="size-5 rounded-full border border-white/10" title={f.owner} />
        </span>
      </div>
      {f.expanded && <FunctionExpand f={f} />}
    </>
  );
}

function FunctionExpand({ f }: { f: Func }) {
  return (
    <div className="border-t border-line bg-surface-2/40">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px]">
        <div className="border-b border-line p-8 lg:border-b-0 lg:border-r">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">handler.ts</span>
            <span className="font-mono text-[11px] text-fg-dim">2.4 KB · {f.runtime} {f.rtVersion}</span>
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-surface p-4 font-mono text-[12px] leading-relaxed text-fg-muted">
            <Code />
          </pre>

          <div className="mt-8 mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Recent invocations</div>
          <div className="overflow-hidden rounded-md border border-line bg-surface">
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
                <div key={i} className="grid grid-cols-[120px_1fr_60px_60px_60px] items-center gap-3 border-t border-line px-4 py-2.5 font-mono text-[12px] first:border-t-0 hover:bg-surface-2">
                  <span className="text-fg-dim">{r.ts}</span>
                  <span className="truncate text-fg-muted">{r.path}</span>
                  <span className={`text-right ${sCls}`}>{r.code}</span>
                  <span className="mono-num text-right text-fg-muted">{r.lat}</span>
                  <span className="text-right text-fg-dim">{r.region}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-6 p-8">
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Env vars · 6</div>
            <div className="rounded-md border border-line bg-surface">
              {[
                ["UPSTASH_REDIS_URL", "secret"],
                ["UPSTASH_REDIS_TOKEN", "secret"],
                ["JWT_PUBLIC_KEY", "secret"],
                ["VERIFY_CACHE_TTL", "60"],
                ["LOG_LEVEL", "warn"],
                ["NODE_ENV", "production"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-t border-line px-3 py-2 text-[12px] first:border-t-0">
                  <span className="font-mono text-fg-muted">{k}</span>
                  <span className={`font-mono ${v === "secret" ? "text-fg-dim" : "text-fg"}`}>{v === "secret" ? "●●●●●●●" : v}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">p99 latency · 24h</span>
              <span className="mono-num text-[12px] text-fg">{f.p99}</span>
            </div>
            <div className="rounded-md border border-line bg-surface px-4 py-4">
              <svg viewBox="0 0 240 60" className="h-[60px] w-full" preserveAspectRatio="none">
                <path d="M0,52 L20,50 L40,48 L60,50 L80,48 L100,46 L120,48 L140,46 L160,50 L180,48 L200,46 L220,48 L240,50" stroke="var(--color-fg-dim)" strokeWidth="1.2" fill="none" />
              </svg>
              <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
                <span>-24h</span><span>-12h</span><span>now</span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Region distribution</div>
            <div className="flex flex-col gap-2.5">
              {[
                ["iad", 4218000, 51, false],
                ["lhr", 1842000, 22, false],
                ["fra", 1184000, 14, false],
                ["sfo", 856000, 10, false],
                ["syd", 247000, 3, true],
              ].map(([region, n, pct, slow]) => (
                <div key={region as string} className="grid grid-cols-[40px_1fr_60px] items-center gap-3 text-[12px]">
                  <span className="font-mono text-fg-muted">{region as string}</span>
                  <span className="h-1 overflow-hidden rounded bg-surface-2">
                    <span className={`block h-full ${slow ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${pct as number}%` }} />
                  </span>
                  <span className={`mono-num text-right text-[11px] ${slow ? "text-amber" : "text-fg-muted"}`}>{((n as number) / 1000).toFixed(0)}k</span>
                </div>
              ))}
            </div>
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

const TEMPLATES: Array<{ name: string; desc: string; runtime: string; trigger: string }> = [
  { name: "HTTP handler", desc: "Hono · returns JSON · region-aware", runtime: "Bun 1.1", trigger: "HTTP" },
  { name: "Scheduled job", desc: "Cron-triggered with idempotency token", runtime: "Bun 1.1", trigger: "Cron" },
  { name: "Queue consumer", desc: "Pulls from Redis stream · ack/retry helpers", runtime: "Bun 1.1", trigger: "Queue" },
  { name: "Webhook receiver", desc: "Verifies HMAC · enqueues for processing", runtime: "Bun 1.1", trigger: "Webhook" },
  { name: "AI proxy", desc: "Streaming · Vercel AI SDK + provider routing", runtime: "Bun 1.1", trigger: "HTTP" },
  { name: "Image processor", desc: "Sharp · resize / convert / watermark", runtime: "Node 20", trigger: "HTTP" },
];

function Templates() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {TEMPLATES.map((t) => (
        <button key={t.name} className="group flex flex-col gap-3 rounded-xl border border-line bg-surface px-5 py-5 text-left transition-colors hover:border-line-strong hover:bg-surface-2">
          <div className="text-[15px] font-medium text-fg">{t.name}</div>
          <div className="text-[13px] leading-relaxed text-fg-muted">{t.desc}</div>
          <div className="mt-auto flex items-center gap-2 pt-2">
            <span className="font-mono text-[11px] text-fg-dim">{t.runtime}</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[11px] text-fg-dim">{t.trigger}</span>
            <span className="ml-auto text-[13px] text-fg-dim group-hover:text-fg">&rarr;</span>
          </div>
        </button>
      ))}
    </div>
  );
}
