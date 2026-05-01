import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/builds")({
  component: BuildsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function BuildsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <InFlightStrip />
      <FilterBar />
      <BuildsTable />
      <PipelineViz />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <CacheAnalytics />
        <RecentFailures />
      </div>
      <QueueHealth />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Builds</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Builds</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          All build runs across your services ·{" "}
          <strong className="text-cyan">4 in progress</strong> ·{" "}
          <strong className="text-red">1 failed</strong> in last 1h
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View pipelines</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Trigger build</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active builds", v: "4", color: "cyan" as const, delta: "running now", pulse: true, spark: "M0,18 L20,16 L40,17 L60,12 L80,8" },
    { lbl: "Queued", v: "3", color: "amber" as const, delta: "1 waiting on runner", spark: "M0,16 L20,14 L40,16 L60,15 L80,14" },
    { lbl: "Succeeded · 24h", v: "47", color: "green" as const, delta: "98.0% pass rate", up: true, spark: "M0,20 L10,18 L20,16 L30,14 L40,12 L50,11 L60,10 L70,8 L80,6" },
    { lbl: "Failed · 24h", v: "2", color: "red" as const, delta: "test, package", spark: "M0,8 L20,9 L40,10 L60,12 L80,15" },
    { lbl: "Median build", v: "3m 42", unit: "s", delta: "↓ 18s vs 7d", up: true, spark: "M0,14 L20,13 L40,12 L60,11 L80,10" },
    { lbl: "Cache hit", v: "74", unit: "%", delta: "saved 2m 14s avg", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter inline-flex items-center gap-2 ${
            x.color === "cyan" ? "text-cyan" :
            x.color === "amber" ? "text-amber" :
            x.color === "green" ? "text-green" :
            x.color === "red" ? "text-red" : "text-fg"
          }`}>
            {x.v}
            {x.unit && <span className="text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
            {x.pulse && (
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
            )}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={
              x.color === "cyan" ? "var(--color-cyan)" :
              x.color === "amber" ? "var(--color-amber)" :
              x.color === "green" ? "var(--color-green)" :
              x.color === "red" ? "var(--color-red)" : "var(--color-fg-dim)"
            } strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" opacity="0.7" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   IN-FLIGHT STRIP — currently running builds
   ========================================================================= */

const STAGES = ["install", "lint", "test", "build", "package", "deploy"] as const;
type StageName = (typeof STAGES)[number];

type InFlight = {
  id: string;
  service: string;
  branch: string;
  sha: string;
  author: keyof typeof A;
  authorName: string;
  trigger: string;
  triggerColor: "cyan" | "amber" | "purple" | "blue" | "fg-muted";
  currentStage: number; // 0-indexed
  stageElapsed: string;
  stageProgress: number; // 0-100
  eta: string;
  totalElapsed: string;
  linesPerSec: string;
  spark: string;
};

const IN_FLIGHT: InFlight[] = [
  {
    id: "bld_zk4Kx7nQpL2vHrM",
    service: "auth-api",
    branch: "main",
    sha: "7zJ2cKx",
    author: "perkinsjr",
    authorName: "perkinsjr",
    trigger: "push to main",
    triggerColor: "cyan",
    currentStage: 2,
    stageElapsed: "1m 02s",
    stageProgress: 68,
    eta: "~1m 28s",
    totalElapsed: "2m 14s",
    linesPerSec: "12.4",
    spark: "M0,18 L8,16 L16,14 L24,12 L32,10 L40,8 L48,6 L56,8 L64,5 L72,4 L80,2",
  },
  {
    id: "bld_8j3Ld2RqWp1xNvT",
    service: "billing-worker",
    branch: "feature/stripe-3ds",
    sha: "4kL9pN3",
    author: "chronark",
    authorName: "chronark",
    trigger: "PR #5817",
    triggerColor: "purple",
    currentStage: 3,
    stageElapsed: "0m 47s",
    stageProgress: 41,
    eta: "~2m 02s",
    totalElapsed: "3m 12s",
    linesPerSec: "8.2",
    spark: "M0,16 L10,14 L20,12 L30,14 L40,11 L50,9 L60,8 L70,10 L80,7",
  },
  {
    id: "bld_qX9pZk7vL3mRtNb",
    service: "webhook-dispatcher",
    branch: "main",
    sha: "a1bC2dE",
    author: "ogzhan",
    authorName: "ogzhanolguncu",
    trigger: "push to main",
    triggerColor: "cyan",
    currentStage: 4,
    stageElapsed: "0m 14s",
    stageProgress: 22,
    eta: "~58s",
    totalElapsed: "4m 02s",
    linesPerSec: "3.1",
    spark: "M0,14 L20,13 L40,12 L60,11 L80,12",
  },
  {
    id: "bld_pM2nQ8rTkLvWxYz",
    service: "mail-service",
    branch: "main",
    sha: "9fGhJ4k",
    author: "flo",
    authorName: "Flo4604",
    trigger: "push to main",
    triggerColor: "cyan",
    currentStage: 0,
    stageElapsed: "0m 12s",
    stageProgress: 8,
    eta: "~3m 48s",
    totalElapsed: "0m 12s",
    linesPerSec: "21.7",
    spark: "M0,18 L16,16 L32,15 L48,14 L64,12 L80,10",
  },
];

function InFlightStrip() {
  return (
    <section className="mb-4">
      <div className="mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <h3 className="text-[13px] font-medium">In flight · 4 builds running</h3>
          <span className="font-mono text-[11px] text-fg-dim">live</span>
        </div>
        <Link to="/app/build" className="text-[11px] text-fg-muted hover:text-fg">Open showpiece →</Link>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {IN_FLIGHT.map((b) => <InFlightCard key={b.id} b={b} />)}
      </div>
    </section>
  );
}

function InFlightCard({ b }: { b: InFlight }) {
  return (
    <Link to="/app/build" className="group flex flex-col gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 transition-colors hover:bg-surface-2 hover:border-cyan/30">
      <div className="flex items-center gap-2">
        <span className="text-[13.5px] font-medium text-fg">{b.service}</span>
        <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{b.branch}</code>
        <code className="font-mono text-[10px] text-fg-dim">{b.sha}</code>
        <img className="ml-auto size-4 rounded-full border border-white/10" src={A[b.author]} alt="" />
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`rounded-full border px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider ${
          b.triggerColor === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
          b.triggerColor === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber" :
          b.triggerColor === "purple" ? "border-purple/30 bg-purple/[0.06] text-purple" :
          b.triggerColor === "blue" ? "border-blue/30 bg-blue/[0.06] text-blue" :
          "border-line-strong bg-surface-2 text-fg-muted"
        }`}>{b.trigger}</span>
        <span className="font-mono text-[10px] text-fg-dim">·</span>
        <span className="font-mono text-[10px] text-fg-muted">{b.totalElapsed}</span>
      </div>

      {/* stages timeline */}
      <StageDots current={b.currentStage} />

      {/* current stage progress bar */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono text-cyan">{STAGES[b.currentStage]}</span>
          <span className="font-mono text-fg-dim mono-num">{b.stageElapsed}</span>
        </div>
        <span className="block h-1 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan/70 [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" style={{ width: `${b.stageProgress}%` }} />
        </span>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <span>ETA {b.eta}</span>
        <svg className="h-3 w-12" viewBox="0 0 80 20" preserveAspectRatio="none">
          <path d={b.spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" strokeLinejoin="round" opacity="0.75" />
        </svg>
        <span className="text-cyan">{b.linesPerSec} l/s</span>
        <span className="text-fg-muted group-hover:text-fg">View →</span>
      </div>
    </Link>
  );
}

function StageDots({ current }: { current: number }) {
  return (
    <div className="grid grid-cols-6 gap-0">
      {STAGES.map((name, i) => {
        const done = i < current;
        const active = i === current;
        const dotCls = done
          ? "bg-cyan border-cyan [box-shadow:0_0_4px_rgba(34,211,238,0.5)]"
          : active
          ? "bg-cyan ring-3 ring-cyan/20 border-cyan animate-pulse [box-shadow:0_0_8px_rgba(34,211,238,0.7)]"
          : "border-line-strong bg-surface";
        const lineCls = done ? "bg-cyan" : "bg-line";
        return (
          <div key={name} className="flex flex-col items-center">
            <div className="flex w-full items-center">
              {i > 0 ? <span className={`h-px flex-1 ${i <= current ? "bg-cyan" : "bg-line"}`} /> : <span className="flex-1" />}
              <span className={`grid size-3 shrink-0 place-items-center rounded-full border ${dotCls}`}>
                {done && <span className="text-[7px] font-bold text-canvas">✓</span>}
                {active && <span className="size-1 rounded-full bg-canvas" />}
              </span>
              {i < STAGES.length - 1 ? <span className={`h-px flex-1 ${lineCls}`} /> : <span className="flex-1" />}
            </div>
            <span className={`mt-1 font-mono text-[8.5px] uppercase tracking-wider ${
              active ? "text-cyan" : done ? "text-fg-muted" : "text-fg-dim"
            }`}>{name}</span>
          </div>
        );
      })}
    </div>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const filters: Array<[string, string, "default" | "cyan" | "amber" | "green" | "red", boolean?]> = [
    ["All", "187", "default", true],
    ["Running", "4", "cyan"],
    ["Queued", "3", "amber"],
    ["Succeeded", "47", "green"],
    ["Failed", "2", "red"],
    ["Cancelled", "1", "default"],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {filters.map(([label, n, color, active]) => (
          <a key={label} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {color !== "default" && <span className={`size-1.5 rounded-full ${
              color === "cyan" ? "bg-cyan" :
              color === "amber" ? "bg-amber" :
              color === "green" ? "bg-green" :
              "bg-red"
            }`} />}
            {label}
            <span className={`font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:text-fg">Service: all (8) ▾</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:text-fg">Branch: any ▾</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:text-fg">Trigger: all ▾</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:text-fg">Last 24h ▾</a>
      <div className="flex max-w-[300px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search SHA, PR, or build id
      </div>
    </div>
  );
}

