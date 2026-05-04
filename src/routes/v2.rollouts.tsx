import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/rollouts")({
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
    <div className="flex flex-col gap-16 pb-16">
      <Header />
      <Hero />
      <ActiveRollouts />
      <PastRollouts />
      <Strategies />
      <Rules />
      <Health />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHeader({ eyebrow, title, sub, right }: { eyebrow: string; title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight">{title}</h2>
        {sub && <p className="mt-1.5 text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Rollouts</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Rollouts</h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Two services are shipping right now. One is soaking through its safety window before promotion.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Templates</button>
          <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New rollout</button>
        </div>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <Eyebrow>Right now</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <div className="flex flex-col gap-2 bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">In flight</span>
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-cyan">2</span>
          <span className="mt-1 font-mono text-[12px] text-fg-muted">auth-api · webhook-dispatcher</span>
        </div>
        <div className="flex flex-col gap-2 bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">Paused for soak</span>
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-amber">1</span>
          <span className="mt-1 font-mono text-[12px] text-fg-muted">auth-api · gate clears in 4m 18s</span>
        </div>
        <div className="flex flex-col gap-2 bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">Auto-rolled-back · 30d</span>
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">3</span>
          <span className="mt-1 font-mono text-[12px] text-fg-muted">94% success across 124 rollouts</span>
        </div>
      </div>
    </section>
  );
}

function ActiveRollouts() {
  return (
    <section>
      <SectionHeader
        eyebrow="Active"
        title="Two rollouts in flight"
        sub="One awaiting soak, one ready to flip traffic."
        right={
          <div className="flex gap-3 text-[12px] text-fg-muted">
            <a href="#" className="hover:text-fg">Filter</a>
            <span className="text-fg-dim">·</span>
            <a href="#" className="hover:text-fg">Pause all</a>
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
    <article className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Canary · paused for soak</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-dim">
          <Link to="/v2/build" className="hover:text-fg">bld_zk4Kx7</Link>
          <span>·</span>
          <Link to="/v2/synthetics" className="text-green hover:text-fg">synthetics 4/4</Link>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <Link to="/v2/deploy" className="font-mono text-[18px] font-medium text-fg hover:underline">auth-api</Link>
          <span className="font-mono text-[13px] text-fg-muted">v2.0.131</span>
          <span className="text-fg-dim">→</span>
          <span className="font-mono text-[13px] text-cyan">v2.0.132</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
          <img className="size-4 rounded-full border border-white/10" src={A.chronark} alt="" />
          <span className="text-fg">chronark</span>
          <span>started 14m ago</span>
          <span className="text-fg-dim">·</span>
          <span>linear-canary · ETA <span className="font-mono text-fg">38m</span></span>
        </div>

        <div className="mt-7">
          <Eyebrow>Progression</Eyebrow>
          <div className="mt-3 flex items-center gap-1.5">
            {bands.map((b) => (
              <div key={b.pct} className="relative flex-1">
                <div className={`relative h-9 rounded ${b.lit ? "bg-cyan/15 border border-cyan/40" : "bg-surface-2 border border-line"}`}>
                  {b.current && (
                    <span className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-cyan ring-2 ring-canvas">
                      <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
                    </span>
                  )}
                  <span className={`absolute inset-0 flex items-center justify-center font-mono text-[11px] ${b.lit ? "text-cyan" : "text-fg-dim"}`}>
                    {b.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 rounded-lg border border-amber/30 bg-amber/[0.04] px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">Soak gate</span>
            <span className="mono-num font-mono text-[12px] text-amber">4m 18s remaining</span>
          </div>
          <p className="mt-2 text-[13px] text-fg-muted">
            10 minutes at 25% with no SLO violation
          </p>
          <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-amber" style={{ width: "57%" }} />
          </div>
        </div>

        <div className="mt-7">
          <Eyebrow>Compared to stable</Eyebrow>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <CompareKpi label="Error rate" canary="0.04%" stable="0.02%" tone="amber" hint="slight regression" />
            <CompareKpi label="p99 latency" canary="87ms" stable="89ms" tone="ok" hint="within band" />
            <CompareKpi label="Throughput" canary="1,053 rps" stable="3,159 rps" tone="ok" hint="canary @ 25% traffic" />
            <CompareKpi label="Saturation" canary="34%" stable="32%" tone="ok" hint="cpu p95" />
          </div>
        </div>

        <div className="mt-7">
          <Eyebrow>Region distribution</Eyebrow>
          <div className="mt-3 grid grid-cols-4 gap-4">
            {[
              { region: "iad", pct: 25 },
              { region: "lhr", pct: 25 },
              { region: "bom", pct: 25 },
              { region: "gru", pct: 25 },
            ].map((r) => (
              <div key={r.region}>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{r.region}</span>
                  <span className="mono-num font-mono text-[11px] text-cyan">{r.pct}%</span>
                </div>
                <span className="mt-1.5 block h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${r.pct}%` }} />
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button className="rounded-md border border-cyan bg-cyan/10 px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">Continue</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Pause</button>
          <button className="rounded-md border border-red/30 bg-red/[0.05] px-3 py-1.5 text-[12px] text-red hover:bg-red/10">Rollback</button>
          <button className="rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-1.5 text-[12px] text-amber hover:bg-amber/10">Skip soak</button>
          <button className="ml-auto rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Add gate</button>
        </div>
      </div>
    </article>
  );
}

function CompareKpi({ label, canary, stable, tone, hint }: { label: string; canary: string; stable: string; tone: "ok" | "amber" | "red"; hint: string }) {
  const cls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="rounded-lg border border-line bg-surface-2/40 px-4 py-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mt-2 flex items-baseline gap-2 font-mono text-[13px]">
        <span className={`mono-num font-semibold ${cls}`}>{canary}</span>
        <span className="text-[10px] text-fg-dim">canary</span>
      </div>
      <div className="mt-1 flex items-baseline gap-2 font-mono text-[12px]">
        <span className="mono-num text-fg-muted">{stable}</span>
        <span className="text-[10px] text-fg-dim">stable</span>
      </div>
      <div className={`mt-2 text-[11px] ${tone === "amber" ? "text-amber" : "text-fg-dim"}`}>{hint}</div>
    </div>
  );
}

function BlueGreenCard() {
  return (
    <article className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-50" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Blue/green · ready to flip</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-fg-dim">
          <Link to="/v2/build" className="hover:text-fg">bld_8nR2Tq</Link>
          <span>·</span>
          <Link to="/v2/synthetics" className="text-green hover:text-fg">synthetics 6/6</Link>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <Link to="/v2/deploy" className="font-mono text-[18px] font-medium text-fg hover:underline">webhook-dispatcher</Link>
          <span className="font-mono text-[13px] text-fg-muted">v0.84</span>
          <span className="text-fg-dim">→</span>
          <span className="font-mono text-[13px] text-cyan">v0.85</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
          <img className="size-4 rounded-full border border-white/10" src={A.flo} alt="" />
          <span className="text-fg">Flo4604</span>
          <span>started 8m ago</span>
          <span className="text-fg-dim">·</span>
          <span>blue-green + smoke · build complete</span>
        </div>

        <div className="mt-7">
          <Eyebrow>Stacks</Eyebrow>
          <div className="mt-3 grid grid-cols-[1fr_24px_1fr] items-stretch gap-3">
            <div className="rounded-lg border border-line bg-surface-2/40 px-4 py-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-blue">Blue · stable</span>
                <span className="mono-num font-mono text-[11px] text-fg-muted">100% traffic</span>
              </div>
              <div className="mt-2 font-mono text-[14px] text-fg">v0.84</div>
              <div className="mt-3 grid grid-cols-3 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="h-3 rounded-sm bg-blue/40" />
                ))}
              </div>
              <div className="mt-3 font-mono text-[11px] text-fg-dim">12 instances · 4 regions</div>
            </div>
            <div className="flex items-center justify-center">
              <svg className="text-cyan" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </div>
            <div className="rounded-lg border border-cyan/40 bg-cyan/[0.06] px-4 py-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Green · candidate</span>
                <span className="mono-num font-mono text-[11px] text-cyan">12% synthetic</span>
              </div>
              <div className="mt-2 font-mono text-[14px] text-cyan">v0.85</div>
              <div className="mt-3 grid grid-cols-3 gap-1">
                {Array.from({ length: 12 }).map((_, i) => (
                  <span key={i} className="h-3 rounded-sm bg-cyan/50" />
                ))}
              </div>
              <div className="mt-3 font-mono text-[11px] text-fg-dim">12 instances · ready · 4 regions</div>
            </div>
          </div>
        </div>

        <div className="mt-7">
          <Eyebrow>Green vs blue</Eyebrow>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <CompareKpi label="Error rate" canary="0.01%" stable="0.02%" tone="ok" hint="green slightly better" />
            <CompareKpi label="p99 latency" canary="124ms" stable="118ms" tone="ok" hint="within ±10ms band" />
            <CompareKpi label="Queue depth" canary="14" stable="217" tone="ok" hint="warming up" />
            <CompareKpi label="Smoke checks" canary="6 / 6 pass" stable="—" tone="ok" hint="100% green" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button className="rounded-md border border-cyan bg-cyan px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-cyan/90">Flip traffic to green</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Hold</button>
          <button className="rounded-md border border-red/30 bg-red/[0.05] px-3 py-1.5 text-[12px] text-red hover:bg-red/10">Discard green</button>
          <button className="ml-auto rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Re-run smoke</button>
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
    <section>
      <SectionHeader
        eyebrow="History"
        title="Past rollouts"
        sub="Last 7 days · 14 of 124. Click a row to expand its progression."
        right={
          <div className="flex items-center gap-2">
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Filter</a>
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Export</a>
          </div>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_1.6fr_1fr_1fr_1.2fr_60px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>Service</span>
          <span>Version</span>
          <span>Started</span>
          <span>Duration</span>
          <span>Outcome</span>
          <span className="text-right">Who</span>
        </div>
        {PAST.map((p, i) => <PastRow key={i} p={p} />)}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[12px] text-fg-muted">
          <span>Showing <strong className="text-fg">14</strong> of 124 rollouts</span>
          <div className="flex gap-1">
            {["←", "1", "2", "3", "→"].map((p, i) => (
              <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
            ))}
          </div>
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
      <div className={`grid grid-cols-[1.4fr_1.6fr_1fr_1fr_1.2fr_60px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${p.expanded ? "bg-surface-2" : ""}`}>
        <div className="min-w-0">
          <Link to="/v2/deploy" className="block truncate font-mono text-[14px] font-medium text-fg hover:underline">{p.service}</Link>
          <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{p.strategy} · {p.pct}</div>
        </div>
        <span className="truncate font-mono text-[12px]">
          <span className="text-fg-muted">{p.from}</span>
          <span className="mx-1.5 text-fg-dim">→</span>
          <span className="text-fg">{p.to}</span>
        </span>
        <span className="font-mono text-[12px] text-fg-muted">{p.started}</span>
        <span className="mono-num font-mono text-[12px] text-fg-muted">{p.duration}</span>
        <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${outcomeCls}`}>
          <span className={`size-1.5 rounded-full ${dotCls}`} />
          {p.outcome}
        </span>
        <span className="flex items-center justify-end">
          <img className="size-5 rounded-full border border-white/10" src={A[p.who] || A.chronark} alt={String(p.who)} title={String(p.who)} />
        </span>
      </div>
      {p.expanded && <PastExpanded p={p} />}
      {p.reason && !p.expanded && (
        <div className="border-t border-line bg-surface-2/40 px-6 py-3 font-mono text-[11px] text-fg-muted">
          <span className={p.outcome === "rolled-back" ? "text-red" : "text-fg-dim"}>↳</span>{" "}
          {p.reason}
          {p.incident && (
            <Link to="/v2/incidents" className="ml-2 rounded border border-red/30 bg-red/[0.05] px-2 py-0.5 font-mono text-[10px] text-red hover:bg-red/10">{p.incident}</Link>
          )}
        </div>
      )}
    </>
  );
}

function PastExpanded({ p }: { p: Past }) {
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
    <div className="border-t border-line bg-surface-2/30 px-6 py-6">
      <div className="flex items-center justify-between">
        <div>
          <Eyebrow>Progression</Eyebrow>
          <div className="mt-1.5 font-mono text-[13px] text-fg">{p.service} · {p.from} → {p.to}</div>
        </div>
        <div className="font-mono text-[11px] text-fg-dim">Duration {p.duration} · auto-promoted 5 of 6 steps</div>
      </div>

      <div className="mt-5">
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
        <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
          {points.map((pct) => (
            <span key={pct}>{pct}%</span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div>
          <Eyebrow>Decision points</Eyebrow>
          <div className="mt-3 flex flex-col gap-1.5">
            {decisions.map((d, i) => (
              <div key={i} className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2 font-mono text-[12px]">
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
          <Eyebrow>Comparison metrics</Eyebrow>
          <div className="mt-3 space-y-1.5">
            {[
              ["error rate", "0.02% → 0.02%"],
              ["p99 latency", "92ms → 87ms"],
              ["throughput", "+0.4%"],
              ["saturation", "32% → 31%"],
            ].map(([l, v]) => (
              <div key={l} className="flex items-center justify-between rounded-md border border-line bg-surface px-3 py-2 font-mono text-[11px]">
                <span className="text-fg-dim">{l}</span>
                <span className="text-fg">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-md border border-green/30 bg-green/[0.04] px-3 py-2.5 font-mono text-[11px] text-green">
            All gates passed · no SLO violations
          </div>
        </div>
      </div>
    </div>
  );
}

function Strategies() {
  const strategies = [
    { name: "Linear canary", steps: "1 / 5 / 10 / 25 / 50 / 100%", desc: "with soak gates between steps", uses: "32 services", default: true },
    { name: "Aggressive canary", steps: "10 / 50 / 100%", desc: "shorter soak · faster rollout", uses: "8 services" },
    { name: "Blue-green", steps: "instant flip + smoke", desc: "atomic cutover · prepared green", uses: "4 services" },
    { name: "Shadow → canary", steps: "1h shadow → canary", desc: "production traffic mirrored", uses: "3 services" },
    { name: "Instant", steps: "no canary", desc: "for hotfixes only · auditable", uses: "2 services", warn: true },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Library"
        title="Rollout strategies"
        sub="Reusable templates applied to services."
        right={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Custom strategy</button>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {strategies.map((s) => (
          <div key={s.name} className="bg-surface px-5 py-5 hover:bg-surface-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[15px] font-medium text-fg">{s.name}</span>
              {s.default && <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">Default</span>}
              {s.warn && <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-amber">Use sparingly</span>}
            </div>
            <div className="mt-3 font-mono text-[12px] text-fg-muted">{s.steps}</div>
            <div className="mt-1.5 text-[12px] text-fg-dim">{s.desc}</div>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
              <span className="font-mono text-[11px] text-fg-dim">{s.uses}</span>
              <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">Edit →</a>
            </div>
          </div>
        ))}
        <div className="bg-surface px-5 py-5 hover:bg-surface-2">
          <div className="flex items-center justify-between">
            <span className="text-[15px] font-medium text-fg-muted">Custom strategy</span>
            <span className="font-mono text-[11px] text-fg-dim">YAML</span>
          </div>
          <div className="mt-3 font-mono text-[12px] text-fg-dim">opens editor preview</div>
          <pre className="mt-3 overflow-hidden rounded-md border border-line bg-surface-2/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-fg-muted">
{`steps:
  - pct: 5,  soak: 5m
  - pct: 25, soak: 10m
  - pct: 100`}
          </pre>
        </div>
      </div>
    </section>
  );
}

function Rules() {
  const rules = [
    { rule: "If error rate > 0.5% for 2 min during rollout", action: "rollback", on: true, locked: true, fired: "3" },
    { rule: "If p99 latency > 200ms for 5 min", action: "pause", on: true, locked: true, fired: "1" },
    { rule: "If synthetic check fails", action: "pause", on: true, locked: true, fired: "1" },
    { rule: "If on-call pages from this service", action: "rollback", on: true, locked: false, fired: "0" },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Safety"
        title="Auto-rollback rules"
        sub="Applied to every active rollout."
        right={
          <a href="#" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">Manage →</a>
        }
      />
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {rules.map((r, i) => (
          <div key={i} className="flex items-start gap-4 border-t border-line px-6 py-5 first:border-t-0">
            <span className={`mt-1 inline-flex h-5 w-9 shrink-0 items-center rounded-full px-0.5 ${r.on ? "bg-green/30 ring-1 ring-green/40" : "bg-line-strong"}`}>
              <span className={`size-3.5 rounded-full transition-transform ${r.on ? "translate-x-4 bg-green" : "translate-x-0 bg-fg-muted"}`} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] text-fg">{r.rule}</div>
              <div className="mt-1.5 flex items-center gap-2 font-mono text-[11px] text-fg-dim">
                <span>→ <span className={r.action === "rollback" ? "text-red" : "text-amber"}>{r.action}</span></span>
                <span>·</span>
                <span>fired {r.fired}× last 30d</span>
              </div>
            </div>
            {r.locked && <span className="rounded border border-line-strong px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Always-on</span>}
          </div>
        ))}
        <div className="border-t border-line px-6 py-4 font-mono text-[11px] text-fg-dim">
          + Add custom rule (PromQL · synthetic · webhook)
        </div>
      </div>
    </section>
  );
}

function Health() {
  const success = [88, 90, 92, 94, 92, 96, 94, 98, 94, 96, 92, 94, 96, 94];
  const max = 100;
  const w = 600, h = 110;
  const path = success.map((v, i) => `${(i / (success.length - 1)) * w},${h - (v / max) * h * 0.92 - 4}`).join(" L");
  return (
    <section>
      <SectionHeader
        eyebrow="30 days"
        title="Rollout health"
        sub="Trailing trend across all services."
      />

      <div className="mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <div className="bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">Success rate</span>
          <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">94%</div>
          <div className="mt-2 font-mono text-[12px] text-fg-dim">117 of 124 rollouts</div>
        </div>
        <div className="bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">Time to detect regression</span>
          <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tight text-fg">3m 12s</div>
          <div className="mt-2 font-mono text-[12px] text-fg-dim">avg · 47s avg time-to-rollback</div>
        </div>
        <div className="bg-surface px-7 py-7">
          <span className="text-[13px] text-fg-muted">Saved by auto-rollbacks</span>
          <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tight text-green">$184k</div>
          <div className="mt-2 font-mono text-[12px] text-fg-dim">estimated · last 30d</div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-line bg-surface px-6 py-6">
          <div className="flex items-center justify-between">
            <Eyebrow>Success rate · 30d</Eyebrow>
            <span className="font-mono text-[12px] text-cyan">94%</span>
          </div>
          <svg className="mt-4 h-[110px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
            {[0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
            <path d={`M${path}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
            {success.map((v, i) => {
              const x = (i / (success.length - 1)) * w;
              const y = h - (v / max) * h * 0.92 - 4;
              return <circle key={i} cx={x} cy={y} r="2" fill="var(--color-cyan)" />;
            })}
          </svg>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
            <span>Apr 2</span>
            <span>Today</span>
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-surface px-6 py-6">
          <Eyebrow>Last 30 days</Eyebrow>
          <div className="mt-4 space-y-3 font-mono text-[12px]">
            <div className="flex items-center justify-between"><span className="text-fg-muted">Total rollouts</span><span className="mono-num text-fg">124</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Succeeded</span><span className="mono-num text-green">117</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Auto-rolled-back</span><span className="mono-num text-red">3</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Manually aborted</span><span className="mono-num text-amber">2</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Paused (still open)</span><span className="mono-num text-fg-dim">2</span></div>
            <div className="flex items-center justify-between border-t border-line pt-3"><span className="text-fg-muted">Median canary @ 10%</span><span className="mono-num text-fg">12m</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Median full rollout</span><span className="mono-num text-fg">47m</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Avg duration</span><span className="mono-num text-fg">47m</span></div>
            <div className="flex items-center justify-between"><span className="text-fg-muted">Auto-promoting now</span><span className="mono-num text-cyan">1</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
