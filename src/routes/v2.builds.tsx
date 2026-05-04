import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/builds")({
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
    <div className="space-y-16 pb-16">
      <Header />
      <Hero />
      <HealthSection />
      <BuildsTableSection />
      <PipelineSection />
      <CapacitySection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Builds</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div>
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Builds</h1>
          <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-fg-muted">
            Every build run across your services. Four are in flight right now and one failed in the last hour.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">View pipelines</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Trigger build</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — live in-flight builds (the most important thing on the page)
   ========================================================================= */

const STAGES = ["install", "lint", "test", "build", "package", "deploy"] as const;

type InFlight = {
  id: string;
  service: string;
  branch: string;
  sha: string;
  author: keyof typeof A;
  authorName: string;
  trigger: string;
  triggerColor: "cyan" | "amber" | "purple" | "blue" | "fg-muted";
  currentStage: number;
  stageElapsed: string;
  stageProgress: number;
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

function Hero() {
  return (
    <section>
      <Eyebrow>In flight</Eyebrow>
      <div className="mt-2 flex items-baseline justify-between gap-6">
        <div>
          <h2 className="flex items-center gap-3 text-[28px] font-semibold leading-tight tracking-tight">
            <LivePulse />
            <span className="mono-num text-cyan">4</span>
            <span className="text-fg">builds running</span>
          </h2>
          <p className="mt-2 text-[14px] text-fg-muted">Median ETA <span className="text-fg mono-num">1m 49s</span> · oldest started <span className="text-fg mono-num">4m 02s</span> ago</p>
        </div>
        <Link to="/v2/build" className="text-[13px] text-fg-muted hover:text-fg">Open showpiece →</Link>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {IN_FLIGHT.map((b) => <InFlightCard key={b.id} b={b} />)}
      </div>
    </section>
  );
}

function InFlightCard({ b }: { b: InFlight }) {
  return (
    <Link to="/v2/build" className="group flex flex-col gap-4 rounded-xl border border-line bg-surface px-5 py-5 transition-colors hover:bg-surface-2 hover:border-cyan/30">
      <div className="flex items-center gap-3">
        <span className="text-[15px] font-medium text-fg">{b.service}</span>
        <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{b.branch}</code>
        <code className="font-mono text-[10px] text-fg-dim">{b.sha}</code>
        <img className="ml-auto size-5 rounded-full border border-white/10" src={A[b.author]} alt="" />
      </div>

      <StageDots current={b.currentStage} />

      <div>
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">{STAGES[b.currentStage]}</span>
          <span className="mono-num font-mono text-[11px] text-fg-dim">{b.stageElapsed}</span>
        </div>
        <span className="mt-2 block h-1 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan/70 [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" style={{ width: `${b.stageProgress}%` }} />
        </span>
      </div>

      <div className="flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span className="mono-num">ETA {b.eta}</span>
        <span className="mono-num text-cyan">{b.linesPerSec} l/s</span>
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
          ? "bg-cyan border-cyan"
          : active
          ? "bg-cyan ring-3 ring-cyan/20 border-cyan animate-pulse [box-shadow:0_0_8px_rgba(34,211,238,0.7)]"
          : "border-line-strong bg-surface";
        return (
          <div key={name} className="flex flex-col items-center">
            <div className="flex w-full items-center">
              {i > 0 ? <span className={`h-px flex-1 ${i <= current ? "bg-cyan" : "bg-line"}`} /> : <span className="flex-1" />}
              <span className={`grid size-3 shrink-0 place-items-center rounded-full border ${dotCls}`}>
                {active && <span className="size-1 rounded-full bg-canvas" />}
              </span>
              {i < STAGES.length - 1 ? <span className={`h-px flex-1 ${i < current ? "bg-cyan" : "bg-line"}`} /> : <span className="flex-1" />}
            </div>
            <span className={`mt-1.5 font-mono text-[9px] uppercase tracking-wider ${
              active ? "text-cyan" : done ? "text-fg-muted" : "text-fg-dim"
            }`}>{name}</span>
          </div>
        );
      })}
    </div>
  );
}