/* =========================================================================
   BUILDS TABLE
   ========================================================================= */

type RowStatus = "running" | "queued" | "failed" | "cancelled" | "succeeded" | "rollback";
type Trigger = "push" | "manual" | "PR" | "cron" | "api" | "rollback";

type Row = {
  id: string;
  status: RowStatus;
  statusDetail?: string; // e.g. "running 2m 14s", "failed at test"
  stageBar: ("done" | "active" | "pending" | "failed")[]; // 6 segments
  service: string;
  branch: string;
  sha: string;
  pr?: string;
  author: keyof typeof A;
  trigger: Trigger;
  triggerDetail?: string;
  duration: string;
  artifacts?: string;
  regions?: string;
  ts: string;
};

const ROWS: Row[] = [
  {
    id: "bld_zk4Kx7nQpL2vHrM",
    status: "running",
    statusDetail: "running 2m 14s",
    stageBar: ["done", "done", "active", "pending", "pending", "pending"],
    service: "auth-api",
    branch: "main",
    sha: "7zJ2cKx",
    pr: "5804",
    author: "perkinsjr",
    trigger: "push",
    duration: "2m 14s",
    artifacts: "—",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "now",
  },
  {
    id: "bld_8j3Ld2RqWp1xNvT",
    status: "running",
    statusDetail: "running 3m 12s",
    stageBar: ["done", "done", "done", "active", "pending", "pending"],
    service: "billing-worker",
    branch: "feature/stripe-3ds",
    sha: "4kL9pN3",
    pr: "5817",
    author: "chronark",
    trigger: "PR",
    triggerDetail: "PR #5817",
    duration: "3m 12s",
    artifacts: "—",
    regions: "preview",
    ts: "now",
  },
  {
    id: "bld_qX9pZk7vL3mRtNb",
    status: "running",
    statusDetail: "running 4m 02s",
    stageBar: ["done", "done", "done", "done", "active", "pending"],
    service: "webhook-dispatcher",
    branch: "main",
    sha: "a1bC2dE",
    author: "ogzhan",
    trigger: "push",
    duration: "4m 02s",
    artifacts: "—",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "now",
  },
  {
    id: "bld_pM2nQ8rTkLvWxYz",
    status: "running",
    statusDetail: "running 0m 12s",
    stageBar: ["active", "pending", "pending", "pending", "pending", "pending"],
    service: "mail-service",
    branch: "main",
    sha: "9fGhJ4k",
    author: "flo",
    trigger: "push",
    duration: "0m 12s",
    artifacts: "—",
    regions: "iad1, lhr1, bom1",
    ts: "now",
  },
  {
    id: "bld_jq8WnRtL2pZxKvM",
    status: "queued",
    statusDetail: "queued · 3 ahead",
    stageBar: ["pending", "pending", "pending", "pending", "pending", "pending"],
    service: "ai-inference-worker",
    branch: "main",
    sha: "b2eC4fG",
    author: "perkinsjr",
    trigger: "push",
    duration: "—",
    artifacts: "—",
    regions: "iad1, fra1",
    ts: "1m",
  },
  {
    id: "bld_kP3LqRn8WzVtMjB",
    status: "queued",
    statusDetail: "queued · cache miss",
    stageBar: ["pending", "pending", "pending", "pending", "pending", "pending"],
    service: "analytics-ingestor",
    branch: "main",
    sha: "c5hI7jK",
    author: "ogzhan",
    trigger: "push",
    duration: "—",
    artifacts: "—",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "2m",
  },
  {
    id: "bld_rT4VkLp2nQbXyJm",
    status: "failed",
    statusDetail: "failed at test",
    stageBar: ["done", "done", "failed", "pending", "pending", "pending"],
    service: "auth-api",
    branch: "pr-5804",
    sha: "8mNpO9q",
    pr: "5804",
    author: "chronark",
    trigger: "PR",
    triggerDetail: "PR #5804",
    duration: "1m 47s",
    artifacts: "—",
    regions: "preview",
    ts: "4m",
  },
  {
    id: "bld_vL5MqRk3pZbXyTn",
    status: "failed",
    statusDetail: "failed at package",
    stageBar: ["done", "done", "done", "done", "failed", "pending"],
    service: "billing-worker",
    branch: "main",
    sha: "1aBcD2e",
    author: "perkinsjr",
    trigger: "push",
    duration: "4m 18s",
    artifacts: "—",
    regions: "iad1, lhr1",
    ts: "18m",
  },
  {
    id: "bld_wM6NqRk4pZbXyTo",
    status: "cancelled",
    statusDetail: "cancelled by chronark",
    stageBar: ["done", "active", "pending", "pending", "pending", "pending"],
    service: "webhook-dispatcher",
    branch: "feature/retry-fix",
    sha: "5fGhI6j",
    author: "chronark",
    trigger: "manual",
    duration: "0m 32s",
    artifacts: "—",
    regions: "preview",
    ts: "22m",
  },
  {
    id: "bld_aN7OqRl5pZbXyUp",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "auth-api",
    branch: "main",
    sha: "2gHiJ3k",
    author: "perkinsjr",
    trigger: "push",
    duration: "3m 42s",
    artifacts: "84 MB",
    regions: "iad1, lhr1, bom1",
    ts: "8m",
  },
  {
    id: "bld_bO8PqRm6pZbXyVq",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "mail-service",
    branch: "main",
    sha: "3hIjK4l",
    author: "flo",
    trigger: "push",
    duration: "2m 18s",
    artifacts: "62 MB",
    regions: "iad1, lhr1, bom1",
    ts: "14m",
  },
  {
    id: "bld_cP9QrRn7pZbXyWr",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "gateway",
    branch: "staging",
    sha: "4iJkL5m",
    author: "chronark",
    trigger: "manual",
    duration: "1m 58s",
    artifacts: "118 MB",
    regions: "staging",
    ts: "28m",
  },
  {
    id: "bld_dQ0RsRo8pZbXyXs",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "kv-controller",
    branch: "main",
    sha: "5jKlM6n",
    author: "ogzhan",
    trigger: "push",
    duration: "1m 53s",
    artifacts: "44 MB",
    regions: "iad1, lhr1",
    ts: "47m",
  },
  {
    id: "bld_eR1StRp9pZbXyYt",
    status: "rollback",
    statusDetail: "rollback to v1.42.2",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "auth-api",
    branch: "main",
    sha: "v1.42.2",
    author: "chronark",
    trigger: "rollback",
    duration: "0m 48s",
    artifacts: "84 MB",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "1h",
  },
  {
    id: "bld_fS2TuRq0pZbXyZu",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "analytics-ingestor",
    branch: "main",
    sha: "6kLmN7o",
    author: "ogzhan",
    trigger: "cron",
    triggerDetail: "0 */6 * * *",
    duration: "2m 42s",
    artifacts: "108 MB",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "2h",
  },
  {
    id: "bld_gT3UvRr1pZbXyAv",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "auth-api",
    branch: "preview/jwt-rotation",
    sha: "7lMnO8p",
    pr: "5798",
    author: "flo",
    trigger: "PR",
    duration: "3m 14s",
    artifacts: "82 MB",
    regions: "preview",
    ts: "2h",
  },
  {
    id: "bld_hU4VwRs2pZbXyBw",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "billing-worker",
    branch: "main",
    sha: "8mNoP9q",
    author: "bot",
    trigger: "api",
    duration: "1m 28s",
    artifacts: "58 MB",
    regions: "iad1, lhr1",
    ts: "3h",
  },
  {
    id: "bld_iV5WxRt3pZbXyCx",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "webhook-dispatcher",
    branch: "main",
    sha: "9nOpQ0r",
    author: "perkinsjr",
    trigger: "push",
    duration: "2m 04s",
    artifacts: "72 MB",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "4h",
  },
  {
    id: "bld_jW6XyRu4pZbXyDy",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "mail-service",
    branch: "main",
    sha: "0oPqR1s",
    author: "ogzhan",
    trigger: "push",
    duration: "2m 22s",
    artifacts: "62 MB",
    regions: "iad1, lhr1, bom1",
    ts: "5h",
  },
  {
    id: "bld_kX7YzRv5pZbXyEz",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "auth-api",
    branch: "main",
    sha: "1pQrS2t",
    author: "ga",
    trigger: "cron",
    triggerDetail: "0 0 * * *",
    duration: "3m 38s",
    artifacts: "84 MB",
    regions: "iad1, lhr1, bom1, gru1",
    ts: "8h",
  },
  {
    id: "bld_lY8ZARw6pZbXyFA",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "gateway",
    branch: "main",
    sha: "2qRsT3u",
    author: "chronark",
    trigger: "push",
    duration: "1m 47s",
    artifacts: "118 MB",
    regions: "iad1, lhr1",
    ts: "12h",
  },
  {
    id: "bld_mZ9ABRx7pZbXyGB",
    status: "succeeded",
    statusDetail: "succeeded",
    stageBar: ["done", "done", "done", "done", "done", "done"],
    service: "kv-controller",
    branch: "preview/lru-fix",
    sha: "3rStU4v",
    pr: "412",
    author: "perkinsjr",
    trigger: "PR",
    duration: "1m 22s",
    artifacts: "44 MB",
    regions: "preview",
    ts: "16h",
  },
];

