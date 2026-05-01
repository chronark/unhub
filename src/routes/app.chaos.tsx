import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/chaos")({
  component: ChaosPage,
});

function ChaosPage() {
  return (
    <>
      <Header />
      <BlastStatus />
      <KpiStrip />
      <ExperimentLibrary />
      <ExpandedExperiment />
      <RecentRuns />
      <GameDay />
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
          <span className="text-fg">Chaos engineering</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Chaos engineering</h1>
          <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
            controlled
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">47</span> experiments run
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">4</span> scheduled
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">0</span> active right now
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/incidents" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Runbook library
        </Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          + GameDay
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas">
          + New experiment
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   BLAST STATUS
   ========================================================================= */

function BlastStatus() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-green/30 bg-gradient-to-b from-green/[0.03] to-surface">
      <div className="flex items-center gap-3 px-5 py-3.5">
        <span className="grid size-9 place-items-center rounded-md border border-green/30 bg-green/[0.06]">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="text-green">
            <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" />
          </svg>
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-[13px] font-medium text-fg">
            All quiet
            <span className="font-mono text-[11px] font-normal text-green">no chaos active right now</span>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Last experiment ended <span className="text-fg">14m ago</span> · next scheduled <span className="text-fg">tomorrow 14:00 UTC</span>
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-muted">
          <span>auto-abort armed</span>
          <span className="text-fg-dim">·</span>
          <span>error-rate guard <span className="text-green">OK</span></span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { l: "Experiments", v: "47", sub: "12 active scenarios", spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { l: "Last run", v: "14m", unit: " ago", sub: "pod-kill auth-api · passed", tone: "green" as const, spark: "M0,17 L20,16 L40,16 L60,15 L80,14" },
    { l: "Mean discovery time", v: "12.4", unit: "d", sub: "of new failure mode", spark: "M0,16 L20,18 L40,15 L60,17 L80,13" },
    { l: "Success rate", v: "87", unit: "%", sub: "auto-recovered", tone: "green" as const, spark: "M0,18 L20,16 L40,15 L60,12 L80,9" },
    { l: "Open scenarios", v: "12", sub: "ready to run", spark: "M0,17 L40,16 L80,15" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.l} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.l}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className="font-mono text-[11px] text-fg-muted">{x.sub}</span>
          <svg className="absolute bottom-2.5 right-3 h-7 w-20" viewBox="0 0 80 22">
            <path
              d={x.spark}
              fill="none"
              stroke={x.tone === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   EXPERIMENT LIBRARY
   ========================================================================= */

type Exp = {
  id: string;
  name: string;
  blast: "single pod" | "service" | "region" | "zone" | "all";
  kind: string;
  lastRun: string;
  outcome: "passed" | "failed" | "partial" | "—";
  detail?: string;
  scheduled?: boolean;
  hot?: boolean;
};

const EXPERIMENTS: Exp[] = [
  { id: "ex_p4n1", name: "Pod kill — auth-api random 1 of 3", blast: "single pod", kind: "pod kill", lastRun: "14m", outcome: "passed", detail: "system recovered in 14s" },
  { id: "ex_l2t8", name: "Latency injection — postgres +200ms", blast: "service", kind: "latency", lastRun: "2h", outcome: "passed", detail: "p99 +84ms · within budget" },
  { id: "ex_d9ns", name: "DNS resolution failure — stripe.com 30s", blast: "service", kind: "dns failure", lastRun: "1d", outcome: "partial", detail: "circuit breaker opened late · 12 retries" },
  { id: "ex_r1so", name: "Region isolation — bom1 5 min", blast: "region", kind: "network partition", lastRun: "4d", outcome: "passed", detail: "traffic shifted to sin1 in 8s" },
  { id: "ex_d4sk", name: "Disk full — webhook-dispatcher 90%", blast: "service", kind: "disk fill", lastRun: "6d", outcome: "failed", detail: "log rotation didn't trigger" },
  { id: "ex_c1lk", name: "Clock skew — billing-worker +5s", blast: "single pod", kind: "clock skew", lastRun: "8d", outcome: "passed", detail: "JWT validation tolerated drift" },
  { id: "ex_t2cp", name: "TCP reset — gateway upstream 10%", blast: "service", kind: "tcp reset", lastRun: "12d", outcome: "passed", detail: "retry budget held" },
  { id: "ex_m9pr", name: "Memory pressure — mail-service 90%", blast: "single pod", kind: "cpu/mem pressure", lastRun: "—", outcome: "—", scheduled: true, detail: "scheduled tomorrow 14:00 UTC" },
  { id: "ex_b8gp", name: "BGP flap — origin region", blast: "all", kind: "bgp flap", lastRun: "21d", outcome: "passed", detail: "fall-through to anycast in 32s", hot: true },
  { id: "ex_d2bf", name: "Database failover — promote replica", blast: "service", kind: "dependency outage", lastRun: "30d", outcome: "passed", detail: "RTO 47s · RPO 0" },
  { id: "ex_c9cr", name: "Cert revocation simulation", blast: "all", kind: "cert revocation", lastRun: "—", outcome: "—", scheduled: true, detail: "next gameday" },
  { id: "ex_a7gw", name: "AI gateway provider outage", blast: "service", kind: "dependency outage", lastRun: "47d", outcome: "partial", detail: "fallback model engaged · 22s gap" },
];

function ExperimentLibrary() {
  return (
    <section className="mb-4">
      <div className="mb-3 flex items-center gap-3">
        <h3 className="text-[13px] font-medium">Experiment library</h3>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">12 scenarios</span>
        <div className="ml-auto flex items-center gap-1.5 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[10px]">
          {[
            ["all", true],
            ["passed", false],
            ["failed", false],
            ["scheduled", false],
          ].map(([l, on]) => (
            <button
              key={l as string}
              className={`rounded px-2 py-0.5 ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {EXPERIMENTS.map((e) => (
          <ExperimentCard key={e.id} e={e} />
        ))}
      </div>
    </section>
  );
}

function ExperimentCard({ e }: { e: Exp }) {
  const tone =
    e.outcome === "passed"
      ? "green"
      : e.outcome === "failed"
      ? "red"
      : e.outcome === "partial"
      ? "amber"
      : "fg-muted";
  const blastIcon = (() => {
    switch (e.blast) {
      case "single pod":
        return <span className="size-1.5 rounded-full bg-fg-muted" />;
      case "service":
        return <span className="grid grid-cols-2 gap-px"><span className="size-[3px] rounded-sm bg-fg-muted" /><span className="size-[3px] rounded-sm bg-fg-muted" /><span className="size-[3px] rounded-sm bg-fg-muted" /><span className="size-[3px] rounded-sm bg-fg-muted" /></span>;
      case "region":
        return <span className="size-2 rounded-sm border border-amber" />;
      case "zone":
        return <span className="size-2 rounded-full border border-amber" />;
      case "all":
        return <span className="size-2 rounded-full bg-red animate-pulse" />;
    }
  })();

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface hover:border-line-strong">
      <div className="border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>{e.id}</span>
          <span className="text-fg-dim">·</span>
          <span className="text-fg-muted">{e.kind}</span>
          {e.hot && (
            <span className="ml-auto inline-flex items-center gap-1 rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-red">
              <span className="size-1 rounded-full bg-red animate-pulse" />
              tier-0
            </span>
          )}
          {!e.hot && e.scheduled && (
            <span className="ml-auto rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">
              scheduled
            </span>
          )}
        </div>
      </div>
      <div className="px-4 py-3">
        <div className="text-[13px] font-medium text-fg">{e.name}</div>
        <div className="mt-1.5 flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            {blastIcon}
            <span>blast: <span className="text-fg-muted">{e.blast}</span></span>
          </span>
          <span className="text-fg-dim">·</span>
          <span>last run <span className="text-fg">{e.lastRun}</span></span>
        </div>

        {/* outcome strip */}
        <div className="mt-3 flex items-center gap-2 rounded-md border border-line bg-surface-2/40 px-2.5 py-1.5">
          <span
            className={`size-1.5 rounded-full ${
              tone === "green" ? "bg-green" : tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-fg-dim"
            }`}
          />
          <span
            className={`font-mono text-[10px] uppercase tracking-wider ${
              tone === "green" ? "text-green" : tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg-dim"
            }`}
          >
            {e.outcome}
          </span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{e.detail}</span>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2/40 px-4 py-2 font-mono text-[10px]">
        <button className="text-fg-muted hover:text-fg">Inspect</button>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg hover:bg-surface-2">
          Schedule
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   EXPANDED EXPERIMENT (DETAIL)
   ========================================================================= */

function ExpandedExperiment() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
        <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-muted">
          ⊞
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="text-[13px] font-medium">ex_p4n1 · Pod kill — auth-api random 1 of 3</h3>
            <span className="rounded border border-green/30 bg-green/[0.06] px-1.5 py-px font-mono text-[10px] text-green">
              passed
            </span>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">Tier-1 · last run 14m ago by chronark · runbook RB-04</div>
        </div>
        <div className="ml-auto flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            View runbook
          </button>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">
            ▶ Run now
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_320px]">
        {/* hypothesis + abort + monitoring */}
        <div className="bg-surface px-5 py-4">
          {/* hypothesis */}
          <div className="mb-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">hypothesis</div>
            <div className="rounded-md border border-line bg-surface-2/40 px-4 py-3 font-mono text-[12px] leading-relaxed text-fg">
              <span className="text-cyan">when</span> a single auth-api pod is forcibly killed,
              the remaining pods absorb the load <span className="text-fg-muted">within 15s</span>{" "}
              <span className="text-cyan">and</span> p99 latency stays under{" "}
              <span className="text-amber">200ms</span> with{" "}
              <span className="text-amber">{"<"} 0.1%</span> error rate.
            </div>
          </div>

          {/* blast radius diagram */}
          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">blast radius</span>
              <span className="font-mono text-[10px] text-fg-dim">single pod · auth-api · iad1</span>
            </div>
            <div className="rounded-md border border-line bg-surface-2/40 p-4">
              <svg viewBox="0 0 360 96" className="w-full">
                {/* service group */}
                <rect x="20" y="20" width="320" height="56" rx="6" fill="none" stroke="var(--color-line-strong)" strokeDasharray="3 3" />
                <text x="32" y="14" className="fill-fg-dim font-mono" fontSize="9">auth-api · iad1 · 3 pods</text>
                {/* pods */}
                {[60, 180, 300].map((x, i) => {
                  const killed = i === 1;
                  return (
                    <g key={x}>
                      <rect
                        x={x - 28}
                        y="34"
                        width="56"
                        height="28"
                        rx="4"
                        fill={killed ? "var(--color-red)" : "var(--color-fg-muted)"}
                        fillOpacity={killed ? "0.15" : "0.08"}
                        stroke={killed ? "var(--color-red)" : "var(--color-line-strong)"}
                        strokeWidth="1"
                      />
                      <text
                        x={x}
                        y="51"
                        textAnchor="middle"
                        className={killed ? "fill-red font-mono" : "fill-fg-muted font-mono"}
                        fontSize="10"
                      >
                        {killed ? "✕ killed" : `pod-${i + 1}`}
                      </text>
                    </g>
                  );
                })}
                {/* survivors absorb */}
                <text x="180" y="92" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="9">
                  pod-1 + pod-3 absorb 100% load
                </text>
              </svg>
            </div>
          </div>

          {/* abort criteria */}
          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">auto-abort criteria</div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { l: "error rate", op: ">", v: "5%", arm: true },
                { l: "p99 latency", op: ">", v: "500ms", arm: true },
                { l: "duration", op: ">", v: "120s", arm: false },
              ].map((c) => (
                <div key={c.l} className="rounded-md border border-amber/20 bg-amber/[0.02] px-3 py-2">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-amber">{c.l}</div>
                  <div className="mt-0.5 font-mono text-[12px] text-fg">
                    abort if <span className="text-amber">{c.op}</span> <span className="mono-num">{c.v}</span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-fg-dim">
                    {c.arm ? <><span className="text-green">●</span> armed</> : <><span className="text-fg-dim">○</span> hint only</>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* sidebar — schedule + recent runs */}
        <aside className="bg-surface-2/30 px-5 py-4">
          <div className="mb-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">schedule</div>
            <div className="rounded-md border border-line bg-surface px-3 py-2.5">
              <div className="font-mono text-[12px] text-fg">every Tuesday <span className="text-fg-muted">14:00 UTC</span></div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
                next: tomorrow 14:00 · 22h 14m · randomized ±10min
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">monitoring rules</div>
            <ul className="space-y-1.5 font-mono text-[11px]">
              {[
                { l: "p99 auth-api", v: "watch 5m post-run" },
                { l: "error rate", v: "alert if > 0.5%" },
                { l: "pod count", v: "must reach 3 in 30s" },
                { l: "saturation", v: "no 4×× spike > 1m" },
              ].map((r) => (
                <li key={r.l} className="grid grid-cols-[100px_1fr] gap-2 border-b border-line pb-1.5 last:border-b-0 last:pb-0">
                  <span className="text-fg-muted">{r.l}</span>
                  <span className="text-fg">{r.v}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">recent runs</div>
            <ul className="space-y-1.5 text-[11px]">
              {[
                { id: "rn_8nR2", at: "14m", outcome: "passed", who: "chronark" },
                { id: "rn_3xQv", at: "1w", outcome: "passed", who: "scheduler" },
                { id: "rn_5xVn", at: "2w", outcome: "passed", who: "scheduler" },
                { id: "rn_7zJm", at: "3w", outcome: "partial", who: "scheduler" },
                { id: "rn_2pLw", at: "4w", outcome: "passed", who: "scheduler" },
              ].map((r) => (
                <li key={r.id} className="flex items-center gap-2 border-b border-line pb-1 last:border-b-0 last:pb-0">
                  <span className="font-mono text-[10px] text-fg-dim">{r.id}</span>
                  <span
                    className={`size-1.5 rounded-full ${
                      r.outcome === "passed" ? "bg-green" : r.outcome === "partial" ? "bg-amber" : "bg-red"
                    }`}
                  />
                  <span className="text-fg-muted">{r.who}</span>
                  <span className="ml-auto font-mono text-[10px] text-fg-dim">{r.at}</span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT RUNS FEED
   ========================================================================= */

const RUNS: Array<{
  ts: string;
  exp: string;
  who: string;
  blast: string;
  duration: string;
  outcome: "recovered" | "partial" | "failed-recovery";
  finding?: string;
}> = [
  { ts: "14m ago", exp: "Pod kill — auth-api random", who: "chronark", blast: "1 pod · iad1", duration: "5m", outcome: "recovered" },
  { ts: "2h ago", exp: "Latency injection — postgres +200ms", who: "scheduler", blast: "service · all replicas", duration: "10m", outcome: "recovered" },
  { ts: "yesterday", exp: "DNS failure — stripe.com 30s", who: "perkinsjr", blast: "service", duration: "30s", outcome: "partial", finding: "circuit breaker latency · 412/s drop · 47s before failover engaged" },
  { ts: "yesterday", exp: "Region isolation — bom1 5min", who: "scheduler", blast: "region · bom1", duration: "5m", outcome: "recovered" },
  { ts: "3d ago", exp: "Disk full — webhook-dispatcher 90%", who: "ogzhanolguncu", blast: "1 pod", duration: "8m", outcome: "failed-recovery", finding: "log rotation didn't trigger · disk reached 100% · OOM" },
  { ts: "5d ago", exp: "TCP reset — gateway upstream 10%", who: "scheduler", blast: "service", duration: "5m", outcome: "recovered" },
  { ts: "1w ago", exp: "Clock skew — billing-worker +5s", who: "Flo4604", blast: "1 pod", duration: "3m", outcome: "recovered" },
  { ts: "1w ago", exp: "Database failover — promote replica", who: "chronark", blast: "service", duration: "47s", outcome: "recovered" },
];

function RecentRuns() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 30 days · click to inspect telemetry</div>
        </div>
        <div className="flex gap-2 font-mono text-[11px] text-fg-muted">
          <span><strong className="text-fg">8</strong> runs</span>
          <span>·</span>
          <span><strong className="text-green">6</strong> recovered</span>
          <span>·</span>
          <span><strong className="text-amber">1</strong> partial</span>
          <span>·</span>
          <span><strong className="text-red">1</strong> failed</span>
        </div>
      </div>
      <div className="grid grid-cols-[110px_1fr_120px_140px_70px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>experiment</span>
        <span>who</span>
        <span>blast</span>
        <span className="text-right">dur</span>
        <span>outcome</span>
      </div>
      {RUNS.map((r, i) => {
        const tone =
          r.outcome === "recovered" ? "green" : r.outcome === "partial" ? "amber" : "red";
        return (
          <div key={i} className="border-t border-line hover:bg-surface-2">
            <div className="grid grid-cols-[110px_1fr_120px_140px_70px_120px] items-center gap-3 px-5 py-2.5 text-xs">
              <span className="font-mono text-[11px] text-fg-dim">{r.ts}</span>
              <span className="truncate font-mono text-[11px] text-fg">{r.exp}</span>
              <span className="truncate text-[11px] text-fg-muted">{r.who}</span>
              <span className="truncate font-mono text-[10px] text-fg-muted">{r.blast}</span>
              <span className="mono-num text-right font-mono text-[11px] text-fg">{r.duration}</span>
              <span className={`inline-flex items-center gap-1 font-mono text-[11px] text-${tone}`}>
                <span className={`size-1.5 rounded-full bg-${tone}`} />
                {r.outcome}
              </span>
            </div>
            {r.finding && (
              <div className={`mx-5 mb-2 rounded-md border border-${tone}/30 bg-${tone}/[0.04] px-3 py-2 font-mono text-[10px] text-${tone}`}>
                <span className="font-semibold uppercase tracking-wider">finding</span>
                <span className="ml-2 text-fg-muted normal-case tracking-normal">{r.finding}</span>
              </div>
            )}
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>showing 8 of <strong className="text-fg">47</strong> runs</span>
        <a href="#" className="text-fg-muted hover:text-fg">load all 47 →</a>
      </div>
    </section>
  );
}

/* =========================================================================
   GAMEDAY
   ========================================================================= */

function GameDay() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-r from-purple/[0.04] via-surface to-surface">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="px-5 py-4">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-purple">
            <span className="size-1.5 rounded-full bg-purple" />
            scheduled gameday
          </div>
          <div className="mt-2 text-[18px] font-semibold tracking-tight text-fg">
            Next chaos GameDay: <span className="font-mono">May 12</span> · full-day
          </div>
          <div className="mt-1 text-[12px] text-fg-muted">
            Participants <strong className="text-fg">8</strong> · Scenarios <strong className="text-fg">12</strong> · Coordinator <strong className="text-fg">chronark</strong> · Bridge <span className="font-mono text-fg">#chaos-may-12</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[
              "pod kill",
              "region isolation",
              "db failover",
              "cert revocation",
              "ai gateway outage",
              "dns failure",
              "tcp reset",
              "memory pressure",
              "clock skew",
              "bgp flap",
              "disk fill",
              "latency injection",
            ].map((s) => (
              <span key={s} className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="border-t border-line px-5 py-4 lg:border-l lg:border-t-0">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">countdown</div>
          <div className="mono-num mt-1 text-[28px] font-semibold tracking-tighter text-fg">11d 14h</div>
          <div className="mt-2 flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Plan
            </button>
            <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3 py-1.5 text-[12px] font-semibold text-purple hover:bg-purple/15">
              Join roster
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
