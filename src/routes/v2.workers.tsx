import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/workers")({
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
    <div className="flex flex-col gap-16 pb-20">
      <Header />
      <Lead />
      <PoolsSection />
      <FocusSection />
      <ScalingSection />
    </div>
  );
}

/* ----------------------------------------------------------------- header */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Workers</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Workers</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Background pools that drain your queues, ship deliveries, and run async work across regions.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Autoscaling</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New pool</button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ lead */

function Lead() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">At a glance</div>
      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-3">
        <Stat
          label="Worker pools"
          value="14"
          unit=""
          note="10 healthy · 1 scaling · 1 degraded"
        />
        <Stat
          label="Instances running"
          value="142"
          unit=""
          note="+12 added · −4 removed in last 24h"
        />
        <Stat
          label="Throughput"
          value="1.4k"
          unit="msg/s"
          note="across all consumers · p95 78% CPU"
        />
      </div>
      <div className="mt-10 rounded-lg border border-amber/30 bg-amber/[0.04] px-5 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Heads up</div>
        <p className="mt-1.5 text-[15px] text-fg">
          <span className="font-mono">webhook-dispatch-worker</span> is scaling up — added <strong className="mono-num">+5 instances</strong> over 5 minutes due to a 84k-message backlog.
        </p>
        <p className="mt-1 text-[13px] text-fg-muted">
          Failures are at <span className="mono-num">1,842</span> over the last 24h (0.45% of throughput).
        </p>
      </div>
    </section>
  );
}

function Stat({ label, value, unit, note }: { label: string; value: string; unit?: string; note: string }) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter">
        {value}
        {unit && <span className="ml-1.5 text-[16px] font-normal text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-3 text-[13px] text-fg-muted">{note}</div>
    </div>
  );
}

/* ----------------------------------------------------------------- pools */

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
    desc: "Dispatches outbound webhook deliveries",
    queues: ["process-webhook"],
    concurrency: 13,
    regions: ["us-east-1", "eu-west-1", "ap-south-1"],
    rate: "412 msg/s",
    spark: "M0,18 L10,16 L20,14 L30,12 L40,9 L50,7 L60,5 L70,3 L80,2",
    version: "v2.1.0",
    lastDeploy: "47m ago",
    status: "scaling",
    scalingNote: "+5 instances over last 5m",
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

function PoolsSection() {
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Pools</div>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">All worker pools</h2>
        </div>
        <span className="font-mono text-[12px] text-fg-muted">{POOLS.length} total</span>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {POOLS.map((p) => <PoolCard key={p.name} p={p} />)}
      </div>
    </section>
  );
}

