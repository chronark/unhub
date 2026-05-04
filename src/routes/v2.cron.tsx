import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/cron")({
  component: CronList,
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

function CronList() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <Header />
      <Hero />
      <Overview />
      <Lineup />
      <JobsSection />
      <RecentRuns />
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Cron jobs</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Cron jobs</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Scheduled work running across your workspace. The next job fires in just over four minutes.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Templates</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New job</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Up next</div>
      <div className="rounded-2xl border border-line bg-surface px-8 py-9">
        <div className="flex items-center gap-3">
          <span className="size-2 shrink-0 rounded-full bg-green ring-4 ring-green/15 [box-shadow:0_0_12px_rgba(52,211,153,0.55)]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">Live</span>
          <span className="font-mono text-[11px] text-fg-dim">us-east-1</span>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="text-[18px] text-fg-muted">Stale-deploy auto-rollback check</div>
            <div className="mt-2 mono-num text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
              fires in 32s
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[12px] text-fg-muted">
              <code className="rounded bg-surface-2 border border-line-strong px-2 py-0.5 text-fg">* * * * *</code>
              <span className="text-fg-dim">every minute</span>
              <span className="text-fg-dim">·</span>
              <span>rollback-check</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">View runs</button>
            <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Run now</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Overview · last 24h</div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <Stat label="Runs" value="1,847" hint="across 12 jobs" tone="up" />
        <Stat label="Success rate" value="99.84%" hint="3 failures" tone="neutral" />
        <Stat label="Failing jobs" value="1" hint="Weekly digest email" tone="warn" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint: string;
  tone: "up" | "warn" | "neutral";
}) {
  const valueCls = tone === "warn" ? "text-red" : "text-fg";
  const hintCls =
    tone === "up" ? "text-green" : tone === "warn" ? "text-red" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{label}</div>
      <div className={`mono-num mt-3 text-[34px] font-semibold leading-none tracking-tighter ${valueCls}`}>
        {value}
      </div>
      <div className={`mt-2 text-[13px] ${hintCls}`}>{hint}</div>
    </div>
  );
}

