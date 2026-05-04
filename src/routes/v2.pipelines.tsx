import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/pipelines")({
  component: PipelinesPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function PipelinesPage() {
  return (
    <div className="space-y-16 pb-24">
      <Header />
      <Hero />
      <PipelinesTable />
      <ExpandedPipeline />
      <RunnerPools />
      <Templates />
      <DslCard />
    </div>
  );
}

/* =========================================================================
   SECTION HELPERS
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  desc,
  right,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="space-y-2">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {desc && <p className="max-w-xl text-[14px] text-fg-muted">{desc}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Pipelines</span>
      </div>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Pipelines
          </h1>
          <p className="text-[16px] leading-relaxed text-fg-muted">
            Build and deploy graphs for every service in this workspace. One pipeline can fan out
            across stages, runner pools and environments.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Import YAML
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New pipeline
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  // hero spark — cache hit climbing
  const spark = "M0,42 L40,40 L80,36 L120,30 L160,24 L200,18 L240,14 L280,9";
  return (
    <section>
      <div className="grid grid-cols-1 gap-12 rounded-2xl border border-line bg-surface px-8 py-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
        <div className="space-y-5">
          <Eyebrow>Headline · last 24h</Eyebrow>
          <div className="space-y-3">
            <div className="flex items-baseline gap-3">
              <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-green">
                74
              </span>
              <span className="text-[28px] font-medium tracking-tight text-fg-muted">%</span>
              <span className="ml-2 mono-num text-[13px] text-green">+8 vs last week</span>
            </div>
            <h2 className="text-[20px] font-medium leading-snug tracking-tight text-fg">
              Cache hits saved roughly two hours of build time today
            </h2>
            <p className="max-w-lg text-[14px] leading-relaxed text-fg-muted">
              Across 47 builds, most stages restored from cache. Only one failure and one slow
              regression on the test stage need attention.
            </p>
          </div>
          <svg viewBox="0 0 280 56" className="h-14 w-full max-w-md text-green">
            <path
              d={`${spark} L280,56 L0,56 Z`}
              fill="currentColor"
              opacity="0.08"
            />
            <path d={spark} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <HeroStat label="Pipelines" value="12" sub="10 active · 2 archived" />
          <HeroStat label="Avg build" value="3:42" sub="p99 14:12" mono />
          <HeroStat label="Builds today" value="47" sub="0.4% failure rate" />
          <HeroStat label="Failed · 24h" value="2" sub="policy-rule · ai-model" tone="red" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  tone,
  mono,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "red" | "amber" | "green";
  mono?: boolean;
}) {
  const valueCls =
    tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="space-y-2 bg-surface px-5 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className={`mono-num text-[28px] font-semibold leading-none tracking-tight ${valueCls} ${mono ? "" : ""}`}>
        {value}
      </div>
      <div className="mono-num text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   PIPELINES TABLE
   ========================================================================= */

type Trig = "push" | "pr" | "cron" | "manual" | "api" | "event";
type Pipeline = {
  id: string;
  name: string;
  services: number;
  serviceList: string[];
  triggers: Trig[];
  stages: number;
  pool: string;
  poolTone: "fg-muted" | "purple" | "cyan" | "amber";
  lastStatus: "ok" | "warn" | "fail";
  lastTime: string;
  successPct: number;
  successBars: number[];
  owner: keyof typeof AV;
  selected?: boolean;
};

