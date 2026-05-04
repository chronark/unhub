import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/events")({
  component: EventsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
};

function EventsPage() {
  return (
    <div className="space-y-12">
      <Header />
      <Hero />
      <SecondaryStats />
      <TopicsSection />
      <SelectedTopicSection />
      <CrossWorkspace />
      <SchemaDiscovery />
      <LiveEventStream />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Event bus</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-3xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Event bus</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Publish events from your services and route them to functions, queues, and webhooks.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/v2/datasets" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export</Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Schemas</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New topic</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight: live throughput right now
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Right now</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
        <div className="bg-surface px-8 py-10">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Live throughput</span>
          </div>
          <div className="mt-5 flex items-baseline gap-3">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tighter">412</span>
            <span className="text-[18px] text-fg-muted">events / second</span>
          </div>
          <p className="mt-4 max-w-md text-[14px] leading-relaxed text-fg-muted">
            Peak today at <span className="font-mono text-fg">10:24 UTC</span>, driven by{" "}
            <span className="font-mono text-fg">key.verified</span>. Up{" "}
            <span className="text-green">12%</span> versus the prior 24h.
          </p>
          <svg viewBox="0 0 600 80" className="mt-6 w-full">
            <defs>
              <linearGradient id="hero-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.25" />
                <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,60 L40,58 L80,55 L120,52 L160,48 L200,44 L240,38 L280,32 L320,28 L360,18 L400,24 L440,30 L480,22 L520,18 L560,12 L600,16 L600,80 L0,80 Z"
              fill="url(#hero-grad)"
            />
            <path
              d="M0,60 L40,58 L80,55 L120,52 L160,48 L200,44 L240,38 L280,32 L320,28 L360,18 L400,24 L440,30 L480,22 L520,18 L560,12 L600,16"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.6"
            />
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
          </div>
        </div>
        <div className="bg-surface px-8 py-10">
          <Eyebrow>Events · 24h</Eyebrow>
          <div className="mt-3 mono-num text-[36px] font-semibold leading-none tracking-tighter">8.4M</div>
          <p className="mt-2 text-[13px] text-fg-muted">across 47 topics, fanned out to 412 subscribers</p>

          <div className="mt-8 border-t border-line pt-6">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-amber">Spike</span>
            </div>
            <p className="mt-2 text-[14px] leading-relaxed">
              <span className="font-mono text-fg">key.revoked</span> is firing at{" "}
              <span className="text-amber">4× normal</span> rate.
            </p>
            <a href="#" className="mt-3 inline-block text-[13px] text-fg-muted underline-offset-2 hover:text-fg hover:underline">Investigate spike</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SECONDARY STATS — 3 supporting metrics
   ========================================================================= */

function SecondaryStats() {
  const stats = [
    { lbl: "Topics", v: "47", sub: "4 added this week", tone: "fg" },
    { lbl: "Dead-letter", v: "412", sub: "78 added today · needs review", tone: "amber" },
    { lbl: "p99 fanout", v: "84", unit: "ms", sub: "p50 18ms · steady", tone: "fg" },
  ];
  return (
    <section>
      <Eyebrow>Health</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.lbl} className="bg-surface px-6 py-7">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{s.lbl}</div>
            <div className={`mono-num mt-2 text-[32px] font-semibold tracking-tighter ${s.tone === "amber" ? "text-amber" : ""}`}>
              {s.v}
              {s.unit && <span className="ml-1 text-[14px] font-normal text-fg-muted">{s.unit}</span>}
            </div>
            <div className="mt-2 text-[13px] text-fg-muted">{s.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TOPICS
   ========================================================================= */

type Retention = "7d" | "30d" | "forever";

type Topic = {
  name: string;
  schema: string;
  rate: number;
  rateLbl: string;
  subscribers: number;
  retention: Retention;
  lastEvent: string;
  owner: keyof typeof A;
  status: "ok" | "spike" | "quiet";
  selected?: boolean;
};

const TOPICS: Topic[] = [
  { name: "key.created", schema: "key_created.v3", rate: 142, rateLbl: "142 /s", subscribers: 10, retention: "30d", lastEvent: "now", owner: "chronark", status: "ok", selected: true },
  { name: "key.verified", schema: "key_verified.v2", rate: 412, rateLbl: "412 /s", subscribers: 14, retention: "7d", lastEvent: "now", owner: "ogzhan", status: "ok" },
  { name: "key.revoked", schema: "key_revoked.v3", rate: 84, rateLbl: "84 /s", subscribers: 12, retention: "30d", lastEvent: "now", owner: "chronark", status: "spike" },
  { name: "identity.created", schema: "identity_created.v2", rate: 4, rateLbl: "4 /s", subscribers: 9, retention: "30d", lastEvent: "8s", owner: "perkinsjr", status: "ok" },
  { name: "identity.updated", schema: "identity_updated.v2", rate: 18, rateLbl: "18 /s", subscribers: 6, retention: "30d", lastEvent: "2s", owner: "perkinsjr", status: "ok" },
  { name: "customer.upgraded", schema: "customer_upgraded.v1", rate: 1, rateLbl: "1 /s", subscribers: 8, retention: "forever", lastEvent: "47s", owner: "flo", status: "ok" },
  { name: "incident.opened", schema: "incident_opened.v1", rate: 0, rateLbl: "—", subscribers: 7, retention: "forever", lastEvent: "9m", owner: "imeyer", status: "quiet" },
  { name: "incident.resolved", schema: "incident_resolved.v1", rate: 0, rateLbl: "—", subscribers: 5, retention: "forever", lastEvent: "44m", owner: "imeyer", status: "quiet" },
  { name: "deploy.started", schema: "deploy_started.v2", rate: 0, rateLbl: "0.4 /s", subscribers: 11, retention: "30d", lastEvent: "12m", owner: "chronark", status: "ok" },
  { name: "deploy.succeeded", schema: "deploy_succeeded.v2", rate: 0, rateLbl: "0.4 /s", subscribers: 11, retention: "30d", lastEvent: "12m", owner: "chronark", status: "ok" },
  { name: "deploy.failed", schema: "deploy_failed.v2", rate: 0, rateLbl: "0.02 /s", subscribers: 11, retention: "30d", lastEvent: "1h", owner: "chronark", status: "ok" },
  { name: "policy.violated", schema: "policy_violated.v1", rate: 8, rateLbl: "8 /s", subscribers: 6, retention: "forever", lastEvent: "1s", owner: "ogzhan", status: "ok" },
  { name: "quota.exceeded", schema: "quota_exceeded.v2", rate: 12, rateLbl: "12 /s", subscribers: 9, retention: "30d", lastEvent: "now", owner: "perkinsjr", status: "ok" },
  { name: "payment.completed", schema: "payment_completed.v3", rate: 2, rateLbl: "2 /s", subscribers: 13, retention: "forever", lastEvent: "11s", owner: "flo", status: "ok" },
];

function TopicsSection() {
  return (
    <section>
      <SectionHeading
        eyebrow="Topics"
        title="47 topics, 412 subscribers"
        subtitle="Filter, search, and click any topic to inspect its subscribers and recent events."
      />
      <div className="mt-6 mb-5 flex flex-wrap items-center gap-2.5">
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
          {[["All", "47", true], ["High traffic", "8"], ["Spiking", "1"], ["Low volume", "12"]].map(([l, n, a]) => (
            <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
              {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
        <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          Search topics, subscribers, event-id or payload
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
        </div>
        <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:bg-surface-2">
          <option>Any retention</option>
          <option>7 days</option>
          <option>30 days</option>
          <option>Forever</option>
        </select>
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Owner: any</a>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_180px_100px_90px_80px_90px_46px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Topic</span>
          <span>Schema</span>
          <span className="text-right">Throughput</span>
          <span className="text-right">Subscribers</span>
          <span>Retention</span>
          <span>Last event</span>
          <span className="text-right">Owner</span>
        </div>
        {TOPICS.map((t) => <TopicRow key={t.name} t={t} />)}
      </div>
    </section>
  );
}

function TopicRow({ t }: { t: Topic }) {
  const tone =
    t.status === "spike" ? "text-amber" :
    t.status === "quiet" ? "text-fg-dim" :
    "text-fg";
  const dot =
    t.status === "spike" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" :
    t.status === "quiet" ? "bg-fg-dim" :
    "bg-green ring-3 ring-green/15";
  const cls = t.selected ? "bg-surface-2" : "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[1fr_180px_100px_90px_80px_90px_46px] items-center gap-4 border-t border-line/60 px-6 py-3.5 text-[13px] ${cls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
          <span className={`truncate font-mono font-medium ${tone}`}>{t.name}</span>
          {t.status === "spike" && (
            <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">4× spike</span>
          )}
        </div>
      </div>
      <Link to="/v2/datasets" className="truncate font-mono text-[12px] text-fg-muted hover:text-fg">{t.schema}</Link>
      <span className={`mono-num text-right ${t.status === "spike" ? "text-amber" : "text-fg"}`}>{t.rateLbl}</span>
      <span className="mono-num text-right text-fg">{t.subscribers}</span>
      <span className="font-mono text-[12px] text-fg-muted">{t.retention}</span>
      <span className="font-mono text-[12px] text-fg-dim">{t.lastEvent}</span>
      <span className="flex justify-end">
        <img src={A[t.owner]} alt={t.owner} className="size-5 rounded-full" />
      </span>
    </div>
  );
}

/* =========================================================================
   SELECTED TOPIC: key.created
   ========================================================================= */

function SelectedTopicSection() {
  return (
    <section>
      <SectionHeading
        eyebrow="Selected topic"
        title="key.created"
        subtitle="Inspect routing, schema, subscribers, samples, and dead-letter for this topic."
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-6 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <h3 className="font-mono text-[15px] font-medium">key.created</h3>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">v3</span>
          <span className="font-mono text-[12px] text-fg-muted">10 subscribers · 142 /s · 30d retention</span>
          <Link to="/v2/datasets" className="font-mono text-[12px] text-fg-muted hover:text-fg">schema ↗</Link>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Replay</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Add subscriber</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/15">Quarantine</button>
        </div>
      </div>

      <div className="mt-8">
        <Eyebrow>Subscribers</Eyebrow>
        <p className="mt-2 text-[14px] text-fg-muted">10 subscribers · 1 paused · 1 degraded</p>
        <Subscribers />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.1fr_1fr]">
        <SchemaDefinition />
        <RoutingRules />
      </div>

      <div className="mt-8">
        <Eyebrow>Recent events</Eyebrow>
        <p className="mt-2 text-[14px] text-fg-muted">8 of 142,612 today · sample window 1m</p>
        <SampleEvents />
      </div>

      <div className="mt-8">
        <Eyebrow tone="red">Dead-letter</Eyebrow>
        <p className="mt-2 text-[14px] text-fg-muted">12 events failed all retries · per-subscriber DLQ</p>
        <DLQSection />
      </div>

      <div className="mt-8">
        <Eyebrow>Replay</Eyebrow>
        <p className="mt-2 text-[14px] text-fg-muted">Backfill a subscriber by replaying a window of past events.</p>
        <ReplayCard />
      </div>
    </section>
  );
}

/* =========================================================================
   SUBSCRIBERS TABLE
   ========================================================================= */

type SubKind = "HTTP" | "Function" | "Queue" | "Worker" | "Webhook" | "Workflow";

type Subscriber = {
  id: string;
  name: string;
  link: string;
  kind: SubKind;
  filter: string;
  successBars: number[];
  retries: number;
  dlq: number;
  status: "active" | "paused" | "degraded";
};

const SUBS: Subscriber[] = [
  { id: "sub_3kFq8nR2", name: "send-welcome-email", link: "/v2/functions", kind: "Function", filter: "event.data.plan != \"free\"", successBars: [100, 100, 100, 99, 100, 100, 100, 100], retries: 4, dlq: 0, status: "active" },
  { id: "sub_8nR2Tq4m", name: "audit-emit", link: "/v2/audit", kind: "Queue", filter: "*", successBars: [100, 100, 100, 100, 100, 100, 100, 100], retries: 0, dlq: 0, status: "active" },
  { id: "sub_4mKfJa6B", name: "stripe-create-customer", link: "/v2/webhooks", kind: "Webhook", filter: "event.data.plan == \"enterprise\" || event.data.plan == \"pro\"", successBars: [100, 99, 100, 100, 100, 100, 100, 100], retries: 12, dlq: 2, status: "active" },
  { id: "sub_2pLwSm9a", name: "datadog-forward", link: "/v2/drains", kind: "HTTP", filter: "*", successBars: [100, 100, 100, 100, 100, 100, 100, 100], retries: 0, dlq: 0, status: "active" },
  { id: "sub_7zJmRb1x", name: "ai-classify-intent", link: "/v2/functions", kind: "Function", filter: "event.data.source == \"signup-flow\"", successBars: [100, 100, 99, 100, 100, 99, 100, 100], retries: 18, dlq: 1, status: "active" },
  { id: "sub_5xVnPlKj", name: "billing-add-line-item", link: "/v2/workflows", kind: "Workflow", filter: "event.data.plan != \"free\"", successBars: [100, 100, 100, 100, 100, 100, 100, 100], retries: 0, dlq: 0, status: "active" },
  { id: "sub_9wQrKn3v", name: "support-introduce-customer-success", link: "/v2/workflows", kind: "Workflow", filter: "event.data.plan == \"enterprise\"", successBars: [100, 100, 100, 100, 100, 100, 100, 100], retries: 0, dlq: 0, status: "active" },
  { id: "sub_6kGhFs2r", name: "search-index-update", link: "/v2/workers", kind: "Worker", filter: "*", successBars: [99, 99, 100, 99, 100, 99, 100, 99], retries: 24, dlq: 0, status: "degraded" },
  { id: "sub_1aBcDeFg", name: "internal-slack-bridge", link: "/v2/webhooks", kind: "Webhook", filter: "event.data.plan == \"enterprise\"", successBars: [100, 100, 100, 100, 100, 100, 100, 100], retries: 0, dlq: 0, status: "paused" },
  { id: "sub_4xKfJa6B", name: "fireworks-customer-webhook", link: "/v2/webhooks", kind: "Webhook", filter: "event.data.email contains \"@fireworks.ai\"", successBars: [100, 100, 100, 100, 100, 100, 99, 100], retries: 2, dlq: 9, status: "active" },
];

function Subscribers() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[1fr_90px_1fr_120px_70px_60px_90px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Name</span>
        <span>Endpoint</span>
        <span>Filter</span>
        <span>Delivery · 7d</span>
        <span className="text-right">Retries</span>
        <span className="text-right">DLQ</span>
        <span className="text-right">Status</span>
      </div>
      {SUBS.map((s) => <SubscriberRow key={s.id} s={s} />)}
    </div>
  );
}

function SubscriberRow({ s }: { s: Subscriber }) {
  const kindCls =
    s.kind === "HTTP" ? "border-blue/30 text-blue bg-blue/[0.04]" :
    s.kind === "Function" ? "border-cyan/30 text-cyan bg-cyan/[0.04]" :
    s.kind === "Queue" ? "border-red/30 text-red bg-red/[0.04]" :
    s.kind === "Worker" ? "border-purple/30 text-purple bg-purple/[0.04]" :
    s.kind === "Webhook" ? "border-amber/30 text-amber bg-amber/[0.04]" :
    "border-green/30 text-green bg-green/[0.04]";
  const statusCls =
    s.status === "active" ? "text-green" :
    s.status === "degraded" ? "text-amber" :
    "text-fg-dim";
  const statusDot =
    s.status === "active" ? "bg-green" :
    s.status === "degraded" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <div className="grid grid-cols-[1fr_90px_1fr_120px_70px_60px_90px] items-center gap-4 border-t border-line/60 px-6 py-3.5 text-[12px] hover:bg-surface-2">
      <div className="min-w-0">
        <Link to={s.link} className="truncate text-[13px] font-medium text-fg hover:underline">{s.name}</Link>
        <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{s.id}</div>
      </div>
      <span className={`rounded border px-1.5 py-px text-center font-mono text-[10px] uppercase tracking-wider ${kindCls}`}>{s.kind}</span>
      <span className="truncate font-mono text-[11px] text-fg-muted">{s.filter}</span>
      <span className="flex h-5 items-end gap-[2px]">
        {s.successBars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${b < 70 ? "bg-red" : b < 95 ? "bg-amber" : "bg-green"}`}
            style={{ height: `${Math.max(10, b)}%`, opacity: 0.8 }}
          />
        ))}
      </span>
      <span className={`mono-num text-right ${s.retries > 10 ? "text-amber" : "text-fg-dim"}`}>{s.retries}</span>
      <span className={`mono-num text-right ${s.dlq > 0 ? "text-red" : "text-fg-dim"}`}>{s.dlq}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${statusDot}`} />
        {s.status}
      </span>
    </div>
  );
}

/* =========================================================================
   SCHEMA DEFINITION
   ========================================================================= */

function SchemaDefinition() {
  return (
    <div className="bg-surface px-6 py-6">
      <Eyebrow>Schema · key_created.v3</Eyebrow>
      <p className="mt-2 text-[13px] text-fg-muted">CloudEvents 1.0 · forward-compatible evolution</p>
      <pre className="mt-4 overflow-x-auto rounded-md border border-line bg-surface-2 px-4 py-3.5 font-mono text-[11.5px] leading-relaxed">
{`{
  `}<span className="text-cyan">"id"</span>{`:          `}<span className="text-amber">"string"</span>{` `}<span className="text-fg-dim">// ulid</span>{`
  `}<span className="text-cyan">"source"</span>{`:      `}<span className="text-amber">"string"</span>{` `}<span className="text-fg-dim">// "unkey/api"</span>{`
  `}<span className="text-cyan">"specversion"</span>{`: `}<span className="text-amber">"1.0"</span>{`
  `}<span className="text-cyan">"type"</span>{`:        `}<span className="text-amber">"key.created"</span>{`
  `}<span className="text-cyan">"time"</span>{`:        `}<span className="text-amber">"string"</span>{`     `}<span className="text-fg-dim">// rfc3339</span>{`
  `}<span className="text-cyan">"datacontenttype"</span>{`: `}<span className="text-amber">"application/json"</span>{`
  `}<span className="text-cyan">"data"</span>{`: {
    `}<span className="text-cyan">"keyId"</span>{`:        `}<span className="text-amber">"string"</span>{` `}<span className="text-fg-dim">// key_xxx</span>{`
    `}<span className="text-cyan">"identityId"</span>{`:   `}<span className="text-amber">"string"</span>{`
    `}<span className="text-cyan">"plan"</span>{`:         `}<span className="text-amber">"enum"</span>{` `}<span className="text-fg-dim">// free|pro|enterprise</span>{`
    `}<span className="text-cyan">"prefix"</span>{`:       `}<span className="text-amber">"string"</span>{`
    `}<span className="text-cyan">"expires"</span>{`:      `}<span className="text-amber">"number | null"</span>{`
    `}<span className="text-cyan">"environment"</span>{`:  `}<span className="text-amber">"string"</span>{`
    `}<span className="text-cyan">"meta"</span>{`:         `}<span className="text-amber">"object"</span>{`
    `}<span className="text-cyan">"actor"</span>{`: { `}<span className="text-cyan">"type"</span>{`, `}<span className="text-cyan">"id"</span>{` }
  }
}`}
      </pre>
      <Link to="/v2/datasets" className="mt-3 inline-block text-[12px] text-fg-muted underline-offset-2 hover:text-fg hover:underline">Edit schema →</Link>
    </div>
  );
}

/* =========================================================================
   ROUTING RULES — visual fanout
   ========================================================================= */

function RoutingRules() {
  const rules = [
    { match: "event.data.plan == \"enterprise\"", count: 8, share: 14 },
    { match: "event.data.plan == \"pro\"", count: 6, share: 28 },
    { match: "event.data.plan == \"free\"", count: 4, share: 56 },
    { match: "*", count: 10, share: 100 },
  ];
  const fanout = [
    { name: "stripe-create-customer", kind: "Webhook", share: 18, color: "var(--color-amber)" },
    { name: "send-welcome-email", kind: "Function", share: 32, color: "var(--color-cyan)" },
    { name: "audit-emit", kind: "Queue", share: 100, color: "var(--color-red)" },
    { name: "datadog-forward", kind: "HTTP", share: 100, color: "var(--color-blue)" },
  ];
  return (
    <div className="bg-surface px-6 py-6">
      <Eyebrow>Routing rules</Eyebrow>
      <p className="mt-2 text-[13px] text-fg-muted">CEL expressions matched at publish time</p>

      <div className="mt-4 overflow-hidden rounded-md border border-line bg-surface-2 font-mono text-[11.5px]">
        <div className="grid grid-cols-[1fr_60px_60px] gap-2 border-b border-line bg-surface px-3 py-2 text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Match</span>
          <span className="text-right">Subs</span>
          <span className="text-right">Share</span>
        </div>
        {rules.map((r) => (
          <div key={r.match} className="grid grid-cols-[1fr_60px_60px] gap-2 border-b border-line/40 px-3 py-2 last:border-b-0">
            <span className="truncate text-cyan">{r.match}</span>
            <span className="mono-num text-right text-fg">{r.count}</span>
            <span className="mono-num text-right text-fg-muted">{r.share}%</span>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Eyebrow>Fanout · current minute</Eyebrow>
        <svg viewBox="0 0 320 200" className="mt-3 w-full">
          <defs>
            <marker id="ev-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
            </marker>
          </defs>
          <rect x="6" y="84" width="80" height="32" rx="6" fill="var(--color-surface-2)" stroke="var(--color-cyan)" strokeWidth="1.4" />
          <text x="46" y="96" textAnchor="middle" fontSize="10" fill="var(--color-cyan)" className="font-mono" fontWeight="600">key.created</text>
          <text x="46" y="108" textAnchor="middle" fontSize="8" fill="var(--color-fg-muted)" className="font-mono">142/s</text>
          {fanout.map((f, i) => {
            const y = 30 + i * 40;
            const w = Math.max(1.4, (f.share / 100) * 4);
            return (
              <g key={f.name}>
                <path
                  d={`M 86 100 C 160 100, 180 ${y + 10}, 230 ${y + 10}`}
                  fill="none"
                  stroke={f.color}
                  strokeWidth={w}
                  opacity="0.7"
                  markerEnd="url(#ev-arrow)"
                />
                <rect x="232" y={y} width="84" height="20" rx="4" fill="var(--color-surface-2)" stroke={f.color} strokeWidth="1" />
                <text x="274" y={y + 10} textAnchor="middle" fontSize="8.5" fill="var(--color-fg)" className="font-mono">{f.name.length > 14 ? f.name.slice(0, 13) + "…" : f.name}</text>
                <text x="274" y={y + 18} textAnchor="middle" fontSize="7" fill="var(--color-fg-muted)" className="font-mono">{f.kind} · {f.share}%</text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

/* =========================================================================
   SAMPLE EVENTS
   ========================================================================= */

const SAMPLE_EVENTS = [
  { id: "evt_8nRqZ2fLp7Vm", time: "10:42:18.421", source: "unkey/api", payload: '{"keyId":"key_3kFq","identityId":"ident_8nR","plan":"enterprise"}', match: "10/10" },
  { id: "evt_4xKf2pNm9bQr", time: "10:42:18.183", source: "unkey/api", payload: '{"keyId":"key_4mK","identityId":"ident_4xK","plan":"pro"}', match: "8/10" },
  { id: "evt_2pLwSm9aQ4nM", time: "10:42:17.911", source: "unkey/sdk", payload: '{"keyId":"key_2pL","identityId":"ident_2p4","plan":"free"}', match: "6/10" },
  { id: "evt_7zJmRb1xKvBp", time: "10:42:17.612", source: "unkey/api", payload: '{"keyId":"key_7zJ","identityId":"ident_7zJ","plan":"pro"}', match: "8/10" },
  { id: "evt_9wQrKn3vYsLb", time: "10:42:17.412", source: "unkey/api", payload: '{"keyId":"key_9wQ","identityId":"ident_9wK","plan":"enterprise"}', match: "10/10" },
  { id: "evt_6kGhFs2rTmNa", time: "10:42:17.221", source: "unkey/cli", payload: '{"keyId":"key_6kG","identityId":"ident_6kG","plan":"free"}', match: "6/10" },
  { id: "evt_1aBcDeFgHiJk", time: "10:42:16.912", source: "unkey/api", payload: '{"keyId":"key_1aB","identityId":"ident_1aB","plan":"pro"}', match: "8/10" },
  { id: "evt_4xKfJa6BvqRB", time: "10:42:16.711", source: "unkey/api", payload: '{"keyId":"key_4xK","identityId":"ident_4xK","plan":"enterprise"}', match: "10/10" },
];

function SampleEvents() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[160px_110px_120px_1fr_70px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ID</span>
        <span>Time</span>
        <span>Source</span>
        <span>Payload</span>
        <span className="text-right">Matched</span>
      </div>
      {SAMPLE_EVENTS.map((e) => (
        <div key={e.id} className="grid grid-cols-[160px_110px_120px_1fr_70px] items-center gap-4 border-t border-line/60 px-6 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="truncate text-fg">{e.id}</span>
          <span className="text-fg-dim">{e.time}</span>
          <span className="text-fg-muted">{e.source}</span>
          <span className="truncate text-fg-muted">{e.payload}</span>
          <span className="mono-num text-right text-cyan">{e.match}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   DLQ
   ========================================================================= */

function DLQSection() {
  const dlq = [
    { id: "evt_8nR2T9pX", target: "stripe-create-customer", reason: "subscriber returned 503 · upstream offline", attempts: 5, age: "2h" },
    { id: "evt_4mKf2k8n", target: "fireworks-customer-webhook", reason: "max retries exceeded · 30s timeout", attempts: 5, age: "3h" },
    { id: "evt_2pLwQs4r", target: "internal-slack-bridge", reason: "subscriber returned 401 · auth failure", attempts: 3, age: "4h" },
    { id: "evt_7zJmTb9k", target: "ai-classify-intent", reason: "function deadline 30s exceeded", attempts: 5, age: "5h" },
    { id: "evt_9wQrYn2v", target: "search-index-update", reason: "queue full · publish rejected", attempts: 1, age: "5h" },
    { id: "evt_6kGhPs2r", target: "stripe-create-customer", reason: "subscriber returned 503 · upstream offline", attempts: 5, age: "6h" },
    { id: "evt_3kFq8nR2", target: "fireworks-customer-webhook", reason: "max retries exceeded · 30s timeout", attempts: 5, age: "7h" },
    { id: "evt_8nR2Tq4m", target: "send-welcome-email", reason: "schema validation failed · plan field missing", attempts: 1, age: "8h" },
    { id: "evt_4xKfJa6B", target: "stripe-create-customer", reason: "subscriber returned 503 · upstream offline", attempts: 5, age: "9h" },
    { id: "evt_5xVnPlKj", target: "fireworks-customer-webhook", reason: "max retries exceeded · 30s timeout", attempts: 5, age: "11h" },
    { id: "evt_1aBcDeFg", target: "ai-classify-intent", reason: "function deadline 30s exceeded", attempts: 5, age: "13h" },
    { id: "evt_4xKfJa9B", target: "search-index-update", reason: "subscriber returned 502 · gateway error", attempts: 3, age: "16h" },
  ];
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-red ring-3 ring-red/15" />
          <span className="font-mono text-[11px] uppercase tracking-wider text-red">12 failed</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/15">Replay all</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[150px_200px_1fr_70px_60px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ID</span>
        <span>Target</span>
        <span>Reason</span>
        <span className="text-right">Attempts</span>
        <span className="text-right">Age</span>
      </div>
      {dlq.map((d) => (
        <div key={d.id} className="grid grid-cols-[150px_200px_1fr_70px_60px] items-center gap-4 border-t border-line/60 px-6 py-3 font-mono text-[12px] hover:bg-surface-2">
          <span className="truncate text-fg">{d.id}</span>
          <span className="truncate text-fg-muted">{d.target}</span>
          <span className="truncate text-red">{d.reason}</span>
          <span className="mono-num text-right text-amber">#{d.attempts}</span>
          <span className="text-right text-fg-dim">{d.age}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   REPLAY CARD
   ========================================================================= */

function ReplayCard() {
  return (
    <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.3fr_1fr]">
      <div className="bg-surface px-6 py-6">
        <Eyebrow>Replay window</Eyebrow>
        <p className="mt-2 text-[13px] text-fg-muted">Useful when adding a new subscriber to backfill events.</p>
        <div className="mt-4 rounded-md border border-line bg-surface-2 p-4">
          <div className="mb-3 flex items-end justify-between">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">From</div>
              <div className="mono-num mt-1 text-[15px] text-fg">2026-04-30 00:00 UTC</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">To</div>
              <div className="mono-num mt-1 text-[15px] text-fg">2026-05-01 00:00 UTC</div>
            </div>
          </div>
          <svg viewBox="0 0 400 36" className="w-full">
            <line x1="4" y1="20" x2="396" y2="20" stroke="var(--color-line-strong)" strokeWidth="1" />
            {Array.from({ length: 24 }).map((_, i) => {
              const h = 4 + ((i * 17) % 18);
              return <rect key={i} x={4 + i * 16.3} y={20 - h} width="11" height={h} fill="var(--color-fg-dim)" opacity="0.5" />;
            })}
            <rect x="4" y="6" width="96" height="22" fill="var(--color-cyan)" opacity="0.18" stroke="var(--color-cyan)" strokeWidth="1" />
            <text x="52" y="22" textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono">412k events</text>
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
          </div>
        </div>
      </div>
      <div className="bg-surface px-6 py-6">
        <Eyebrow>Target subscriber</Eyebrow>
        <div className="mt-4 rounded-md border border-line bg-surface-2 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-cyan" />
            <span className="font-mono text-[13px] text-fg">ai-classify-intent</span>
            <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.04] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">Function</span>
          </div>
          <div className="mt-1.5 font-mono text-[11px] text-fg-dim">412,142 events match filter</div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] hover:bg-surface-2">Dry run</button>
          <button className="flex-1 rounded-md border border-fg bg-fg px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">Replay</button>
        </div>
        <p className="mt-3 text-[11px] text-fg-muted">Delivers in publish-time order, idempotency on event-id.</p>
      </div>
    </div>
  );
}

/* =========================================================================
   CROSS-WORKSPACE
   ========================================================================= */

function CrossWorkspace() {
  const targets = [
    { name: "customer-fwks-events", workspace: "fireworks-ai/internal", events: "key.* + payment.completed", lastDelivery: "11s", latency: "84ms", status: "ok" },
    { name: "partner-stripe-bridge", workspace: "stripe-shared/billing-events", events: "customer.upgraded + payment.completed", lastDelivery: "4s", latency: "112ms", status: "ok" },
    { name: "monitoring-vault", workspace: "datadog-org/audit-mirror", events: "*", lastDelivery: "2s", latency: "47ms", status: "ok" },
    { name: "compliance-archive", workspace: "vanta-shared/audit-stream", events: "key.created + key.revoked + identity.*", lastDelivery: "5m", latency: "—", status: "degraded" },
  ];
  return (
    <section>
      <SectionHeading
        eyebrow="Cross-workspace"
        title="External destinations"
        subtitle="4 workspaces receive events via signed JWT with 5min clock-skew tolerance."
        action={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Add destination</button>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {targets.map((t) => {
          const dot = t.status === "ok" ? "bg-green ring-3 ring-green/15" : "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]";
          const tone = t.status === "ok" ? "text-green" : "text-amber";
          return (
            <div key={t.name} className="bg-surface px-6 py-5 hover:bg-surface-2">
              <div className="flex items-center gap-2.5">
                <span className={`size-1.5 rounded-full ${dot}`} />
                <span className="truncate text-[14px] font-medium text-fg">{t.name}</span>
                <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${tone}`}>{t.status}</span>
              </div>
              <div className="mt-2 font-mono text-[11px] text-fg-dim">{t.workspace}</div>
              <div className="mt-3 truncate font-mono text-[12px] text-fg-muted">{t.events}</div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px]">
                <span className="text-fg-dim">last {t.lastDelivery}</span>
                <span className="mono-num text-fg">{t.latency}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   SCHEMA DISCOVERY
   ========================================================================= */

function SchemaDiscovery() {
  const observed = [
    { name: "vector.embedding.created", count: 42184 },
    { name: "ratelimit.bucket.replenished", count: 18421 },
    { name: "build.log.line", count: 412842 },
    { name: "agent.tool.invoked", count: 8412 },
  ];
  return (
    <section>
      <SectionHeading
        eyebrow="Schema discovery"
        title="4 unregistered schemas"
        subtitle="47 distinct schemas observed in the last 24h. Register the new ones to enable validation and routing."
        action={
          <Link to="/v2/datasets" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Register all</Link>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
        {observed.map((o) => (
          <div key={o.name} className="bg-surface px-6 py-5 hover:bg-surface-2">
            <div className="flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-amber" />
              <span className="truncate font-mono text-[13px] text-fg">{o.name}</span>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">events seen</span>
              <span className="mono-num text-[15px] text-fg-muted">{o.count.toLocaleString()}</span>
            </div>
            <button className="mt-4 w-full rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Infer schema</button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   LIVE EVENT STREAM
   ========================================================================= */

const LIVE_EVENTS: Array<{ ts: string; topic: string; id: string; source: string; matched: string; latency: string }> = [
  { ts: "10:42:18.612", topic: "key.verified", id: "evt_8nR2Tq4m", source: "unkey/api", matched: "14/14", latency: "8ms" },
  { ts: "10:42:18.503", topic: "key.created", id: "evt_8nRqZ2fLp7Vm", source: "unkey/api", matched: "10/10", latency: "11ms" },
  { ts: "10:42:18.421", topic: "ratelimit.exceeded", id: "evt_3kFq8nR2", source: "unkey/edge", matched: "9/9", latency: "4ms" },
  { ts: "10:42:18.318", topic: "key.verified", id: "evt_4xKf2pNm9bQr", source: "unkey/api", matched: "14/14", latency: "9ms" },
  { ts: "10:42:18.211", topic: "policy.violated", id: "evt_2pLwSm9aQ4nM", source: "unkey/gateway", matched: "6/6", latency: "12ms" },
  { ts: "10:42:18.183", topic: "key.created", id: "evt_7zJmRb1xKvBp", source: "unkey/api", matched: "10/10", latency: "11ms" },
  { ts: "10:42:18.141", topic: "deploy.succeeded", id: "evt_9wQrKn3vYsLb", source: "unkey/build", matched: "11/11", latency: "47ms" },
  { ts: "10:42:18.092", topic: "identity.updated", id: "evt_6kGhFs2rTmNa", source: "unkey/api", matched: "6/6", latency: "8ms" },
  { ts: "10:42:18.044", topic: "key.verified", id: "evt_1aBcDeFgHiJk", source: "unkey/sdk", matched: "14/14", latency: "9ms" },
  { ts: "10:42:17.911", topic: "key.revoked", id: "evt_4xKfJa6BvqRB", source: "unkey/api", matched: "12/12", latency: "14ms" },
  { ts: "10:42:17.844", topic: "quota.exceeded", id: "evt_5xVnPlKj", source: "unkey/edge", matched: "9/9", latency: "6ms" },
  { ts: "10:42:17.722", topic: "key.verified", id: "evt_8mRpTq4n", source: "unkey/api", matched: "14/14", latency: "11ms" },
  { ts: "10:42:17.612", topic: "payment.completed", id: "evt_3kFq2nR8", source: "stripe/sync", matched: "13/13", latency: "84ms" },
  { ts: "10:42:17.503", topic: "key.verified", id: "evt_4mKfJa6B", source: "unkey/api", matched: "14/14", latency: "9ms" },
  { ts: "10:42:17.412", topic: "key.created", id: "evt_2pLwSm9a", source: "unkey/api", matched: "10/10", latency: "12ms" },
  { ts: "10:42:17.318", topic: "audit.entry", id: "evt_7zJmRb1x", source: "unkey/audit", matched: "5/5", latency: "4ms" },
];

function LiveEventStream() {
  return (
    <section>
      <SectionHeading
        eyebrow="Live stream"
        title="Workspace tail"
        subtitle="Every event published right now, across all 47 topics. Tail of 8.4M / 24h."
        action={
          <Link to="/v2/logs" className="text-[13px] font-medium text-fg-muted hover:text-fg">Open logs →</Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line px-6 py-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Live</span>
        </div>
        <div className="grid grid-cols-[110px_180px_200px_120px_90px_70px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>Topic</span>
          <span>Event ID</span>
          <span>Source</span>
          <span className="text-right">Matched</span>
          <span className="text-right">Latency</span>
        </div>
        {LIVE_EVENTS.map((e, i) => (
          <div
            key={e.id + i}
            className={`grid grid-cols-[110px_180px_200px_120px_90px_70px] items-center gap-4 border-t border-line/60 px-6 py-2.5 font-mono text-[12px] ${i === 0 ? "bg-cyan/[0.03]" : "hover:bg-surface-2"}`}
          >
            <span className="text-fg-dim">{e.ts}</span>
            <span className="truncate text-fg">{e.topic}</span>
            <span className="truncate text-fg-muted">{e.id}</span>
            <span className="text-fg-muted">{e.source}</span>
            <span className="mono-num text-right text-cyan">{e.matched}</span>
            <span className="mono-num text-right text-fg-muted">{e.latency}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children, tone }: { children: React.ReactNode; tone?: "red" }) {
  const cls = tone === "red" ? "text-red" : "text-fg-muted";
  return (
    <div className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${cls}`}>
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-3 text-[28px] font-semibold leading-tight tracking-tighter">{title}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{subtitle}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
