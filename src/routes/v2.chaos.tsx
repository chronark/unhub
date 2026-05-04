import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/chaos")({
  component: ChaosPage,
});

function ChaosPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-2">
      <Header />
      <Hero />
      <Stats />
      <FeaturedExperiment />
      <Library />
      <Runs />
      <GameDay />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pb-10 pt-2">
      <div className="mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Chaos engineering</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Chaos engineering
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Controlled failure injection. Auto-abort armed, error-rate guards green, no chaos active right now.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/incidents"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Runbook library
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
            New GameDay
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas">
            New experiment
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight: nothing is on fire
   ========================================================================= */

function Hero() {
  return (
    <section className="mb-14 rounded-2xl border border-line bg-surface p-8">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-green">
        <span className="size-1.5 rounded-full bg-green" />
        System status
      </div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
        <div>
          <div className="text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            All quiet.
          </div>
          <p className="mt-3 max-w-md text-[16px] leading-relaxed text-fg-muted">
            Last experiment ended <span className="text-fg">14 minutes ago</span>. Next scheduled run is{" "}
            <span className="text-fg">tomorrow at 14:00 UTC</span>.
          </p>
        </div>
        <dl className="grid grid-cols-2 gap-x-12 gap-y-2 text-[13px]">
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Auto-abort</dt>
          <dd className="font-mono text-[13px] text-green">armed</dd>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Error guard</dt>
          <dd className="font-mono text-[13px] text-green">OK</dd>
          <dt className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Active now</dt>
          <dd className="mono-num text-[13px] text-fg">0</dd>
        </dl>
      </div>
    </section>
  );
}

/* =========================================================================
   STATS — three big numbers, lots of air
   ========================================================================= */