const PIPELINES: Pipeline[] = [
  { id: "pl_default_rust", name: "default-rust-service", services: 4, serviceList: ["webhook-dispatcher", "analytics-ingestor", "log-shipper", "queue-runner"], triggers: ["push", "pr"], stages: 6, pool: "linux-x64", poolTone: "fg-muted", lastStatus: "ok", lastTime: "1h", successPct: 99.4, successBars: [100, 99, 100, 100, 99, 100, 99, 100], owner: "ogzhan" },
  { id: "pl_node_bun_fast", name: "node-bun-fast", services: 6, serviceList: ["auth-api", "dashboard", "billing-worker", "mail-service", "docs", "status-page"], triggers: ["push", "pr", "manual"], stages: 5, pool: "linux-x64", poolTone: "fg-muted", lastStatus: "ok", lastTime: "12s", successPct: 99.8, successBars: [100, 100, 99, 100, 100, 100, 100, 100], owner: "chronark", selected: true },
  { id: "pl_go_proto", name: "go-service-with-protobuf", services: 2, serviceList: ["gateway", "edge-router"], triggers: ["push", "pr", "cron"], stages: 7, pool: "linux-arm64", poolTone: "purple", lastStatus: "ok", lastTime: "4h", successPct: 99.1, successBars: [100, 99, 100, 99, 100, 99, 100, 100], owner: "ogzhan" },
  { id: "pl_static_edge", name: "static-site-edge", services: 2, serviceList: ["docs", "status-page"], triggers: ["push", "pr", "manual"], stages: 3, pool: "shared", poolTone: "fg-muted", lastStatus: "ok", lastTime: "21m", successPct: 100, successBars: [100, 100, 100, 100, 100, 100, 100, 100], owner: "flo" },
  { id: "pl_ai_model", name: "ai-model-deploy", services: 1, serviceList: ["ai-inference-worker"], triggers: ["manual", "api"], stages: 8, pool: "gpu-h100", poolTone: "amber", lastStatus: "warn", lastTime: "2d", successPct: 92.3, successBars: [100, 100, 90, 100, 100, 80, 100, 90], owner: "perkinsjr" },
  { id: "pl_container_base", name: "container-base-image", services: 4, serviceList: ["used by 4 services"], triggers: ["cron", "manual"], stages: 4, pool: "dedicated", poolTone: "cyan", lastStatus: "ok", lastTime: "8h", successPct: 100, successBars: [100, 100, 100, 100, 100, 100, 100, 100], owner: "ogzhan" },
  { id: "pl_synthetic_check", name: "synthetic-check-deploy", services: 1, serviceList: ["synthetics"], triggers: ["push", "event"], stages: 4, pool: "shared", poolTone: "fg-muted", lastStatus: "ok", lastTime: "44m", successPct: 99.6, successBars: [100, 100, 99, 100, 100, 100, 99, 100], owner: "perkinsjr" },
  { id: "pl_policy_rule", name: "policy-rule-deploy", services: 1, serviceList: ["gateway"], triggers: ["push", "pr"], stages: 5, pool: "shared", poolTone: "fg-muted", lastStatus: "fail", lastTime: "ERROR · 18m", successPct: 96.2, successBars: [100, 100, 99, 100, 90, 80, 100, 0], owner: "ogzhan" },
  { id: "pl_edge_config", name: "edge-config-promote", services: 4, serviceList: ["used by 4 services"], triggers: ["api", "event"], stages: 4, pool: "shared", poolTone: "fg-muted", lastStatus: "ok", lastTime: "32m", successPct: 99.9, successBars: [100, 100, 100, 100, 100, 100, 100, 100], owner: "chronark" },
  { id: "pl_rollback", name: "rollback-pipeline", services: 6, serviceList: ["all services"], triggers: ["manual"], stages: 3, pool: "shared", poolTone: "fg-muted", lastStatus: "ok", lastTime: "yesterday", successPct: 100, successBars: [100, 100, 100, 100, 100, 100, 100, 100], owner: "chronark" },
];

const TRIG_LABEL: Record<Trig, string> = {
  push: "push",
  pr: "pr",
  cron: "cron",
  manual: "manual",
  api: "api",
  event: "event",
};

