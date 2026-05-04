import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/queues")({
  component: QueuesList,
});

function QueuesList() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Overview />
      <Queues />
      <SelectedQueue />
      <Configuration />
    </div>
  );
}

/* ───────────────────────── Header ───────────────────────── */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Job queues</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Job queues
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Eight queues moving 412k messages today. One backlog is growing fast.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export DLQ
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New queue
          </button>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Hero (the single most important insight) ─── */

function Hero() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Needs attention
      </div>
      <div className="rounded-2xl border border-red/30 bg-surface p-8">
        <div className="flex items-start justify-between gap-8">
          <div className="flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span className="size-2 rounded-full bg-red [box-shadow:0_0_10px_rgba(248,113,113,0.6)]" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-red">
                Critical · backlog growing
              </span>
            </div>
            <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-fg">
              process-webhook is falling behind
            </h2>
            <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-fg-muted">
              SQS depth grew from 12k to 84k over the last hour. Burn-down at current
              rate puts ETA-empty at over 4 hours.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
                Scale workers
              </button>
              <Link
                to="/v2/workers"
                className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2"
              >
                Inspect queue
              </Link>
            </div>
          </div>
          <div className="hidden w-[360px] shrink-0 md:block">
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-line">
              <HeroStat label="Depth" value="84,217" tone="red" />
              <HeroStat label="Rate" value="412" unit="msg/s" />
              <HeroStat label="Workers" value="8" sub="of 12 available" />
              <HeroStat label="DLQ" value="218" tone="amber" sub="last hour" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  unit,
  tone,
  sub,
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "red" | "amber";
  sub?: string;
}) {
  const v =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  return (
    <div className="bg-surface px-4 py-3.5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className={`mono-num mt-1 text-[22px] font-semibold tracking-tight ${v}`}>
        {value}
        {unit && (
          <span className="ml-1 text-[12px] font-normal text-fg-muted">{unit}</span>
        )}
      </div>
      {sub && (
        <div className="mono-num mt-0.5 text-[11px] text-fg-dim">{sub}</div>
      )}
    </div>
  );
}

/* ───────────────────────── Overview (3 large stats) ───────────────────── */

function Overview() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        Last 24 hours
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Messages processed"
          value="412k"
          sub="up 8% vs previous 24h"
          subTone="green"
        />
        <BigStat
          label="Throughput"
          value="284"
          unit="msg/s"
          sub="p95 412 msg/s · 182ms avg"
        />
        <BigStat
          label="Failure rate"
          value="0.45"
          unit="%"
          sub="1,842 failed · 412 in DLQ"
          subTone="amber"
          valueTone="amber"
        />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  sub,
  subTone,
  valueTone,
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  subTone?: "green" | "amber" | "red";
  valueTone?: "amber" | "red";
}) {
  const subCls =
    subTone === "green"
      ? "text-green"
      : subTone === "amber"
        ? "text-amber"
        : subTone === "red"
          ? "text-red"
          : "text-fg-muted";
  const valCls =
    valueTone === "amber" ? "text-amber" : valueTone === "red" ? "text-red" : "text-fg";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className={`mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter ${valCls}`}>
        {value}
        {unit && (
          <span className="ml-1 text-[16px] font-normal text-fg-muted">{unit}</span>
        )}
      </div>
      <div className={`mono-num mt-3 text-[12px] ${subCls}`}>{sub}</div>
    </div>
  );
}

/* ───────────────────────── Queues list (calmer table) ─────────────────── */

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