function LivePulse() {
  return (
    <span className="relative flex size-2.5">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
      <span className="relative inline-flex size-2.5 rounded-full bg-cyan" />
    </span>
  );
}

/* =========================================================================
   HEALTH — three large supporting stats
   ========================================================================= */

function HealthSection() {
  return (
    <section>
      <Eyebrow>Last 24 hours</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <BigStat
          label="Pass rate"
          value="98.0"
          unit="%"
          tone="green"
          context="47 succeeded · 2 failed"
        />
        <BigStat
          label="Median build"
          value="3m 42"
          unit="s"
          tone="fg"
          context="↓ 18s vs last week"
          contextTone="green"
        />
        <BigStat
          label="Cache hit"
          value="74"
          unit="%"
          tone="fg"
          context="saved 2m 14s avg"
          contextTone="fg-muted"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" /> 4 running</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-amber" /> 3 queued</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green" /> 47 succeeded</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" /> 2 failed</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-fg-dim" /> 1 cancelled</span>
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  tone,
  context,
  contextTone = "fg-muted",
}: {
  label: string;
  value: string;
  unit?: string;
  tone: "green" | "fg" | "cyan" | "red" | "amber";
  context: string;
  contextTone?: "green" | "red" | "amber" | "fg-muted";
}) {
  const valueCls =
    tone === "green" ? "text-green" :
    tone === "cyan" ? "text-cyan" :
    tone === "red" ? "text-red" :
    tone === "amber" ? "text-amber" :
    "text-fg";
  const ctxCls =
    contextTone === "green" ? "text-green" :
    contextTone === "red" ? "text-red" :
    contextTone === "amber" ? "text-amber" :
    "text-fg-muted";
  return (
    <div className="flex flex-col gap-3 bg-surface px-6 py-7">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`mono-num text-[36px] font-semibold leading-none tracking-tighter ${valueCls}`}>
        {value}
        {unit && <span className="ml-1 text-[18px] font-normal text-fg-muted">{unit}</span>}
      </span>
      <span className={`mono-num text-[12px] ${ctxCls}`}>{context}</span>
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
  statusDetail?: string;
  stageBar: ("done" | "active" | "pending" | "failed")[];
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
  { id: "bld_zk4Kx7nQpL2vHrM", status: "running", statusDetail: "running 2m 14s", stageBar: ["done","done","active","pending","pending","pending"], service: "auth-api", branch: "main", sha: "7zJ2cKx", pr: "5804", author: "perkinsjr", trigger: "push", duration: "2m 14s", artifacts: "—", regions: "iad1, lhr1, bom1, gru1", ts: "now" },
  { id: "bld_8j3Ld2RqWp1xNvT", status: "running", statusDetail: "running 3m 12s", stageBar: ["done","done","done","active","pending","pending"], service: "billing-worker", branch: "feature/stripe-3ds", sha: "4kL9pN3", pr: "5817", author: "chronark", trigger: "PR", triggerDetail: "PR #5817", duration: "3m 12s", artifacts: "—", regions: "preview", ts: "now" },
  { id: "bld_qX9pZk7vL3mRtNb", status: "running", statusDetail: "running 4m 02s", stageBar: ["done","done","done","done","active","pending"], service: "webhook-dispatcher", branch: "main", sha: "a1bC2dE", author: "ogzhan", trigger: "push", duration: "4m 02s", artifacts: "—", regions: "iad1, lhr1, bom1, gru1", ts: "now" },
  { id: "bld_pM2nQ8rTkLvWxYz", status: "running", statusDetail: "running 0m 12s", stageBar: ["active","pending","pending","pending","pending","pending"], service: "mail-service", branch: "main", sha: "9fGhJ4k", author: "flo", trigger: "push", duration: "0m 12s", artifacts: "—", regions: "iad1, lhr1, bom1", ts: "now" },
  { id: "bld_jq8WnRtL2pZxKvM", status: "queued", statusDetail: "queued · 3 ahead", stageBar: ["pending","pending","pending","pending","pending","pending"], service: "ai-inference-worker", branch: "main", sha: "b2eC4fG", author: "perkinsjr", trigger: "push", duration: "—", artifacts: "—", regions: "iad1, fra1", ts: "1m" },
  { id: "bld_kP3LqRn8WzVtMjB", status: "queued", statusDetail: "queued · cache miss", stageBar: ["pending","pending","pending","pending","pending","pending"], service: "analytics-ingestor", branch: "main", sha: "c5hI7jK", author: "ogzhan", trigger: "push", duration: "—", artifacts: "—", regions: "iad1, lhr1, bom1, gru1", ts: "2m" },
  { id: "bld_rT4VkLp2nQbXyJm", status: "failed", statusDetail: "failed at test", stageBar: ["done","done","failed","pending","pending","pending"], service: "auth-api", branch: "pr-5804", sha: "8mNpO9q", pr: "5804", author: "chronark", trigger: "PR", triggerDetail: "PR #5804", duration: "1m 47s", artifacts: "—", regions: "preview", ts: "4m" },
  { id: "bld_vL5MqRk3pZbXyTn", status: "failed", statusDetail: "failed at package", stageBar: ["done","done","done","done","failed","pending"], service: "billing-worker", branch: "main", sha: "1aBcD2e", author: "perkinsjr", trigger: "push", duration: "4m 18s", artifacts: "—", regions: "iad1, lhr1", ts: "18m" },
  { id: "bld_wM6NqRk4pZbXyTo", status: "cancelled", statusDetail: "cancelled by chronark", stageBar: ["done","active","pending","pending","pending","pending"], service: "webhook-dispatcher", branch: "feature/retry-fix", sha: "5fGhI6j", author: "chronark", trigger: "manual", duration: "0m 32s", artifacts: "—", regions: "preview", ts: "22m" },
  { id: "bld_aN7OqRl5pZbXyUp", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "auth-api", branch: "main", sha: "2gHiJ3k", author: "perkinsjr", trigger: "push", duration: "3m 42s", artifacts: "84 MB", regions: "iad1, lhr1, bom1", ts: "8m" },
  { id: "bld_bO8PqRm6pZbXyVq", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "mail-service", branch: "main", sha: "3hIjK4l", author: "flo", trigger: "push", duration: "2m 18s", artifacts: "62 MB", regions: "iad1, lhr1, bom1", ts: "14m" },
  { id: "bld_cP9QrRn7pZbXyWr", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "gateway", branch: "staging", sha: "4iJkL5m", author: "chronark", trigger: "manual", duration: "1m 58s", artifacts: "118 MB", regions: "staging", ts: "28m" },
  { id: "bld_dQ0RsRo8pZbXyXs", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "kv-controller", branch: "main", sha: "5jKlM6n", author: "ogzhan", trigger: "push", duration: "1m 53s", artifacts: "44 MB", regions: "iad1, lhr1", ts: "47m" },
  { id: "bld_eR1StRp9pZbXyYt", status: "rollback", statusDetail: "rollback to v1.42.2", stageBar: ["done","done","done","done","done","done"], service: "auth-api", branch: "main", sha: "v1.42.2", author: "chronark", trigger: "rollback", duration: "0m 48s", artifacts: "84 MB", regions: "iad1, lhr1, bom1, gru1", ts: "1h" },
  { id: "bld_fS2TuRq0pZbXyZu", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "analytics-ingestor", branch: "main", sha: "6kLmN7o", author: "ogzhan", trigger: "cron", triggerDetail: "0 */6 * * *", duration: "2m 42s", artifacts: "108 MB", regions: "iad1, lhr1, bom1, gru1", ts: "2h" },
  { id: "bld_gT3UvRr1pZbXyAv", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "auth-api", branch: "preview/jwt-rotation", sha: "7lMnO8p", pr: "5798", author: "flo", trigger: "PR", duration: "3m 14s", artifacts: "82 MB", regions: "preview", ts: "2h" },
  { id: "bld_hU4VwRs2pZbXyBw", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "billing-worker", branch: "main", sha: "8mNoP9q", author: "bot", trigger: "api", duration: "1m 28s", artifacts: "58 MB", regions: "iad1, lhr1", ts: "3h" },
  { id: "bld_iV5WxRt3pZbXyCx", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "webhook-dispatcher", branch: "main", sha: "9nOpQ0r", author: "perkinsjr", trigger: "push", duration: "2m 04s", artifacts: "72 MB", regions: "iad1, lhr1, bom1, gru1", ts: "4h" },
  { id: "bld_jW6XyRu4pZbXyDy", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "mail-service", branch: "main", sha: "0oPqR1s", author: "ogzhan", trigger: "push", duration: "2m 22s", artifacts: "62 MB", regions: "iad1, lhr1, bom1", ts: "5h" },
  { id: "bld_kX7YzRv5pZbXyEz", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "auth-api", branch: "main", sha: "1pQrS2t", author: "ga", trigger: "cron", triggerDetail: "0 0 * * *", duration: "3m 38s", artifacts: "84 MB", regions: "iad1, lhr1, bom1, gru1", ts: "8h" },
  { id: "bld_lY8ZARw6pZbXyFA", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "gateway", branch: "main", sha: "2qRsT3u", author: "chronark", trigger: "push", duration: "1m 47s", artifacts: "118 MB", regions: "iad1, lhr1", ts: "12h" },
  { id: "bld_mZ9ABRx7pZbXyGB", status: "succeeded", statusDetail: "succeeded", stageBar: ["done","done","done","done","done","done"], service: "kv-controller", branch: "preview/lru-fix", sha: "3rStU4v", pr: "412", author: "perkinsjr", trigger: "PR", duration: "1m 22s", artifacts: "44 MB", regions: "preview", ts: "16h" },
];

