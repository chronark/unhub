import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/cron")({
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
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <UpNext />
      <JobsTable />
      <RecentRuns />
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
          <span className="text-fg">Cron jobs</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Cron jobs</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">12</strong> scheduled ·{" "}
          <strong className="text-red">1 failing</strong> ·{" "}
          next run in <strong className="text-fg font-mono">4m</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Templates</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New job</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Total jobs", v: "12", delta: "11 active · 1 disabled", spark: "M0,16 L20,15 L40,15 L60,15 L80,14" },
    { lbl: "Active", v: "11", delta: "across 4 services", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Runs · 24h", v: "1,847", delta: "↑ 4% vs prev", up: true, spark: "M0,18 L20,15 L40,13 L60,11 L80,9" },
    { lbl: "Failures · 24h", v: "3", delta: "0.16% failure rate", color: "red" as const, spark: "M0,18 L20,18 L40,16 L60,12 L80,10" },
    { lbl: "Next run", v: "4m", unit: "12s", delta: "5-minute health probe", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "red" ? "text-red" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  const status: Array<[string, string, boolean?]> = [
    ["All", "12", true],
    ["Active", "11"],
    ["Failing", "1"],
    ["Disabled", "1"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {status.map(([l, n, a]) => (
          <a key={l} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by job name, schedule, or target
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
        <option>Any schedule</option>
        <option>Every minute</option>
        <option>Hourly</option>
        <option>Daily</option>
        <option>Weekly</option>
        <option>Monthly</option>
        <option>Custom cron</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region: all</a>
    </div>
  );
}

function UpNext() {
  const next = [
    { name: "5-minute health probe", schedule: "*/5 * * * *", target: "health-probe", region: "us-east-1", in: "4m 12s", color: "green" as const },
    { name: "Stale-deploy auto-rollback check", schedule: "* * * * *", target: "rollback-check", region: "global", in: "32s", color: "green" as const },
    { name: "Hourly metrics rollup", schedule: "0 * * * *", target: "metrics-rollup", region: "us-east-1", in: "17m", color: "green" as const },
  ];
  return (
    <div className="mb-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
      {next.map((n) => (
        <div key={n.name} className="rounded-xl border border-line bg-surface px-4 py-3.5">
          <div className="mb-1.5 flex items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">up next</span>
            <span className="ml-auto mono-num text-[11px] font-medium text-fg">in {n.in}</span>
          </div>
          <div className="text-[14px] font-medium text-fg">{n.name}</div>
          <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
            <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-px text-[10px] text-fg">{n.schedule}</code>
            <span className="text-fg-dim">→</span>
            <span className="text-fg-muted">{n.target}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{n.region}</span>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">▶ Run now</button>
          </div>
        </div>
      ))}
    </div>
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

function JobsTable() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Scheduled jobs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 jobs · 1,847 runs in last 24h · 99.84% success</div>
        </div>
        <div className="flex gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: next run</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Group: status</a>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_140px_140px_70px_140px_120px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>job · schedule</span>
        <span>target</span>
        <span>regions · runtime</span>
        <span>success 7d</span>
        <span>last run</span>
        <span>next run</span>
        <span className="text-right">status</span>
      </div>
      {JOBS.map((j) => <JobRow key={j.name} j={j} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">12</strong> of 12 jobs</span>
        <span className="font-mono text-[10px] text-fg-dim">runs evaluated against UTC</span>
      </div>
    </div>
  );
}

function JobRow({ j }: { j: Job }) {
  const dot =
    j.status === "active" ? "bg-green ring-3 ring-green/15" :
    j.status === "failing" ? "bg-red" :
    "bg-fg-dim";
  const statusCls =
    j.status === "active" ? "text-green" :
    j.status === "failing" ? "text-red" :
    "text-fg-dim";
  const last =
    j.lastStatus === "ok" ? { dot: "bg-green", txt: "text-fg-muted" } :
    j.lastStatus === "fail" ? { dot: "bg-red", txt: "text-red" } :
    { dot: "bg-fg-dim", txt: "text-fg-dim" };
  const max = Math.max(...j.spark);
  const targetGlyph = j.targetKind === "function" ? "ƒ" : j.targetKind === "http" ? "↗" : "◇";
  const dim = j.status === "disabled" ? "opacity-50" : "";
  return (
    <>
      <div className={`grid grid-cols-[1fr_140px_140px_70px_140px_120px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${dim}`}>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
            <span className="truncate text-[12.5px] font-medium text-fg">{j.name}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-muted">
            <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-px text-[10px] text-fg-muted">{j.schedule}</code>
            <span className="text-fg-dim">{j.scheduleHuman}</span>
          </div>
        </div>
        <div className="min-w-0 font-mono text-[11px]">
          <span className="text-fg-dim">{targetGlyph}</span>{" "}
          <span className="truncate text-fg-muted">{j.target}</span>
        </div>
        <div className="font-mono text-[11px] text-fg-muted">
          <div>{j.regions.length === 1 ? j.regions[0] : `${j.regions.length} regions`}</div>
          <div className="mono-num text-[10px] text-fg-dim">avg {j.runtime}</div>
        </div>
        <div className="flex items-end gap-[2px]">
          {j.spark.map((v, i) => {
            const h = Math.max(2, (v / max) * 18);
            const fail = v > 10;
            return <span key={i} className={`min-h-[2px] w-1 rounded-[1px] ${fail ? "bg-red" : "bg-fg-dim"}`} style={{ height: `${h}px` }} />;
          })}
        </div>
        <div className="font-mono text-[11px]">
          <div className={`inline-flex items-center gap-1.5 ${last.txt}`}>
            <span className={`size-1 rounded-full ${last.dot}`} />
            {j.lastRun}
          </div>
          {j.lastNote && <div className="mt-0.5 truncate text-[10px] text-red">{j.lastNote}</div>}
        </div>
        <span className="font-mono text-[11px] text-fg-muted">{j.nextRun}</span>
        <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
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
    { ts: "10:37:00", lat: "212ms", region: "us-east-1", status: "ok" as const },
    { ts: "10:36:00", lat: "178ms", region: "us-east-1", status: "ok" as const },
  ];
  return (
    <div className="border-t border-line bg-surface-2/50 px-4 py-4">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">last 7 runs</span>
            <span className="font-mono text-[10px] text-fg-dim">all passed · avg 190ms</span>
          </div>
          <div className="overflow-hidden rounded border border-line bg-surface">
            {runs.map((r, i) => (
              <div key={i} className="grid grid-cols-[120px_80px_120px_60px] items-center gap-3 border-t border-line px-3 py-1.5 font-mono text-[11px] first:border-t-0">
                <span className="text-fg-dim">{r.ts}</span>
                <span className="mono-num text-fg-muted">{r.lat}</span>
                <span className="text-fg-muted">{r.region}</span>
                <span className="inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider text-green">
                  <span className="size-1 rounded-full bg-green" />
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">schedule preview</div>
            <code className="block rounded bg-surface-2 border border-line px-2.5 py-1.5 font-mono text-[11px] text-fg">{j.schedule}</code>
            <div className="mt-2 text-[11px] text-fg-muted">{j.scheduleHuman}</div>
            <div className="mt-2 font-mono text-[10px] text-fg-dim">next 3: in 32s · in 1m 32s · in 2m 32s</div>
          </div>
          <div className="rounded-xl border border-line bg-surface px-4 py-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">DLQ</span>
              <span className="font-mono text-[10px] text-fg-dim">no failures in 30d</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[20px] font-semibold tracking-tighter text-green">0</span>
              <span className="text-[11px] text-fg-muted">dead-lettered</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex-1 rounded-md border border-fg bg-fg px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">▶ Trigger run now</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] font-medium hover:bg-surface-2">Edit</button>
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
  { ts: "Mon 09:00", job: "Weekly digest email", status: "fail", runtime: "—", region: "us-east-1", output: 'error: 429 from api.resend.com — rate limit', retried: true },
  { ts: "06:15:00", job: "Stripe invoice reconciliation", status: "ok", runtime: "84s", region: "us-east-1", output: '{"invoices": 412, "reconciled": 412, "drift": 0}' },
];

function RecentRuns() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <h3 className="text-[13px] font-medium">Recent runs · workspace-wide</h3>
        <span className="font-mono text-[11px] text-fg-muted">tail · 1,847 runs / 24h</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_70px_90px_120px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>job · output</span>
        <span className="text-right">runtime</span>
        <span>region</span>
        <span className="text-right">status</span>
        <span className="text-right">retry</span>
      </div>
      {RECENT.map((r, i) => {
        const tone =
          r.status === "ok" ? "text-fg-muted" :
          r.status === "retry" ? "text-amber" :
          "text-red";
        const dot =
          r.status === "ok" ? "bg-fg-muted" :
          r.status === "retry" ? "bg-amber" :
          "bg-red";
        return (
          <div key={i} className="grid grid-cols-[80px_1fr_70px_90px_120px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{r.ts}</span>
            <span className="min-w-0 truncate">
              <span className="text-fg">{r.job}</span>
              <span className="ml-2 text-fg-dim">{r.output}</span>
            </span>
            <span className="mono-num text-right text-fg-muted">{r.runtime}</span>
            <span className="text-fg-dim">{r.region}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {r.status}
            </span>
            <span className="text-right text-[10px] text-fg-dim">{r.retried ? "↻ x2" : "—"}</span>
          </div>
        );
      })}
    </div>
  );
}