function BuildsTable() {
  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">All builds</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">22 of 187 · last 24h · click row to inspect</div>
        </div>
        <div className="flex gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Sort: started ↓</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Density</a>
        </div>
      </div>
      <div className="grid grid-cols-[150px_120px_140px_140px_56px_110px_100px_70px_100px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span>Status</span>
        <span>Build</span>
        <span>Service</span>
        <span>Branch · SHA</span>
        <span>PR</span>
        <span>Author · Trigger</span>
        <span className="text-right">Duration</span>
        <span className="text-right">Size</span>
        <span>Regions</span>
        <span className="text-right">When</span>
      </div>
      {ROWS.map((r) => <BuildRow key={r.id} r={r} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">22</strong> of 187 builds</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "9", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function BuildRow({ r }: { r: Row }) {
  const statusToneCls =
    r.status === "running" ? "text-cyan" :
    r.status === "queued" ? "text-amber" :
    r.status === "failed" ? "text-red" :
    r.status === "cancelled" ? "text-fg-muted" :
    r.status === "rollback" ? "text-purple" :
    "text-green";
  const dotCls =
    r.status === "running" ? "bg-cyan animate-pulse [box-shadow:0_0_6px_rgba(34,211,238,0.6)]" :
    r.status === "queued" ? "bg-amber" :
    r.status === "failed" ? "bg-red" :
    r.status === "cancelled" ? "bg-fg-muted" :
    r.status === "rollback" ? "bg-purple" :
    "bg-green ring-2 ring-green/15";
  const trgChip =
    r.trigger === "push" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
    r.trigger === "PR" ? "border-purple/30 bg-purple/[0.06] text-purple" :
    r.trigger === "manual" ? "border-line-strong bg-surface-2 text-fg-muted" :
    r.trigger === "cron" ? "border-blue/30 bg-blue/[0.06] text-blue" :
    r.trigger === "api" ? "border-fg-muted/30 bg-surface-2 text-fg-muted" :
    "border-amber/30 bg-amber/[0.06] text-amber";

  return (
    <Link to="/app/build" className="grid grid-cols-[150px_120px_140px_140px_56px_110px_100px_70px_100px_60px] items-center gap-3 border-t border-line px-5 py-3 text-xs text-fg-muted transition-colors hover:bg-surface-2">
      <div className="flex flex-col gap-1.5">
        <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] ${statusToneCls}`}>
          <span className={`size-1.5 rounded-full ${dotCls}`} />
          <span className="truncate">{r.statusDetail}</span>
        </span>
        <StageBar segments={r.stageBar} />
      </div>
      <span className="truncate font-mono text-[11px] text-fg-dim">{r.id.slice(0, 14)}</span>
      <span className="truncate text-[12.5px] font-medium text-fg">{r.service}</span>
      <span className="flex flex-col gap-0.5">
        <code className="truncate font-mono text-[11px] text-fg-muted">{r.branch}</code>
        <code className="font-mono text-[10px] text-fg-dim">{r.sha}</code>
      </span>
      <span className="font-mono text-[11px] text-fg-muted">{r.pr ? `#${r.pr}` : "—"}</span>
      <span className="flex items-center gap-1.5">
        <img className="size-4 rounded-full border border-white/10" src={A[r.author]} alt="" />
        <span className={`rounded-full border px-1.5 py-px font-mono text-[9.5px] uppercase tracking-wider ${trgChip}`}>{r.trigger}</span>
      </span>
      <span className="font-mono text-[11px] text-right mono-num text-fg-muted">{r.duration}</span>
      <span className="font-mono text-[11px] text-right mono-num text-fg-dim">{r.artifacts}</span>
      <span className="truncate font-mono text-[10px] text-fg-dim">{r.regions}</span>
      <span className="text-right font-mono text-[11px] text-fg-dim mono-num">{r.ts}</span>
    </Link>
  );
}

function StageBar({ segments }: { segments: ("done" | "active" | "pending" | "failed")[] }) {
  return (
    <span className="flex h-1 gap-[2px]">
      {segments.map((s, i) => (
        <span
          key={i}
          className={`h-full flex-1 rounded-[1px] ${
            s === "done" ? "bg-cyan/70" :
            s === "active" ? "bg-cyan animate-pulse" :
            s === "failed" ? "bg-red" :
            "bg-line"
          }`}
        />
      ))}
    </span>
  );
}

/* =========================================================================
   PIPELINE VIZ
   ========================================================================= */

function PipelineViz() {
  const stages: Array<{ name: string; sub: string; tone: "default" | "active" }> = [
    { name: "build", sub: "compile · bundle", tone: "default" },
    { name: "test", sub: "unit · integration", tone: "default" },
    { name: "package", sub: "Docker · OCI", tone: "default" },
    { name: "staging", sub: "deploy · soak", tone: "default" },
    { name: "canary", sub: "10% prod traffic", tone: "active" },
    { name: "production", sub: "global rollout", tone: "default" },
  ];
  return (
    <div className="mb-5 overflow-hidden rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Pipeline · auth-api</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Typical fan-out across stages · 6 of 6 active</div>
        </div>
        <div className="font-mono text-[11px] text-fg-muted">
          <span className="text-cyan">●</span> currently rolling
        </div>
      </div>
      <div className="flex items-center gap-1 overflow-x-auto py-2">
        {stages.map((s, i) => (
          <div key={s.name} className="flex shrink-0 items-center gap-1">
            <div className={`flex w-[140px] flex-col gap-1 rounded-md border px-3 py-2 ${
              s.tone === "active" ? "border-cyan/40 bg-cyan/[0.05]" : "border-line-strong bg-surface-2"
            }`}>
              <span className={`font-mono text-[11px] uppercase tracking-wider ${s.tone === "active" ? "text-cyan" : "text-fg"}`}>{s.name}</span>
              <span className="font-mono text-[10px] text-fg-dim">{s.sub}</span>
            </div>
            {i < stages.length - 1 && (
              <svg width="22" height="14" viewBox="0 0 22 14" className="shrink-0 text-fg-dim">
                <path d="M0 7 L18 7" stroke="currentColor" strokeWidth="1.2" />
                <path d="M14 3 L18 7 L14 11" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   CACHE ANALYTICS
   ========================================================================= */

function CacheAnalytics() {
  const layers = [
    { lbl: "Docker layer cache", hit: 78, sub: "saved 1m 47s avg" },
    { lbl: "bun install cache", hit: 92, sub: "saved 38s avg" },
    { lbl: "npm cache (legacy)", hit: 64, sub: "saved 22s avg" },
    { lbl: "Vite build cache", hit: 71, sub: "saved 41s avg" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Cache analytics</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Avg <span className="text-green">−2m 14s</span> vs cold builds</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Tune →</a>
      </div>
      {layers.map((l) => (
        <div key={l.lbl} className="grid grid-cols-[160px_1fr_50px] items-center gap-3 border-t border-line py-2 text-xs">
          <span className="font-mono text-[11px] text-fg-muted">{l.lbl}</span>
          <span className="h-1.5 overflow-hidden rounded bg-surface-2">
            <span className={`block h-full ${l.hit > 75 ? "bg-green" : l.hit > 50 ? "bg-cyan" : "bg-amber"}`} style={{ width: `${l.hit}%` }} />
          </span>
          <span className={`mono-num text-right text-[11px] ${l.hit > 75 ? "text-green" : "text-fg"}`}>{l.hit}%</span>
        </div>
      ))}
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 font-mono text-[10px] text-fg-muted">
        <div>cold build avg <div className="mt-0.5 text-[12px] text-fg mono-num">5m 56s</div></div>
        <div>cached avg <div className="mt-0.5 text-[12px] text-green mono-num">3m 42s</div></div>
        <div>savings 24h <div className="mt-0.5 text-[12px] text-fg mono-num">1h 47m</div></div>
      </div>
    </div>
  );
}

/* =========================================================================
   RECENT FAILURES
   ========================================================================= */

function RecentFailures() {
  const fails = [
    { id: "bld_rT4VkLp2nQbXyJm", svc: "auth-api", reason: "TLSCertExpiredError in ratelimit.spec.ts", stage: "test", when: "4m" },
    { id: "bld_vL5MqRk3pZbXyTn", svc: "billing-worker", reason: "Docker layer 4.2 GB exceeds limit (2 GB)", stage: "package", when: "18m" },
    { id: "bld_gH3MqRk2pZbXySm", svc: "mail-service", reason: "Type error in handlers/incoming.ts:47", stage: "lint", when: "3h" },
    { id: "bld_iJ4NqRl3pZbXyTo", svc: "gateway", reason: "Deploy timeout · region bom1 unreachable", stage: "deploy", when: "5h" },
    { id: "bld_pQ5OqRm4pZbXyUp", svc: "auth-api", reason: "OOM during bun build · 4 GB limit", stage: "build", when: "8h" },
    { id: "bld_xY6PqRn5pZbXyVq", svc: "kv-controller", reason: "Lockfile drift detected", stage: "install", when: "14h" },
  ];
  return (
    <div className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium text-red">Recent failures</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 in last 24h</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">All →</a>
      </div>
      {fails.map((f) => (
        <div key={f.id} className="flex items-start gap-3 border-t border-line px-5 py-2.5 text-xs hover:bg-surface-2">
          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.5)]" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-medium text-fg">{f.svc}</span>
              <span className="rounded border border-red/30 bg-red/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-red">stage {f.stage}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{f.when}</span>
            </div>
            <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-muted">{f.reason}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{f.id}</div>
          </div>
          <button className="shrink-0 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">↻ Retry</button>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   QUEUE HEALTH
   ========================================================================= */

function QueueHealth() {
  // 24 hours of queue depth
  const depth = [2, 1, 0, 0, 1, 3, 4, 2, 1, 1, 2, 4, 6, 5, 3, 2, 4, 3, 5, 7, 4, 3, 2, 3];
  const max = Math.max(...depth);
  const runners = [
    { id: "runner_iad_1", region: "iad1", state: "busy", job: "bld_zk4Kx7nQp · stage test", load: 72 },
    { id: "runner_iad_2", region: "iad1", state: "busy", job: "bld_8j3Ld2RqW · stage build", load: 84 },
    { id: "runner_iad_3", region: "iad1", state: "busy", job: "bld_qX9pZk7vL · stage package", load: 41 },
    { id: "runner_lhr_1", region: "lhr1", state: "busy", job: "bld_pM2nQ8rTk · stage install", load: 68 },
    { id: "runner_lhr_2", region: "lhr1", state: "idle", job: "—", load: 0 },
    { id: "runner_bom_1", region: "bom1", state: "idle", job: "—", load: 0 },
  ];
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Queue depth · last 24h</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">Median <strong className="text-fg">2 jobs</strong> · peak <strong className="text-fg">7</strong> at 18:00</div>
          </div>
          <div className="font-mono text-[11px] text-fg-dim">jobs waiting</div>
        </div>
        <div className="grid h-20 items-end gap-1" style={{ gridTemplateColumns: "repeat(24, 1fr)" }}>
          {depth.map((d, i) => {
            const pct = (d / max) * 100;
            const isLast = i === depth.length - 1;
            return (
              <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2 transition-colors hover:border-line-strong" title={`${d} jobs`}>
                <span className={`min-h-[2px] w-full rounded-b-[2px] ${isLast ? "bg-cyan" : d > 4 ? "bg-amber" : "bg-fg-muted"}`} style={{ height: `${pct}%` }} />
              </div>
            );
          })}
        </div>
        <div className="mt-1.5 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div>
            <h3 className="text-[13px] font-medium">Runner pool</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">4 of 6 busy · 67% utilization</div>
          </div>
          <button className="rounded border border-line-strong bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">+ Add runner</button>
        </div>
        {runners.map((r) => (
          <div key={r.id} className="grid grid-cols-[1fr_60px_50px] items-center gap-3 border-t border-line px-5 py-2 text-xs">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${r.state === "busy" ? "bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" : "bg-fg-dim"}`} />
                <span className="font-mono text-[11px] text-fg">{r.id}</span>
                <span className="font-mono text-[10px] text-fg-dim">{r.region}</span>
              </div>
              <div className="ml-3.5 mt-0.5 truncate font-mono text-[10px] text-fg-muted">{r.job}</div>
            </div>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${r.load > 80 ? "bg-amber" : "bg-cyan"}`} style={{ width: `${r.load}%` }} />
            </span>
            <span className={`mono-num text-right text-[11px] ${r.state === "busy" ? "text-fg" : "text-fg-dim"}`}>{r.load}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
