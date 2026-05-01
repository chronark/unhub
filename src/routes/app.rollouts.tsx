import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/rollouts")({
  component: RolloutsPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  bot: "https://avatars.githubusercontent.com/in/29110?v=4",
  ga: "https://avatars.githubusercontent.com/in/15368?v=4",
};

function RolloutsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <ActiveRollouts />
      <PastRollouts />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <StrategiesLibrary />
        <AutoRollbackRules />
      </div>
      <RolloutHealth />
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
          <span className="text-fg">Rollouts</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Rollouts</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          <strong className="text-cyan">2 active rollouts</strong> ·{" "}
          <strong className="text-amber">1 paused at 25%</strong> ·{" "}
          <strong className="text-fg">47</strong> successful rollouts last 30d
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌘ Templates</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New rollout</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Active", v: "2", delta: "auth-api · webhook-dispatcher", color: "cyan" as const, spark: "M0,18 L20,17 L40,15 L60,13 L80,12" },
    { lbl: "Paused", v: "1", delta: "soak gate at 25%", color: "amber" as const, spark: "M0,17 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Auto-rolled-back", v: "3", delta: "last 30 days", spark: "M0,16 L20,16 L40,17 L60,16 L80,17" },
    { lbl: "Avg duration", v: "47", unit: "m", delta: "linear canary p50", spark: "M0,17 L20,16 L40,17 L60,15 L80,14" },
    { lbl: "Median canary @ 10%", v: "12", unit: "m", delta: "soak window", spark: "M0,16 L20,16 L40,15 L60,15 L80,15" },
    { lbl: "Auto-promoting", v: "1", delta: "webhook-dispatcher → green", color: "cyan" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "cyan" ? "text-cyan" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "cyan" ? "var(--color-cyan)" : x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function ActiveRollouts() {
  return (
    <section className="mb-5">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="text-[16px] font-semibold leading-tight tracking-tight">Active rollouts</h2>
          <div className="mt-0.5 text-[11px] text-fg-muted">2 in flight · 1 awaiting soak · 1 ready to flip</div>
        </div>
        <div className="flex gap-2 text-[11px] text-fg-muted">
          <a href="#" className="hover:text-fg">Filter</a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="hover:text-fg">Pause all</a>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CanaryCard />
        <BlueGreenCard />
      </div>
    </section>
  );
}

function CanaryCard() {
  const bands = [
    { pct: 1, lit: true },
    { pct: 5, lit: true },
    { pct: 10, lit: true },
    { pct: 25, lit: true, current: true },
    { pct: 50, lit: false },
    { pct: 100, lit: false },
  ];
  return (
    <article className="overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/15 bg-cyan/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan ring-3 ring-cyan/15" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">canary · 25%</span>
          <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">paused for soak</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
          <Link to="/app/build" className="hover:text-fg">build bld_zk4Kx7</Link>
          <span>·</span>
          <Link to="/app/synthetics" className="text-green hover:text-fg">synthetics 4/4</Link>
        </div>
      </div>
      <div className="px-4 py-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Link to="/app/deploy" className="font-mono text-[14px] font-medium text-fg hover:underline">auth-api</Link>
          <span className="font-mono text-[12px] text-fg-muted">v2.0.131</span>
          <span className="text-fg-dim">→</span>
          <span className="font-mono text-[12px] text-cyan">v2.0.132</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">strategy</span>
          <span className="font-mono text-[10px] text-fg">linear-canary</span>
        </div>

        <div className="mb-3 flex items-center gap-1">
          {bands.map((b, i) => (
            <div key={b.pct} className="relative flex-1">
              <div className={`relative h-7 rounded ${b.lit ? "bg-cyan/20 border border-cyan/40" : "bg-surface-2 border border-line"}`}>
                {b.current && (
                  <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-cyan ring-2 ring-canvas [box-shadow:0_0_8px_rgba(34,211,238,0.6)]">
                    <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
                  </span>
                )}
                <span className={`absolute inset-0 flex items-center justify-center font-mono text-[10px] ${b.lit ? "text-cyan" : "text-fg-dim"}`}>
                  {b.pct}%
                </span>
              </div>
              {i < bands.length - 1 && <span className="absolute -right-0.5 top-1/2 z-10 size-1 -translate-y-1/2 rounded-full bg-line-strong" />}
            </div>
          ))}
        </div>

        <div className="mb-3.5 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <img className="size-4 rounded-full border border-white/10" src={A.chronark} alt="" />
          <span className="text-fg">chronark</span>
          <span>started 14m ago</span>
          <span>·</span>
          <span>ETA full rollout in <strong className="font-mono text-fg">38m</strong></span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <CompareKpi label="Error rate" canary="0.04%" stable="0.02%" tone="amber" hint="slight regression" />
          <CompareKpi label="p99 latency" canary="87ms" stable="89ms" tone="ok" hint="within band" />
          <CompareKpi label="Throughput" canary="1,053 rps" stable="3,159 rps" tone="ok" hint="canary @ 25% traffic" />
          <CompareKpi label="Saturation" canary="34%" stable="32%" tone="ok" hint="cpu p95" />
        </div>

        <div className="mb-3.5 rounded border border-line bg-surface-2/50 px-3 py-2.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">region distribution</span>
            <span className="font-mono text-[10px] text-fg-dim">4 regions</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { region: "iad", pct: 25 },
              { region: "lhr", pct: 25 },
              { region: "bom", pct: 25 },
              { region: "gru", pct: 25 },
            ].map((r) => (
              <div key={r.region}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{r.region}</span>
                  <span className="mono-num font-mono text-[10px] text-cyan">{r.pct}%</span>
                </div>
                <span className="block h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${r.pct}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-3.5 rounded border border-amber/30 bg-amber/[0.04] px-3 py-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-amber">
              <span className="size-1.5 rounded-full bg-amber" />
              auto-promotion gate
            </span>
            <span className="mono-num font-mono text-[10px] text-amber">4m 18s remaining</span>
          </div>
          <div className="mb-2 text-[11px] text-fg-muted">
            Soak required: <strong className="text-fg">10 min @ 25%</strong> with no SLO violation
          </div>
          <div className="h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "57%" }} />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded border border-cyan bg-cyan/10 px-2.5 py-1.5 text-[11px] font-semibold text-cyan hover:bg-cyan/15">▸ Continue</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">⏸ Pause</button>
          <button className="rounded border border-red/30 bg-red/[0.05] px-2.5 py-1.5 text-[11px] text-red hover:bg-red/10">↶ Rollback</button>
          <button className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1.5 text-[11px] text-amber hover:bg-amber/10" title="Skip remaining soak window">⚠ Skip-soak</button>
          <button className="ml-auto rounded border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">+ Add gate</button>
        </div>
      </div>
    </article>
  );
}

function CompareKpi({ label, canary, stable, tone, hint }: { label: string; canary: string; stable: string; tone: "ok" | "amber" | "red"; hint: string }) {
  const cls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="rounded border border-line bg-surface-2/50 px-3 py-2">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mt-1 flex items-baseline gap-2 font-mono text-[12px]">
        <span className={`mono-num font-semibold ${cls}`}>{canary}</span>
        <span className="text-fg-dim text-[10px]">canary</span>
        <span className="text-fg-dim">·</span>
        <span className="mono-num text-fg-muted">{stable}</span>
        <span className="text-fg-dim text-[10px]">stable</span>
      </div>
      <div className={`mt-0.5 text-[10px] ${tone === "amber" ? "text-amber" : "text-fg-dim"}`}>{hint}</div>
    </div>
  );
}

function BlueGreenCard() {
  return (
    <article className="overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-cyan/15 bg-cyan/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan ring-3 ring-cyan/15" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">blue/green · ready to flip</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
          <Link to="/app/build" className="hover:text-fg">build bld_8nR2Tq</Link>
          <span>·</span>
          <Link to="/app/synthetics" className="text-green hover:text-fg">synthetics 6/6</Link>
        </div>
      </div>
      <div className="px-4 py-4">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <Link to="/app/deploy" className="font-mono text-[14px] font-medium text-fg hover:underline">webhook-dispatcher</Link>
          <span className="font-mono text-[12px] text-fg-muted">v0.84</span>
          <span className="text-fg-dim">→</span>
          <span className="font-mono text-[12px] text-cyan">v0.85</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">strategy</span>
          <span className="font-mono text-[10px] text-fg">blue-green + smoke</span>
        </div>

        <div className="mb-3.5 grid grid-cols-[1fr_28px_1fr] items-stretch gap-2">
          <div className="rounded-lg border border-line bg-surface-2/50 px-3 py-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-blue">blue · stable</span>
              <span className="mono-num font-mono text-[10px] text-fg-muted">100% traffic</span>
            </div>
            <div className="font-mono text-[12px] text-fg">v0.84</div>
            <div className="mt-3 grid grid-cols-3 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="h-3 rounded-sm bg-blue/40" />
              ))}
            </div>
            <div className="mt-2 font-mono text-[10px] text-fg-dim">12 instances · 4 regions</div>
          </div>
          <div className="flex items-center justify-center">
            <svg className="text-cyan" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </div>
          <div className="rounded-lg border border-cyan/40 bg-cyan/[0.06] px-3 py-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">green · candidate</span>
              <span className="mono-num font-mono text-[10px] text-cyan">12% synthetic</span>
            </div>
            <div className="font-mono text-[12px] text-cyan">v0.85</div>
            <div className="mt-3 grid grid-cols-3 gap-1">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="h-3 rounded-sm bg-cyan/50" />
              ))}
            </div>
            <div className="mt-2 font-mono text-[10px] text-fg-dim">12 instances · ready · 4 regions</div>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] text-fg-muted">
          <img className="size-4 rounded-full border border-white/10" src={A.flo} alt="" />
          <span className="text-fg">Flo4604</span>
          <span>started 8m ago · build complete</span>
          <span>·</span>
          <span>12% synthetic traffic to green for verification</span>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3.5">
          <CompareKpi label="Error rate" canary="0.01%" stable="0.02%" tone="ok" hint="green slightly better" />
          <CompareKpi label="p99 latency" canary="124ms" stable="118ms" tone="ok" hint="within ±10ms band" />
          <CompareKpi label="Queue depth" canary="14" stable="217" tone="ok" hint="warming up" />
          <CompareKpi label="Smoke checks" canary="6 / 6 pass" stable="—" tone="ok" hint="100% green" />
        </div>

        <div className="flex flex-wrap gap-2">
          <button className="rounded border border-cyan bg-cyan px-3 py-1.5 text-[11px] font-semibold text-canvas hover:bg-cyan/90">▸ Flip traffic to green</button>
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">⏸ Hold</button>
          <button className="rounded border border-red/30 bg-red/[0.05] px-2.5 py-1.5 text-[11px] text-red hover:bg-red/10">↶ Discard green</button>
          <button className="ml-auto rounded border border-line-strong bg-surface px-2.5 py-1.5 text-[11px] hover:bg-surface-2">↻ Re-run smoke</button>
        </div>
      </div>
    </article>
  );
}