function PoolCard({ p }: { p: Pool }) {
  const dot =
    p.status === "healthy" ? "bg-green" :
    p.status === "scaling" ? "bg-amber" :
    "bg-red";
  const statusCls =
    p.status === "healthy" ? "text-green" :
    p.status === "scaling" ? "text-amber" :
    "text-red";
  const sparkCol =
    p.status === "healthy" ? "var(--color-fg-dim)" :
    p.status === "scaling" ? "var(--color-amber)" :
    "var(--color-red)";
  return (
    <div className={`rounded-lg border bg-surface p-5 transition-colors hover:bg-surface-2 ${p.selected ? "border-fg/30" : "border-line"}`}>
      <div className="flex items-center gap-2">
        <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
        <span className={`font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>{p.status}</span>
      </div>

      <div className="mt-3 truncate text-[16px] font-medium text-fg">{p.name}</div>
      <div className="mt-1 line-clamp-2 text-[13px] text-fg-muted">{p.desc}</div>

      <div className="mt-6 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Throughput</div>
          <div className="mono-num mt-1 text-[22px] font-semibold tracking-tight">{p.rate}</div>
        </div>
        <svg className="h-9 w-28" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={p.spark} fill="none" stroke={sparkCol} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[13px]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Instances</div>
          <div className="mono-num mt-0.5 text-fg">{p.concurrency}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Version</div>
          <div className="mono-num mt-0.5 text-fg">{p.version}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Regions</div>
          <div className="mt-0.5 truncate font-mono text-[12px] text-fg-muted">{p.regions.join(", ")}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Consumes</div>
          <div className="mt-0.5 flex flex-wrap gap-1">
            {p.queues.map((q) => (
              <Link key={q} to="/v2/queues" className="font-mono text-[12px] text-fg hover:underline">{q}</Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-3 font-mono text-[11px] text-fg-dim">
        <span>deployed {p.lastDeploy}</span>
        {p.scalingNote && <span className={statusCls}>{p.scalingNote}</span>}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- focus */

function FocusSection() {
  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">In focus</div>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">
            email-worker
            <span className="ml-3 font-mono text-[14px] font-normal text-fg-muted">v1.4.2</span>
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">
            Consuming{" "}
            <Link to="/v2/queues" className="font-mono text-fg hover:underline">send-email</Link>
            {" · "}
            <Link to="/v2/deploy" className="font-mono text-fg-muted hover:text-fg">deploy</Link>
          </p>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Restart pool</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Drain</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/15">Edit autoscaling</button>
        </div>
      </div>

      <div className="mt-8">
        <Instances />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-2">
        <LogTail />
        <Autoscaling />
      </div>
    </section>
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
};

const INSTANCES: Inst[] = [
  { id: "i-9dF3kQ8nR2Tq", region: "us-east-1a", rate: "28 msg/s", jobs: 12, errors: 0, uptime: "2h 14m", cpu: 42 },
  { id: "i-4mKfJa6BvqRB", region: "us-east-1b", rate: "24 msg/s", jobs: 9, errors: 1, uptime: "2h 14m", cpu: 39 },
  { id: "i-2pLwSm9aQ4nM", region: "eu-west-1a", rate: "18 msg/s", jobs: 7, errors: 0, uptime: "2h 14m", cpu: 34 },
  { id: "i-7zJmRb1xKvBp", region: "eu-west-1b", rate: "14 msg/s", jobs: 6, errors: 0, uptime: "47m", cpu: 28 },
];

function Instances() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Instances</h3>
        <span className="font-mono text-[12px] text-fg-muted">4 running · 2 min, 20 max</span>
      </div>
      <div className="grid grid-cols-[1.5fr_1fr_1fr_0.5fr_0.5fr_1fr] gap-4 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Instance</span>
        <span>Region</span>
        <span>Throughput</span>
        <span className="text-right">Jobs</span>
        <span className="text-right">Errors</span>
        <span>CPU</span>
      </div>
      {INSTANCES.map((i) => (
        <div key={i.id} className="grid grid-cols-[1.5fr_1fr_1fr_0.5fr_0.5fr_1fr] items-center gap-4 border-b border-line/60 py-4 font-mono text-[13px]">
          <span className="truncate text-fg">{i.id}</span>
          <span className="text-fg-muted">{i.region}</span>
          <span className="mono-num text-fg">{i.rate}</span>
          <span className="mono-num text-right text-fg">{i.jobs}</span>
          <span className={`mono-num text-right ${i.errors > 0 ? "text-amber" : "text-fg-dim"}`}>{i.errors}</span>
          <span className="flex items-center gap-3">
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${i.cpu}%` }} />
            </span>
            <span className="mono-num w-9 text-right text-[12px] text-fg-muted">{i.cpu}%</span>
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
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <h3 className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Log tail · all instances</h3>
        </div>
        <Link to="/v2/logs" className="text-[12px] text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="rounded-md border border-line bg-surface px-4 py-3.5 font-mono text-[12px] leading-[1.7]">
        {LOG_LINES.map(([ts, line, kind], i) => (
          <span key={i} className="block">
            <span className="mr-3 text-fg-dim select-none">{ts}</span>
            <span className={kind === "ok" ? "text-green" : kind === "warn" ? "text-amber" : "text-fg-muted"}>{line}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Autoscaling() {
  return (
    <div>
      <h3 className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Autoscaling rules</h3>
      <div className="flex flex-col">
        <KV k="Min instances" v="2" />
        <KV k="Max instances" v="20" />
        <KV k="Target backlog" v="100 messages / instance" />
        <KV k="Scale up after" v="60s sustained breach" />
        <KV k="Scale down after" v="300s sustained idle" />
        <KV k="Cooldown" v="60s" />
        <KV k="Strategy" v="step (+2 / −1)" />
      </div>

      <h3 className="mt-10 mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Linked resources</h3>
      <div className="flex flex-col gap-2">
        <Link to="/v2/queues" className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3 text-[13px] hover:bg-surface-2">
          <span className="size-1.5 rounded-full bg-red/70" />
          <span className="font-mono text-fg">send-email</span>
          <span className="ml-auto font-mono text-[12px] text-fg-dim">redis · 412 in-flight</span>
        </Link>
        <Link to="/v2/deploy" className="flex items-center gap-3 rounded-md border border-line bg-surface px-4 py-3 text-[13px] hover:bg-surface-2">
          <span className="size-1.5 rounded-full bg-green/70" />
          <span className="text-fg">email-worker (deployment)</span>
          <span className="ml-auto font-mono text-[12px] text-fg-dim">v1.4.2 · 2h ago</span>
        </Link>
      </div>

      <h3 className="mt-10 mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Version pin</h3>
      <div className="flex flex-col">
        <KV k="Image" v="ghcr.io/chronark/email-worker:v1.4.2" mono />
        <KV k="Commit" v="a3f1c2d" mono />
      </div>
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line/60 py-3 text-[13px]">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}

/* ------------------------------------------------------------- scaling */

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

function ScalingSection() {
  return (
    <section>
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Activity</div>
          <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Scaling events</h2>
          <p className="mt-2 text-[14px] text-fg-muted">8 of 142 events · last 24h</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">View all →</a>
      </div>

      <div className="mt-8">
        <div className="grid grid-cols-[110px_1.5fr_40px_2fr_120px_120px] gap-4 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>Pool</span>
          <span className="text-center">Dir</span>
          <span>Reason</span>
          <span className="text-right">Capacity</span>
          <span className="text-right">Trigger</span>
        </div>
        {EVENTS.map((e, i) => {
          const dirCls = e.dir === "up" ? "text-green" : "text-fg-dim";
          const arrow = e.dir === "up" ? "↑" : "↓";
          return (
            <div key={i} className="grid grid-cols-[110px_1.5fr_40px_2fr_120px_120px] items-center gap-4 border-b border-line/60 py-4 font-mono text-[13px]">
              <span className="text-fg-dim">{e.ts}</span>
              <span className="truncate text-fg">{e.pool}</span>
              <span className={`text-center text-[16px] font-semibold ${dirCls}`}>{arrow}</span>
              <span className="truncate text-fg-muted">{e.reason}</span>
              <span className="mono-num text-right text-fg">
                {e.before} <span className="text-fg-dim">→</span> <strong>{e.after}</strong>
              </span>
              <span className="flex items-center justify-end gap-2 text-fg-dim">
                {e.by === "auto" ? (
                  <span className="rounded border border-line bg-surface px-1.5 py-px text-[10px] uppercase tracking-wider">auto</span>
                ) : (
                  <>
                    <img src={A[e.by]} alt="" className="size-4 rounded-full border border-white/10" />
                    <span className="text-fg-muted">{e.by}</span>
                  </>
                )}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