function Queues() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            All queues
          </div>
          <h2 className="mt-1 text-[20px] font-semibold tracking-tight text-fg">
            8 queues
            <span className="ml-3 text-[14px] font-normal text-fg-muted">
              5 healthy · 2 warning · 1 critical
            </span>
          </h2>
        </div>
        <div className="flex items-center gap-2 text-[12px] text-fg-muted">
          <input
            placeholder="Search queues"
            className="w-56 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] placeholder:text-fg-dim"
          />
          <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            <option>Any engine</option>
            <option>Redis Streams</option>
            <option>SQS</option>
            <option>Postgres LISTEN</option>
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_120px_120px_100px_120px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Queue</span>
          <span className="text-right">In-flight</span>
          <span className="text-right">Ready</span>
          <span className="text-right">DLQ</span>
          <span className="text-right">Rate</span>
          <span className="text-right">Trend</span>
        </div>
        {QUEUES.map((q) => (
          <QueueRow key={q.name} q={q} />
        ))}
      </div>
    </section>
  );
}

function QueueRow({ q }: { q: Queue }) {
  const dot =
    q.status === "healthy"
      ? "bg-green"
      : q.status === "warning"
        ? "bg-amber"
        : "bg-red";
  const sparkCol =
    q.status === "healthy"
      ? "var(--color-fg-dim)"
      : q.status === "warning"
        ? "var(--color-amber)"
        : "var(--color-red)";
  const enginePill =
    q.engine === "Redis"
      ? "border-red/30 text-red"
      : q.engine === "SQS"
        ? "border-amber/30 text-amber"
        : "border-blue/30 text-blue";
  return (
    <div
      className={`grid grid-cols-[1fr_120px_120px_120px_100px_120px] items-center gap-6 border-t border-line/60 px-6 py-4 hover:bg-surface-2 ${q.selected ? "bg-surface-2" : ""}`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <span className={`size-2 shrink-0 rounded-full ${dot}`} />
          <span className="truncate text-[14px] font-medium text-fg">{q.name}</span>
          <span
            className={`shrink-0 rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${enginePill}`}
          >
            {q.engine}
          </span>
        </div>
        <div className="mt-1 flex items-center gap-2 truncate pl-[18px] text-[12px] text-fg-muted">
          <span className="truncate">{q.desc}</span>
          <span className="text-fg-dim">·</span>
          <span className="font-mono text-[11px] text-fg-dim">
            {q.regions.join(" · ")}
          </span>
        </div>
      </div>
      <div
        className={`mono-num text-right text-[14px] ${q.status === "critical" ? "text-red" : "text-fg"}`}
      >
        {q.inFlight.toLocaleString()}
      </div>
      <div
        className={`mono-num text-right text-[14px] ${q.status === "critical" ? "text-red" : "text-fg-muted"}`}
      >
        {q.ready.toLocaleString()}
      </div>
      <div
        className={`mono-num text-right text-[14px] ${q.dlq > 50 ? "text-amber" : q.dlq > 0 ? "text-fg-muted" : "text-fg-dim"}`}
      >
        {q.dlq.toLocaleString()}
      </div>
      <div className="mono-num text-right text-[13px] text-fg-muted">{q.rate}</div>
      <div className="flex justify-end">
        <svg className="h-6 w-20" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path
            d={q.spark}
            fill="none"
            stroke={sparkCol}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

/* ───────────────────────── Selected queue detail ──────────────────────── */

function SelectedQueue() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Selected queue
          </div>
          <div className="mt-1 flex items-center gap-3">
            <span className="size-2 rounded-full bg-green [box-shadow:0_0_10px_rgba(52,211,153,0.5)]" />
            <h2 className="text-[20px] font-semibold tracking-tight text-fg">
              send-email
            </h2>
            <span className="rounded border border-red/30 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">
              Redis
            </span>
            <span className="font-mono text-[11px] text-fg-dim">
              us-east-1 · eu-west-1
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Pause consumers
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Drain
          </button>
          <Link
            to="/v2/workers"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2"
          >
            Workers
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
        <ChartCard title="Throughput · last 24h" right="184 / 412 worker capacity">
          <ThroughputChart />
        </ChartCard>
        <ChartCard title="Backlog burn-down · 6h" right="ETA empty 14m">
          <BurndownChart />
        </ChartCard>
      </div>

      <div className="mt-10">
        <Messages />
      </div>

      <div className="mt-10">
        <DLQSection />
      </div>
    </section>
  );
}

function ChartCard({
  title,
  right,
  children,
}: {
  title: string;
  right?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-surface p-7">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          {title}
        </span>
        {right && (
          <span className="font-mono text-[11px] text-fg-dim">{right}</span>
        )}
      </div>
      {children}
    </div>
  );
}

function ThroughputChart() {
  const cap = 32;
  const through = [
    14, 18, 22, 28, 24, 26, 30, 32, 28, 24, 28, 32, 38, 42, 48, 52, 58, 62, 64,
    60, 56, 52, 48, 44,
  ];
  const max = 70;
  return (
    <div className="relative h-[140px]">
      <svg
        viewBox="0 0 240 120"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1={120 - (cap / max) * 120}
          x2="240"
          y2={120 - (cap / max) * 120}
          stroke="var(--color-amber)"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.5"
        />
        <path
          d={
            "M0," +
            (120 - (through[0] / max) * 120) +
            " " +
            through
              .map(
                (v, i) =>
                  `L${(i / (through.length - 1)) * 240},${120 - (v / max) * 120}`,
              )
              .join(" ") +
            " L240,120 L0,120 Z"
          }
          fill="var(--color-fg-dim)"
          opacity="0.15"
        />
        <path
          d={
            "M0," +
            (120 - (through[0] / max) * 120) +
            " " +
            through
              .map(
                (v, i) =>
                  `L${(i / (through.length - 1)) * 240},${120 - (v / max) * 120}`,
              )
              .join(" ")
          }
          stroke="var(--color-fg)"
          strokeWidth="1.4"
          fill="none"
        />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>now</span>
      </div>
    </div>
  );
}

function BurndownChart() {
  const data = [
    4218, 3812, 3412, 2984, 2418, 1812, 1418, 984, 612, 412, 218, 84,
  ];
  const max = 4500;
  return (
    <div className="relative h-[140px]">
      <svg
        viewBox="0 0 240 120"
        className="h-full w-full"
        preserveAspectRatio="none"
      >
        <path
          d={
            "M0," +
            (120 - (data[0] / max) * 120) +
            " " +
            data
              .map(
                (v, i) =>
                  `L${(i / (data.length - 1)) * 240},${120 - (v / max) * 120}`,
              )
              .join(" ") +
            " L240,120 L0,120 Z"
          }
          fill="var(--color-green)"
          opacity="0.1"
        />
        <path
          d={
            "M0," +
            (120 - (data[0] / max) * 120) +
            " " +
            data
              .map(
                (v, i) =>
                  `L${(i / (data.length - 1)) * 240},${120 - (v / max) * 120}`,
              )
              .join(" ")
          }
          stroke="var(--color-green)"
          strokeWidth="1.6"
          fill="none"
        />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>-6h</span>
        <span>-4h</span>
        <span>-2h</span>
        <span>now</span>
      </div>
    </div>
  );
}

/* ───────────────────────── Messages table (calmer) ────────────────────── */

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
    <div>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Recent messages
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <h3 className="text-[18px] font-semibold tracking-tight text-fg">
              Live stream
            </h3>
            <span className="text-[13px] text-fg-muted">12 of 528 in window</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <input
            className="w-56 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted placeholder:text-fg-dim"
            placeholder="Filter by id or payload"
          />
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
            All
          </a>
          <a href="#" className="rounded-md border border-amber/30 px-2.5 py-1.5 font-mono text-[11px] text-amber">
            In-flight
          </a>
          <a href="#" className="rounded-md border border-red/30 px-2.5 py-1.5 font-mono text-[11px] text-red">
            Failed
          </a>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_1fr_120px_100px_90px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>ID</span>
          <span>Payload</span>
          <span>Enqueued</span>
          <span className="text-right">Runtime</span>
          <span className="text-right">Status</span>
        </div>
        {MESSAGES.map((m) => {
          const tone =
            m.status === "done"
              ? "text-fg-muted"
              : m.status === "in-flight"
                ? "text-amber"
                : m.status === "queued"
                  ? "text-fg-dim"
                  : "text-red";
          const dot =
            m.status === "done"
              ? "bg-fg-muted"
              : m.status === "in-flight"
                ? "bg-amber"
                : m.status === "queued"
                  ? "bg-fg-dim"
                  : "bg-red";
          return (
            <div
              key={m.id + m.enqueued}
              className="grid grid-cols-[160px_1fr_120px_100px_90px] items-center gap-6 border-t border-line/60 px-6 py-3 text-[13px] hover:bg-surface-2"
            >
              <span className="truncate font-mono text-fg">{m.id}</span>
              <div className="min-w-0">
                <span className="block truncate font-mono text-[12px] text-fg-muted">
                  {m.payload}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] text-fg-dim">
                  {m.worker}
                  {m.attempts > 1 && (
                    <span className="ml-2 text-amber">attempt #{m.attempts}</span>
                  )}
                </span>
              </div>
              <span className="font-mono text-[12px] text-fg-dim">
                {m.enqueued}
              </span>
              <span
                className={`mono-num text-right text-[12px] ${m.runtime.includes("30,000") ? "text-red" : "text-fg-muted"}`}
              >
                {m.runtime}
              </span>
              <span
                className={`inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${tone}`}
              >
                <span className={`size-1.5 rounded-full ${dot}`} />
                {m.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────────── DLQ ────────────────────────────────────────── */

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
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Dead-letter queue
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <h3 className="text-[18px] font-semibold tracking-tight text-fg">
              12 messages
            </h3>
            <span className="text-[13px] text-fg-muted">
              Retention 14d · auto-purge after
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-amber/40 px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/10">
            Replay all
          </button>
          <button className="rounded-md border border-red/40 px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/10">
            Delete all
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[160px_1fr_80px_140px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>ID</span>
          <span>Failure reason</span>
          <span className="text-right">Age</span>
          <span className="text-right">Action</span>
        </div>
        {dlq.map((d) => (
          <div
            key={d.id}
            className="grid grid-cols-[160px_1fr_80px_140px] items-center gap-6 border-t border-line/60 px-6 py-3 text-[13px] hover:bg-surface-2"
          >
            <span className="truncate font-mono text-fg">{d.id}</span>
            <div className="min-w-0">
              <span className="block truncate text-[13px] text-red">
                {d.reason}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] text-fg-dim">
                <span className="text-amber">attempt #{d.attempts}</span>
              </span>
            </div>
            <span className="text-right font-mono text-[12px] text-fg-dim">
              {d.age}
            </span>
            <span className="flex items-center justify-end gap-1.5">
              <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[11px] text-fg-muted hover:text-fg">
                Retry
              </button>
              <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[11px] text-fg-muted hover:text-fg">
                Inspect
              </button>
              <button className="rounded border border-red/30 px-2 py-1 text-[11px] text-red hover:bg-red/10">
                Delete
              </button>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── Configuration ──────────────────────────────── */

function Configuration() {
  const items = [
    ["Visibility timeout", "30s"],
    ["Message retention", "14 days"],
    ["Max receive count", "5"],
    ["Encryption", "AES-256 (sse)"],
    ["Ordering", "FIFO per identity"],
    ["Batch size", "10"],
    ["Long poll", "20s"],
    ["Delay queue", "0s"],
    ["Max payload", "256 KB"],
    ["DLQ target", "send-email-dlq"],
  ];
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Configuration
          </div>
          <h2 className="mt-1 text-[18px] font-semibold tracking-tight text-fg">
            send-email
          </h2>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Edit configuration
        </a>
      </div>
      <div className="rounded-2xl border border-line bg-surface px-7 py-6">
        <dl className="grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
          {items.map(([k, v]) => (
            <div
              key={k}
              className="flex items-baseline justify-between border-b border-line/50 pb-3"
            >
              <dt className="text-[13px] text-fg-muted">{k}</dt>
              <dd className="mono-num font-mono text-[13px] text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
