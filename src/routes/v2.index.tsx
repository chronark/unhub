import { createFileRoute, Link, type LinkProps } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/")({
  component: ConsoleHome,
});

function ConsoleHome() {
  return (
    <div className="mx-auto max-w-[1200px] px-1">
      <Hero />
      <HeroStat />
      <Section eyebrow="Today" title="Workspace at a glance" sub="Three numbers worth knowing right now.">
        <KpiTrio />
      </Section>
      <Section eyebrow="APIs" title="Active APIs" sub="Four namespaces routing live traffic." action={{ label: "View all", to: "/v2/api" }}>
        <ApisList />
      </Section>
      <Section eyebrow="Live" title="Key verifications" sub="A streaming tail of the last few seconds." action={{ label: "Open logs", to: "/v2/logs" }}>
        <LiveVerifications />
      </Section>
      <Section eyebrow="Customers" title="Top identities" sub="Who's putting the most pressure on your APIs." action={{ label: "All identities", to: "/v2/identity" }}>
        <TopIdentities />
      </Section>
      <Section eyebrow="Shortcuts" title="Quick actions" sub="Common things you'd open ⌘K to do.">
        <QuickActions />
      </Section>
      <Section eyebrow="Setup" title="Get more out of Unkey" sub="Three steps left, about two minutes of work.">
        <Onboarding />
      </Section>
      <FeatureDirectory />
    </div>
  );
}

function Hero() {
  return (
    <section className="mt-2 mb-10 flex items-end justify-between gap-6">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Workspace · home</div>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tighter">Welcome back, chronark.</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          Your APIs handled traffic smoothly yesterday. A handful of keys are nudging their ratelimits — worth a glance when you have a minute.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-4 py-2.5 text-[14px] font-medium hover:bg-surface-2">Invite</button>
        <Link to="/v2/api" className="rounded-md border border-fg bg-fg px-4 py-2.5 text-[14px] font-semibold text-canvas hover:bg-fg/90">
          Create API
        </Link>
      </div>
    </section>
  );
}

function HeroStat() {
  return (
    <section className="mb-16 rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Requests · last 24 hours</div>
      <div className="mt-5 flex items-end gap-5">
        <span className="mono-num text-[72px] font-semibold leading-none tracking-tighter">14.2M</span>
        <span className="mono-num pb-2 text-[14px] text-green">↑ 8.2% vs prior day</span>
      </div>
      <p className="mt-6 max-w-xl text-[14px] leading-relaxed text-fg-muted">
        Across <span className="text-fg">4 APIs</span>, serving <span className="text-fg">8,247 identities</span>. Error rate held at{" "}
        <span className="mono-num text-fg">0.02%</span>.
      </p>
    </section>
  );
}