function Stats() {
  const items = [
    { l: "Experiments run", v: "47", sub: "12 ready scenarios", tone: "fg" as const },
    { l: "Auto-recovered", v: "87%", sub: "of all runs", tone: "green" as const },
    { l: "Discovery time", v: "12.4d", sub: "to find a new failure mode", tone: "fg" as const },
  ];
  return (
    <section className="mb-16">
      <div className="mb-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        At a glance
      </div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {items.map((x) => (
          <div key={x.l}>
            <div className="text-[13px] text-fg-muted">{x.l}</div>
            <div
              className={`mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter ${
                x.tone === "green" ? "text-green" : "text-fg"
              }`}
            >
              {x.v}
            </div>
            <div className="mt-3 text-[13px] text-fg-muted">{x.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FEATURED EXPERIMENT — the last one, expanded
   ========================================================================= */

function FeaturedExperiment() {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Featured experiment
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
            Pod kill — auth-api random 1 of 3
          </h2>
          <div className="mt-1.5 text-[13px] text-fg-muted">
            <span className="font-mono text-fg-dim">ex_p4n1</span> · Tier-1 · last run 14m ago by chronark · runbook RB-04
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-md border border-green/30 bg-green/[0.06] px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-green">
            passed
          </span>
          <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-semibold text-canvas">
            Run now
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface p-8">
        {/* Hypothesis */}
        <div className="mb-10">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Hypothesis
          </div>
          <p className="max-w-3xl text-[16px] leading-relaxed text-fg">
            <span className="text-cyan">When</span> a single auth-api pod is forcibly killed, the remaining pods absorb the load{" "}
            <span className="text-fg-muted">within 15 seconds</span>{" "}
            <span className="text-cyan">and</span> p99 latency stays under{" "}
            <span className="text-amber">200ms</span> with{" "}
            <span className="text-amber">{"<"} 0.1%</span> error rate.
          </p>
        </div>

        {/* Blast radius */}
        <div className="mb-10">
          <div className="mb-3 flex items-baseline justify-between">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
              Blast radius
            </span>
            <span className="font-mono text-[11px] text-fg-dim">single pod · auth-api · iad1</span>
          </div>
          <div className="rounded-xl border border-line bg-canvas p-6">
            <svg viewBox="0 0 360 110" className="w-full">
              <rect
                x="20"
                y="22"
                width="320"
                height="64"
                rx="6"
                fill="none"
                stroke="var(--color-line-strong)"
                strokeDasharray="3 3"
              />
              <text x="32" y="14" className="fill-fg-dim font-mono" fontSize="10">
                auth-api · iad1 · 3 pods
              </text>
              {[60, 180, 300].map((x, i) => {
                const killed = i === 1;
                return (
                  <g key={x}>
                    <rect
                      x={x - 32}
                      y="38"
                      width="64"
                      height="32"
                      rx="5"
                      fill={killed ? "var(--color-red)" : "var(--color-fg-muted)"}
                      fillOpacity={killed ? "0.15" : "0.08"}
                      stroke={killed ? "var(--color-red)" : "var(--color-line-strong)"}
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y="58"
                      textAnchor="middle"
                      className={killed ? "fill-red font-mono" : "fill-fg-muted font-mono"}
                      fontSize="11"
                    >
                      {killed ? "killed" : `pod-${i + 1}`}
                    </text>
                  </g>
                );
              })}
              <text x="180" y="104" textAnchor="middle" className="fill-fg-dim font-mono" fontSize="10">
                pod-1 + pod-3 absorb 100% load
              </text>
            </svg>
          </div>
        </div>

        {/* Auto-abort */}
        <div className="mb-10">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Auto-abort criteria
          </div>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {[
              { l: "Error rate", op: ">", v: "5%", arm: true },
              { l: "p99 latency", op: ">", v: "500ms", arm: true },
              { l: "Duration", op: ">", v: "120s", arm: false },
            ].map((c) => (
              <div key={c.l} className="bg-surface px-5 py-4">
                <div className="text-[13px] text-fg-muted">{c.l}</div>
                <div className="mono-num mt-2 text-[18px] font-medium tracking-tight text-fg">
                  {c.op} {c.v}
                </div>
                <div className="mt-2 font-mono text-[11px] uppercase tracking-wider">
                  {c.arm ? (
                    <span className="text-green">armed</span>
                  ) : (
                    <span className="text-fg-dim">hint only</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule + monitoring */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
              Schedule
            </div>
            <div className="text-[15px] text-fg">
              every Tuesday <span className="text-fg-muted">14:00 UTC</span>
            </div>
            <div className="mt-2 text-[13px] text-fg-muted">
              next run: tomorrow 14:00 · 22h 14m · randomized ±10min
            </div>
          </div>
          <div>
            <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
              Monitoring
            </div>
            <ul className="space-y-2.5 text-[13px]">
              {[
                { l: "p99 auth-api", v: "watch 5m post-run" },
                { l: "error rate", v: "alert if > 0.5%" },
                { l: "pod count", v: "must reach 3 in 30s" },
                { l: "saturation", v: "no 4xx spike > 1m" },
              ].map((r) => (
                <li key={r.l} className="flex justify-between gap-4">
                  <span className="text-fg-muted">{r.l}</span>
                  <span className="text-fg">{r.v}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   LIBRARY — list, not card grid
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

function Library() {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Library
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
            All scenarios
          </h2>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-line-strong bg-surface p-[3px] font-mono text-[11px]">
          {[
            ["all", true],
            ["passed", false],
            ["failed", false],
            ["scheduled", false],
          ].map(([l, on]) => (
            <button
              key={l as string}
              className={`rounded px-2.5 py-1 ${on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {l as string}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        {EXPERIMENTS.map((e, i) => {
          const tone =
            e.outcome === "passed"
              ? "green"
              : e.outcome === "failed"
              ? "red"
              : e.outcome === "partial"
              ? "amber"
              : "fg-dim";
          const dot =
            tone === "green"
              ? "bg-green"
              : tone === "red"
              ? "bg-red"
              : tone === "amber"
              ? "bg-amber"
              : "bg-fg-dim";
          const txt =
            tone === "green"
              ? "text-green"
              : tone === "red"
              ? "text-red"
              : tone === "amber"
              ? "text-amber"
              : "text-fg-dim";
          return (
            <div
              key={e.id}
              className={`grid grid-cols-[1fr_auto] items-center gap-6 px-6 py-5 hover:bg-surface-2 ${
                i === 0 ? "" : "border-t border-line"
              }`}
            >
              <div className="min-w-0">
                <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                  <span>{e.id}</span>
                  <span>·</span>
                  <span>{e.kind}</span>
                  <span>·</span>
                  <span>blast: {e.blast}</span>
                  {e.hot && (
                    <span className="ml-1 inline-flex items-center gap-1 rounded border border-red/30 bg-red/[0.06] px-1.5 py-px text-red">
                      <span className="size-1 rounded-full bg-red" />
                      tier-0
                    </span>
                  )}
                  {!e.hot && e.scheduled && (
                    <span className="ml-1 rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px text-cyan">
                      scheduled
                    </span>
                  )}
                </div>
                <div className="truncate text-[15px] font-medium text-fg">{e.name}</div>
                <div className="mt-1 truncate font-mono text-[12px] text-fg-muted">{e.detail}</div>
              </div>
              <div className="flex shrink-0 items-center gap-6">
                <div className="text-right">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
                    last run
                  </div>
                  <div className="mono-num mt-0.5 text-[13px] text-fg">{e.lastRun}</div>
                </div>
                <div className={`inline-flex items-center gap-2 ${txt}`}>
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  <span className="font-mono text-[11px] uppercase tracking-wider">{e.outcome}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   RUNS — slim table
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

function Runs() {
  return (
    <section className="mb-16">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            Activity
          </div>
          <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">
            Recent runs
          </h2>
          <div className="mt-1 text-[13px] text-fg-muted">Last 30 days · 8 of 47</div>
        </div>
        <div className="flex gap-5 font-mono text-[12px]">
          <span className="text-fg-muted">
            <span className="mono-num text-green">6</span> recovered
          </span>
          <span className="text-fg-muted">
            <span className="mono-num text-amber">1</span> partial
          </span>
          <span className="text-fg-muted">
            <span className="mono-num text-red">1</span> failed
          </span>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface">
        {RUNS.map((r, i) => {
          const tone =
            r.outcome === "recovered" ? "green" : r.outcome === "partial" ? "amber" : "red";
          const dot =
            tone === "green" ? "bg-green" : tone === "amber" ? "bg-amber" : "bg-red";
          const txt =
            tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-red";
          return (
            <div
              key={i}
              className={`px-6 py-5 hover:bg-surface-2 ${i === 0 ? "" : "border-t border-line"}`}
            >
              <div className="grid grid-cols-[110px_1fr_120px] items-center gap-6">
                <span className="font-mono text-[12px] text-fg-dim">{r.ts}</span>
                <div className="min-w-0">
                  <div className="truncate text-[15px] font-medium text-fg">{r.exp}</div>
                  <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">
                    {r.who} · {r.blast} · {r.duration}
                  </div>
                </div>
                <div className={`inline-flex items-center justify-end gap-2 ${txt}`}>
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  <span className="font-mono text-[11px] uppercase tracking-wider">{r.outcome}</span>
                </div>
              </div>
              {r.finding && (
                <div className="ml-[134px] mt-3 max-w-2xl text-[13px] leading-relaxed text-fg-muted">
                  <span
                    className={`mr-2 font-mono text-[11px] uppercase tracking-wider ${txt}`}
                  >
                    finding
                  </span>
                  {r.finding}
                </div>
              )}
            </div>
          );
        })}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[13px]">
          <span className="text-fg-muted">
            showing 8 of <span className="mono-num text-fg">47</span> runs
          </span>
          <a href="#" className="font-medium text-fg-muted hover:text-fg">
            Load all 47
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GAMEDAY
   ========================================================================= */

function GameDay() {
  const scenarios = [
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
  ];
  return (
    <section className="mb-16">
      <div className="rounded-2xl border border-line bg-surface p-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-purple">
              <span className="size-1.5 rounded-full bg-purple" />
              Scheduled GameDay
            </div>
            <div className="mt-4 text-[28px] font-semibold leading-tight tracking-tighter text-fg">
              May 12 · full-day
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
              Coordinator <span className="text-fg">chronark</span> · 8 participants · bridge{" "}
              <span className="font-mono text-fg">#chaos-may-12</span>
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
              Countdown
            </div>
            <div className="mono-num mt-2 text-[36px] font-semibold leading-none tracking-tighter text-fg">
              11d 14h
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg-muted hover:bg-surface-2 hover:text-fg">
                Plan
              </button>
              <button className="rounded-md border border-purple/40 bg-purple/[0.08] px-3.5 py-2 text-[13px] font-semibold text-purple hover:bg-purple/15">
                Join roster
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-line pt-6">
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            12 scenarios
          </div>
          <div className="flex flex-wrap gap-2">
            {scenarios.map((s) => (
              <span
                key={s}
                className="rounded-md border border-line bg-canvas px-2.5 py-1 font-mono text-[12px] text-fg-muted"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
