import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/pipelines")({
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
    <>
      <Header />
      <KpiStrip />
      <PipelinesTable />
      <ExpandedPipeline />
      <RunnerPools />
      <Templates />
      <DslCard />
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
          <span className="text-fg">Pipelines</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Pipelines</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-fg">12</strong> pipelines ·{" "}
          <strong className="text-fg">4</strong> services use custom config ·{" "}
          <strong className="text-fg">47</strong> builds today
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤴ Import YAML</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New pipeline</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Pipelines", v: "12", delta: "10 active · 2 archived", spark: "M0,16 L20,15 L40,15 L60,14 L80,14" },
    { lbl: "Avg build time", v: "3m 42s", delta: "p99 14m 12s", spark: "M0,18 L20,17 L40,15 L60,12 L80,11" },
    { lbl: "Cache hit rate", v: "74", unit: "%", color: "green" as const, delta: "↑ 8% week-over-week", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,9" },
    { lbl: "Failed · 24h", v: "2", color: "red" as const, delta: "0.4% failure rate", spark: "M0,17 L20,17 L40,17 L60,16 L80,16" },
    { lbl: "Saved by cache", v: "~ 2h", color: "cyan" as const, delta: "vs cold builds today", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "green" ? "text-green" : x.color === "red" ? "text-red" : x.color === "cyan" ? "text-cyan" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "green" ? "var(--color-green)"
                  : x.color === "red" ? "var(--color-red)"
                  : x.color === "cyan" ? "var(--color-cyan)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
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

const TRIG_META: Record<Trig, { glyph: string; cls: string }> = {
  push: { glyph: "↑", cls: "border-fg-muted/30 bg-surface-2 text-fg-muted" },
  pr: { glyph: "PR", cls: "border-cyan/30 bg-cyan/[0.06] text-cyan" },
  cron: { glyph: "⏱", cls: "border-purple/30 bg-purple/[0.06] text-purple" },
  manual: { glyph: "M", cls: "border-line-strong bg-surface-2 text-fg-muted" },
  api: { glyph: "API", cls: "border-blue/30 bg-blue/[0.06] text-blue" },
  event: { glyph: "E", cls: "border-amber/30 bg-amber/[0.06] text-amber" },
};

function PipelinesTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Pipelines</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">10 of 12 · click row to inspect</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[
            ["all", "12", true],
            ["active", "10"],
            ["failing", "1"],
            ["archived", "2"],
          ].map(([l, n, a]) => (
            <a
              key={l as string}
              href="#"
              className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
              <span className="text-fg-dim">{n as string}</span>
            </a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[1.5fr_70px_140px_60px_140px_140px_120px_46px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name · services</span>
        <span className="text-right">stages</span>
        <span>triggers</span>
        <span className="text-right">srv</span>
        <span>runner pool</span>
        <span>last run</span>
        <span>success · 7d</span>
        <span className="text-right">owner</span>
      </div>
      {PIPELINES.map((p) => <PipelineRow key={p.id} p={p} />)}
    </section>
  );
}

function PipelineRow({ p }: { p: Pipeline }) {
  const failing = p.lastStatus === "fail";
  const cls = p.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  const poolCls =
    p.poolTone === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
      : p.poolTone === "purple" ? "border-purple/30 bg-purple/[0.06] text-purple"
      : p.poolTone === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber"
      : "border-line-strong bg-surface-2 text-fg-muted";
  const lastCls = failing ? "text-red" : p.lastStatus === "warn" ? "text-amber" : "text-fg-muted";
  return (
    <div className={`grid grid-cols-[1.5fr_70px_140px_60px_140px_140px_120px_46px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] ${cls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11.5px] font-medium text-fg">{p.name}</span>
          {failing && (
            <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">failing</span>
          )}
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
          {p.id} · <span className="text-fg-muted">{p.serviceList.slice(0, 3).join(", ")}{p.serviceList.length > 3 ? "…" : ""}</span>
        </div>
      </div>
      <span className="mono-num text-right text-[11px] text-fg">{p.stages}</span>
      <div className="flex flex-wrap gap-1">
        {p.triggers.map((t) => (
          <span key={t} className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${TRIG_META[t].cls}`}>{t}</span>
        ))}
      </div>
      <span className="mono-num text-right text-[11px] text-fg-muted">{p.services}</span>
      <span className={`inline-flex w-max items-center gap-1.5 rounded border px-1.5 py-px font-mono text-[10px] ${poolCls}`}>
        <span className={`size-1 rounded-full ${
          p.poolTone === "cyan" ? "bg-cyan"
            : p.poolTone === "purple" ? "bg-purple"
            : p.poolTone === "amber" ? "bg-amber"
            : "bg-fg-muted"
        }`} />
        {p.pool}
      </span>
      <span className={`truncate font-mono text-[11px] ${lastCls}`}>{p.lastTime}</span>
      <div className="flex h-4 items-end gap-[2px]">
        {p.successBars.map((b, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${b < 70 ? "bg-red" : b < 95 ? "bg-amber" : "bg-green"}`}
            style={{ height: `${Math.max(10, b)}%`, opacity: 0.8 }}
          />
        ))}
      </div>
      <span className="flex justify-end">
        <img src={AV[p.owner]} alt={p.owner} className="size-4 rounded-full border border-white/10" />
      </span>
    </div>
  );
}

/* =========================================================================
   EXPANDED PIPELINE — node-bun-fast
   ========================================================================= */

function ExpandedPipeline() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-7 place-items-center rounded-md bg-cyan/[0.12] ring-1 ring-cyan/30">
            <span className="font-mono text-[11px] font-semibold text-cyan">Bun</span>
          </span>
          <div>
            <h3 className="text-[13px] font-medium">node-bun-fast · stage canvas</h3>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">
              pl_node_bun_fast · 5 stages · used by 6 services · last edited 2h ago by chronark
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">▶ Test run</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Deploy</button>
        </div>
      </div>

      <StageCanvas />

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <YamlPreview />
        <div className="flex flex-col gap-px bg-line">
          <Triggers />
          <CachingConfig />
          <Notifications />
        </div>
      </div>

      <RecentRuns />
      <PerformanceCharts />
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
    <div className="relative overflow-x-auto bg-surface-2/30">
      <div className="absolute inset-0 [background:radial-gradient(rgba(82,82,91,0.18)_1px,transparent_1px)] [background-size:24px_24px]" />
      <svg viewBox={`0 0 ${W} ${H}`} className="relative w-full" style={{ minWidth: 1100 }}>
        <defs>
          <marker id="pl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-fg-dim)" />
          </marker>
          <marker id="pl-arrow-cyan" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--color-cyan)" />
          </marker>
          <filter id="pl-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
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
              strokeWidth={1.4}
              markerEnd="url(#pl-arrow)"
            />
          );
        })}

        {/* test stage fan-out — 3 parallel shards */}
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
                    strokeWidth={1.2}
                    strokeDasharray="3 2"
                    opacity={0.7}
                  />
                  <rect
                    x={test.x + NW + 36}
                    y={sh.y}
                    width={150}
                    height={28}
                    rx={4}
                    fill="color-mix(in srgb, var(--color-cyan) 8%, var(--color-surface))"
                    stroke="var(--color-cyan)"
                    strokeWidth={0.8}
                    opacity={0.85}
                  />
                  <text x={test.x + NW + 44} y={sh.y + 18} fontSize="9.5" fill="var(--color-cyan)" className="font-mono">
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
          const fill = isTest ? "color-mix(in srgb, var(--color-cyan) 8%, var(--color-surface))" : "var(--color-surface)";
          return (
            <g key={s.id}>
              <rect
                x={s.x}
                y={s.y}
                width={NW}
                height={NH}
                rx={6}
                fill={fill}
                stroke={stroke}
                strokeWidth={isTest ? 1.6 : 1.1}
                filter={isTest ? "url(#pl-glow)" : undefined}
              />
              <rect x={s.x + 6} y={s.y + 6} width={4} height={NH - 12} rx={2} fill={isTest ? "var(--color-cyan)" : "var(--color-fg-dim)"} opacity={0.6} />
              <text x={s.x + 18} y={s.y + 20} fontSize="12" fill="var(--color-fg)" fontWeight="600">
                {s.name}
              </text>
              {s.parallel && (
                <g transform={`translate(${s.x + NW - 36}, ${s.y + 8})`}>
                  <rect x={0} y={0} width={28} height={14} rx={3} fill="var(--color-cyan)" opacity={0.18} />
                  <text x={14} y={10} textAnchor="middle" fontSize="9" fill="var(--color-cyan)" className="font-mono">x{s.parallel}</text>
                </g>
              )}
              <text x={s.x + 18} y={s.y + 36} fontSize="9.5" fill="var(--color-fg-muted)" className="font-mono">
                {s.runner} · {s.duration}
              </text>
              <text x={s.x + 18} y={s.y + 50} fontSize="9" fill="var(--color-fg-dim)" className="font-mono">
                cache · {s.cache}
              </text>
              <text x={s.x + 18} y={s.y + 64} fontSize="9" fill="var(--color-fg-dim)" className="font-mono">
                stage {s.id}
              </text>
            </g>
          );
        })}

        {/* + Add stage */}
        <g transform={`translate(${STAGES[STAGES.length - 1].x + NW + 32}, ${130})`}>
          <rect x={0} y={0} width={120} height={NH} rx={6} fill="transparent" stroke="var(--color-line-strong)" strokeWidth={1} strokeDasharray="4 3" />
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
    <div className="bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>YAML config</SectionLbl>
        <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">edit →</a>
      </div>
      <pre className="overflow-x-auto rounded border border-line bg-surface-2/40 px-3 py-2.5 font-mono text-[10.5px] leading-relaxed">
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
  return (
    <div className="bg-surface px-5 py-4">
      <SectionLbl>Triggers</SectionLbl>
      <div className="space-y-1.5 font-mono text-[10.5px]">
        <div className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div>
            <div className="text-fg">push · main</div>
            <div className="text-[9.5px] text-fg-dim">+ release/* · v[0-9]+.[0-9]+.x</div>
          </div>
          <span className="text-green">enabled</span>
        </div>
        <div className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div>
            <div className="text-fg">pull_request</div>
            <div className="text-[9.5px] text-fg-dim">opened, synchronize, reopened</div>
          </div>
          <span className="text-green">enabled</span>
        </div>
        <div className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div>
            <div className="text-fg">manual · workflow_dispatch</div>
            <div className="text-[9.5px] text-fg-dim">params · branch, region</div>
          </div>
          <span className="text-green">enabled</span>
        </div>
        <div className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div>
            <div className="text-fg-muted">cron · 0 4 * * *</div>
            <div className="text-[9.5px] text-fg-dim">nightly cache warm</div>
          </div>
          <span className="text-fg-dim">disabled</span>
        </div>
      </div>
    </div>
  );
}

/* ====== Caching ====== */

function CachingConfig() {
  return (
    <div className="bg-surface px-5 py-4">
      <SectionLbl>Caching</SectionLbl>
      <div className="grid grid-cols-1 gap-2 font-mono text-[10.5px] sm:grid-cols-2">
        <KV k="paths" v="node_modules · .turbo · .next" />
        <KV k="key" v="bun-${hashFiles('bun.lockb')}" />
        <KV k="restore-keys" v="bun-, bun-${runner.os}-" />
        <KV k="max-size" v="2 GiB" />
        <KV k="eviction" v="LRU · 14 days" />
        <KV k="hit rate · 7d" v="74%" valueCls="text-green" />
      </div>
    </div>
  );
}

/* ====== Notifications ====== */

function Notifications() {
  return (
    <div className="bg-surface px-5 py-4">
      <SectionLbl>Notifications</SectionLbl>
      <div className="space-y-1.5 font-mono text-[10.5px]">
        <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div className="text-[9.5px] uppercase tracking-wider text-fg-dim">on failure</div>
          <div className="mt-0.5 text-fg">#deploys · #oncall · pager: chronark</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div className="text-[9.5px] uppercase tracking-wider text-fg-dim">on success</div>
          <div className="mt-0.5 text-fg">#releases (only main)</div>
        </div>
        <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
          <div className="text-[9.5px] uppercase tracking-wider text-fg-dim">on regression</div>
          <div className="mt-0.5 text-fg">email · perkinsjr@unkey.com · chronark@unkey.com</div>
        </div>
      </div>
    </div>
  );
}

function KV({ k, v, valueCls = "text-fg" }: { k: string; v: string; valueCls?: string }) {
  return (
    <div className="rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
      <div className="text-[9.5px] uppercase tracking-wider text-fg-dim">{k}</div>
      <div className={`mt-0.5 truncate ${valueCls}`}>{v}</div>
    </div>
  );
}

function SectionLbl({ children }: { children: React.ReactNode }) {
  return <div className="mb-2 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{children}</div>;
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
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-2 flex items-center justify-between">
        <SectionLbl>Recent runs</SectionLbl>
        <Link to="/app/deploys" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">open in builds →</Link>
      </div>
      <div className="grid grid-cols-[160px_140px_140px_1fr_70px_70px] gap-3 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>run</span>
        <span>service</span>
        <span>sha</span>
        <span>trigger</span>
        <span className="text-right">dur</span>
        <span className="text-right">when</span>
      </div>
      {RUNS.map((r) => {
        const cls = r.status === "fail" ? "text-red" : r.status === "warn" ? "text-amber" : "text-green";
        return (
          <div key={r.id} className="grid grid-cols-[160px_140px_140px_1fr_70px_70px] items-center gap-3 border-t border-line px-3 py-1.5 text-[11px] hover:bg-surface-2">
            <span className={`font-mono text-[10.5px] ${cls}`}>● {r.id}</span>
            <span className="truncate text-fg">{r.service}</span>
            <code className="font-mono text-[10px] text-fg-muted">{r.sha}</code>
            <span className="truncate text-fg-muted">{r.trigger}</span>
            <span className="mono-num text-right text-[10.5px] text-fg-dim">{r.dur}</span>
            <span className="mono-num text-right text-[10.5px] text-fg-dim">{r.when}</span>
          </div>
        );
      })}
    </div>
  );
}

/* ====== Performance ====== */

function PerformanceCharts() {
  const stages = [
    { name: "install", base: 32, now: 32, color: "fg-muted" as const },
    { name: "lint", base: 16, now: 18, color: "fg-muted" as const },
    { name: "test", base: 64, now: 72, color: "amber" as const, regress: true },
    { name: "build", base: 44, now: 44, color: "fg-muted" as const },
    { name: "package", base: 8, now: 8, color: "fg-muted" as const },
  ];
  const max = 80;
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <SectionLbl>Performance · avg time per stage</SectionLbl>
          <div className="font-mono text-[10px] text-fg-dim">last 7 days · vs prev 7 days · sec</div>
        </div>
        <div className="rounded border border-amber/30 bg-amber/[0.06] px-2.5 py-1 font-mono text-[10px] text-amber">
          ⚠ test stage got 8% slower this week
        </div>
      </div>
      <div className="space-y-2">
        {stages.map((s) => {
          const pctNow = (s.now / max) * 100;
          const pctBase = (s.base / max) * 100;
          const fill = s.regress ? "bg-amber" : "bg-fg-muted";
          return (
            <div key={s.name} className="grid grid-cols-[100px_1fr_80px] items-center gap-3">
              <span className="font-mono text-[11px] text-fg-muted">{s.name}</span>
              <div className="relative h-3 overflow-hidden rounded bg-surface-2">
                <span className="absolute left-0 top-0 h-full bg-fg-dim/35" style={{ width: `${pctBase}%` }} />
                <span className={`absolute left-0 top-0 h-full ${fill}`} style={{ width: `${pctNow}%`, opacity: 0.85 }} />
              </div>
              <span className="mono-num text-right text-[11px]">
                <span className={s.regress ? "text-amber" : "text-fg"}>{s.now}s</span>
                <span className="text-fg-dim"> / {s.base}s</span>
              </span>
            </div>
          );
        })}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Runner pools</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 pools · 128 total capacity · 72 in use</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Add runner</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {POOLS.map((p) => {
          const pct = (p.used / p.capacity) * 100;
          const fill =
            pct > 90 ? "bg-red"
              : pct > 70 ? "bg-amber"
              : "bg-cyan";
          const toneCls =
            p.tone === "cyan" ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
              : p.tone === "purple" ? "border-purple/30 bg-purple/[0.06] text-purple"
              : p.tone === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber"
              : "border-line-strong bg-surface-2 text-fg-muted";
          return (
            <div key={p.id} className="bg-surface px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${toneCls}`}>{p.type}</span>
                  <span className="font-mono text-[12px] font-medium text-fg">{p.name}</span>
                </div>
                <span className="font-mono text-[10px] text-fg-dim">{p.region}</span>
              </div>
              <div className="mt-2 font-mono text-[10.5px] text-fg-muted">{p.spec}</div>
              <div className="mt-3 flex items-baseline justify-between font-mono text-[10px]">
                <span className="text-fg-dim">utilization</span>
                <span className="mono-num text-fg">{p.used} / {p.capacity}</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded bg-surface-2">
                <span className={`block h-full ${fill}`} style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-2.5 flex items-center justify-between font-mono text-[10px]">
                <span className={p.queue > 0 ? "text-amber" : "text-fg-dim"}>
                  queue · {p.queue}
                </span>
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
    { name: "Node service", desc: "bun · vitest · turbo · 5 stages", tone: "fg-muted" as const, glyph: "JS" },
    { name: "Bun service", desc: "bun · bun:test · 4 stages", tone: "amber" as const, glyph: "Bun" },
    { name: "Go service", desc: "go test · golangci · protobuf · 6 stages", tone: "cyan" as const, glyph: "Go" },
    { name: "Rust service", desc: "cargo · clippy · sqlx · 6 stages", tone: "red" as const, glyph: "Rs" },
    { name: "Static site", desc: "next · astro · edge package · 3 stages", tone: "purple" as const, glyph: "▲" },
    { name: "ML model deploy", desc: "torch · quantize · weights upload · 8 stages", tone: "blue" as const, glyph: "ML" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Templates library</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Bootstrap a pipeline from a proven shape</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Browse all →</a>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-6">
        {tpls.map((t) => {
          const cls =
            t.tone === "amber" ? "bg-amber/15 text-amber ring-1 ring-amber/30"
              : t.tone === "cyan" ? "bg-cyan/15 text-cyan ring-1 ring-cyan/30"
              : t.tone === "red" ? "bg-red/15 text-red ring-1 ring-red/30"
              : t.tone === "purple" ? "bg-purple/15 text-purple ring-1 ring-purple/30"
              : t.tone === "blue" ? "bg-blue/15 text-blue ring-1 ring-blue/30"
              : "bg-fg-muted/15 text-fg-muted ring-1 ring-line-strong";
          return (
            <div key={t.name} className="bg-surface px-4 py-3.5 hover:bg-surface-2">
              <div className="flex items-center gap-2">
                <span className={`grid size-7 place-items-center rounded ${cls}`}>
                  <span className="font-mono text-[11px] font-bold">{t.glyph}</span>
                </span>
                <span className="text-[12px] font-medium text-fg">{t.name}</span>
              </div>
              <p className="mt-1.5 text-[10.5px] text-fg-muted">{t.desc}</p>
              <button className="mt-2.5 w-full rounded-md border border-line-strong bg-surface px-2 py-1 text-[10px] hover:bg-surface-2">Use</button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   DSL CARD
   ========================================================================= */

function DslCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Pipeline DSL · v3</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">YAML schema for declaring builds, deploys and post-deploy hooks</div>
        </div>
        <div className="flex gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Open in editor</a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Docs ↗</a>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_320px]">
        <pre className="overflow-x-auto bg-surface px-5 py-4 font-mono text-[10.5px] leading-relaxed">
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
        <div className="bg-surface px-5 py-4">
          <SectionLbl>Quick reference</SectionLbl>
          <div className="space-y-2 text-[11px]">
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">expressions</div>
              <div className="mt-0.5 font-mono text-[10.5px] text-fg">${"{{ hashFiles(...) }}"}, ${"{{ env.KEY }}"}, ${"{{ matrix.shard }}"}</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">artifacts</div>
              <div className="mt-0.5 text-fg-muted">15 GiB per job · 14 day retention · checksum verified</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">secrets</div>
              <div className="mt-0.5 text-fg-muted">
                Inject via <Link to="/app/secrets" className="text-cyan hover:underline">/app/secrets</Link>{" "}
                · pipeline-scoped or workspace-scoped
              </div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-2.5 py-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">env vars</div>
              <div className="mt-0.5 text-fg-muted">
                Synced from <Link to="/app/settings/env-vars" className="text-cyan hover:underline">env-vars</Link>{" "}
                · per-environment overlays
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
