import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/queues")({
  component: QueuesList,
});

function QueuesList() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <QueueGrid />
      <SelectedQueue />
      <ConfigFooter />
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
          <span className="text-fg">Job queues</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Job queues</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">8</strong> queues ·{" "}
          <strong className="text-fg">412k</strong> messages today ·{" "}
          <strong className="text-amber">1 backlog growing</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export DLQ</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New queue</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Active queues", v: "8", delta: "5 redis · 2 sqs · 1 pg", spark: "M0,16 L20,15 L40,15 L60,15 L80,14" },
    { lbl: "Messages · 24h", v: "412k", delta: "↑ 8% vs prev", up: true, spark: "M0,18 L20,15 L40,12 L60,9 L80,7" },
    { lbl: "Throughput", v: "284", unit: "msg/s", delta: "p95 412 msg/s", spark: "M0,14 L20,12 L40,15 L60,11 L80,13" },
    { lbl: "Avg time", v: "182", unit: "ms", delta: "p99 1.4s", spark: "M0,15 L20,14 L40,13 L60,14 L80,12" },
    { lbl: "Failures · 24h", v: "1,842", delta: "0.45% failure rate", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,12 L80,11" },
    { lbl: "DLQ depth", v: "412", delta: "78 added today", color: "amber" as const, spark: "M0,18 L20,17 L40,15 L60,12 L80,8" },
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
        {[["All", "8", true], ["Healthy", "5"], ["Warning", "2"], ["Critical", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by queue name, message id, or payload
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
        <option>Any engine</option>
        <option>Redis Streams</option>
        <option>SQS</option>
        <option>Postgres LISTEN</option>
        <option>RabbitMQ</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region: all</a>
    </div>
  );
}

type Queue = {
  name: string;
  desc: string;
  engine: "Redis" | "SQS" | "Postgres";
  regions: string[];
  inFlight: number;
  scheduled: number;
  ready: number;
  dlq: number;
  rate: string;
  workers: number;
  workerName: string;
  status: "healthy" | "warning" | "critical";
  spark: string;
  selected?: boolean;
};

const QUEUES: Queue[] = [
  {
    name: "send-email",
    desc: "Transactional + digest emails via Resend",
    engine: "Redis",
    regions: ["us-east-1", "eu-west-1"],
    inFlight: 412,
    scheduled: 18,
    ready: 84,
    dlq: 12,
    rate: "84 msg/s",
    workers: 4,
    workerName: "email-worker",
    status: "healthy",
    spark: "M0,12 L10,11 L20,10 L30,12 L40,11 L50,10 L60,12 L70,11 L80,10",
    selected: true,
  },
  {
    name: "sync-stripe",
    desc: "Subscription + invoice sync to internal billing",
    engine: "Redis",
    regions: ["us-east-1"],
    inFlight: 24,
    scheduled: 4,
    ready: 12,
    dlq: 78,
    rate: "12 msg/s",
    workers: 2,
    workerName: "stripe-sync-worker",
    status: "warning",
    spark: "M0,12 L10,12 L20,11 L30,12 L40,14 L50,13 L60,15 L70,14 L80,16",
  },
  {
    name: "process-webhook",
    desc: "Inbound webhooks · backlog growing",
    engine: "SQS",
    regions: ["us-east-1", "eu-west-1", "ap-south-1"],
    inFlight: 84217,
    scheduled: 0,
    ready: 84217,
    dlq: 218,
    rate: "412 msg/s",
    workers: 8,
    workerName: "webhook-dispatch-worker",
    status: "critical",
    spark: "M0,18 L10,16 L20,14 L30,12 L40,9 L50,7 L60,5 L70,3 L80,2",
  },
  {
    name: "reindex-search",
    desc: "Async typesense / meilisearch indexing",
    engine: "Redis",
    regions: ["us-east-1"],
    inFlight: 184,
    scheduled: 12,
    ready: 412,
    dlq: 4,
    rate: "47 msg/s",
    workers: 3,
    workerName: "search-index-worker",
    status: "healthy",
    spark: "M0,14 L10,13 L20,12 L30,13 L40,12 L50,11 L60,12 L70,13 L80,12",
  },
  {
    name: "thumbnail-generate",
    desc: "Image resize + CDN warmup (Sharp)",
    engine: "SQS",
    regions: ["us-east-1"],
    inFlight: 47,
    scheduled: 2,
    ready: 18,
    dlq: 8,
    rate: "8 msg/s",
    workers: 2,
    workerName: "thumbnail-worker",
    status: "healthy",
    spark: "M0,14 L10,13 L20,14 L30,13 L40,14 L50,13 L60,14 L70,13 L80,14",
  },
  {
    name: "audit-emit",
    desc: "Append-only audit log → S3 + ClickHouse",
    engine: "Redis",
    regions: ["us-east-1", "eu-west-1"],
    inFlight: 1284,
    scheduled: 0,
    ready: 4218,
    dlq: 0,
    rate: "184 msg/s",
    workers: 4,
    workerName: "audit-emit-worker",
    status: "healthy",
    spark: "M0,12 L10,11 L20,10 L30,11 L40,10 L50,9 L60,10 L70,9 L80,10",
  },
  {
    name: "billing-events",
    desc: "Usage events for metered billing",
    engine: "Postgres",
    regions: ["us-east-1"],
    inFlight: 412,
    scheduled: 0,
    ready: 1284,
    dlq: 18,
    rate: "47 msg/s",
    workers: 2,
    workerName: "billing-events-worker",
    status: "healthy",
    spark: "M0,13 L10,12 L20,13 L30,12 L40,13 L50,12 L60,13 L70,12 L80,13",
  },
  {
    name: "ai-inference",
    desc: "Async LLM completions (queued under quota)",
    engine: "Redis",
    regions: ["us-east-1", "eu-west-1"],
    inFlight: 84,
    scheduled: 12,
    ready: 218,
    dlq: 74,
    rate: "12 msg/s",
    workers: 6,
    workerName: "ai-inference-worker",
    status: "healthy",
    spark: "M0,12 L10,13 L20,12 L30,11 L40,12 L50,11 L60,12 L70,11 L80,12",
  },
];

function QueueGrid() {
  return (
    <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
      {QUEUES.map((q) => <QueueCard key={q.name} q={q} />)}
    </div>
  );
}

function QueueCard({ q }: { q: Queue }) {
  const dot =
    q.status === "healthy" ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" :
    q.status === "warning" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" :
    "bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.5)]";
  const statusCls =
    q.status === "healthy" ? "text-green" :
    q.status === "warning" ? "text-amber" :
    "text-red";
  const sparkCol =
    q.status === "healthy" ? "var(--color-fg-dim)" :
    q.status === "warning" ? "var(--color-amber)" :
    "var(--color-red)";
  const enginePill =
    q.engine === "Redis" ? "border-red/30 text-red bg-red/[0.04]" :
    q.engine === "SQS" ? "border-amber/30 text-amber bg-amber/[0.04]" :
    "border-blue/30 text-blue bg-blue/[0.04]";
  return (
    <div className={`rounded-xl border bg-surface px-4 py-4 transition-colors hover:bg-surface-2 ${q.selected ? "border-fg/30 ring-1 ring-fg/10" : "border-line"}`}>
      <div className="mb-2 flex items-center gap-2">
        <span className={`size-2 shrink-0 rounded-full ${dot}`} />
        <span className="truncate text-[14px] font-medium text-fg">{q.name}</span>
        <span className={`ml-auto rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${enginePill}`}>{q.engine}</span>
      </div>
      <div className="mb-3 truncate text-[11px] text-fg-muted">{q.desc}</div>
      <div className="mb-3 grid grid-cols-4 gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-2">
        <Stat label="in-flight" value={q.inFlight.toLocaleString()} accent={q.status === "critical" ? "red" : undefined} />
        <Stat label="ready" value={q.ready.toLocaleString()} accent={q.status === "critical" ? "red" : undefined} />
        <Stat label="scheduled" value={q.scheduled.toString()} />
        <Stat label="dlq" value={q.dlq.toString()} accent={q.dlq > 50 ? "amber" : q.dlq > 0 ? "muted" : undefined} />
      </div>
      <div className="mb-3 flex items-end justify-between">
        <svg className="h-7 w-24" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={q.spark} fill="none" stroke={sparkCol} strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <span className="mono-num text-[12px] font-semibold text-fg">{q.rate}</span>
      </div>
      <div className="flex items-center justify-between border-t border-line pt-2.5 text-[10px]">
        <Link to="/app/workers" className="font-mono text-fg-muted hover:text-fg">
          {q.workers} × {q.workerName} →
        </Link>
        <span className="flex items-center gap-1 font-mono uppercase tracking-wider">
          {q.regions.map((r) => (
            <span key={r} className="text-fg-dim">{r.split("-").slice(0, 2).join("-")}</span>
          )).reduce<React.ReactNode[]>((acc, el, i) => i === 0 ? [el] : [...acc, <span key={"d" + i} className="text-fg-dim">·</span>, el], [])}
          <span className={`ml-1.5 ${statusCls}`}>{q.status}</span>
        </span>
      </div>
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: "red" | "amber" | "muted" }) {
  const cls =
    accent === "red" ? "text-red" :
    accent === "amber" ? "text-amber" :
    accent === "muted" ? "text-fg-muted" :
    "text-fg";
  return (
    <div>
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num text-[12px] font-semibold ${cls}`}>{value}</div>
    </div>
  );
}

function SelectedQueue() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <h3 className="text-[14px] font-medium">send-email</h3>
          <span className="rounded border border-red/30 bg-red/[0.04] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">Redis</span>
          <span className="font-mono text-[11px] text-fg-muted">us-east-1, eu-west-1</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⏸ Pause consumers</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Drain</button>
          <Link to="/app/workers" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">→ Workers</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <ChartCard title="Throughput · last 24h" right="184 / 412 worker capacity">
          <ThroughputChart />
        </ChartCard>
        <ChartCard title="Backlog burn-down · 6h" right="ETA empty: 14m">
          <BurndownChart />
        </ChartCard>
      </div>

      <Messages />
      <DLQSection />
    </div>
  );
}

function ChartCard({ title, right, children }: { title: string; right?: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-line p-5 lg:[&:nth-child(odd)]:border-r">
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{title}</span>
        {right && <span className="font-mono text-[10px] text-fg-dim">{right}</span>}
      </div>
      {children}
    </div>
  );
}

function ThroughputChart() {
  const cap = 32;
  const through = [
    14, 18, 22, 28, 24, 26, 30, 32, 28, 24, 28, 32, 38, 42, 48, 52, 58, 62, 64, 60, 56, 52, 48, 44,
  ];
  const max = 70;
  return (
    <div className="relative h-[120px]">
      <svg viewBox="0 0 240 120" className="h-full w-full" preserveAspectRatio="none">
        <line x1="0" y1={120 - (cap / max) * 120} x2="240" y2={120 - (cap / max) * 120} stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
        <path
          d={"M0," + (120 - (through[0] / max) * 120) + " " + through.map((v, i) => `L${(i / (through.length - 1)) * 240},${120 - (v / max) * 120}`).join(" ") + " L240,120 L0,120 Z"}
          fill="var(--color-fg-dim)"
          opacity="0.15"
        />
        <path
          d={"M0," + (120 - (through[0] / max) * 120) + " " + through.map((v, i) => `L${(i / (through.length - 1)) * 240},${120 - (v / max) * 120}`).join(" ")}
          stroke="var(--color-fg)"
          strokeWidth="1.2"
          fill="none"
        />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
      </div>
    </div>
  );
}

function BurndownChart() {
  const data = [4218, 3812, 3412, 2984, 2418, 1812, 1418, 984, 612, 412, 218, 84];
  const max = 4500;
  return (
    <div className="relative h-[120px]">
      <svg viewBox="0 0 240 120" className="h-full w-full" preserveAspectRatio="none">
        <path
          d={"M0," + (120 - (data[0] / max) * 120) + " " + data.map((v, i) => `L${(i / (data.length - 1)) * 240},${120 - (v / max) * 120}`).join(" ") + " L240,120 L0,120 Z"}
          fill="var(--color-green)"
          opacity="0.1"
        />
        <path
          d={"M0," + (120 - (data[0] / max) * 120) + " " + data.map((v, i) => `L${(i / (data.length - 1)) * 240},${120 - (v / max) * 120}`).join(" ")}
          stroke="var(--color-green)"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>-6h</span><span>-4h</span><span>-2h</span><span>now</span>
      </div>
    </div>
  );
}

type Msg = {
  id: string;
  payload: string;
  enqueued: string;
  attempts: number;
  status: "queued" | "in-flight" | "done" | "failed";
  worker: string;
  runtime: string;
};

const MESSAGES: Msg[] = [
  { id: "msg_3kFq8nR2", payload: '{"to":"chronark@unkey.com","template":"key.created"}', enqueued: "47s ago", attempts: 1, status: "in-flight", worker: "email-worker-1", runtime: "84ms" },
  { id: "msg_8nR2Tq4m", payload: '{"to":"flo@unkey.com","template":"digest.weekly"}', enqueued: "1m ago", attempts: 1, status: "done", worker: "email-worker-2", runtime: "112ms" },
  { id: "msg_4mKfJa6B", payload: '{"to":"og@unkey.com","template":"verify.email"}', enqueued: "1m ago", attempts: 2, status: "in-flight", worker: "email-worker-3", runtime: "—" },
  { id: "msg_2pLwSm9a", payload: '{"to":"perkins@unkey.com","template":"key.revoked"}', enqueued: "2m ago", attempts: 1, status: "done", worker: "email-worker-1", runtime: "94ms" },
  { id: "msg_7zJmRb1x", payload: '{"to":"meyer@unkey.com","template":"key.created"}', enqueued: "2m ago", attempts: 1, status: "done", worker: "email-worker-2", runtime: "118ms" },
  { id: "msg_5xVnPlKj", payload: '{"to":"mc@unkey.com","template":"invoice.paid"}', enqueued: "3m ago", attempts: 1, status: "queued", worker: "—", runtime: "—" },
  { id: "msg_9wQrKn3v", payload: '{"to":"team@cal.com","template":"identity.quota_warn"}', enqueued: "3m ago", attempts: 1, status: "done", worker: "email-worker-4", runtime: "211ms" },
  { id: "msg_6kGhFs2r", payload: '{"to":"hi@dub.co","template":"deployment.ready"}', enqueued: "4m ago", attempts: 1, status: "done", worker: "email-worker-1", runtime: "78ms" },
  { id: "msg_1aBcDeFg", payload: '{"to":"jen@papermark.io","template":"audit.export"}', enqueued: "4m ago", attempts: 3, status: "failed", worker: "email-worker-2", runtime: "30,000ms" },
  { id: "msg_4xKfJa6B", payload: '{"to":"founder@mintlify.com","template":"key.revoked"}', enqueued: "5m ago", attempts: 1, status: "done", worker: "email-worker-3", runtime: "84ms" },
  { id: "msg_3kFq2nR8", payload: '{"to":"andreas@unkey.com","template":"key.verified"}', enqueued: "5m ago", attempts: 1, status: "queued", worker: "—", runtime: "—" },
  { id: "msg_8mRpTq4n", payload: '{"to":"flo@midday.ai","template":"digest.weekly"}', enqueued: "6m ago", attempts: 1, status: "done", worker: "email-worker-4", runtime: "92ms" },
];

function Messages() {
  return (
    <div className="border-b border-line">
      <div className="flex items-center justify-between px-5 py-3">
        <div>
          <h4 className="text-[13px] font-medium">Recent messages</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 of 528 in window · streaming</div>
        </div>
        <div className="flex items-center gap-2">
          <input className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted placeholder:text-fg-dim" placeholder="filter by id or payload..." />
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">All</a>
          <a href="#" className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1 font-mono text-[10px] text-amber">In-flight</a>
          <a href="#" className="rounded border border-red/30 bg-red/[0.04] px-2.5 py-1 font-mono text-[10px] text-red">Failed</a>
        </div>
      </div>
      <div className="grid grid-cols-[140px_1fr_100px_60px_120px_100px_70px] gap-3 border-y border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>payload</span>
        <span>enqueued</span>
        <span className="text-right">attempts</span>
        <span>worker</span>
        <span className="text-right">runtime</span>
        <span className="text-right">status</span>
      </div>
      {MESSAGES.map((m) => {
        const tone =
          m.status === "done" ? "text-fg-muted" :
          m.status === "in-flight" ? "text-amber" :
          m.status === "queued" ? "text-fg-dim" :
          "text-red";
        const dot =
          m.status === "done" ? "bg-fg-muted" :
          m.status === "in-flight" ? "bg-amber" :
          m.status === "queued" ? "bg-fg-dim" :
          "bg-red";
        return (
          <div key={m.id + m.enqueued} className="grid grid-cols-[140px_1fr_100px_60px_120px_100px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="truncate text-fg">{m.id}</span>
            <span className="truncate text-fg-muted">{m.payload}</span>
            <span className="text-fg-dim">{m.enqueued}</span>
            <span className={`mono-num text-right ${m.attempts > 1 ? "text-amber" : "text-fg-dim"}`}>#{m.attempts}</span>
            <span className="text-fg-dim">{m.worker}</span>
            <span className={`mono-num text-right ${m.runtime.includes("30,000") ? "text-red" : "text-fg-muted"}`}>{m.runtime}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {m.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function DLQSection() {
  const dlq = [
    { id: "msg_1aBcDeFg", reason: "30s timeout · receiver did not respond", attempts: 5, age: "2h" },
    { id: "msg_4xKfJa6B", reason: "429 from api.resend.com — quota exceeded", attempts: 5, age: "3h" },
    { id: "msg_8mRpTq4n", reason: "invalid template · 'verify.legacy' not registered", attempts: 1, age: "4h" },
    { id: "msg_3kFq2nR8", reason: "30s timeout · receiver did not respond", attempts: 5, age: "5h" },
    { id: "msg_8nR2T9pX", reason: "503 Service Unavailable · upstream offline", attempts: 5, age: "6h" },
    { id: "msg_4mKf2k8n", reason: "invalid recipient · email format rejected", attempts: 1, age: "8h" },
    { id: "msg_2pLwQs4r", reason: "503 Service Unavailable · upstream offline", attempts: 5, age: "10h" },
    { id: "msg_7zJmTb9k", reason: "auth failure · API key rejected (401)", attempts: 5, age: "14h" },
  ];
  return (
    <div>
      <div className="flex items-center justify-between px-5 py-3">
        <div>
          <h4 className="flex items-center gap-2 text-[13px] font-medium">
            <span className="size-1.5 rounded-full bg-red ring-3 ring-red/15" />
            Dead-letter queue
            <span className="font-mono text-[10px] uppercase tracking-wider text-red">12</span>
          </h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">retention 14d · auto-purge after</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1 text-[11px] font-medium text-amber hover:bg-amber/15">↻ Replay all</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-2.5 py-1 text-[11px] font-medium text-red hover:bg-red/15">Delete all</button>
        </div>
      </div>
      <div className="grid grid-cols-[140px_1fr_80px_70px_140px] gap-3 border-y border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>failure reason</span>
        <span className="text-right">attempts</span>
        <span className="text-right">age</span>
        <span className="text-right">action</span>
      </div>
      {dlq.map((d) => (
        <div key={d.id} className="grid grid-cols-[140px_1fr_80px_70px_140px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
          <span className="truncate text-fg">{d.id}</span>
          <span className="truncate text-red">{d.reason}</span>
          <span className="mono-num text-right text-amber">#{d.attempts}</span>
          <span className="text-right text-fg-dim">{d.age}</span>
          <span className="flex items-center justify-end gap-1.5">
            <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:text-fg">↻ retry</button>
            <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:text-fg">⊕ inspect</button>
            <button className="rounded border border-red/30 px-1.5 py-0.5 text-[10px] text-red hover:bg-red/10">×</button>
          </span>
        </div>
      ))}
    </div>
  );
}

function ConfigFooter() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[13px] font-medium">Queue configuration · send-email</h4>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">Edit →</a>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-5">
        <ConfigItem k="visibility timeout" v="30s" />
        <ConfigItem k="message retention" v="14 days" />
        <ConfigItem k="max receive count" v="5" />
        <ConfigItem k="encryption" v="AES-256 (sse)" />
        <ConfigItem k="ordering" v="FIFO per identity" />
        <ConfigItem k="batch size" v="10" />
        <ConfigItem k="long poll" v="20s" />
        <ConfigItem k="delay queue" v="0s" />
        <ConfigItem k="max payload" v="256 KB" />
        <ConfigItem k="dlq target" v="send-email-dlq" />
      </div>
    </div>
  );
}

function ConfigItem({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-line/50 py-1 text-[11px]">
      <span className="font-mono uppercase tracking-wider text-fg-muted">{k}</span>
      <span className="font-mono text-fg">{v}</span>
    </div>
  );
}
