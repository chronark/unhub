import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/workers")({
  component: WorkersList,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  imeyer: "https://avatars.githubusercontent.com/u/78000?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function WorkersList() {
  return (
    <>
      <Header />
      <KpiStrip />
      <PoolGrid />
      <SelectedPool />
      <ScalingFeed />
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
          <span className="text-fg">Workers</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Workers</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">14</strong> worker pools ·{" "}
          <strong className="text-fg">142</strong> instances total ·{" "}
          <strong className="text-amber">4 scaling events</strong> in last 24h
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Autoscaling</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New pool</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Worker pools", v: "14", delta: "10 healthy · 1 scaling · 1 degraded", spark: "M0,15 L20,15 L40,15 L60,15 L80,15" },
    { lbl: "Instances", v: "142", delta: "12 added · 4 removed last 24h", spark: "M0,18 L20,17 L40,15 L60,12 L80,10" },
    { lbl: "Throughput", v: "1.4k", unit: "msg/s", delta: "across all consumers", up: true, spark: "M0,18 L20,15 L40,13 L60,11 L80,9" },
    { lbl: "CPU avg", v: "47", unit: "%", delta: "p95 78% · 1 over budget", spark: "M0,14 L20,12 L40,15 L60,11 L80,13" },
    { lbl: "Failures · 24h", v: "1,842", delta: "0.45% of throughput", color: "amber" as const, spark: "M0,18 L20,17 L40,15 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

type Pool = {
  name: string;
  desc: string;
  queues: string[];
  concurrency: number;
  regions: string[];
  rate: string;
  spark: string;
  version: string;
  lastDeploy: string;
  status: "healthy" | "scaling" | "degraded";
  scalingNote?: string;
  selected?: boolean;
};

const POOLS: Pool[] = [
  {
    name: "email-worker",
    desc: "Sends transactional + digest emails via Resend",
    queues: ["send-email"],
    concurrency: 4,
    regions: ["us-east-1", "eu-west-1"],
    rate: "84 msg/s",
    spark: "M0,12 L10,11 L20,10 L30,12 L40,11 L50,10 L60,12 L70,11 L80,10",
    version: "v1.4.2",
    lastDeploy: "2h ago",
    status: "healthy",
    selected: true,
  },
  {
    name: "stripe-sync-worker",
    desc: "Subscription + invoice sync to billing pipeline",
    queues: ["sync-stripe"],
    concurrency: 2,
    regions: ["us-east-1"],
    rate: "12 msg/s",
    spark: "M0,12 L10,12 L20,11 L30,12 L40,14 L50,13 L60,15 L70,14 L80,16",
    version: "v0.9.1",
    lastDeploy: "1d ago",
    status: "healthy",
  },
  {
    name: "webhook-dispatch-worker",
    desc: "Dispatches outbound webhook deliveries · scaling up",
    queues: ["process-webhook"],
    concurrency: 13,
    regions: ["us-east-1", "eu-west-1", "ap-south-1"],
    rate: "412 msg/s",
    spark: "M0,18 L10,16 L20,14 L30,12 L40,9 L50,7 L60,5 L70,3 L80,2",
    version: "v2.1.0",
    lastDeploy: "47m ago",
    status: "scaling",
    scalingNote: "+5 instances over last 5m due to backlog",
  },
  {
    name: "audit-emit-worker",
    desc: "Append-only audit log → S3 + ClickHouse",
    queues: ["audit-emit"],
    concurrency: 4,
    regions: ["us-east-1", "eu-west-1"],
    rate: "184 msg/s",
    spark: "M0,12 L10,11 L20,10 L30,11 L40,10 L50,9 L60,10 L70,9 L80,10",
    version: "v1.0.4",
    lastDeploy: "3d ago",
    status: "healthy",
  },
  {
    name: "ai-inference-worker",
    desc: "Async LLM completions (queued under quota)",
    queues: ["ai-inference"],
    concurrency: 6,
    regions: ["us-east-1", "eu-west-1"],
    rate: "12 msg/s",
    spark: "M0,12 L10,13 L20,12 L30,11 L40,12 L50,11 L60,12 L70,11 L80,12",
    version: "v0.3.8",
    lastDeploy: "5h ago",
    status: "healthy",
  },
  {
    name: "thumbnail-worker",
    desc: "Image resize + CDN warmup (Sharp)",
    queues: ["thumbnail-generate"],
    concurrency: 2,
    regions: ["us-east-1"],
    rate: "8 msg/s",
    spark: "M0,14 L10,13 L20,14 L30,13 L40,14 L50,13 L60,14 L70,13 L80,14",
    version: "v1.2.1",
    lastDeploy: "yesterday",
    status: "healthy",
  },
  {
    name: "billing-events-worker",
    desc: "Usage events for metered billing",
    queues: ["billing-events"],
    concurrency: 2,
    regions: ["us-east-1"],
    rate: "47 msg/s",
    spark: "M0,13 L10,12 L20,13 L30,12 L40,13 L50,12 L60,13 L70,12 L80,13",
    version: "v0.7.0",
    lastDeploy: "12h ago",
    status: "healthy",
  },
  {
    name: "session-cleanup-worker",
    desc: "Drains expired sessions on schedule",
    queues: ["session-cleanup"],
    concurrency: 1,
    regions: ["us-east-1", "eu-west-1"],
    rate: "—",
    spark: "M0,15 L10,15 L20,15 L30,15 L40,15 L50,15 L60,15 L70,15 L80,15",
    version: "v0.4.2",
    lastDeploy: "2w ago",
    status: "healthy",
  },
  {
    name: "search-index-worker",
    desc: "Async typesense / meilisearch indexing",
    queues: ["reindex-search"],
    concurrency: 3,
    regions: ["us-east-1"],
    rate: "47 msg/s",
    spark: "M0,14 L10,13 L20,12 L30,13 L40,12 L50,11 L60,12 L70,13 L80,12",
    version: "v1.1.7",
    lastDeploy: "4d ago",
    status: "healthy",
  },
  {
    name: "reconcile-worker",
    desc: "Periodic reconciliation against source-of-truth",
    queues: ["sync-stripe", "billing-events"],
    concurrency: 1,
    regions: ["us-east-1"],
    rate: "4 msg/s",
    spark: "M0,16 L10,15 L20,16 L30,16 L40,15 L50,17 L60,16 L70,15 L80,16",
    version: "v0.2.4",
    lastDeploy: "8h ago",
    status: "degraded",
    scalingNote: "5xx rate at 3.4% from upstream",
  },
];

function PoolGrid() {
  return (
    <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
      {POOLS.map((p) => <PoolCard key={p.name} p={p} />)}
    </div>
  );
}

function PoolCard({ p }: { p: Pool }) {
  const dot =
    p.status === "healthy" ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" :
    p.status === "scaling" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" :
    "bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.5)]";
  const statusCls =
    p.status === "healthy" ? "text-green" :
    p.status === "scaling" ? "text-amber" :
    "text-red";
  const sparkCol =
    p.status === "healthy" ? "var(--color-fg-dim)" :
    p.status === "scaling" ? "var(--color-amber)" :
    "var(--color-red)";
  return (
    <div className={`rounded-xl border bg-surface px-4 py-4 transition-colors hover:bg-surface-2 ${p.selected ? "border-fg/30 ring-1 ring-fg/10" : "border-line"}`}>
      <div className="mb-1.5 flex items-center gap-2">
        <span className={`size-2 shrink-0 rounded-full ${dot}`} />
        <span className="truncate text-[14px] font-medium text-fg">{p.name}</span>
        <span className={`ml-auto font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>{p.status}</span>
      </div>
      <div className="mb-3 truncate text-[11px] text-fg-muted">{p.desc}</div>

      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">consumes</span>
        {p.queues.map((q) => (
          <Link key={q} to="/app/queues" className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg hover:bg-line">{q}</Link>
        ))}
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-2">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">instances</div>
          <div className="mono-num text-[12px] font-semibold text-fg">{p.concurrency}</div>
        </div>
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">throughput</div>
          <div className="mono-num text-[12px] font-semibold text-fg">{p.rate}</div>
        </div>
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">version</div>
          <div className="mono-num text-[12px] font-semibold text-fg">{p.version}</div>
        </div>
      </div>

      <div className="mb-3 flex items-end justify-between">
        <div className="flex flex-wrap gap-1">
          {p.regions.map((r) => (
            <span key={r} className="rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{r}</span>
          ))}
        </div>
        <svg className="h-7 w-24" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={p.spark} fill="none" stroke={sparkCol} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
        <span>deployed {p.lastDeploy}</span>
        {p.scalingNote && <span className={statusCls}>{p.scalingNote}</span>}
      </div>
    </div>
  );
}

function SelectedPool() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <h3 className="text-[14px] font-medium">email-worker</h3>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">v1.4.2</span>
          <span className="font-mono text-[11px] text-fg-muted">→ consuming </span>
          <Link to="/app/queues" className="font-mono text-[11px] text-fg hover:underline">send-email</Link>
          <span className="text-fg-dim">·</span>
          <Link to="/app/deploy" className="font-mono text-[11px] text-fg-muted hover:text-fg">deploy ↗</Link>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Restart pool</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Drain</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">⚙ Edit autoscaling</button>
        </div>
      </div>

      <Instances />

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <LogTail />
        <Autoscaling />
      </div>
    </div>
  );
}

type Inst = {
  id: string;
  region: string;
  rate: string;
  jobs: number;
  errors: number;
  uptime: string;
  cpu: number;
  mem: number;
};

const INSTANCES: Inst[] = [
  { id: "i-9dF3kQ8nR2Tq", region: "us-east-1a", rate: "28 msg/s", jobs: 12, errors: 0, uptime: "2h 14m", cpu: 42, mem: 38 },
  { id: "i-4mKfJa6BvqRB", region: "us-east-1b", rate: "24 msg/s", jobs: 9, errors: 1, uptime: "2h 14m", cpu: 39, mem: 41 },
  { id: "i-2pLwSm9aQ4nM", region: "eu-west-1a", rate: "18 msg/s", jobs: 7, errors: 0, uptime: "2h 14m", cpu: 34, mem: 33 },
  { id: "i-7zJmRb1xKvBp", region: "eu-west-1b", rate: "14 msg/s", jobs: 6, errors: 0, uptime: "47m", cpu: 28, mem: 29 },
];

function Instances() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between px-5 py-3">
        <h4 className="text-[13px] font-medium">Instances</h4>
        <span className="font-mono text-[11px] text-fg-muted">4 running · 2 min, 20 max · target 100 backlog</span>
      </div>
      <div className="grid grid-cols-[1fr_120px_100px_60px_60px_80px_120px_120px] gap-3 border-y border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>instance</span>
        <span>region</span>
        <span>throughput</span>
        <span className="text-right">jobs</span>
        <span className="text-right">errors</span>
        <span className="text-right">uptime</span>
        <span>cpu</span>
        <span>memory</span>
      </div>
      {INSTANCES.map((i) => (
        <div key={i.id} className="grid grid-cols-[1fr_120px_100px_60px_60px_80px_120px_120px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
          <span className="truncate text-fg">{i.id}</span>
          <span className="text-fg-muted">{i.region}</span>
          <span className="mono-num text-fg-muted">{i.rate}</span>
          <span className="mono-num text-right text-fg">{i.jobs}</span>
          <span className={`mono-num text-right ${i.errors > 0 ? "text-amber" : "text-fg-dim"}`}>{i.errors}</span>
          <span className="mono-num text-right text-fg-dim">{i.uptime}</span>
          <span className="flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${i.cpu}%` }} />
            </span>
            <span className="mono-num w-7 text-right text-[10px] text-fg-muted">{i.cpu}%</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${i.mem}%` }} />
            </span>
            <span className="mono-num w-7 text-right text-[10px] text-fg-muted">{i.mem}%</span>
          </span>
        </div>
      ))}
    </div>
  );
}

const LOG_LINES: Array<[string, string, "info" | "ok" | "warn"]> = [
  ["10:42:18.421", "i-9dF3kQ · processing msg_3kFq8nR2 · key.created → chronark@unkey.com", "info"],
  ["10:42:18.503", "i-9dF3kQ · sent · resend_id=re_8nRqZ2fLp7Vm · 84ms", "ok"],
  ["10:42:18.612", "i-4mKfJa · processing msg_8nR2Tq4m · digest.weekly → flo@unkey.com", "info"],
  ["10:42:18.724", "i-4mKfJa · sent · resend_id=re_4xKf2pNm9bQr · 112ms", "ok"],
  ["10:42:18.811", "i-2pLwSm · processing msg_4mKfJa6B · verify.email → og@unkey.com", "info"],
  ["10:42:18.844", "i-9dF3kQ · processing msg_2pLwSm9a · key.revoked → perkins@unkey.com", "info"],
  ["10:42:18.927", "i-9dF3kQ · sent · resend_id=re_2pLwSm9aQ4nM · 78ms", "ok"],
  ["10:42:19.018", "i-7zJmRb · processing msg_7zJmRb1x · key.created → meyer@unkey.com", "info"],
  ["10:42:19.144", "i-7zJmRb · sent · resend_id=re_7zJmRb1xKv · 118ms", "ok"],
  ["10:42:19.221", "i-2pLwSm · 429 from api.resend.com · backing off 8s · attempt 2", "warn"],
];

function LogTail() {
  return (
    <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">log tail · all instances</span>
        </div>
        <Link to="/app/logs" className="text-[11px] text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="rounded border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10.5px] leading-relaxed">
        {LOG_LINES.map(([ts, line, kind], i) => (
          <span key={i} className="block">
            <span className="mr-2 text-fg-dim select-none">{ts}</span>
            <span className={kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : "text-fg-muted"}>{line}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Autoscaling() {
  return (
    <div className="p-5">
      <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">autoscaling rules</div>
      <div className="rounded border border-line bg-surface-2 p-3">
        <div className="flex flex-col gap-1.5 font-mono text-[11px]">
          <KV k="min instances" v="2" />
          <KV k="max instances" v="20" />
          <KV k="target backlog" v="100 messages / instance" />
          <KV k="scale up after" v="60s sustained breach" />
          <KV k="scale down after" v="300s sustained idle" />
          <KV k="cooldown" v="60s" />
          <KV k="strategy" v="step (+2 / −1)" />
        </div>
      </div>

      <div className="mt-3 mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">linked resources</div>
      <Link to="/app/queues" className="flex items-center gap-2 rounded border border-line bg-surface-2 px-3 py-2 text-[12px] hover:bg-line">
        <span className="size-1.5 rounded-full bg-red/70" />
        <span className="font-mono text-[11px] text-fg">send-email</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">redis · 412 in-flight</span>
      </Link>
      <Link to="/app/deploy" className="mt-1.5 flex items-center gap-2 rounded border border-line bg-surface-2 px-3 py-2 text-[12px] hover:bg-line">
        <span className="size-1.5 rounded-full bg-green/70" />
        <span className="text-fg">email-worker (deployment)</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">v1.4.2 · 2h ago</span>
      </Link>

      <div className="mt-3 mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">version pin</div>
      <div className="rounded border border-line bg-surface-2 p-3">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-fg-muted">image</span>
          <span className="font-mono text-fg">ghcr.io/chronark/email-worker:v1.4.2</span>
        </div>
        <div className="mt-1 flex items-center justify-between text-[11px]">
          <span className="text-fg-muted">commit</span>
          <span className="font-mono text-fg">a3f1c2d</span>
        </div>
      </div>
    </div>
  );
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-fg-muted">{k}</span>
      <span className="text-fg">{v}</span>
    </div>
  );
}

type Event = {
  ts: string;
  pool: string;
  dir: "up" | "down";
  reason: string;
  before: number;
  after: number;
  by: keyof typeof A | "auto";
};

const EVENTS: Event[] = [
  { ts: "10:39:14", pool: "webhook-dispatch-worker", dir: "up", reason: "backlog growing · 84k pending", before: 8, after: 13, by: "auto" },
  { ts: "10:34:42", pool: "webhook-dispatch-worker", dir: "up", reason: "backlog growing · 64k pending", before: 5, after: 8, by: "auto" },
  { ts: "10:21:08", pool: "ai-inference-worker", dir: "up", reason: "cpu sustained > 80%", before: 4, after: 6, by: "auto" },
  { ts: "09:42:18", pool: "audit-emit-worker", dir: "down", reason: "idle for 5m", before: 6, after: 4, by: "auto" },
  { ts: "08:14:02", pool: "email-worker", dir: "up", reason: "scheduled · digest send window", before: 2, after: 4, by: "auto" },
  { ts: "06:02:18", pool: "stripe-sync-worker", dir: "up", reason: "manual scale by chronark", before: 1, after: 2, by: "chronark" },
  { ts: "yesterday", pool: "thumbnail-worker", dir: "up", reason: "cpu sustained > 80%", before: 1, after: 2, by: "auto" },
  { ts: "yesterday", pool: "search-index-worker", dir: "down", reason: "idle for 5m", before: 4, after: 3, by: "auto" },
];

function ScalingFeed() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Scaling events</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 of 142 events · last 24h</div>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">View all →</a>
      </div>
      <div className="grid grid-cols-[100px_1fr_60px_1fr_120px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>worker pool</span>
        <span className="text-center">dir</span>
        <span>reason</span>
        <span className="text-right">capacity</span>
        <span className="text-right">trigger</span>
      </div>
      {EVENTS.map((e, i) => {
        const dirCls = e.dir === "up" ? "text-green" : "text-fg-dim";
        const arrow = e.dir === "up" ? "↑" : "↓";
        return (
          <div key={i} className="grid grid-cols-[100px_1fr_60px_1fr_120px_120px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{e.ts}</span>
            <span className="truncate text-fg">{e.pool}</span>
            <span className={`text-center text-[14px] font-semibold ${dirCls}`}>{arrow}</span>
            <span className="truncate text-fg-muted">{e.reason}</span>
            <span className="text-right text-fg">
              {e.before} <span className="text-fg-dim">→</span> <strong>{e.after}</strong>
            </span>
            <span className="flex items-center justify-end gap-1.5 text-[11px] text-fg-dim">
              {e.by === "auto" ? (
                <>
                  <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px text-[10px] uppercase tracking-wider">auto</span>
                </>
              ) : (
                <>
                  <img src={A[e.by]} alt="" className="size-3.5 rounded-full border border-white/10" />
                  <span className="text-fg-muted">{e.by}</span>
                </>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}