type Past = {
  service: string;
  from: string;
  to: string;
  strategy: string;
  pct: string;
  started: string;
  duration: string;
  outcome: "succeeded" | "rolled-back" | "aborted" | "paused";
  who: keyof typeof A;
  regions: number;
  reason?: string;
  incident?: string;
  expanded?: boolean;
};

const PAST: Past[] = [
  { service: "auth-api", from: "v2.0.130", to: "v2.0.131", strategy: "canary", pct: "100%", started: "14m ago", duration: "47m", outcome: "succeeded", who: "chronark", regions: 4, expanded: true },
  { service: "billing-worker", from: "v1.18", to: "v1.19", strategy: "canary", pct: "10%", started: "2h ago", duration: "8m", outcome: "rolled-back", who: "perkinsjr", regions: 2, reason: "auto-rollback: error rate exceeded threshold (0.71% > 0.5%)", incident: "INC-204" },
  { service: "mail-service", from: "v0.42", to: "v0.43", strategy: "instant", pct: "100%", started: "5h ago", duration: "12s", outcome: "succeeded", who: "ogzhan", regions: 3 },
  { service: "gateway", from: "v3.4", to: "v3.5", strategy: "shadow → canary", pct: "100%", started: "1d ago", duration: "1h 14m", outcome: "succeeded", who: "chronark", regions: 4 },
  { service: "kv-controller", from: "v1.2", to: "v1.3", strategy: "canary", pct: "50%", started: "1d ago", duration: "32m", outcome: "aborted", who: "chronark", regions: 4, reason: "manual abort by chronark · superseded" },
  { service: "dashboard", from: "v4.18", to: "v4.19", strategy: "gradual %", pct: "100%", started: "2d ago", duration: "2h 4m", outcome: "succeeded", who: "Flo4604" as any, regions: 4 },
  { service: "analytics-ingestor", from: "v0.4.0", to: "v0.4.1", strategy: "canary", pct: "100%", started: "2d ago", duration: "38m", outcome: "succeeded", who: "perkinsjr", regions: 4 },
  { service: "auth-api", from: "v2.0.129", to: "v2.0.130", strategy: "canary", pct: "100%", started: "3d ago", duration: "47m", outcome: "succeeded", who: "chronark", regions: 4 },
  { service: "webhook-dispatcher", from: "v0.83", to: "v0.84", strategy: "blue-green", pct: "100%", started: "3d ago", duration: "18m", outcome: "succeeded", who: "flo", regions: 4 },
  { service: "ai-inference-worker", from: "v0.11", to: "v0.12", strategy: "canary", pct: "25%", started: "4d ago", duration: "12m", outcome: "paused", who: "chronark", regions: 2, reason: "paused for review by chronark" },
  { service: "billing-worker", from: "v1.17", to: "v1.18", strategy: "canary", pct: "100%", started: "5d ago", duration: "52m", outcome: "succeeded", who: "perkinsjr", regions: 2 },
  { service: "mail-service", from: "v0.41", to: "v0.42", strategy: "canary", pct: "10%", started: "5d ago", duration: "4m", outcome: "rolled-back", who: "ogzhan", regions: 3, reason: "auto-rollback: synthetic check 'send-test' failed", incident: "INC-198" },
  { service: "gateway", from: "v3.3", to: "v3.4", strategy: "shadow → canary", pct: "100%", started: "6d ago", duration: "2h 12m", outcome: "succeeded", who: "chronark", regions: 4 },
  { service: "auth-api", from: "v2.0.128", to: "v2.0.129", strategy: "canary", pct: "100%", started: "7d ago", duration: "47m", outcome: "succeeded", who: "chronark", regions: 4 },
];