function Lineup() {
  const next = [
    { name: "5-minute health probe", schedule: "*/5 * * * *", target: "health-probe", region: "us-east-1", in: "4m 12s" },
    { name: "Stale-deploy auto-rollback check", schedule: "* * * * *", target: "rollback-check", region: "global", in: "32s" },
    { name: "Hourly metrics rollup", schedule: "0 * * * *", target: "metrics-rollup", region: "us-east-1", in: "17m" },
  ];
  return (
    <section>
      <div className="mb-5 flex items-end justify-between">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Coming up</div>
        <span className="text-[12px] text-fg-dim">Next three runs</span>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {next.map((n) => (
          <div key={n.name} className="rounded-xl border border-line bg-surface px-5 py-5">
            <div className="mono-num text-[18px] font-semibold tracking-tight text-fg">in {n.in}</div>
            <div className="mt-3 text-[14px] text-fg">{n.name}</div>
            <div className="mt-3 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
              <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-0.5 text-[10px] text-fg-muted">{n.schedule}</code>
              <span className="text-fg-dim">{n.region}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type Job = {
  name: string;
  schedule: string;
  scheduleHuman: string;
  target: string;
  targetKind: "function" | "http" | "workflow";
  regions: string[];
  runtime: string;
  successRate: number;
  spark: number[];
  lastRun: string;
  lastStatus: "ok" | "fail" | "skip";
  lastNote?: string;
  nextRun: string;
  owner: keyof typeof A;
  status: "active" | "failing" | "disabled";
  expanded?: boolean;
};

const JOBS: Job[] = [
  {
    name: "Daily key cleanup · revoke unused",
    schedule: "0 3 * * *",
    scheduleHuman: "daily at 03:00 UTC",
    target: "key-cleanup",
    targetKind: "function",
    regions: ["us-east-1"],
    runtime: "8.4s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "today 03:00",
    lastStatus: "ok",
    nextRun: "tomorrow 03:00",
    owner: "chronark",
    status: "active",
  },
  {
    name: "Hourly metrics rollup",
    schedule: "0 * * * *",
    scheduleHuman: "every hour at :00",
    target: "metrics-rollup",
    targetKind: "function",
    regions: ["us-east-1", "eu-west-1"],
    runtime: "1.4s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "12m ago",
    lastStatus: "ok",
    nextRun: "in 47m",
    owner: "imeyer",
    status: "active",
  },
  {
    name: "Weekly digest email",
    schedule: "0 9 * * 1",
    scheduleHuman: "Mondays at 09:00 UTC",
    target: "POST /v1/digest/send",
    targetKind: "http",
    regions: ["us-east-1"],
    runtime: "—",
    successRate: 71,
    spark: [4, 4, 4, 4, 14, 18, 18],
    lastRun: "Mon 09:00",
    lastStatus: "fail",
    lastNote: "Resend API rate limited (429)",
    nextRun: "next Mon 09:00",
    owner: "ogzhan",
    status: "failing",
  },
  {
    name: "5-minute health probe",
    schedule: "*/5 * * * *",
    scheduleHuman: "every 5 minutes",
    target: "health-probe",
    targetKind: "function",
    regions: ["us-east-1", "eu-west-1", "ap-south-1", "sa-east-1"],
    runtime: "412ms",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "47s ago",
    lastStatus: "ok",
    nextRun: "in 4m 12s",
    owner: "ga",
    status: "active",
  },
  {
    name: "Stripe invoice reconciliation",
    schedule: "15 6 * * *",
    scheduleHuman: "daily at 06:15 UTC",
    target: "stripe-reconcile",
    targetKind: "workflow",
    regions: ["us-east-1"],
    runtime: "84s",
    successRate: 100,
    spark: [4, 4, 4, 5, 4, 4, 4],
    lastRun: "today 06:15",
    lastStatus: "ok",
    nextRun: "tomorrow 06:15",
    owner: "perkinsjr",
    status: "active",
  },
  {
    name: "Stale-deploy auto-rollback check",
    schedule: "* * * * *",
    scheduleHuman: "every minute",
    target: "rollback-check",
    targetKind: "function",
    regions: ["us-east-1", "eu-west-1", "ap-south-1", "sa-east-1"],
    runtime: "188ms",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "28s ago",
    lastStatus: "ok",
    nextRun: "in 32s",
    owner: "flo",
    status: "active",
    expanded: true,
  },
  {
    name: "Audit log archival to S3",
    schedule: "0 2 * * *",
    scheduleHuman: "daily at 02:00 UTC",
    target: "audit-archive",
    targetKind: "workflow",
    regions: ["us-east-1"],
    runtime: "3m 14s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "today 02:00",
    lastStatus: "ok",
    nextRun: "tomorrow 02:00",
    owner: "imeyer",
    status: "active",
  },
  {
    name: "Customer churn forecast",
    schedule: "0 5 * * 0",
    scheduleHuman: "Sundays at 05:00 UTC",
    target: "churn-forecast",
    targetKind: "workflow",
    regions: ["us-east-1"],
    runtime: "12m 41s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "Sun 05:00",
    lastStatus: "ok",
    nextRun: "Sun 05:00",
    owner: "mcstepp",
    status: "active",
  },
  {
    name: "Session cleanup",
    schedule: "*/30 * * * *",
    scheduleHuman: "every 30 minutes",
    target: "session-cleanup",
    targetKind: "function",
    regions: ["us-east-1", "eu-west-1"],
    runtime: "2.1s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "11m ago",
    lastStatus: "ok",
    nextRun: "in 19m",
    owner: "chronark",
    status: "active",
  },
  {
    name: "Cert renewal scan",
    schedule: "0 */6 * * *",
    scheduleHuman: "every 6 hours",
    target: "cert-renewal",
    targetKind: "function",
    regions: ["us-east-1"],
    runtime: "4.8s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "2h ago",
    lastStatus: "ok",
    nextRun: "in 4h",
    owner: "flo",
    status: "active",
  },
  {
    name: "TPS quota reset",
    schedule: "0 0 1 * *",
    scheduleHuman: "1st of month, 00:00 UTC",
    target: "quota-reset",
    targetKind: "workflow",
    regions: ["us-east-1"],
    runtime: "47s",
    successRate: 100,
    spark: [4, 4, 4, 4, 4, 4, 4],
    lastRun: "Apr 1",
    lastStatus: "ok",
    nextRun: "May 1, 00:00",
    owner: "perkinsjr",
    status: "active",
  },
  {
    name: "Slack daily standup poke",
    schedule: "0 9 * * 1-5",
    scheduleHuman: "weekdays at 09:00",
    target: "POST /hooks/slack/standup",
    targetKind: "http",
    regions: ["us-east-1"],
    runtime: "—",
    successRate: 0,
    spark: [18, 18, 18, 18, 18, 18, 18],
    lastRun: "12d ago",
    lastStatus: "skip",
    lastNote: "disabled by chronark",
    nextRun: "—",
    owner: "chronark",
    status: "disabled",
  },
];

function JobsSection() {
  const status: Array<[string, string, boolean?]> = [
    ["All", "12", true],
    ["Active", "11"],
    ["Failing", "1"],
    ["Disabled", "1"],
  ];
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">All jobs</div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">Scheduled jobs</h2>
        </div>
        <div className="hidden items-center gap-1 rounded-md border border-line-strong bg-surface p-[3px] md:flex">
          {status.map(([l, n, a]) => (
            <a
              key={l}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-3 py-1 text-[12px] font-medium ${
                a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {l}
              <span className="font-mono text-[10px] text-fg-dim">{n}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_160px_140px_120px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          <span>Job</span>
          <span>Last run</span>
          <span>Next run</span>
          <span className="text-right">Status</span>
        </div>
        {JOBS.map((j) => (
          <JobRow key={j.name} j={j} />
        ))}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>
            Showing <span className="text-fg">12</span> of 12 jobs
          </span>
          <span className="font-mono text-[11px] text-fg-dim">UTC</span>
        </div>
      </div>
    </section>
  );
}

function JobRow({ j }: { j: Job }) {
  const dot =
    j.status === "active"
      ? "bg-green"
      : j.status === "failing"
      ? "bg-red"
      : "bg-fg-dim";
  const statusCls =
    j.status === "active"
      ? "text-green"
      : j.status === "failing"
      ? "text-red"
      : "text-fg-dim";
  const lastTxt =
    j.lastStatus === "ok"
      ? "text-fg-muted"
      : j.lastStatus === "fail"
      ? "text-red"
      : "text-fg-dim";
  const dim = j.status === "disabled" ? "opacity-55" : "";
  return (
    <>
      <div
        className={`grid grid-cols-[1fr_160px_140px_120px] items-center gap-6 border-t border-line px-6 py-5 hover:bg-surface-2 ${dim}`}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
            <span className="truncate text-[14px] font-medium text-fg">{j.name}</span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-fg-muted">
            <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-0.5 text-[10px] text-fg-muted">
              {j.schedule}
            </code>
            <span className="text-fg-dim">{j.scheduleHuman}</span>
            <span className="text-fg-dim">·</span>
            <span>{j.target}</span>
          </div>
        </div>
        <div className={`font-mono text-[12px] ${lastTxt}`}>
          <div>{j.lastRun}</div>
          {j.lastNote && <div className="mt-1 truncate text-[11px] text-red">{j.lastNote}</div>}
        </div>
        <span className="font-mono text-[12px] text-fg-muted">{j.nextRun}</span>
        <span
          className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] ${statusCls}`}
        >
          <span className={`size-1 rounded-full ${dot}`} />
          {j.status}
        </span>
      </div>
      {j.expanded && <JobExpand j={j} />}
    </>
  );
}

function JobExpand({ j }: { j: Job }) {
  const runs = [
    { ts: "10:42:00", lat: "188ms", region: "us-east-1", status: "ok" as const },
    { ts: "10:41:00", lat: "194ms", region: "us-east-1", status: "ok" as const },
    { ts: "10:40:00", lat: "172ms", region: "us-east-1", status: "ok" as const },
    { ts: "10:39:00", lat: "201ms", region: "us-east-1", status: "ok" as const },
    { ts: "10:38:00", lat: "186ms", region: "us-east-1", status: "ok" as const },
  ];
  return (
    <div className="border-t border-line bg-surface-2/40 px-6 py-7">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Last 5 runs</span>
            <span className="font-mono text-[11px] text-fg-dim">all passed · avg 188ms</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            {runs.map((r, i) => (
              <div
                key={i}
                className="grid grid-cols-[120px_90px_1fr_70px] items-center gap-4 border-t border-line px-5 py-3 font-mono text-[12px] first:border-t-0"
              >
                <span className="text-fg-dim">{r.ts}</span>
                <span className="mono-num text-fg">{r.lat}</span>
                <span className="text-fg-muted">{r.region}</span>
                <span className="inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.12em] text-green">
                  <span className="size-1 rounded-full bg-green" />
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-xl border border-line bg-surface px-5 py-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Schedule</div>
            <code className="mt-3 block rounded bg-surface-2 border border-line px-3 py-2 font-mono text-[12px] text-fg">
              {j.schedule}
            </code>
            <div className="mt-3 text-[12px] text-fg-muted">{j.scheduleHuman}</div>
            <div className="mt-2 font-mono text-[11px] text-fg-dim">next: 32s · 1m 32s · 2m 32s</div>
          </div>
          <div className="rounded-xl border border-line bg-surface px-5 py-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Dead-letter queue</div>
            <div className="mt-3 mono-num text-[28px] font-semibold tracking-tighter text-green">0</div>
            <div className="mt-1 text-[12px] text-fg-muted">no failures in 30d</div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
              Trigger run
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type Recent = {
  ts: string;
  job: string;
  status: "ok" | "fail" | "retry";
  runtime: string;
  region: string;
  output: string;
  retried?: boolean;
};

const RECENT: Recent[] = [
  { ts: "10:42:00", job: "Stale-deploy auto-rollback check", status: "ok", runtime: "188ms", region: "us-east-1", output: '{"checked": 14, "rolled_back": 0}' },
  { ts: "10:41:00", job: "Stale-deploy auto-rollback check", status: "ok", runtime: "194ms", region: "us-east-1", output: '{"checked": 14, "rolled_back": 0}' },
  { ts: "10:40:00", job: "Stale-deploy auto-rollback check", status: "ok", runtime: "172ms", region: "us-east-1", output: '{"checked": 14, "rolled_back": 0}' },
  { ts: "10:40:00", job: "5-minute health probe", status: "ok", runtime: "412ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:35:00", job: "5-minute health probe", status: "ok", runtime: "388ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:31:00", job: "Session cleanup", status: "ok", runtime: "2.1s", region: "us-east-1", output: '{"deleted": 1284, "errors": 0}' },
  { ts: "10:30:00", job: "5-minute health probe", status: "ok", runtime: "401ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:25:00", job: "5-minute health probe", status: "ok", runtime: "398ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:20:00", job: "5-minute health probe", status: "ok", runtime: "422ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:15:00", job: "5-minute health probe", status: "ok", runtime: "411ms", region: "global", output: '{"healthy": 4, "degraded": 0}' },
  { ts: "10:01:00", job: "Session cleanup", status: "ok", runtime: "1.9s", region: "us-east-1", output: '{"deleted": 947, "errors": 0}' },
  { ts: "10:00:00", job: "Hourly metrics rollup", status: "ok", runtime: "1.4s", region: "us-east-1", output: '{"rows": 84218, "ts": 1745920800}' },
  { ts: "09:31:00", job: "Session cleanup", status: "ok", runtime: "2.4s", region: "us-east-1", output: '{"deleted": 1124, "errors": 0}' },
  { ts: "09:00:00", job: "Hourly metrics rollup", status: "ok", runtime: "1.2s", region: "us-east-1", output: '{"rows": 78112, "ts": 1745917200}' },
  { ts: "Mon 09:00", job: "Weekly digest email", status: "fail", runtime: "—", region: "us-east-1", output: "error: 429 from api.resend.com — rate limit", retried: true },
  { ts: "06:15:00", job: "Stripe invoice reconciliation", status: "ok", runtime: "84s", region: "us-east-1", output: '{"invoices": 412, "reconciled": 412, "drift": 0}' },
];

function RecentRuns() {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
            </span>
            Live tail
          </div>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">Recent runs</h2>
        </div>
        <Link to="/v2/logs" className="text-[12px] text-fg-muted hover:text-fg">
          Open logs →
        </Link>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[90px_1fr_90px_90px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">
          <span>Time</span>
          <span>Job · output</span>
          <span className="text-right">Runtime</span>
          <span className="text-right">Status</span>
        </div>
        {RECENT.map((r, i) => {
          const tone =
            r.status === "ok" ? "text-fg-muted" : r.status === "retry" ? "text-amber" : "text-red";
          const dot =
            r.status === "ok" ? "bg-green" : r.status === "retry" ? "bg-amber" : "bg-red";
          return (
            <div
              key={i}
              className="grid grid-cols-[90px_1fr_90px_90px] items-center gap-6 border-t border-line px-6 py-3 font-mono text-[12px] hover:bg-surface-2"
            >
              <span className="text-fg-dim">{r.ts}</span>
              <span className="min-w-0 truncate">
                <span className="text-fg">{r.job}</span>
                <span className="ml-3 text-fg-dim">{r.output}</span>
              </span>
              <span className="mono-num text-right text-fg-muted">{r.runtime}</span>
              <span
                className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-[0.12em] ${tone}`}
              >
                <span className={`size-1 rounded-full ${dot}`} />
                {r.status}
                {r.retried && <span className="ml-1 text-fg-dim">↻</span>}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