function Section({
  eyebrow,
  title,
  sub,
  action,
  children,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  action?: { label: string; to: string };
  children: React.ReactNode;
}) {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">{eyebrow}</div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
          {sub && <p className="mt-2 text-[14px] text-fg-muted">{sub}</p>}
        </div>
        {action && (
          <Link to={action.to as LinkProps["to"]} className="shrink-0 text-[13px] text-fg-muted hover:text-fg">
            {action.label} →
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

function KpiTrio() {
  const k = [
    { lbl: "Verifications · 24h", v: "11.8M", note: "83% of all requests" },
    { lbl: "Active keys", v: "3,418", note: "+12 issued today" },
    { lbl: "Quota used", v: "67%", note: "9.4M of 14M free", tone: "amber" as const },
  ];
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
      {k.map((x) => (
        <div key={x.lbl} className="flex flex-col gap-3 bg-surface px-7 py-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">{x.lbl}</span>
          <span className={`mono-num text-[34px] font-semibold leading-none tracking-tighter ${x.tone === "amber" ? "text-amber" : ""}`}>
            {x.v}
          </span>
          <span className={`text-[13px] ${x.tone === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.note}</span>
        </div>
      ))}
    </div>
  );
}

function ApisList() {
  const apis = [
    { id: "api_4xKf2…", name: "production-api", keys: 2847, req: "12.4M", errors: "0.01%", env: "production", live: true },
    { id: "api_8nRq…", name: "staging-api", keys: 412, req: "1.2M", errors: "0.04%", env: "staging" },
    { id: "api_3pLm…", name: "sdk-issued", keys: 142, req: "612k", errors: "0.02%", env: "production", live: true },
    { id: "api_9wQv…", name: "billing-portal", keys: 17, req: "8.4k", errors: "—", env: "production" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      {apis.map((a, i) => (
        <Link
          key={a.id}
          to="/v2/api"
          className={`group grid grid-cols-[1fr_auto] items-center gap-6 px-7 py-5 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              {a.live ? (
                <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
              ) : (
                <span className="size-1.5 rounded-full bg-fg-dim" />
              )}
              <span className="text-[16px] font-medium">{a.name}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{a.env}</span>
            </div>
            <div className="mt-1.5 font-mono text-[12px] text-fg-dim">{a.id}</div>
          </div>
          <div className="flex items-center gap-10 text-right">
            <Stat label="keys" value={a.keys.toLocaleString()} />
            <Stat label="req · 24h" value={a.req} />
            <Stat label="errors" value={a.errors} />
          </div>
        </Link>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-[80px]">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mono-num mt-1 text-[15px] font-semibold text-fg">{value}</div>
    </div>
  );
}

function QuickActions() {
  const actions = [
    { icon: "key", title: "Create a key", desc: "Issue a verifiable key with metadata, ratelimit and expiry.", to: "/v2/api" as const },
    { icon: "identity", title: "Add an identity", desc: "Tie keys to your customers or machines.", to: "/v2/identity" as const },
    { icon: "rate", title: "Standalone ratelimit", desc: "Ratelimit anything by namespace + identifier.", to: "/v2" as const },
    { icon: "tail", title: "Tail your logs", desc: "Live key-verify events with rich filters.", to: "/v2/logs" as const, accent: true },
    { icon: "webhook", title: "Hook up Slack", desc: "Get pinged on key revocation, rate spikes, leaks.", to: "/v2" as const },
    { icon: "deploy", title: "Deploy a new gateway", desc: "Spin up a Unkey-managed gateway in 4 regions.", to: "/v2" as const },
  ];
  return (
    <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
      {actions.map((a) => (
        <Link
          key={a.title}
          to={a.to}
          className="group flex items-start gap-4 bg-surface px-6 py-5 hover:bg-surface-2"
        >
          <span className={`grid size-9 shrink-0 place-items-center rounded-md border ${a.accent ? "border-cyan/30 bg-cyan/[0.05] text-cyan" : "border-line-strong bg-surface-2 text-fg-muted"}`}>
            <ActionIcon kind={a.icon} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[14px] font-medium">{a.title}</div>
            <div className="mt-1 text-[13px] leading-relaxed text-fg-muted">{a.desc}</div>
          </div>
          <span className="self-center text-fg-dim group-hover:text-fg">→</span>
        </Link>
      ))}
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
    { ts: "now", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", res: "valid" },
    { ts: "now", key: "k_8nR2Tq…", id: "cal.com", region: "lhr1", res: "valid" },
    { ts: "1s", key: "k_4mKfJa…", id: "midday", region: "iad1", res: "ratelimit" },
    { ts: "1s", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", res: "valid" },
    { ts: "2s", key: "k_7zJmRb…", id: "papermark", region: "lhr1", res: "valid" },
    { ts: "2s", key: "k_2pLwSm…", id: "—", region: "bom1", res: "expired" },
    { ts: "3s", key: "k_5xVnPl…", id: "dub", region: "lhr1", res: "valid" },
    { ts: "4s", key: "k_1aBcDe…", id: "—", region: "iad1", res: "valid" },
    { ts: "4s", key: "k_6kGhFs…", id: "midday", region: "lhr1", res: "valid" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-7 py-4">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">streaming · 4,213 req/s</span>
      </div>
      <div className="grid grid-cols-[60px_1fr_180px_80px_90px] gap-4 border-b border-line px-7 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ago</span>
        <span>key</span>
        <span>identity</span>
        <span>region</span>
        <span className="text-right">result</span>
      </div>
      {events.map((e, i) => {
        const tone = e.res === "valid" ? "text-fg-muted" : e.res === "ratelimit" ? "text-amber" : "text-red";
        return (
          <div
            key={i}
            className="grid grid-cols-[60px_1fr_180px_80px_90px] items-center gap-4 border-t border-line px-7 py-3 font-mono text-[12px] hover:bg-surface-2"
          >
            <span className="text-fg-dim">{e.ts}</span>
            <span className="truncate text-fg">{e.key}</span>
            <span className="truncate text-fg-muted">{e.id}</span>
            <span className="text-fg-dim">{e.region}</span>
            <span className={`text-right ${tone}`}>{e.res}</span>
          </div>
        );
      })}
    </div>
  );
}

function TopIdentities() {
  const rows = [
    { name: "fireworks-ai", id: "id_2x8Nm…", req: "2.13M", share: 18, spend: "$483.21" },
    { name: "cal.com", id: "id_3kFq…", req: "1.84M", share: 16, spend: "$412.08" },
    { name: "mintlify", id: "id_9pLr…", req: "1.21M", share: 11, spend: "$278.42" },
    { name: "midday", id: "id_5wVn…", req: "842k", share: 7, spend: "$194.80" },
    { name: "dub", id: "id_8tBx…", req: "601k", share: 5, spend: "$138.72" },
    { name: "papermark", id: "id_6qZf…", req: "412k", share: 3, spend: "$94.91" },
    { name: "formbricks", id: "id_1jHs…", req: "288k", share: 2, spend: "$66.31" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      {rows.map((r, i) => (
        <Link
          key={r.id}
          to="/v2/identity"
          className={`grid grid-cols-[1fr_auto_auto] items-center gap-8 px-7 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
        >
          <div className="min-w-0">
            <div className="truncate text-[15px] font-medium">{r.name}</div>
            <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{r.id}</div>
          </div>
          <div className="flex items-center gap-3">
            <span className="block h-1 w-24 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${r.share * 5}%` }} />
            </span>
            <span className="mono-num w-16 text-right text-[14px] text-fg">{r.req}</span>
          </div>
          <span className="mono-num w-20 text-right text-[13px] text-fg-muted">{r.spend}</span>
        </Link>
      ))}
    </div>
  );
}

function Onboarding() {
  const steps = [
    { done: true, title: "Created your first API", sub: "production-api · 2,847 keys" },
    { done: true, title: "Issued your first 1,000 keys", sub: "verifiable, with metadata" },
    { done: true, title: "Configured ratelimits", sub: "100 req/min default" },
    { done: false, title: "Add Slack alerts", sub: "leak detection, ratelimit spikes" },
    { done: false, title: "Set up audit-log export", sub: "S3, Snowflake, Datadog" },
    { done: false, title: "Invite a teammate", sub: "you're alone in this workspace" },
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-7">
      <div className="flex items-center justify-between gap-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">3 of 6 complete</div>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">Hide</a>
      </div>
      <div className="mt-4 mb-7 h-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-fg" style={{ width: "50%" }} />
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
        {steps.map((s, i) => (
          <a
            key={i}
            href="#"
            className={`flex items-center gap-3 rounded-md px-4 py-3 ${s.done ? "text-fg-muted" : "bg-surface-2 hover:bg-surface text-fg"}`}
          >
            <span
              className={`grid size-4 shrink-0 place-items-center rounded-full ${s.done ? "bg-green text-canvas" : "border border-line-strong text-fg-dim"}`}
            >
              {s.done ? (
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />
                </svg>
              ) : null}
            </span>
            <div className="min-w-0 flex-1">
              <div className={`text-[13px] ${s.done ? "" : "font-medium"}`}>{s.title}</div>
              <div className="mt-0.5 text-[11px] text-fg-dim">{s.sub}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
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
      { label: "Inbox", to: "/v2/inbox", desc: "Unified workspace inbox" },
    ],
  },
  {
    id: "apis",
    label: "APIs",
    tagline: "Issue and verify keys",
    links: [
      { label: "APIs", to: "/v2/api", desc: "Verifiable API namespaces" },
      { label: "Keys", to: "/v2/key", desc: "Issued keys with metadata" },
      { label: "Identities", to: "/v2/identity", desc: "Customers and machines" },
      { label: "Endpoints", to: "/v2/endpoint", desc: "Protected routes" },
      { label: "Playground", to: "/v2/playground", desc: "Try a verify call" },
    ],
  },
  {
    id: "gateway",
    label: "Gateway",
    tagline: "Edge routing and replay",
    links: [
      { label: "Gateways", to: "/v2/gateway", desc: "Managed edge gateways" },
      { label: "Replay", to: "/v2/replay", desc: "Replay traffic to a revision" },
    ],
  },
  {
    id: "deploys",
    label: "Deploys",
    tagline: "Ship and run code",
    links: [
      { label: "Deploys", to: "/v2/deploys", desc: "All deployments" },
      { label: "Deploy detail", to: "/v2/deploy", desc: "Single deployment" },
      { label: "Builds", to: "/v2/builds", desc: "Build runs" },
      { label: "Build detail", to: "/v2/build", desc: "Single build" },
      { label: "Pipelines", to: "/v2/pipelines", desc: "Promotion pipelines" },
      { label: "Environments", to: "/v2/environments", desc: "Prod, staging, preview" },
      { label: "Previews", to: "/v2/previews", desc: "PR previews" },
      { label: "Rollouts", to: "/v2/rollouts", desc: "Staged rollouts" },
      { label: "Artifacts", to: "/v2/artifacts", desc: "Build outputs" },
      { label: "Registry", to: "/v2/registry", desc: "Image registry" },
      { label: "Functions", to: "/v2/functions", desc: "Serverless functions" },
      { label: "Workers", to: "/v2/workers", desc: "Long-running workers" },
      { label: "Cron", to: "/v2/cron", desc: "Scheduled jobs" },
      { label: "Queues", to: "/v2/queues", desc: "Background queues" },
      { label: "Workflows", to: "/v2/workflows", desc: "Durable workflows" },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    tagline: "Data at rest",
    links: [
      { label: "Databases", to: "/v2/databases", desc: "Managed databases" },
      { label: "Database detail", to: "/v2/database", desc: "Single database" },
      { label: "KV", to: "/v2/kv", desc: "Key-value namespaces" },
      { label: "Edge Config", to: "/v2/edge-config", desc: "Read-optimized config" },
      { label: "Vectors", to: "/v2/vectors", desc: "Vector indexes" },
      { label: "Datasets", to: "/v2/datasets", desc: "Analytical datasets" },
      { label: "SQL", to: "/v2/sql", desc: "Run queries" },
    ],
  },
  {
    id: "observability",
    label: "Observability",
    tagline: "Logs, metrics, traces",
    links: [
      { label: "Logs", to: "/v2/logs", desc: "Live log tail" },
      { label: "Metrics", to: "/v2/metrics", desc: "Time-series metrics" },
      { label: "Dashboards", to: "/v2/dashboards", desc: "Saved dashboards" },
      { label: "Dashboard detail", to: "/v2/dashboard", desc: "Single dashboard" },
      { label: "Traces", to: "/v2/traces", desc: "Distributed traces" },
      { label: "Profiler", to: "/v2/profiler", desc: "Continuous profiling" },
      { label: "Errors", to: "/v2/errors", desc: "Error groups" },
      { label: "Drains", to: "/v2/drains", desc: "Forward to S3, Datadog" },
      { label: "SLOs", to: "/v2/slos", desc: "Service-level objectives" },
      { label: "Synthetics", to: "/v2/synthetics", desc: "Synthetic checks" },
      { label: "Topology", to: "/v2/topology", desc: "Service graph" },
      { label: "Timeline", to: "/v2/timeline", desc: "Incident timeline" },
    ],
  },
  {
    id: "alerts",
    label: "Alerts & incidents",
    tagline: "Catch and respond",
    links: [
      { label: "Alerts", to: "/v2/alerts", desc: "All alert state" },
      { label: "Alert detail", to: "/v2/alert", desc: "Single alert" },
      { label: "Alert rules", to: "/v2/alert-rules", desc: "Rule definitions" },
      { label: "Incidents", to: "/v2/incidents", desc: "Active and past" },
      { label: "Incident detail", to: "/v2/incident", desc: "Single incident" },
      { label: "On-call", to: "/v2/oncall", desc: "Schedules and escalation" },
      { label: "Runbooks", to: "/v2/runbooks", desc: "Response playbooks" },
      { label: "Postmortems", to: "/v2/postmortem", desc: "Postmortem write-ups" },
      { label: "Status pages", to: "/v2/statuspages", desc: "Status pages" },
      { label: "Chaos", to: "/v2/chaos", desc: "Failure injection" },
    ],
  },
  {
    id: "webhooks",
    label: "Webhooks",
    tagline: "Outbound events",
    links: [
      { label: "Webhooks", to: "/v2/webhooks", desc: "Webhook endpoints" },
      { label: "Webhook detail", to: "/v2/webhook", desc: "Delivery health" },
    ],
  },
  {
    id: "ai",
    label: "AI",
    tagline: "Models and prompts",
    links: [
      { label: "AI", to: "/v2/ai", desc: "AI gateway and routing" },
      { label: "Prompts", to: "/v2/prompts", desc: "Versioned prompt library" },
      { label: "Assistant", to: "/v2/assistant", desc: "Workspace assistant" },
      { label: "Advisor", to: "/v2/advisor", desc: "Cost and reliability advisor" },
    ],
  },
  {
    id: "network",
    label: "Network & secrets",
    tagline: "Edges and configuration",
    links: [
      { label: "Network", to: "/v2/network", desc: "Private networks" },
      { label: "DNS", to: "/v2/dns", desc: "DNS records" },
      { label: "CDN", to: "/v2/cdn", desc: "CDN configuration" },
      { label: "Secrets", to: "/v2/secrets", desc: "Secret store" },
      { label: "SSH", to: "/v2/ssh", desc: "SSH keys and bastion" },
      { label: "Flags", to: "/v2/flags", desc: "Feature flags" },
      { label: "Experiments", to: "/v2/experiments", desc: "A/B tests" },
    ],
  },
  {
    id: "audit",
    label: "Audit & compliance",
    tagline: "What happened, when",
    links: [
      { label: "Audit log", to: "/v2/audit", desc: "Every action recorded" },
      { label: "Compliance", to: "/v2/compliance", desc: "SOC 2, HIPAA, ISO" },
      { label: "Sessions", to: "/v2/sessions", desc: "Active member sessions" },
    ],
  },
  {
    id: "customers",
    label: "Customers",
    tagline: "Who uses you",
    links: [
      { label: "Customers", to: "/v2/customer", desc: "Accounts and contacts" },
      { label: "Tickets", to: "/v2/tickets", desc: "Support tickets" },
      { label: "Cost", to: "/v2/cost", desc: "Per-customer cost" },
      { label: "Capacity", to: "/v2/capacity", desc: "Capacity and forecast" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    tagline: "Workspace configuration",
    links: [
      { label: "General", to: "/v2/settings", desc: "Workspace identity" },
      { label: "Members", to: "/v2/settings/members", desc: "Invite teammates" },
      { label: "Roles", to: "/v2/settings/roles", desc: "Custom roles" },
      { label: "SSO & SAML", to: "/v2/settings/sso", desc: "Single sign-on" },
      { label: "Security", to: "/v2/settings/security", desc: "IP allowlists, 2FA" },
      { label: "API tokens", to: "/v2/settings/tokens", desc: "Personal and machine tokens" },
      { label: "Env vars", to: "/v2/settings/env-vars", desc: "Workspace variables" },
      { label: "Domains", to: "/v2/settings/domains", desc: "Custom domains" },
      { label: "Notifications", to: "/v2/settings/notifications", desc: "Email and Slack" },
      { label: "Integrations", to: "/v2/settings/integrations", desc: "Third-party tools" },
      { label: "Billing", to: "/v2/settings/billing", desc: "Plan and usage" },
      { label: "Invoices", to: "/v2/settings/invoices", desc: "Past invoices" },
      { label: "Usage", to: "/v2/settings/usage", desc: "Current period" },
      { label: "Budgets", to: "/v2/settings/budgets", desc: "Spend caps" },
      { label: "Quotas", to: "/v2/settings/quotas", desc: "Per-resource quotas" },
      { label: "Danger zone", to: "/v2/settings/danger", desc: "Destructive actions" },
    ],
  },
  {
    id: "more",
    label: "More",
    tagline: "Utilities and explorations",
    links: [
      { label: "Timewarp", to: "/v2/timewarp", desc: "Scrub through time" },
      { label: "Globe", to: "/v2/globe", desc: "Live request globe" },
      { label: "Command", to: "/v2/command", desc: "Workspace command surface" },
      { label: "Search", to: "/v2/search", desc: "Search every resource" },
      { label: "Changelog", to: "/v2/changelog", desc: "What shipped" },
      { label: "Onboarding", to: "/v2/onboarding", desc: "Re-run setup" },
      { label: "Member", to: "/v2/member", desc: "Personal profile" },
      { label: "Status", to: "/v2/status", desc: "Platform status" },
    ],
  },
];

function FeatureDirectory() {
  const totalPages = FEATURE_GROUPS.reduce((n, g) => n + g.links.length, 0);
  return (
    <section className="mt-4 mb-12">
      <div className="mb-8">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-dim">Directory</div>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">Browse all features</h2>
        <p className="mt-2 text-[14px] text-fg-muted">
          Every surface in this workspace, grouped — {totalPages} pages across {FEATURE_GROUPS.length} sections.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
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
      <div className="border-b border-line px-5 py-4">
        <div className="flex items-baseline justify-between">
          <h3 className="text-[14px] font-medium text-fg">{group.label}</h3>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            {group.links.length}
          </span>
        </div>
        <div className="mt-1 text-[12px] text-fg-muted">{group.tagline}</div>
      </div>
      <div>
        {group.links.map((link, i) => (
          <Link
            key={link.to}
            to={link.to as LinkProps["to"]}
            className={`flex flex-col gap-0.5 px-5 py-3 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="text-[13px] font-medium text-fg">{link.label}</span>
            <span className="text-[11px] leading-snug text-fg-dim">{link.desc}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