function PastRollouts() {
  return (
    <section className="mb-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Past rollouts</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 7 days · 14 of 124 · click row to expand</div>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Filter</a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Export</a>
        </div>
      </div>
      <div className="grid grid-cols-[150px_180px_140px_70px_90px_80px_100px_120px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>service</span>
        <span>version</span>
        <span>strategy</span>
        <span className="text-right">max %</span>
        <span>started</span>
        <span className="text-right">duration</span>
        <span>outcome</span>
        <span>who</span>
        <span className="text-right">regions</span>
      </div>
      {PAST.map((p, i) => <PastRow key={i} p={p} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">14</strong> of 124 rollouts</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </section>
  );
}

function PastRow({ p }: { p: Past }) {
  const outcomeCls =
    p.outcome === "succeeded" ? "text-green" :
    p.outcome === "rolled-back" ? "text-red" :
    p.outcome === "paused" ? "text-amber" :
    "text-fg-dim";
  const dotCls =
    p.outcome === "succeeded" ? "bg-green" :
    p.outcome === "rolled-back" ? "bg-red" :
    p.outcome === "paused" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <>
      <div className={`grid grid-cols-[150px_180px_140px_70px_90px_80px_100px_120px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-xs hover:bg-surface-2 ${p.expanded ? "bg-surface-2" : ""}`}>
        <Link to="/app/deploy" className="truncate font-mono text-[12px] font-medium text-fg hover:underline">{p.service}</Link>
        <span className="truncate font-mono text-[11px]">
          <span className="text-fg-muted">{p.from}</span>
          <span className="mx-1 text-fg-dim">→</span>
          <span className="text-fg">{p.to}</span>
        </span>
        <span className="truncate font-mono text-[10px] text-fg-dim">{p.strategy}</span>
        <span className="mono-num text-right text-[11px] text-fg-muted">{p.pct}</span>
        <span className="font-mono text-[10px] text-fg-dim">{p.started}</span>
        <span className="mono-num text-right text-[11px] text-fg-muted">{p.duration}</span>
        <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${outcomeCls}`}>
          <span className={`size-1 rounded-full ${dotCls}`} />
          {p.outcome}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] text-fg-muted">
          <img className="size-4 rounded-full border border-white/10" src={A[p.who] || A.chronark} alt="" />
          <span className="truncate">{p.who}</span>
        </span>
        <span className="mono-num text-right text-[11px] text-fg-dim">{p.regions}</span>
      </div>
      {p.expanded && <PastExpanded p={p} />}
      {p.reason && !p.expanded && (
        <div className="border-t border-line bg-surface-2/40 px-5 py-1.5 font-mono text-[10px] text-fg-muted">
          <span className={p.outcome === "rolled-back" ? "text-red" : "text-fg-dim"}>↳</span>{" "}
          {p.reason}
          {p.incident && (
            <Link to="/app/incidents" className="ml-2 rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] text-red hover:bg-red/10">{p.incident}</Link>
          )}
        </div>
      )}
    </>
  );
}

function PastExpanded({ p }: { p: Past }) {
  // Progression: bands lit over time
  const points = [0, 1, 5, 10, 25, 50, 100];
  const decisions = [
    { t: "0:00", who: "chronark", what: "rollout started · linear-canary", color: "muted" as const },
    { t: "0:02", who: "auto", what: "promoted 1% → 5% · soak passed", color: "muted" as const },
    { t: "0:08", who: "auto", what: "promoted 5% → 10% · soak passed", color: "muted" as const },
    { t: "0:18", who: "auto", what: "promoted 10% → 25% · soak passed", color: "muted" as const },
    { t: "0:32", who: "chronark", what: "approved 25% → 50% manually", color: "cyan" as const },
    { t: "0:42", who: "auto", what: "promoted 50% → 100% · soak passed", color: "muted" as const },
    { t: "0:47", who: "auto", what: "rollout complete · v2.0.130 retired", color: "green" as const },
  ];
  return (
    <div className="border-t border-cyan/15 bg-cyan/[0.02] px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">progression</span>
          <span className="font-mono text-[11px] text-fg">{p.service} · {p.from} → {p.to}</span>
        </div>
        <div className="font-mono text-[10px] text-fg-dim">duration {p.duration} · auto-promoted 5 of 6 steps</div>
      </div>

      <div className="mb-4">
        <svg className="h-[80px] w-full" viewBox="0 0 600 80" preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={80 * y} x2={600} y2={80 * y} stroke="var(--color-line)" />)}
          {points.map((pct, i) => {
            const x = (i / (points.length - 1)) * 600;
            const nx = i < points.length - 1 ? ((i + 1) / (points.length - 1)) * 600 : x;
            const y = 80 - (pct / 100) * 80 * 0.9 - 4;
            const ny = i < points.length - 1 ? 80 - (points[i + 1] / 100) * 80 * 0.9 - 4 : y;
            return (
              <g key={i}>
                {i < points.length - 1 && <line x1={x} y1={y} x2={nx} y2={ny} stroke="var(--color-cyan)" strokeWidth="1.6" />}
                <circle cx={x} cy={y} r="2.5" fill="var(--color-cyan)" />
              </g>
            );
          })}
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
          {points.map((pct) => (
            <span key={pct}>{pct}%</span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">decision points</div>
          <div className="flex flex-col gap-1.5">
            {decisions.map((d, i) => (
              <div key={i} className="flex items-center gap-2 rounded border border-line bg-surface px-2.5 py-1.5 font-mono text-[11px]">
                <span className="mono-num w-10 text-fg-dim">{d.t}</span>
                <span className={`size-1.5 rounded-full ${d.color === "cyan" ? "bg-cyan" : d.color === "green" ? "bg-green" : "bg-fg-muted"}`} />
                <span className="text-fg-muted">
                  <span className={d.who === "auto" ? "text-fg-dim" : "text-fg"}>{d.who}</span>{" "}
                  {d.what}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">comparison metrics</div>
          <div className="space-y-1.5">
            {[
              ["error rate", "0.02% → 0.02%", "ok"],
              ["p99 latency", "92ms → 87ms", "ok"],
              ["throughput", "+0.4%", "ok"],
              ["saturation", "32% → 31%", "ok"],
            ].map(([l, v]) => (
              <div key={l} className="flex items-center justify-between rounded border border-line bg-surface px-2.5 py-1.5 font-mono text-[10px]">
                <span className="text-fg-dim">{l}</span>
                <span className="text-fg">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded border border-green/30 bg-green/[0.04] px-2.5 py-2 font-mono text-[10px] text-green">
            ✓ All gates passed · no SLO violations
          </div>
        </div>
      </div>
    </div>
  );
}

function StrategiesLibrary() {
  const strategies = [
    { name: "Linear canary", steps: "1 / 5 / 10 / 25 / 50 / 100%", desc: "with soak gates between steps", uses: "32 services", default: true },
    { name: "Aggressive canary", steps: "10 / 50 / 100%", desc: "shorter soak · faster rollout", uses: "8 services" },
    { name: "Blue-green", steps: "instant flip + smoke", desc: "atomic cutover · prepared green", uses: "4 services" },
    { name: "Shadow → canary", steps: "1h shadow → canary", desc: "production traffic mirrored", uses: "3 services" },
    { name: "Instant", steps: "no canary", desc: "for hotfixes only · auditable", uses: "2 services", warn: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Rollout strategies</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Templates applied to services</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ Custom strategy</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {strategies.map((s) => (
          <div key={s.name} className="bg-surface px-4 py-3.5 hover:bg-surface-2">
            <div className="mb-1 flex items-center justify-between">
              <span className="text-[12.5px] font-medium text-fg">{s.name}</span>
              {s.default && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">default</span>}
              {s.warn && <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">use sparingly</span>}
            </div>
            <div className="mb-1.5 font-mono text-[11px] text-fg-muted">{s.steps}</div>
            <div className="text-[11px] text-fg-dim">{s.desc}</div>
            <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2">
              <span className="font-mono text-[10px] text-fg-dim">{s.uses}</span>
              <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">Edit →</a>
            </div>
          </div>
        ))}
        <div className="bg-surface px-4 py-3.5 hover:bg-surface-2">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[12.5px] font-medium text-fg-muted">+ Custom strategy</span>
            <span className="font-mono text-[10px] text-fg-dim">YAML</span>
          </div>
          <div className="mb-1.5 font-mono text-[11px] text-fg-dim">opens editor preview</div>
          <pre className="mt-2 overflow-hidden rounded border border-line bg-surface-2/60 px-2 py-1.5 font-mono text-[10px] leading-snug text-fg-muted">
{`steps:
  - pct: 5,  soak: 5m
  - pct: 25, soak: 10m
  - pct: 100`}
          </pre>
        </div>
      </div>
    </div>
  );
}

function AutoRollbackRules() {
  const rules = [
    { rule: "If error rate > 0.5% for 2 min during rollout", action: "rollback", on: true, locked: true, fired: "3" },
    { rule: "If p99 latency > 200ms for 5 min", action: "pause", on: true, locked: true, fired: "1" },
    { rule: "If synthetic check fails", action: "pause", on: true, locked: true, fired: "1" },
    { rule: "If on-call pages from this service", action: "rollback", on: true, locked: false, fired: "0" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Auto-rollback rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Applied to every active rollout</div>
        </div>
        <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">Manage →</a>
      </div>
      <div className="flex flex-col">
        {rules.map((r, i) => (
          <div key={i} className="flex items-start gap-3 border-t border-line px-4 py-3 first:border-t-0">
            <span className={`mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full px-0.5 ${r.on ? "bg-green/30 ring-1 ring-green/40" : "bg-line-strong"}`}>
              <span className={`size-3.5 rounded-full transition-transform ${r.on ? "translate-x-4 bg-green" : "translate-x-0 bg-fg-muted"}`} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[11.5px] text-fg">{r.rule}</div>
              <div className="mt-0.5 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
                <span>→ <span className={r.action === "rollback" ? "text-red" : "text-amber"}>{r.action}</span></span>
                <span>·</span>
                <span>fired {r.fired}× last 30d</span>
                {r.locked && <span className="ml-auto rounded border border-line-strong px-1 py-px text-fg-dim">always-on</span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-4 py-2.5 font-mono text-[10px] text-fg-dim">
        + Add custom rule (PromQL · synthetic · webhook)
      </div>
    </div>
  );
}

function RolloutHealth() {
  const success = [88, 90, 92, 94, 92, 96, 94, 98, 94, 96, 92, 94, 96, 94];
  const max = 100;
  const w = 600, h = 80;
  const path = success.map((v, i) => `${(i / (success.length - 1)) * w},${h - (v / max) * h * 0.92 - 4}`).join(" L");
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Rollout health</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Trailing 30 days · across all services</div>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px] text-fg-muted">
          <span><strong className="text-fg mono-num">94%</strong> success rate</span>
          <span>·</span>
          <span><strong className="text-fg mono-num">3m 12s</strong> avg time-to-detect-regression</span>
          <span>·</span>
          <span><strong className="text-fg mono-num">47s</strong> avg time-to-rollback</span>
          <span>·</span>
          <span><strong className="text-green mono-num">$184k</strong> saved by auto-rollbacks (est.)</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            <span>success rate · 30d</span>
            <span className="text-cyan">94%</span>
          </div>
          <svg className="h-[80px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {[0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
            <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            {success.map((v, i) => {
              const x = (i / (success.length - 1)) * w;
              const y = h - (v / max) * h * 0.92 - 4;
              return <circle key={i} cx={x} cy={y} r="1.6" fill="var(--color-cyan)" />;
            })}
          </svg>
          <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
            <span>Apr 2</span>
            <span>today</span>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-surface-2/40 px-3 py-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">last 30 days</div>
          <div className="space-y-2 font-mono text-[11px]">
            <div className="flex items-center justify-between"><span className="text-fg-muted">total rollouts</span><span className="mono-num text-fg">124</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">succeeded</span><span className="mono-num text-green">117</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">auto-rolled-back</span><span className="mono-num text-red">3</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">manually aborted</span><span className="mono-num text-amber">2</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">paused (still open)</span><span className="mono-num text-fg-dim">2</span></div>
            <div className="flex items-center justify-between border-t border-line pt-2"><span className="text-fg-muted">median canary time @ 10%</span><span className="mono-num text-fg">12m</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">median full rollout</span><span className="mono-num text-fg">47m</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