function BuildsTableSection() {
  return (
    <section>
      <Eyebrow>All builds</Eyebrow>
      <div className="mt-4 flex items-end justify-between gap-6">
        <div>
          <h2 className="text-[24px] font-semibold leading-tight tracking-tight">Recent build runs</h2>
          <p className="mt-1.5 text-[14px] text-fg-muted">Showing 22 of 187 across the last 24 hours.</p>
        </div>
        <FilterBar />
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_1.4fr_120px_140px_72px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          <span>Status · Service</span>
          <span>Branch · SHA</span>
          <span className="text-right">Duration</span>
          <span>Trigger</span>
          <span className="text-right">When</span>
        </div>
        {ROWS.map((r) => <BuildRow key={r.id} r={r} />)}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>Showing <strong className="text-fg">22</strong> of 187 builds</span>
          <div className="flex gap-1">
            {["←", "1", "2", "3", "…", "9", "→"].map((p, i) => (
              <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FilterBar() {
  const filters: Array<[string, string, "default" | "cyan" | "amber" | "green" | "red", boolean?]> = [
    ["All", "187", "default", true],
    ["Running", "4", "cyan"],
    ["Queued", "3", "amber"],
    ["Failed", "2", "red"],
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {filters.map(([label, n, color, active]) => (
          <a key={label} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {color !== "default" && <span className={`size-1.5 rounded-full ${
              color === "cyan" ? "bg-cyan" :
              color === "amber" ? "bg-amber" :
              color === "green" ? "bg-green" :
              "bg-red"
            }`} />}
            {label}
            <span className={`mono-num font-mono text-[10px] ${active ? "text-fg-muted" : "text-fg-dim"}`}>{n}</span>
          </a>
        ))}
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Service ▾</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Last 24h ▾</a>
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
    "bg-green";
  const trgChip =
    r.trigger === "push" ? "text-cyan" :
    r.trigger === "PR" ? "text-purple" :
    r.trigger === "manual" ? "text-fg-muted" :
    r.trigger === "cron" ? "text-blue" :
    r.trigger === "api" ? "text-fg-muted" :
    "text-amber";

  return (
    <Link to="/v2/build" className="grid grid-cols-[1.6fr_1.4fr_120px_140px_72px] items-center gap-4 border-t border-line px-6 py-4 text-[12px] text-fg-muted transition-colors hover:bg-surface-2">
      <div className="flex items-center gap-3 min-w-0">
        <span className={`size-1.5 shrink-0 rounded-full ${dotCls}`} />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-[13px] font-medium text-fg">{r.service}</span>
            <img className="size-4 rounded-full border border-white/10" src={A[r.author]} alt="" />
          </div>
          <div className={`mt-1 flex items-center gap-2 font-mono text-[10.5px] ${statusToneCls}`}>
            <span className="truncate">{r.statusDetail}</span>
          </div>
          <div className="mt-1.5 max-w-[220px]"><StageBar segments={r.stageBar} /></div>
        </div>
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <code className="truncate font-mono text-[11.5px] text-fg-muted">{r.branch}</code>
        <code className="font-mono text-[10.5px] text-fg-dim">{r.sha}{r.pr ? ` · #${r.pr}` : ""}</code>
      </div>
      <span className="mono-num text-right font-mono text-[12px] text-fg">{r.duration}</span>
      <span className={`font-mono text-[10.5px] uppercase tracking-wider ${trgChip}`}>{r.trigger}{r.triggerDetail && r.triggerDetail !== r.trigger ? ` · ${r.triggerDetail}` : ""}</span>
      <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{r.ts}</span>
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
   PIPELINE + RECENT FAILURES
   ========================================================================= */

function PipelineSection() {
  return (
    <section>
      <Eyebrow>Pipeline · auth-api</Eyebrow>
      <div className="mt-4 flex items-end justify-between gap-6">
        <h2 className="text-[24px] font-semibold leading-tight tracking-tight">Currently rolling through canary</h2>
        <span className="font-mono text-[11px] text-cyan">10% prod traffic</span>
      </div>
      <div className="mt-5"><PipelineViz /></div>
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.3fr_1fr]">
        <RecentFailures />
        <CacheAnalytics />
      </div>
    </section>
  );
}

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
    <div className="overflow-x-auto">
      <div className="flex min-w-max items-center gap-1 py-1">
        {stages.map((s, i) => (
          <div key={s.name} className="flex shrink-0 items-center gap-1">
            <div className={`flex w-[150px] flex-col gap-1.5 rounded-md border px-4 py-3 ${
              s.tone === "active" ? "border-cyan/40 bg-cyan/[0.05]" : "border-line bg-surface"
            }`}>
              <span className={`font-mono text-[11px] uppercase tracking-wider ${s.tone === "active" ? "text-cyan" : "text-fg"}`}>{s.name}</span>
              <span className="font-mono text-[10.5px] text-fg-dim">{s.sub}</span>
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
    <div>
      <div className="mb-4 flex items-baseline justify-between">
        <div>
          <Eyebrow tone="red">Recent failures</Eyebrow>
          <h3 className="mt-2 text-[18px] font-semibold tracking-tight">6 failed in the last 24 hours</h3>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">All →</a>
      </div>
      <div className="rounded-xl border border-line bg-surface">
        {fails.map((f) => (
          <div key={f.id} className="flex items-start gap-4 border-t border-line px-5 py-4 first:border-t-0 hover:bg-surface-2">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.5)]" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-medium text-fg">{f.svc}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-red">{f.stage}</span>
                <span className="ml-auto mono-num font-mono text-[10.5px] text-fg-dim">{f.when}</span>
              </div>
              <div className="mt-1 truncate font-mono text-[11.5px] text-fg-muted">{f.reason}</div>
              <div className="mt-1 font-mono text-[10px] text-fg-dim">{f.id}</div>
            </div>
            <button className="shrink-0 rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10.5px] text-fg-muted hover:bg-surface-2 hover:text-fg">Retry</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function CacheAnalytics() {
  const layers = [
    { lbl: "Docker layer cache", hit: 78 },
    { lbl: "bun install cache", hit: 92 },
    { lbl: "npm cache (legacy)", hit: 64 },
    { lbl: "Vite build cache", hit: 71 },
  ];
  return (
    <div>
      <div className="mb-4">
        <Eyebrow>Cache analytics</Eyebrow>
        <h3 className="mt-2 text-[18px] font-semibold tracking-tight">
          Saved <span className="text-green mono-num">2m 14s</span> per build on average
        </h3>
      </div>
      <div className="rounded-xl border border-line bg-surface px-5 py-5">
        <div className="space-y-4">
          {layers.map((l) => (
            <div key={l.lbl}>
              <div className="mb-1.5 flex items-baseline justify-between">
                <span className="font-mono text-[11.5px] text-fg-muted">{l.lbl}</span>
                <span className={`mono-num font-mono text-[12px] ${l.hit > 75 ? "text-green" : l.hit > 50 ? "text-fg" : "text-amber"}`}>{l.hit}%</span>
              </div>
              <span className="block h-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${l.hit > 75 ? "bg-green" : l.hit > 50 ? "bg-cyan" : "bg-amber"}`} style={{ width: `${l.hit}%` }} />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-line pt-5 font-mono text-[10.5px] uppercase tracking-wider text-fg-muted">
          <div>
            <div className="text-fg-muted">cold avg</div>
            <div className="mt-1.5 mono-num text-[15px] font-medium normal-case tracking-tight text-fg">5m 56s</div>
          </div>
          <div>
            <div className="text-fg-muted">cached avg</div>
            <div className="mt-1.5 mono-num text-[15px] font-medium normal-case tracking-tight text-green">3m 42s</div>
          </div>
          <div>
            <div className="text-fg-muted">saved 24h</div>
            <div className="mt-1.5 mono-num text-[15px] font-medium normal-case tracking-tight text-fg">1h 47m</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   CAPACITY — queue + runners
   ========================================================================= */

function CapacitySection() {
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
    <section>
      <Eyebrow>Capacity</Eyebrow>
      <div className="mt-4">
        <h2 className="text-[24px] font-semibold leading-tight tracking-tight">Queue depth and runner pool</h2>
        <p className="mt-1.5 text-[14px] text-fg-muted">Median 2 jobs waiting · peak 7 at 18:00 · 4 of 6 runners busy.</p>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-xl border border-line bg-surface px-6 py-5">
          <div className="mb-4 flex items-baseline justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Queue depth · 24h</span>
            <span className="font-mono text-[11px] text-fg-dim">jobs waiting</span>
          </div>
          <div className="grid h-28 items-end gap-1" style={{ gridTemplateColumns: "repeat(24, 1fr)" }}>
            {depth.map((d, i) => {
              const pct = (d / max) * 100;
              const isLast = i === depth.length - 1;
              return (
                <div key={i} className="flex h-full items-end overflow-hidden rounded-[2px] bg-surface-2" title={`${d} jobs`}>
                  <span className={`min-h-[2px] w-full rounded-b-[2px] ${isLast ? "bg-cyan" : d > 4 ? "bg-amber" : "bg-fg-muted"}`} style={{ height: `${pct}%` }} />
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>now</span>
          </div>
        </div>
        <div className="rounded-xl border border-line bg-surface">
          <div className="flex items-baseline justify-between px-6 py-4">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Runner pool</span>
            <span className="font-mono text-[11px] text-fg-muted">67% utilized</span>
          </div>
          {runners.map((r) => (
            <div key={r.id} className="grid grid-cols-[1fr_60px_50px] items-center gap-4 border-t border-line px-6 py-3 text-[12px]">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`size-1.5 rounded-full ${r.state === "busy" ? "bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" : "bg-fg-dim"}`} />
                  <span className="font-mono text-[11.5px] text-fg">{r.id}</span>
                  <span className="font-mono text-[10.5px] text-fg-dim">{r.region}</span>
                </div>
                <div className="ml-3.5 mt-1 truncate font-mono text-[10.5px] text-fg-muted">{r.job}</div>
              </div>
              <span className="h-1 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${r.load > 80 ? "bg-amber" : "bg-cyan"}`} style={{ width: `${r.load}%` }} />
              </span>
              <span className={`mono-num text-right font-mono text-[11.5px] ${r.state === "busy" ? "text-fg" : "text-fg-dim"}`}>{r.load}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children, tone = "fg-muted" }: { children: React.ReactNode; tone?: "fg-muted" | "red" }) {
  const cls = tone === "red" ? "text-red" : "text-fg-muted";
  return (
    <span className={`font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${cls}`}>{children}</span>
  );
}
