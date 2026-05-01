import { createFileRoute, Link, type LinkProps } from "@tanstack/react-router";

export const Route = createFileRoute("/app/")({
  component: ConsoleHome,
});

function ConsoleHome() {
  return (
    <>
      <Hero />
      <KpiStrip />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <ApisGrid />
        <QuickActions />
      </div>
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <LiveVerifications />
        <TopIdentities />
      </div>
      <Onboarding />
      <FeatureDirectory />
    </>
  );
}

function Hero() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-6">
      <div>
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-tighter">Welcome back, chronark.</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Your workspace handled <strong className="text-fg">14.2M</strong> requests yesterday across <strong className="text-fg">4 APIs</strong> ·{" "}
          <strong className="text-fg">8,247</strong> active identities · <span className="text-amber">12 keys</span> approaching ratelimit
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Invite</button>
        <Link to="/app/api" className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + Create API
        </Link>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Requests · 24h", v: "14.2", unit: "M", delta: "↑ 8.2% vs prev", up: true, spark: "M0,22 L8,20 L16,18 L24,21 L32,16 L40,18 L48,14 L56,12 L64,10 L72,8 L80,6" },
    { lbl: "Verifications", v: "11.8", unit: "M", delta: "83% of total", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Errors · 24h", v: "2,847", delta: "0.02% rate", spark: "M0,18 L20,17 L40,18 L60,17 L80,18" },
    { lbl: "Active keys", v: "3,418", delta: "+12 today", up: true, spark: "M0,17 L20,16 L40,15 L60,14 L80,13" },
    { lbl: "Identities", v: "8,247", delta: "+38 today", up: true, spark: "M0,18 L20,17 L40,15 L60,12 L80,10" },
    { lbl: "Quota used", v: "67", unit: "%", delta: "9.4M of 14M free", color: "amber" as const, spark: "M0,16 L10,15 L20,13 L30,12 L40,10 L50,8 L60,7 L70,6 L80,5" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function ApisGrid() {
  const apis = [
    { id: "api_4xKf2…", name: "production-api", keys: 2847, req: "12.4M", errors: "0.01%", env: "production", live: true, spark: "M0,22 L8,20 L16,18 L24,16 L32,14 L40,12 L48,10 L56,8 L64,7 L72,6 L80,5" },
    { id: "api_8nRq…", name: "staging-api", keys: 412, req: "1.2M", errors: "0.04%", env: "staging", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { id: "api_3pLm…", name: "sdk-issued", keys: 142, req: "612k", errors: "0.02%", env: "production", live: true, spark: "M0,16 L20,15 L40,14 L60,12 L80,11" },
    { id: "api_9wQv…", name: "billing-portal", keys: 17, req: "8.4k", errors: "—", env: "production", spark: "M0,18 L20,18 L40,17 L60,17 L80,16" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Active APIs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 APIs · 14.2M requests across all · last 24h</div>
        </div>
        <Link to="/app/api" className="text-xs text-fg-muted hover:text-fg">View all →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {apis.map((a) => (
          <Link
            key={a.id}
            to="/app/api"
            className="group flex flex-col gap-2 bg-surface px-5 py-4 hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              {a.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
              <span className="text-[13px] font-medium">{a.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{a.env}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{a.id}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-fg-dim">keys</div>
                <div className="mono-num text-sm font-semibold text-fg">{a.keys.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-fg-dim">req/24h</div>
                <div className="mono-num text-sm font-semibold text-fg">{a.req}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-fg-dim">errors</div>
                <div className="mono-num text-sm font-semibold text-fg">{a.errors}</div>
              </div>
            </div>
            <svg className="mt-1 h-6 w-full" viewBox="0 0 80 28" preserveAspectRatio="none">
              <path d={a.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
          </Link>
        ))}
      </div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { icon: "key", title: "Create a key", desc: "Issue a verifiable key with metadata, ratelimit and expiry.", to: "/app/api" as const },
    { icon: "identity", title: "Add an identity", desc: "Tie keys to your customers or machines.", to: "/app/identity" as const },
    { icon: "rate", title: "Standalone ratelimit", desc: "Ratelimit anything by namespace + identifier.", to: "/app" as const },
    { icon: "tail", title: "Tail your logs", desc: "Live key-verify events with rich filters.", to: "/app/logs" as const, accent: true },
    { icon: "webhook", title: "Hook up Slack", desc: "Get pinged on key revocation, rate spikes, leaks.", to: "/app" as const },
    { icon: "deploy", title: "Deploy a new gateway", desc: "Spin up a Unkey-managed gateway in 4 regions.", to: "/app" as const },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Quick actions</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Common things you'd open ⌘K to do</div>
      </div>
      <div className="grid grid-cols-1">
        {actions.map((a) => (
          <Link
            key={a.title}
            to={a.to}
            className={`group flex items-start gap-3 border-t border-line px-5 py-3.5 first:border-t-0 hover:bg-surface-2`}
          >
            <span className={`grid size-8 shrink-0 place-items-center rounded-md border ${a.accent ? "border-cyan/30 bg-cyan/[0.05] text-cyan" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
              <ActionIcon kind={a.icon} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[13px] font-medium">{a.title}</div>
              <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{a.desc}</div>
            </div>
            <span className="self-center text-fg-dim group-hover:text-fg">→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function ActionIcon({ kind }: { kind: string }) {
  const c = { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "key": return <svg {...c}><path d="M10.5 0a5.5 5.5 0 0 0-5.39 6.598l-4.844 4.844A1.75 1.75 0 0 0 0 12.336V14.5C0 14.776.224 15 .5 15H4a.75.75 0 0 0 .75-.75V13h1.25a.75.75 0 0 0 .75-.75V11h1.25c.483 0 .926-.196 1.245-.515l1.44-1.44A5.5 5.5 0 1 0 10.5 0Z" /></svg>;
    case "identity": return <svg {...c}><path d="M5.5 8.5A4.5 4.5 0 1 0 5.5 0a4.5 4.5 0 0 0 0 8.5Zm0 .5A5.5 5.5 0 0 1 11 14.5V16H0v-1.5A5.5 5.5 0 0 1 5.5 9Z" /></svg>;
    case "rate": return <svg {...c}><path d="M2 8a6 6 0 1 1 12 0 .75.75 0 0 1-1.5 0 4.5 4.5 0 1 0-9 0A.75.75 0 0 1 2 8Zm6-3a.75.75 0 0 1 .75.75v2.69l1.97 1.97a.75.75 0 1 1-1.06 1.06l-2.19-2.19a.75.75 0 0 1-.22-.53V5.75A.75.75 0 0 1 8 5Z" /></svg>;
    case "tail": return <svg {...c}><path d="M3 1v14h10V1H3Zm1 1h8v12H4V2Zm1 2h6v1H5V4Zm0 2h6v1H5V6Zm0 2h4v1H5V8Z" /></svg>;
    case "webhook": return <svg {...c}><path d="M8.5 9.5a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Zm5 0a3 3 0 1 1-3-3v1.5a1.5 1.5 0 1 0 1.5 1.5h1.5Z" /></svg>;
    case "deploy": return <svg {...c}><path d="M5 .75a.75.75 0 0 1 .75.75v6.69l3.22-3.22a.75.75 0 0 1 1.06 1.06l-4.5 4.5a.75.75 0 0 1-1.06 0l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.22 3.22V1.5A.75.75 0 0 1 5 .75ZM2 12a.75.75 0 0 1 .75-.75h6.5a.75.75 0 0 1 0 1.5h-6.5A.75.75 0 0 1 2 12Z" /></svg>;
    default: return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}

function LiveVerifications() {
  const events = [
    { ts: "now", api: "production-api", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "8ms", res: "valid" },
    { ts: "now", api: "production-api", key: "k_8nR2Tq…", id: "cal.com", region: "lhr1", lat: "11ms", res: "valid" },
    { ts: "1s", api: "production-api", key: "k_4mKfJa…", id: "midday", region: "iad1", lat: "7ms", res: "ratelimit" },
    { ts: "1s", api: "production-api", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "9ms", res: "valid" },
    { ts: "2s", api: "sdk-issued", key: "k_7zJmRb…", id: "papermark", region: "lhr1", lat: "14ms", res: "valid" },
    { ts: "2s", api: "production-api", key: "k_2pLwSm…", id: "—", region: "bom1", lat: "4ms", res: "expired" },
    { ts: "3s", api: "production-api", key: "k_5xVnPl…", id: "dub", region: "lhr1", lat: "11ms", res: "valid" },
    { ts: "3s", api: "production-api", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "8ms", res: "valid" },
    { ts: "4s", api: "billing-portal", key: "k_1aBcDe…", id: "—", region: "iad1", lat: "22ms", res: "valid" },
    { ts: "4s", api: "production-api", key: "k_6kGhFs…", id: "midday", region: "lhr1", lat: "13ms", res: "valid" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Live key verifications</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · 4,213 req/s</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="grid grid-cols-[40px_1fr_140px_100px_60px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ago</span><span>api · key</span><span>identity</span><span>region</span><span className="text-right">lat</span><span className="text-right">result</span>
      </div>
      <div className="max-h-[340px] overflow-y-auto">
        {events.map((e, i) => {
          const tone = e.res === "valid" ? "text-fg-muted" : e.res === "ratelimit" ? "text-amber" : "text-red";
          return (
            <div key={i} className="grid grid-cols-[40px_1fr_140px_100px_60px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
              <span className="text-fg-dim">{e.ts}</span>
              <span className="truncate text-fg-muted">
                <span className="text-fg-dim">{e.api}</span>
                <span className="ml-2 text-fg">{e.key}</span>
              </span>
              <span className="truncate text-fg-muted">{e.id}</span>
              <span className="text-fg-dim">{e.region}</span>
              <span className="text-right text-fg-muted">{e.lat}</span>
              <span className={`text-right ${tone}`}>{e.res}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TopIdentities() {
  const rows = [
    { name: "fireworks-ai", id: "id_2x8Nm…", keys: 142, req: "2.13 M", share: 18, spend: "$483.21" },
    { name: "cal.com", id: "id_3kFq…", keys: 87, req: "1.84 M", share: 16, spend: "$412.08" },
    { name: "mintlify", id: "id_9pLr…", keys: 41, req: "1.21 M", share: 11, spend: "$278.42" },
    { name: "midday", id: "id_5wVn…", keys: 28, req: "842 k", share: 7, spend: "$194.80" },
    { name: "dub", id: "id_8tBx…", keys: 22, req: "601 k", share: 5, spend: "$138.72" },
    { name: "papermark", id: "id_6qZf…", keys: 14, req: "412 k", share: 3, spend: "$94.91" },
    { name: "formbricks", id: "id_1jHs…", keys: 12, req: "288 k", share: 2, spend: "$66.31" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Top identities</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">By request volume · last 24 hours</div>
        </div>
        <Link to="/app/identity" className="text-xs text-fg-muted hover:text-fg">All →</Link>
      </div>
      <div className="grid grid-cols-[1fr_60px_70px_70px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>identity</span><span className="text-right">keys</span><span className="text-right">req/24h</span><span className="text-right">spend</span><span />
      </div>
      {rows.map((r) => (
        <Link
          key={r.id}
          to="/app/identity"
          className="grid grid-cols-[1fr_60px_70px_70px_60px] items-center gap-3 border-t border-line px-4 py-2.5 hover:bg-surface-2"
        >
          <div className="min-w-0">
            <div className="truncate text-[13px] font-medium">{r.name}</div>
            <div className="truncate font-mono text-[10px] text-fg-dim">{r.id}</div>
          </div>
          <span className="mono-num text-right text-xs text-fg-muted">{r.keys}</span>
          <span className="mono-num text-right text-xs text-fg">{r.req}</span>
          <span className="mono-num text-right text-xs text-fg-muted">{r.spend}</span>
          <span className="h-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${r.share * 4}%` }} /></span>
        </Link>
      ))}
    </div>
  );
}

function Onboarding() {
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Get more out of Unkey</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 of 6 steps complete · 2 min to finish</div>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">Hide</a>
      </div>
      <div className="mb-3.5 h-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg" style={{ width: "50%" }} /></div>
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        {[
          { done: true, title: "Created your first API", sub: "production-api · 2,847 keys" },
          { done: true, title: "Issued your first 1,000 keys", sub: "verifiable, with metadata" },
          { done: true, title: "Configured ratelimits", sub: "100 req/min default" },
          { done: false, title: "Add Slack alerts", sub: "leak detection, ratelimit spikes" },
          { done: false, title: "Set up audit-log export", sub: "S3, Snowflake, Datadog" },
          { done: false, title: "Invite a teammate", sub: "you're alone in this workspace" },
        ].map((s, i) => (
          <a key={i} href="#" className={`flex items-center gap-3 rounded-md border px-3 py-2.5 text-xs ${s.done ? "border-line bg-surface-2 text-fg-muted" : "border-line-strong bg-surface text-fg hover:bg-surface-2"}`}>
            <span className={`grid size-4 place-items-center rounded-full ${s.done ? "bg-green text-canvas" : "border border-line-strong text-fg-dim"}`}>
              {s.done ? <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" /></svg> : null}
            </span>
            <div className="flex-1">
              <div className={`text-[12px] ${s.done ? "" : "font-medium"}`}>{s.title}</div>
              <div className="text-[10px] text-fg-muted">{s.sub}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

type FeatureLink = { label: string; to: string; desc: string };
type FeatureGroup = { id: string; label: string; tagline: string; links: FeatureLink[] };

const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: "inbox",
    label: "Inbox",
    tagline: "What needs your attention",
    links: [
      { label: "Inbox", to: "/app/inbox", desc: "Unified workspace inbox" },
    ],
  },
  {
    id: "apis",
    label: "APIs",
    tagline: "Issue and verify keys",
    links: [
      { label: "APIs", to: "/app/api", desc: "Verifiable API namespaces" },
      { label: "Keys", to: "/app/key", desc: "Issued keys with metadata" },
      { label: "Identities", to: "/app/identity", desc: "Customers and machines" },
      { label: "Endpoints", to: "/app/endpoint", desc: "Protected routes" },
      { label: "Playground", to: "/app/playground", desc: "Try a verify call" },
    ],
  },
  {
    id: "gateway",
    label: "Gateway",
    tagline: "Edge routing and replay",
    links: [
      { label: "Gateways", to: "/app/gateway", desc: "Managed edge gateways" },
      { label: "Replay", to: "/app/replay", desc: "Replay traffic to a revision" },
    ],
  },
  {
    id: "deploys",
    label: "Deploys",
    tagline: "Ship and run code",
    links: [
      { label: "Deploys", to: "/app/deploys", desc: "All deployments" },
      { label: "Deploy detail", to: "/app/deploy", desc: "Single deployment" },
      { label: "Builds", to: "/app/builds", desc: "Build runs" },
      { label: "Build detail", to: "/app/build", desc: "Single build" },
      { label: "Pipelines", to: "/app/pipelines", desc: "Promotion pipelines" },
      { label: "Environments", to: "/app/environments", desc: "Prod, staging, preview" },
      { label: "Previews", to: "/app/previews", desc: "PR previews" },
      { label: "Rollouts", to: "/app/rollouts", desc: "Staged rollouts" },
      { label: "Artifacts", to: "/app/artifacts", desc: "Build outputs" },
      { label: "Registry", to: "/app/registry", desc: "Image registry" },
      { label: "Functions", to: "/app/functions", desc: "Serverless functions" },
      { label: "Workers", to: "/app/workers", desc: "Long-running workers" },
      { label: "Cron", to: "/app/cron", desc: "Scheduled jobs" },
      { label: "Queues", to: "/app/queues", desc: "Background queues" },
      { label: "Workflows", to: "/app/workflows", desc: "Durable workflows" },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    tagline: "Data at rest",
    links: [
      { label: "Databases", to: "/app/databases", desc: "Managed databases" },
      { label: "Database detail", to: "/app/database", desc: "Single database" },
      { label: "KV", to: "/app/kv", desc: "Key-value namespaces" },
      { label: "Edge Config", to: "/app/edge-config", desc: "Read-optimized config" },
      { label: "Vectors", to: "/app/vectors", desc: "Vector indexes" },
      { label: "Datasets", to: "/app/datasets", desc: "Analytical datasets" },
      { label: "SQL", to: "/app/sql", desc: "Run queries" },
    ],
  },
  {
    id: "observability",
    label: "Observability",
    tagline: "Logs, metrics, traces",
    links: [
      { label: "Logs", to: "/app/logs", desc: "Live log tail" },
      { label: "Metrics", to: "/app/metrics", desc: "Time-series metrics" },
      { label: "Dashboards", to: "/app/dashboards", desc: "Saved dashboards" },
      { label: "Dashboard detail", to: "/app/dashboard", desc: "Single dashboard" },
      { label: "Traces", to: "/app/traces", desc: "Distributed traces" },
      { label: "Profiler", to: "/app/profiler", desc: "Continuous profiling" },
      { label: "Errors", to: "/app/errors", desc: "Error groups" },
      { label: "Drains", to: "/app/drains", desc: "Forward to S3, Datadog" },
      { label: "SLOs", to: "/app/slos", desc: "Service-level objectives" },
      { label: "Synthetics", to: "/app/synthetics", desc: "Synthetic checks" },
      { label: "Topology", to: "/app/topology", desc: "Service graph" },
      { label: "Timeline", to: "/app/timeline", desc: "Incident timeline" },
    ],
  },
  {
    id: "alerts",
    label: "Alerts & incidents",
    tagline: "Catch and respond",
    links: [
      { label: "Alerts", to: "/app/alerts", desc: "All alert state" },
      { label: "Alert detail", to: "/app/alert", desc: "Single alert" },
      { label: "Alert rules", to: "/app/alert-rules", desc: "Rule definitions" },
      { label: "Incidents", to: "/app/incidents", desc: "Active and past" },
      { label: "Incident detail", to: "/app/incident", desc: "Single incident" },
      { label: "On-call", to: "/app/oncall", desc: "Schedules and escalation" },
      { label: "Runbooks", to: "/app/runbooks", desc: "Response playbooks" },
      { label: "Postmortems", to: "/app/postmortem", desc: "Postmortem write-ups" },
      { label: "Status pages", to: "/app/statuspages", desc: "Status pages" },
      { label: "Chaos", to: "/app/chaos", desc: "Failure injection" },
    ],
  },
  {
    id: "webhooks",
    label: "Webhooks",
    tagline: "Outbound events",
    links: [
      { label: "Webhooks", to: "/app/webhooks", desc: "Webhook endpoints" },
      { label: "Webhook detail", to: "/app/webhook", desc: "Delivery health" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    tagline: "Models and prompts",
    links: [
      { label: "AI", to: "/app/ai", desc: "AI gateway and routing" },
      { label: "Prompts", to: "/app/prompts", desc: "Versioned prompt library" },
      { label: "Assistant", to: "/app/assistant", desc: "Workspace assistant" },
      { label: "Advisor", to: "/app/advisor", desc: "Cost and reliability advisor" },
    ],
  },
  {
    id: "network",
    label: "Network & secrets",
    tagline: "Edges and configuration",
    links: [
      { label: "Network", to: "/app/network", desc: "Private networks" },
      { label: "DNS", to: "/app/dns", desc: "DNS records" },
      { label: "CDN", to: "/app/cdn", desc: "CDN configuration" },
      { label: "Secrets", to: "/app/secrets", desc: "Secret store" },
      { label: "SSH", to: "/app/ssh", desc: "SSH keys and bastion" },
      { label: "Flags", to: "/app/flags", desc: "Feature flags" },
      { label: "Experiments", to: "/app/experiments", desc: "A/B tests" },
    ],
  },
  {
    id: "audit",
    label: "Audit & compliance",
    tagline: "What happened, when",
    links: [
      { label: "Audit log", to: "/app/audit", desc: "Every action recorded" },
      { label: "Compliance", to: "/app/compliance", desc: "SOC 2, HIPAA, ISO" },
      { label: "Sessions", to: "/app/sessions", desc: "Active member sessions" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    tagline: "Who uses you",
    links: [
      { label: "Customers", to: "/app/customer", desc: "Accounts and contacts" },
      { label: "Tickets", to: "/app/tickets", desc: "Support tickets" },
      { label: "Cost", to: "/app/cost", desc: "Per-customer cost" },
      { label: "Capacity", to: "/app/capacity", desc: "Capacity and forecast" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    tagline: "Workspace configuration",
    links: [
      { label: "General", to: "/app/settings", desc: "Workspace identity" },
      { label: "Members", to: "/app/settings/members", desc: "Invite teammates" },
      { label: "Roles", to: "/app/settings/roles", desc: "Custom roles" },
      { label: "SSO & SAML", to: "/app/settings/sso", desc: "Single sign-on" },
      { label: "Security", to: "/app/settings/security", desc: "IP allowlists, 2FA" },
      { label: "API tokens", to: "/app/settings/tokens", desc: "Personal and machine tokens" },
      { label: "Env vars", to: "/app/settings/env-vars", desc: "Workspace variables" },
      { label: "Domains", to: "/app/settings/domains", desc: "Custom domains" },
      { label: "Notifications", to: "/app/settings/notifications", desc: "Email and Slack" },
      { label: "Integrations", to: "/app/settings/integrations", desc: "Third-party tools" },
      { label: "Billing", to: "/app/settings/billing", desc: "Plan and usage" },
      { label: "Invoices", to: "/app/settings/invoices", desc: "Past invoices" },
      { label: "Usage", to: "/app/settings/usage", desc: "Current period" },
      { label: "Budgets", to: "/app/settings/budgets", desc: "Spend caps" },
      { label: "Quotas", to: "/app/settings/quotas", desc: "Per-resource quotas" },
      { label: "Danger zone", to: "/app/settings/danger", desc: "Destructive actions" },
    ],
  },
  {
    id: "more",
    label: "More",
    tagline: "Utilities and explorations",
    links: [
      { label: "Timewarp", to: "/app/timewarp", desc: "Scrub through time" },
      { label: "Globe", to: "/app/globe", desc: "Live request globe" },
      { label: "Command", to: "/app/command", desc: "Workspace command surface" },
      { label: "Search", to: "/app/search", desc: "Search every resource" },
      { label: "Changelog", to: "/app/changelog", desc: "What shipped" },
      { label: "Onboarding", to: "/app/onboarding", desc: "Re-run setup" },
      { label: "Member", to: "/app/member", desc: "Personal profile" },
      { label: "Status", to: "/app/status", desc: "Platform status" },
    ],
  },
];

function FeatureDirectory() {
  return (
    <section className="mt-8">
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tighter">Browse all features</h2>
          <p className="mt-1 text-xs text-fg-muted">
            Every surface in this workspace, grouped. {FEATURE_GROUPS.reduce((n, g) => n + g.links.length, 0)} pages.
          </p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">
          {FEATURE_GROUPS.length} groups
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {FEATURE_GROUPS.map((group) => (
          <FeatureCard key={group.id} group={group} />
        ))}
      </div>
    </section>
  );
}

function FeatureCard({ group }: { group: FeatureGroup }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between border-b border-line px-4 py-3">
        <div>
          <h3 className="text-[13px] font-medium text-fg">{group.label}</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">{group.tagline}</div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          {group.links.length}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        {group.links.map((link) => (
          <Link
            key={link.to}
            to={link.to as LinkProps["to"]}
            className="flex flex-col gap-0.5 bg-surface px-3.5 py-2.5 hover:bg-surface-2"
          >
            <span className="text-[12.5px] font-medium text-fg">{link.label}</span>
            <span className="text-[11px] leading-snug text-fg-muted">{link.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