function PipelinesTable() {
  return (
    <section>
      <SectionHeader
        eyebrow="Inventory"
        title="All pipelines"
        desc="Click a row to inspect stages, triggers and recent runs."
        right={
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
            {[
              ["all", "12", true],
              ["active", "10"],
              ["failing", "1"],
              ["archived", "2"],
            ].map(([l, n, a]) => (
              <a
                key={l as string}
                href="#"
                className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
              >
                {l as string}
                <span className="text-fg-dim">{n as string}</span>
              </a>
            ))}
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_140px_140px_120px_44px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Pipeline</span>
          <span>Last run</span>
          <span>Pool</span>
          <span>Success · 7d</span>
          <span className="text-right">Owner</span>
        </div>
        {PIPELINES.map((p) => <PipelineRow key={p.id} p={p} />)}
      </div>
    </section>
  );
}

function PipelineRow({ p }: { p: Pipeline }) {
  const failing = p.lastStatus === "fail";
  const cls = p.selected ? "bg-surface-2/60" : "hover:bg-surface-2/60";
  const dot =
    p.lastStatus === "fail" ? "bg-red"
      : p.lastStatus === "warn" ? "bg-amber"
      : "bg-green";
  const lastCls = failing ? "text-red" : p.lastStatus === "warn" ? "text-amber" : "text-fg-muted";
  const poolColor =
    p.poolTone === "cyan" ? "text-cyan"
      : p.poolTone === "purple" ? "text-purple"
      : p.poolTone === "amber" ? "text-amber"
      : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[1.6fr_140px_140px_120px_44px] items-center gap-6 border-t border-line px-6 py-4 ${cls}`}>
      <div className="min-w-0 space-y-1">
        <div className="flex items-center gap-2.5">
          <span className={`size-1.5 rounded-full ${dot}`} />
          <span className="truncate text-[14px] font-medium text-fg">{p.name}</span>
          {failing && (
            <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">
              failing
            </span>
          )}
          {p.selected && (
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              selected
            </span>
          )}
        </div>
        <div className="truncate font-mono text-[11px] text-fg-dim">
          {p.id} · {p.stages} stages · {p.services} {p.services === 1 ? "service" : "services"} · {p.triggers.map((t) => TRIG_LABEL[t]).join(", ")}
        </div>
      </div>
      <span className={`mono-num text-[13px] ${lastCls}`}>{p.lastTime}</span>
      <span className={`font-mono text-[12px] ${poolColor}`}>{p.pool}</span>
      <div className="flex items-center gap-3">
        <div className="flex h-5 flex-1 items-end gap-[2px]">
          {p.successBars.map((b, i) => (
            <span
              key={i}
              className={`flex-1 rounded-sm ${b < 70 ? "bg-red" : b < 95 ? "bg-amber" : "bg-green"}`}
              style={{ height: `${Math.max(14, b)}%`, opacity: 0.85 }}
            />
          ))}
        </div>
        <span className="mono-num w-10 text-right text-[12px] text-fg">{p.successPct}%</span>
      </div>
      <span className="flex justify-end">
        <img src={AV[p.owner]} alt={p.owner} className="size-5 rounded-full border border-white/10" />
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED PIPELINE — node-bun-fast
   ========================================================================= */

function ExpandedPipeline() {
  return (
    <section>
      <SectionHeader
        eyebrow="Inspecting"
        title="node-bun-fast"
        desc="5 stages · used by 6 services · last edited 2h ago by chronark."
        right={
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-fg-dim">pl_node_bun_fast</span>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Diff</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Test run</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">Deploy</button>
          </div>
        }
      />
      <div className="space-y-10">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-6 py-3">
            <Eyebrow>Stage canvas</Eyebrow>
          </div>
          <StageCanvas />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <YamlPreview />
          <div className="space-y-6">
            <Triggers />
            <CachingConfig />
            <Notifications />
          </div>
        </div>

        <RecentRuns />
        <PerformanceCharts />
      </div>
    </section>
  );
}

/* ====== Stage canvas ====== */

type Stage = {
  id: string;
  name: string;
  runner: string;
  parallel?: number;
  duration: string;
  cache: string;
  x: number;
  y: number;
};

const STAGES: Stage[] = [
  { id: "s1", name: "install", runner: "linux-x64", duration: "32s", cache: "node_modules · 84% hit", x: 50, y: 130 },
  { id: "s2", name: "lint", runner: "linux-x64", duration: "18s", cache: ".eslintcache", x: 270, y: 130 },
  { id: "s3", name: "test", runner: "linux-x64", parallel: 4, duration: "1m 12s", cache: ".vitest-cache", x: 490, y: 130 },
  { id: "s4", name: "build", runner: "linux-x64", duration: "44s", cache: ".turbo · .next", x: 720, y: 130 },
  { id: "s5", name: "package", runner: "linux-x64", duration: "8s", cache: "—", x: 940, y: 130 },
];

function StageCanvas() {
  const W = 1180;
  const H = 360;
  const NW = 168;
  const NH = 72;
  return (
    <div className="relative overflow-x-auto bg-surface">
      <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full" style={{ minWidth: 1100 }}>
        <defs>
          <marker id="pl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
          </marker>
        </defs>

        {/* edges between stages */}
        {STAGES.slice(0, -1).map((s, i) => {
          const next = STAGES[i + 1];
          const ax = s.x + NW;
          const ay = s.y + NH / 2;
          const bx = next.x;
          const by = next.y + NH / 2;
          return (
            <path
              key={s.id}
              d={`M ${ax} ${ay} L ${bx} ${by}`}
              fill="none"
              stroke="var(--color-line-strong)"
              strokeWidth={1.2}
              markerEnd="url(#pl-arrow)"
            />
          );
        })}

        {/* test stage fan-out — 4 parallel shards */}
        {(() => {
          const test = STAGES[2];
          const shards = [
            { id: "shard-1", y: 30, label: "shard 1/4 · 312 tests" },
            { id: "shard-2", y: 90, label: "shard 2/4 · 308 tests" },
            { id: "shard-3", y: 230, label: "shard 3/4 · 316 tests" },
            { id: "shard-4", y: 290, label: "shard 4/4 · 304 tests" },
          ];
          const cx = test.x + NW / 2;
          const fy = test.y + NH / 2;
          return (
            <g>
              {shards.map((sh) => (
                <g key={sh.id}>
                  <path
                    d={`M ${cx} ${fy} C ${cx + 40} ${fy}, ${test.x + NW + 10} ${sh.y + 14}, ${test.x + NW + 36} ${sh.y + 14}`}
                    fill="none"
                    stroke="var(--color-cyan)"
                    strokeWidth={1}
                    strokeDasharray="3 2"
                    opacity={0.5}
                  />
                  <text x={test.x + NW + 44} y={sh.y + 18} fontSize="10" fill="var(--color-cyan)" className="font-mono">
                    {sh.label}
                  </text>
                </g>
              ))}
            </g>
          );
        })()}

        {/* nodes */}
        {STAGES.map((s) => {
          const isTest = s.id === "s3";
          const stroke = isTest ? "var(--color-cyan)" : "var(--color-line-strong)";
          return (
            <g key={s.id}>
              <rect
                x={s.x}
                y={s.y}
                width={NW}
                height={NH}
                rx={8}
                fill="var(--color-surface)"
                stroke={stroke}
                strokeWidth={1.1}
              />
              <text x={s.x + 16} y={s.y + 24} fontSize="13" fill="var(--color-fg)" fontWeight="600">
                {s.name}
              </text>
              {s.parallel && (
                <g transform={`translate(${s.x + NW - 40}, ${s.y + 12})`}>
                  <text x={28} y={10} textAnchor="end" fontSize="10" fill="var(--color-cyan)" className="font-mono">
                    ×{s.parallel}
                  </text>
                </g>
              )}
              <text x={s.x + 16} y={s.y + 44} fontSize="10" fill="var(--color-fg-muted)" className="font-mono">
                {s.runner} · {s.duration}
              </text>
              <text x={s.x + 16} y={s.y + 60} fontSize="10" fill="var(--color-fg-dim)" className="font-mono">
                {s.cache}
              </text>
            </g>
          );
        })}

        {/* + Add stage */}
        <g transform={`translate(${STAGES[STAGES.length - 1].x + NW + 32}, ${130})`}>
          <rect x={0} y={0} width={120} height={NH} rx={8} fill="transparent" stroke="var(--color-line-strong)" strokeWidth={1} strokeDasharray="4 3" />
          <text x={60} y={NH / 2 + 4} textAnchor="middle" fontSize="11" fill="var(--color-fg-muted)" className="font-mono">
            + add stage
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ====== YAML Preview ====== */

function YamlPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-3">
        <Eyebrow>YAML config</Eyebrow>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">edit →</a>
      </div>
      <pre className="overflow-x-auto px-6 py-5 font-mono text-[11.5px] leading-relaxed">
{`# pipeline: node-bun-fast
name: node-bun-fast
runs-on: linux-x64
cache:
  paths:
    - node_modules
    - .turbo
    - .next
  key: bun-${"{{ hashFiles('bun.lockb') }}"}

stages:
  - install:
      run: bun install --frozen-lockfile
      timeout: 5m
  - lint:
      run: bun run lint
      cache: .eslintcache
  - test:
      parallel: 4
      shard: ${"{{ matrix.shard }}/4"}
      run: bun run test:ci
  - build:
      run: bun run build
      env:
        NODE_ENV: production
  - package:
      run: bun run pack
      artifact: dist.tar.gz
`}
      </pre>
    </div>
  );
}

/* ====== Triggers ====== */

function Triggers() {
  const items = [
    { name: "push · main", sub: "+ release/* · v[0-9]+.[0-9]+.x", status: "enabled" as const },
    { name: "pull_request", sub: "opened, synchronize, reopened", status: "enabled" as const },
    { name: "manual · workflow_dispatch", sub: "params · branch, region", status: "enabled" as const },
    { name: "cron · 0 4 * * *", sub: "nightly cache warm", status: "disabled" as const },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-3">
        <Eyebrow>Triggers</Eyebrow>
      </div>
      <div className="divide-y divide-line">
        {items.map((t) => (
          <div key={t.name} className="flex items-center justify-between px-6 py-3.5">
            <div className="space-y-0.5">
              <div className={`font-mono text-[12.5px] ${t.status === "enabled" ? "text-fg" : "text-fg-muted"}`}>{t.name}</div>
              <div className="font-mono text-[11px] text-fg-dim">{t.sub}</div>
            </div>
            <span className={`font-mono text-[11px] ${t.status === "enabled" ? "text-green" : "text-fg-dim"}`}>
              {t.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ====== Caching ====== */

function CachingConfig() {
  const items: Array<{ k: string; v: string; cls?: string }> = [
    { k: "paths", v: "node_modules · .turbo · .next" },
    { k: "key", v: "bun-${hashFiles('bun.lockb')}" },
    { k: "restore-keys", v: "bun-, bun-${runner.os}-" },
    { k: "max-size", v: "2 GiB" },
    { k: "eviction", v: "LRU · 14 days" },
    { k: "hit rate · 7d", v: "74%", cls: "text-green" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-3">
        <Eyebrow>Caching</Eyebrow>
      </div>
      <dl className="divide-y divide-line">
        {items.map((row) => (
          <div key={row.k} className="grid grid-cols-[140px_1fr] items-baseline gap-4 px-6 py-3">
            <dt className="font-mono text-[11px] text-fg-dim">{row.k}</dt>
            <dd className={`font-mono text-[12px] ${row.cls ?? "text-fg"}`}>{row.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ====== Notifications ====== */

function Notifications() {
  const items = [
    { k: "on failure", v: "#deploys · #oncall · pager: chronark" },
    { k: "on success", v: "#releases (only main)" },
    { k: "on regression", v: "email · perkinsjr@unkey.com · chronark@unkey.com" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-3">
        <Eyebrow>Notifications</Eyebrow>
      </div>
      <dl className="divide-y divide-line">
        {items.map((row) => (
          <div key={row.k} className="space-y-1 px-6 py-3.5">
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{row.k}</dt>
            <dd className="font-mono text-[12px] text-fg">{row.v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ====== Recent runs ====== */

const RUNS: Array<{ id: string; service: string; sha: string; trigger: string; status: "ok" | "warn" | "fail"; dur: string; when: string }> = [
  { id: "run_8c1f2", service: "auth-api", sha: "8c1f2a3", trigger: "push · main", status: "ok", dur: "2m 18s", when: "12s" },
  { id: "run_4f12c", service: "dashboard", sha: "4f12cd0", trigger: "pr · #5817", status: "ok", dur: "3m 04s", when: "2m" },
  { id: "run_a712f", service: "billing-worker", sha: "a712fe8", trigger: "push · main", status: "ok", dur: "2m 42s", when: "8m" },
  { id: "run_ed1f2", service: "mail-service", sha: "ed1f2a0", trigger: "pr · #5822", status: "warn", dur: "4m 12s", when: "14m" },
  { id: "run_f0c4b", service: "docs", sha: "f0c4b12", trigger: "push · main", status: "ok", dur: "0m 21s", when: "21m" },
  { id: "run_12fe4", service: "auth-api", sha: "12fe48a", trigger: "pr · #5818", status: "ok", dur: "2m 04s", when: "32m" },
  { id: "run_8a4f2", service: "billing-worker", sha: "8a4f2cb", trigger: "push · main", status: "ok", dur: "2m 18s", when: "44m" },
  { id: "run_21cd0", service: "dashboard", sha: "21cd0a4", trigger: "pr · #5815", status: "ok", dur: "3m 12s", when: "1h" },
];

function RecentRuns() {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <Eyebrow>Recent runs</Eyebrow>
        <Link to="/v2/deploys" className="font-mono text-[11px] text-fg-muted hover:text-fg">open in builds →</Link>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_80px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          <span>Run</span>
          <span>Service · trigger</span>
          <span>SHA</span>
          <span className="text-right">When</span>
        </div>
        {RUNS.map((r) => {
          const dotCls = r.status === "fail" ? "bg-red" : r.status === "warn" ? "bg-amber" : "bg-green";
          return (
            <div key={r.id} className="grid grid-cols-[1.4fr_1fr_1fr_80px] items-center gap-4 border-t border-line px-6 py-3 hover:bg-surface-2/60">
              <div className="flex items-center gap-3">
                <span className={`size-1.5 rounded-full ${dotCls}`} />
                <span className="font-mono text-[12px] text-fg">{r.id}</span>
                <span className="mono-num text-[11px] text-fg-dim">{r.dur}</span>
              </div>
              <div className="space-y-0.5">
                <div className="text-[12.5px] text-fg">{r.service}</div>
                <div className="font-mono text-[11px] text-fg-dim">{r.trigger}</div>
              </div>
              <code className="font-mono text-[11.5px] text-fg-muted">{r.sha}</code>
              <span className="mono-num text-right text-[12px] text-fg-muted">{r.when}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ====== Performance ====== */

function PerformanceCharts() {
  const stages = [
    { name: "install", base: 32, now: 32, regress: false },
    { name: "lint", base: 16, now: 18, regress: false },
    { name: "test", base: 64, now: 72, regress: true },
    { name: "build", base: 44, now: 44, regress: false },
    { name: "package", base: 8, now: 8, regress: false },
  ];
  const max = 80;
  return (
    <div>
      <div className="mb-4 flex items-end justify-between">
        <div className="space-y-1">
          <Eyebrow>Performance · time per stage</Eyebrow>
          <div className="font-mono text-[11px] text-fg-dim">last 7 days vs prev 7 days · seconds</div>
        </div>
        <div className="rounded border border-amber/30 bg-amber/[0.06] px-3 py-1.5 font-mono text-[11px] text-amber">
          test stage 8% slower this week
        </div>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {stages.map((s) => {
            const pctNow = (s.now / max) * 100;
            const pctBase = (s.base / max) * 100;
            const fill = s.regress ? "bg-amber" : "bg-fg-muted";
            return (
              <div key={s.name} className="grid grid-cols-[120px_1fr_120px] items-center gap-6 px-6 py-4">
                <span className="font-mono text-[12.5px] text-fg">{s.name}</span>
                <div className="relative h-2.5 overflow-hidden rounded-full bg-surface-2">
                  <span className="absolute left-0 top-0 h-full bg-fg-dim/30" style={{ width: `${pctBase}%` }} />
                  <span className={`absolute left-0 top-0 h-full ${fill}`} style={{ width: `${pctNow}%`, opacity: 0.85 }} />
                </div>
                <span className="mono-num text-right text-[12.5px]">
                  <span className={s.regress ? "text-amber" : "text-fg"}>{s.now}s</span>
                  <span className="text-fg-dim"> / {s.base}s</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   RUNNER POOLS
   ========================================================================= */

type Pool = {
  id: string;
  name: string;
  type: "linux-x64" | "linux-arm64" | "mac" | "shared" | "dedicated" | "gpu-h100";
  spec: string;
  region: string;
  capacity: number;
  used: number;
  queue: number;
  tone: "muted" | "purple" | "cyan" | "amber";
};

const POOLS: Pool[] = [
  { id: "pool_x64", name: "linux-x64-default", type: "linux-x64", spec: "16 vCPU · 32 GiB · 200 GiB SSD", region: "iad1", capacity: 32, used: 18, queue: 0, tone: "muted" },
  { id: "pool_arm64", name: "linux-arm64-graviton", type: "linux-arm64", spec: "16 vCPU · 32 GiB · 200 GiB SSD", region: "iad1", capacity: 16, used: 6, queue: 0, tone: "purple" },
  { id: "pool_mac", name: "mac-m2-mini", type: "mac", spec: "M2 · 8 cores · 16 GiB · 256 GiB", region: "iad1", capacity: 4, used: 1, queue: 0, tone: "muted" },
  { id: "pool_shared", name: "shared-burst", type: "shared", spec: "8 vCPU · 16 GiB · pooled", region: "global", capacity: 64, used: 41, queue: 2, tone: "muted" },
  { id: "pool_dedicated", name: "dedicated-builders", type: "dedicated", spec: "32 vCPU · 64 GiB · 1 TiB NVMe", region: "iad1 · lhr1", capacity: 8, used: 5, queue: 0, tone: "cyan" },
  { id: "pool_gpu", name: "gpu-h100", type: "gpu-h100", spec: "1× H100 · 80 GiB · 32 vCPU · 128 GiB", region: "iad1", capacity: 4, used: 1, queue: 0, tone: "amber" },
];

function RunnerPools() {
  return (
    <section>
      <SectionHeader
        eyebrow="Capacity"
        title="Runner pools"
        desc="6 pools · 128 total capacity · 72 currently in use."
        right={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
            Add runner
          </button>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {POOLS.map((p) => {
          const pct = (p.used / p.capacity) * 100;
          const fill =
            pct > 90 ? "bg-red"
              : pct > 70 ? "bg-amber"
              : "bg-fg-muted";
          const tagCls =
            p.tone === "cyan" ? "text-cyan"
              : p.tone === "purple" ? "text-purple"
              : p.tone === "amber" ? "text-amber"
              : "text-fg-muted";
          return (
            <div key={p.id} className="space-y-5 rounded-xl border border-line bg-surface px-6 py-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${tagCls}`}>{p.type}</span>
                  <span className="font-mono text-[11px] text-fg-dim">{p.region}</span>
                </div>
                <h3 className="font-mono text-[14px] font-medium text-fg">{p.name}</h3>
                <p className="font-mono text-[11.5px] text-fg-muted">{p.spec}</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Utilization</span>
                  <span className="mono-num text-[14px] font-medium text-fg">
                    {p.used} <span className="text-fg-dim">/ {p.capacity}</span>
                  </span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <span className={`block h-full ${fill}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between font-mono text-[11px]">
                <span className={p.queue > 0 ? "text-amber" : "text-fg-dim"}>queue · {p.queue}</span>
                <a href="#" className="text-fg-muted hover:text-fg">configure →</a>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls = [
    { name: "Node service", desc: "bun · vitest · turbo · 5 stages" },
    { name: "Bun service", desc: "bun · bun:test · 4 stages" },
    { name: "Go service", desc: "go test · golangci · protobuf · 6 stages" },
    { name: "Rust service", desc: "cargo · clippy · sqlx · 6 stages" },
    { name: "Static site", desc: "next · astro · edge package · 3 stages" },
    { name: "ML model deploy", desc: "torch · quantize · weights upload · 8 stages" },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Templates"
        title="Bootstrap a pipeline"
        desc="Start from a proven shape. Fork, edit and commit your own copy."
        right={
          <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">Browse all →</a>
        }
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tpls.map((t) => (
          <div
            key={t.name}
            className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-surface px-6 py-5 hover:bg-surface-2/60"
          >
            <div className="space-y-1">
              <h3 className="text-[15px] font-medium text-fg">{t.name}</h3>
              <p className="font-mono text-[11.5px] text-fg-muted">{t.desc}</p>
            </div>
            <button className="shrink-0 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2 group-hover:border-fg-muted">
              Use
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   DSL CARD
   ========================================================================= */

function DslCard() {
  return (
    <section>
      <SectionHeader
        eyebrow="Reference"
        title="Pipeline DSL · v3"
        desc="YAML schema for declaring builds, deploys and post-deploy hooks."
        right={
          <div className="flex gap-2">
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Open in editor</a>
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Docs ↗</a>
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-6 py-3">
            <Eyebrow>Schema</Eyebrow>
          </div>
          <pre className="overflow-x-auto px-6 py-5 font-mono text-[11.5px] leading-relaxed">
{`# .unkey/pipeline.yaml
schema: v3
name: <pipeline-name>
runs-on: linux-x64 | linux-arm64 | mac | shared | gpu-h100
cache:
  paths: [string]
  key: string             # supports template expressions
  restore-keys: [string]
  max-size: <bytes>
  eviction: LRU | FIFO | TTL

stages:
  - <stage-id>:
      run: <bash>          # required
      timeout: <duration>
      parallel: <int>      # fan-out N shards
      shard: <expr>        # used inside run
      cache: <path>        # extra paths beyond root cache
      env: { KEY: VAL }
      artifact: <path>     # uploaded for later stages
      needs: [<stage-id>]  # cross-stage deps
      if: <expr>           # conditional execution

triggers:
  push: { branches: [string] }
  pull_request: { types: [string] }
  cron: <expr>
  manual: { params: [{ name, type, default }] }
  api: { events: [string] }

notify:
  on_failure: [channel]
  on_success: [channel]
  on_regression: [channel]
`}
          </pre>
        </div>
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="border-b border-line px-6 py-3">
            <Eyebrow>Quick reference</Eyebrow>
          </div>
          <dl className="divide-y divide-line">
            <div className="space-y-1 px-6 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">expressions</dt>
              <dd className="font-mono text-[12px] text-fg">${"{{ hashFiles(...) }}"}, ${"{{ env.KEY }}"}, ${"{{ matrix.shard }}"}</dd>
            </div>
            <div className="space-y-1 px-6 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">artifacts</dt>
              <dd className="text-[12.5px] text-fg-muted">15 GiB per job · 14 day retention · checksum verified</dd>
            </div>
            <div className="space-y-1 px-6 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">secrets</dt>
              <dd className="text-[12.5px] text-fg-muted">
                Inject via <Link to="/v2/secrets" className="text-cyan hover:underline">/app/secrets</Link>{" "}
                · pipeline-scoped or workspace-scoped
              </dd>
            </div>
            <div className="space-y-1 px-6 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">env vars</dt>
              <dd className="text-[12.5px] text-fg-muted">
                Synced from <Link to="/v2/settings/env-vars" className="text-cyan hover:underline">env-vars</Link>{" "}
                · per-environment overlays
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
