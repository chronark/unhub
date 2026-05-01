import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/build")({
  component: BuildPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function BuildPage() {
  return (
    <>
      <Breadcrumb />
      <HeaderBar />
      <HeroStrip />
      <StageTimeline />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <LiveLog />
          <LiveStats />
        </div>
        <aside className="flex flex-col gap-3.5">
          <CurrentlyRunning />
          <TestResults />
          <CacheSummary />
          <ResourceUsage />
          <RunnerInfo />
          <TriggeredBy />
          <LinkedArtifacts />
        </aside>
      </div>
      <StageTabs />
      <EventTicker />
      <CompareLastBuild />
      <Annotations />
      <TriggerPaths />
      <BottomBar />
    </>
  );
}

/* =========================================================================
   BREADCRUMB
   ========================================================================= */

function Breadcrumb() {
  return (
    <div className="mb-3 flex items-center gap-2 text-[13px] text-fg-muted">
      <Link to="/app">Workspace</Link>
      <span className="text-fg-dim">/</span>
      <Link to="/app/deploy">auth-api</Link>
      <span className="text-fg-dim">/</span>
      <Link to="/app/builds">Builds</Link>
      <span className="text-fg-dim">/</span>
      <span className="font-mono text-xs text-fg">bld_zk4Kx7nQpL2vHrM</span>
    </div>
  );
}

/* =========================================================================
   HEADER BAR
   ========================================================================= */

function HeaderBar() {
  return (
    <section className="mb-4 flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.08] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        running
      </span>
      <div className="flex flex-col">
        <span className="font-mono text-[15px] font-semibold tracking-tight text-fg">bld_zk4Kx7nQpL2vHrM</span>
        <span className="font-mono text-[10px] text-fg-dim">build · auth-api · stage 3 of 6</span>
      </div>
      <div className="ml-auto flex shrink-0 flex-wrap gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs font-medium hover:bg-surface-2">
          <span className="font-mono text-[11px] text-purple">PR</span> #5804
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17 17 7M7 7h10v10" /></svg>
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs font-medium hover:bg-surface-2">📌 Pin</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs font-medium hover:bg-surface-2">↻ Re-run</button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-2.5 py-1.5 text-xs font-medium text-amber hover:bg-amber/10">⏭ Skip stage</button>
        <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/10">✕ Cancel build</button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO STRIP — 5 tiles
   ========================================================================= */

function HeroStrip() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
      <Tile lbl="Started">
        <div className="font-mono text-[20px] font-semibold tracking-tight text-fg mono-num">2m 14s</div>
        <div className="font-mono text-[10px] text-fg-muted">ago · 14:02:03 UTC</div>
      </Tile>
      <Tile lbl="ETA">
        <div className="font-mono text-[20px] font-semibold tracking-tight text-cyan mono-num">~1m 28s</div>
        <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan/70 [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" style={{ width: "53%" }} />
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-muted">53% complete</div>
      </Tile>
      <Tile lbl="Triggered by">
        <div className="flex items-center gap-2">
          <img className="size-6 rounded-full border border-white/10" src={A.perkinsjr} alt="" />
          <div>
            <div className="text-[13px] font-medium text-fg">perkinsjr</div>
            <div className="font-mono text-[10px] text-fg-muted">push to main</div>
          </div>
        </div>
      </Tile>
      <Tile lbl="Commit">
        <div className="font-mono text-[14px] font-semibold tracking-tight text-fg">7zJ2cKx</div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-muted">fix(auth): handle 429 from upstream when verify</div>
      </Tile>
      <Tile lbl="Targets">
        <div className="text-[13px] font-medium text-fg">auth-api</div>
        <div className="mt-0.5 flex flex-wrap gap-1 font-mono text-[10px] text-fg-muted">
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">iad1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">lhr1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">bom1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px">gru1</span>
        </div>
      </Tile>
    </section>
  );
}

function Tile({ lbl, children }: { lbl: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-[88px] flex-col gap-1.5 bg-surface px-4 py-3.5">
      <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
      {children}
    </div>
  );
}

/* =========================================================================
   STAGE TIMELINE — horizontal centerpiece
   ========================================================================= */

type StageStatus = "done" | "active" | "pending";

const STAGES: Array<{ name: string; sub: string; status: StageStatus; dur?: string; meta?: string }> = [
  { name: "Install", sub: "deps · bun.lockb", status: "done", dur: "28s", meta: "142 / 148 cached" },
  { name: "Lint & typecheck", sub: "biome · tsc", status: "done", dur: "14s", meta: "0 errors" },
  { name: "Test", sub: "unit · integration", status: "active", dur: "1m 02s", meta: "47 / 68 · 0 fail" },
  { name: "Build & bundle", sub: "bun build", status: "pending", meta: "—" },
  { name: "Package", sub: "Docker · OCI", status: "pending", meta: "—" },
  { name: "Deploy", sub: "iad1, lhr1, bom1, gru1", status: "pending", meta: "—" },
];

function StageTimeline() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Stages</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">2 done · 1 running · 3 pending · est. total 4m 12s</div>
        </div>
        <div className="font-mono text-[10px] text-fg-muted">
          <span className="mr-2"><span className="mr-1 inline-block size-1.5 translate-y-[-1px] rounded-full bg-cyan" /> done</span>
          <span className="mr-2"><span className="mr-1 inline-block size-1.5 translate-y-[-1px] animate-pulse rounded-full bg-cyan ring-2 ring-cyan/30" /> running</span>
          <span><span className="mr-1 inline-block size-1.5 translate-y-[-1px] rounded-full bg-line-strong" /> pending</span>
        </div>
      </div>
      <div className="grid grid-cols-6 items-stretch gap-0">
        {STAGES.map((s, i) => (
          <StageNode key={s.name} s={s} idx={i} last={i === STAGES.length - 1} />
        ))}
      </div>
    </section>
  );
}

function StageNode({ s, idx, last }: { s: (typeof STAGES)[number]; idx: number; last: boolean }) {
  const tone =
    s.status === "done" ? "bg-cyan/[0.04] border-cyan/30" :
    s.status === "active" ? "bg-cyan/[0.08] border-cyan ring-2 ring-cyan/20 animate-pulse" :
    "bg-surface-2 border-line";
  const head =
    s.status === "done" ? "text-cyan" :
    s.status === "active" ? "text-cyan" :
    "text-fg-muted";
  return (
    <div className="relative flex flex-col">
      {!last && (
        <span
          className={`absolute right-0 top-[18px] z-0 h-px w-3 translate-x-full ${
            s.status === "done" ? "bg-cyan" :
            s.status === "active" ? "bg-gradient-to-r from-cyan to-line-strong" :
            "bg-line-strong"
          }`}
        />
      )}
      <div className={`relative z-10 flex flex-col gap-2 rounded-lg border px-3 py-3 transition-colors ${tone}`}>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim mono-num">{idx + 1}.</span>
          <span className={`grid size-4 place-items-center rounded-full ${
            s.status === "done" ? "bg-cyan" :
            s.status === "active" ? "bg-cyan ring-2 ring-cyan/30 [box-shadow:0_0_10px_rgba(34,211,238,0.6)]" :
            "border border-line-strong bg-surface"
          }`}>
            {s.status === "done" && <span className="text-[8px] font-bold text-canvas">✓</span>}
            {s.status === "active" && <span className="size-1 rounded-full bg-canvas" />}
          </span>
          <span className={`text-[12.5px] font-medium ${head}`}>{s.name}</span>
        </div>
        <div className="font-mono text-[10px] text-fg-dim">{s.sub}</div>
        <div className="flex items-center justify-between border-t border-line/60 pt-2">
          <span className={`font-mono text-[10px] mono-num ${
            s.status === "active" ? "text-cyan" :
            s.status === "done" ? "text-fg" :
            "text-fg-dim"
          }`}>{s.dur || "—"}</span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{s.meta}</span>
        </div>
        {s.status === "active" && (
          <div className="h-1 overflow-hidden rounded bg-surface-2">
            <span className="block h-full bg-cyan/70 [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" style={{ width: "68%" }} />
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   LIVE LOG — left column killer feature
   ========================================================================= */

type LogKind = "info" | "ok" | "warn" | "err" | "section" | "step" | "test";

const LOG: Array<{ ts: string; kind: LogKind; text: string }> = [
  { ts: "14:02:03", kind: "section", text: "═══ Stage 1 · Install ═══" },
  { ts: "14:02:03", kind: "step", text: "▸ Resolving bun.lockb · key: bun-lock-89f3a" },
  { ts: "14:02:04", kind: "ok", text: "✓ Cache hit · restored 142/148 packages in 1.8s" },
  { ts: "14:02:06", kind: "step", text: "▸ bun install --frozen-lockfile" },
  { ts: "14:02:18", kind: "ok", text: "✓ 6 new packages resolved · 0 lockfile drift · 12.0s" },
  { ts: "14:02:31", kind: "section", text: "═══ Stage 2 · Lint & typecheck ═══" },
  { ts: "14:02:31", kind: "step", text: "▸ biome check src/" },
  { ts: "14:02:35", kind: "ok", text: "✓ biome · 142 files · 0 errors · 0 warnings · 4.0s" },
  { ts: "14:02:35", kind: "step", text: "▸ tsc --noEmit" },
  { ts: "14:02:45", kind: "ok", text: "✓ TypeScript · 0 errors · 10.0s" },
  { ts: "14:02:45", kind: "section", text: "═══ Stage 3 · Test ═══" },
  { ts: "14:02:45", kind: "step", text: "▸ bun test --coverage --reporter=tap" },
  { ts: "14:02:46", kind: "info", text: "[14:02:46] Test suite: auth.spec.ts" },
  { ts: "14:02:48", kind: "ok", text: "[14:02:48] Test suite: auth.spec.ts ✓ 12 passed" },
  { ts: "14:02:48", kind: "info", text: "[14:02:48] Test suite: key-validation.spec.ts" },
  { ts: "14:02:51", kind: "ok", text: "[14:02:51] ✓ valid key returns 200" },
  { ts: "14:02:51", kind: "ok", text: "[14:02:51] ✓ expired key returns 401" },
  { ts: "14:02:52", kind: "ok", text: "[14:02:52] ✓ disabled key returns 401" },
  { ts: "14:02:52", kind: "ok", text: "[14:02:52] ✓ unknown key returns 404" },
  { ts: "14:02:53", kind: "ok", text: "[14:02:53] ✓ key with wrong workspace returns 403" },
  { ts: "14:02:53", kind: "warn", text: "[14:02:53] WARN slow test · key-validation.spec.ts: 1.2s" },
  { ts: "14:02:54", kind: "ok", text: "[14:02:54] Test suite: key-validation.spec.ts ✓ 18 passed" },
  { ts: "14:02:54", kind: "info", text: "[14:02:54] Test suite: identity.spec.ts" },
  { ts: "14:02:58", kind: "ok", text: "[14:02:58] ✓ identity creation · 8 passed" },
  { ts: "14:03:01", kind: "ok", text: "[14:03:01] Test suite: identity.spec.ts ✓ 11 passed" },
  { ts: "14:03:02", kind: "info", text: "[14:03:02] Test suite: ratelimit.spec.ts" },
  { ts: "14:03:04", kind: "ok", text: "[14:03:04] ✓ fixed window basic" },
  { ts: "14:03:05", kind: "ok", text: "[14:03:05] ✓ fixed window reset" },
  { ts: "14:03:07", kind: "ok", text: "[14:03:07] ✓ sliding window basic" },
  { ts: "14:03:09", kind: "warn", text: "[14:03:09] WARN clock-skew detected · 0.4ms · stub adjusted" },
  { ts: "14:03:11", kind: "ok", text: "[14:03:11] ✓ token bucket refill" },
  { ts: "14:03:14", kind: "ok", text: "[14:03:14] ✓ rejects when exceeded" },
  { ts: "14:03:16", kind: "test", text: "› ratelimit.spec.ts › sliding window edge case" },
];

function LiveLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {/* header */}
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-line-strong" />)}
        </div>
        <span className="relative flex size-2 ml-1">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="font-mono text-xs text-fg-muted">
          <strong className="font-medium text-fg">stream</strong> · stage <span className="text-cyan">test</span> · runner_iad_3
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] text-cyan">
          <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
          tail on
        </span>
      </div>
      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface px-4 py-2">
        <div className="flex max-w-[280px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-xs text-fg-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <span className="font-mono text-[11px]">filter logs · regex ok</span>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
          {[
            ["info", false],
            ["ok", true],
            ["warn", true],
            ["err", true],
            ["debug", false],
          ].map(([n, on]) => (
            <button key={n as string} className={`rounded px-2 py-0.5 ${on ? "bg-fg/10 text-fg" : "text-fg-muted hover:text-fg"}`}>{n as string}</button>
          ))}
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface-2 p-[2px] font-mono text-[10px]">
          <button className="rounded bg-cyan/15 px-2 py-0.5 text-cyan">tail ●</button>
          <button className="rounded px-2 py-0.5 text-fg-muted hover:text-fg">wrap</button>
        </div>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">Copy</button>
        <Link to="/app/logs" className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">Open in /app/logs →</Link>
      </div>
      {/* log lines */}
      <div className="max-h-[480px] overflow-y-auto bg-surface px-4 py-3 font-mono text-[11px] leading-[1.85] text-fg-muted">
        {LOG.map((l, i) => (
          <LogLine key={i} l={l} />
        ))}
        {/* currently running indicator */}
        <div className="mt-1 flex items-center gap-2 border-t border-cyan/20 pt-2 text-cyan">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="animate-pulse">› ratelimit.spec.ts › sliding window edge case</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">running 1.4s</span>
        </div>
      </div>
    </div>
  );
}

function LogLine({ l }: { l: { ts: string; kind: LogKind; text: string } }) {
  if (l.kind === "section") {
    return <div className="mt-2 border-t border-cyan/20 pt-2 font-mono text-[10.5px] text-cyan">{l.text}</div>;
  }
  const cls =
    l.kind === "ok" ? "text-green" :
    l.kind === "warn" ? "text-amber" :
    l.kind === "err" ? "text-red" :
    l.kind === "step" ? "text-fg" :
    l.kind === "test" ? "text-cyan" :
    "text-fg-muted";
  return (
    <div className="flex gap-3">
      <span className="select-none text-fg-dim">{l.ts}</span>
      <span className={`min-w-0 ${cls}`}>{l.text}</span>
    </div>
  );
}

function LiveStats() {
  const stats = [
    { lbl: "lines / sec", v: "12.4", color: "cyan" as const },
    { lbl: "bytes streamed", v: "412", unit: "KB" },
    { lbl: "since start", v: "2m 14s" },
    { lbl: "log retention", v: "30d" },
    { lbl: "buffered", v: "1.2k", unit: " lines" },
  ];
  return (
    <div className="grid grid-cols-5 gap-px overflow-hidden rounded-xl border border-line bg-line">
      {stats.map((s) => (
        <div key={s.lbl} className="flex flex-col gap-1 bg-surface px-3 py-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{s.lbl}</span>
          <span className={`mono-num text-[14px] font-semibold tracking-tight ${s.color === "cyan" ? "text-cyan" : "text-fg"}`}>
            {s.v}
            {s.unit && <span className="ml-px text-[10px] font-normal text-fg-muted">{s.unit}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   RIGHT COLUMN — cards
   ========================================================================= */

function SideCard({ title, action, accent, children }: { title: string; action?: React.ReactNode; accent?: "cyan" | "green" | "amber"; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border bg-surface px-4 py-4 ${
      accent === "cyan" ? "border-cyan/30 bg-cyan/[0.02]" :
      accent === "green" ? "border-green/20" :
      accent === "amber" ? "border-amber/30" :
      "border-line"
    }`}>
      <h4 className="mb-3 flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">
        <span className={accent === "cyan" ? "text-cyan" : ""}>{title}</span>
        {action}
      </h4>
      {children}
    </div>
  );
}

function CurrentlyRunning() {
  return (
    <SideCard
      title="Currently running"
      accent="cyan"
      action={
        <span className="inline-flex items-center gap-1 font-sans text-[10px] font-normal text-cyan">
          <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
          live
        </span>
      }
    >
      <div className="mb-1 text-[16px] font-semibold text-fg">Test</div>
      <div className="mb-2.5 truncate font-mono text-[11px] text-cyan">› ratelimit.spec.ts</div>
      <div className="space-y-1.5">
        <div className="grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">elapsed</div>
            <div className="mono-num text-[13px] font-semibold text-cyan">1m 02s</div>
          </div>
          <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">expected</div>
            <div className="mono-num text-[13px] font-semibold text-fg">1m 18s</div>
          </div>
        </div>
        <div className="h-1 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan/70 [box-shadow:0_0_6px_rgba(34,211,238,0.5)]" style={{ width: "68%" }} />
        </div>
      </div>
      <button className="mt-3 w-full rounded-md border border-red/40 bg-red/[0.06] px-3 py-1.5 font-mono text-[11px] font-medium text-red hover:bg-red/10">⏭ Skip stage</button>
    </SideCard>
  );
}

function TestResults() {
  const suites: Array<[string, number, number, "ok" | "running"]> = [
    ["auth.spec.ts", 12, 12, "ok"],
    ["key-validation.spec.ts", 18, 18, "ok"],
    ["identity.spec.ts", 11, 11, "ok"],
    ["ratelimit.spec.ts", 6, 27, "running"],
  ];
  return (
    <SideCard title="Test results · live" action={<span className="font-sans text-[10px] font-normal text-green">0 fail</span>}>
      <div className="mb-2 flex items-baseline gap-2">
        <span className="mono-num text-[24px] font-semibold tracking-tight text-fg">47</span>
        <span className="text-[12px] text-fg-muted">/ 68 tests</span>
        <span className="ml-auto rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] text-green">100% pass</span>
      </div>
      <div className="mb-3 flex h-1.5 overflow-hidden rounded">
        <span className="bg-green" style={{ width: "69%" }} />
        <span className="bg-cyan animate-pulse" style={{ width: "9%" }} />
        <span className="bg-line-strong" style={{ width: "22%" }} />
      </div>
      <div className="space-y-1.5">
        {suites.map(([name, done, total, st]) => (
          <div key={name} className="grid grid-cols-[1fr_70px_28px] items-center gap-2 text-xs">
            <span className="truncate font-mono text-[11px] text-fg">{name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${st === "running" ? "bg-cyan animate-pulse" : "bg-green"}`} style={{ width: `${(done / total) * 100}%` }} />
            </span>
            <span className={`mono-num text-right text-[10px] ${st === "running" ? "text-cyan" : "text-fg-muted"}`}>{done}/{total}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <div>coverage <span className="ml-1 text-fg">89.4%</span></div>
        <div>delta <span className="ml-1 text-amber">−0.02%</span></div>
      </div>
    </SideCard>
  );
}

function CacheSummary() {
  return (
    <SideCard title="Cache summary">
      <div className="mb-2 flex items-baseline gap-2">
        <span className="mono-num text-[20px] font-semibold tracking-tight text-green">95%</span>
        <span className="text-[11px] text-fg-muted">hit rate</span>
      </div>
      <div className="space-y-1.5 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-fg-muted">packages restored</span>
          <span className="font-mono text-[11px] text-fg">142 / 148</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] text-fg-muted">layer cache</span>
          <span className="font-mono text-[11px] text-fg">14 of 18 hit</span>
        </div>
        <div className="flex items-center justify-between border-t border-line pt-2">
          <span className="font-mono text-[11px] text-green">saved vs cold</span>
          <span className="mono-num text-[12px] font-semibold text-green">2m 14s</span>
        </div>
      </div>
    </SideCard>
  );
}

function ResourceUsage() {
  return (
    <SideCard title="Resources · runner">
      <div className="space-y-2.5">
        <ResRow lbl="cpu" v="94%" peak amber spark="M0,16 L8,15 L16,12 L24,10 L32,8 L40,6 L48,4 L56,3 L64,2 L72,2 L80,2" />
        <ResRow lbl="memory" v="1.2 GB / 4 GB" spark="M0,18 L8,16 L16,14 L24,13 L32,11 L40,10 L48,9 L56,8 L64,7 L72,7 L80,6" />
        <ResRow lbl="disk i/o" v="42 MB/s" spark="M0,14 L8,12 L16,16 L24,11 L32,15 L40,10 L48,14 L56,9 L64,13 L72,8 L80,12" />
        <ResRow lbl="network" v="1.4 MB/s" spark="M0,16 L8,15 L16,14 L24,13 L32,12 L40,10 L48,8 L56,9 L64,7 L72,6 L80,5" />
      </div>
    </SideCard>
  );
}

function ResRow({ lbl, v, peak, amber, spark }: { lbl: string; v: string; peak?: boolean; amber?: boolean; spark: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-[10.5px] uppercase tracking-wider text-fg-muted">{lbl}</span>
        <span className={`mono-num text-[12px] ${amber ? "text-amber" : "text-fg"}`}>{v}{peak && <span className="ml-1 text-[9px] text-fg-dim">peak</span>}</span>
      </div>
      <svg className="mt-1 h-5 w-full" viewBox="0 0 80 20" preserveAspectRatio="none">
        <path d={spark} fill="none" stroke={amber ? "var(--color-amber)" : "var(--color-cyan)"} strokeWidth="1.4" strokeLinejoin="round" opacity="0.85" />
      </svg>
    </div>
  );
}

function RunnerInfo() {
  const rows = [
    ["id", "runner_iad_3"],
    ["region", "us-east-1 · iad1"],
    ["os", "linux/amd64"],
    ["cpu", "8 vCPU"],
    ["mem", "16 GB"],
    ["image", "unkey-build-runner:2.4.1"],
  ];
  return (
    <SideCard title="Runner">
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[60px_1fr] gap-2 border-t border-line py-1.5 text-xs first:border-t-0 first:pt-0">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</span>
          <span className="break-all font-mono text-[11px] text-fg">{v}</span>
        </div>
      ))}
    </SideCard>
  );
}

function TriggeredBy() {
  return (
    <SideCard title="Triggered by">
      <div className="mb-2 flex items-center gap-2.5">
        <img className="size-8 rounded-full border border-white/10" src={A.perkinsjr} alt="" />
        <div>
          <div className="text-[13px] font-medium text-fg">perkinsjr</div>
          <div className="font-mono text-[10px] text-fg-muted">14:02:03 UTC · 2m 14s ago</div>
        </div>
      </div>
      <div className="space-y-1 border-t border-line pt-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-fg-muted">event</span>
          <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] text-cyan">push</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-fg-muted">branch</span>
          <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg">main</code>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-fg-muted">commit</span>
          <code className="rounded bg-surface-2 border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg">7zJ2cKx</code>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-fg-muted">PR</span>
          <a href="#" className="font-mono text-[10px] text-purple">#5804 →</a>
        </div>
      </div>
      <a href="#" className="mt-2.5 block border-t border-line pt-2 text-[11px] text-fg-muted hover:text-fg">Open commit on GitHub →</a>
    </SideCard>
  );
}

function LinkedArtifacts() {
  return (
    <SideCard title="Linked artifacts" action={<span className="font-sans text-[10px] font-normal text-fg-dim">populating</span>}>
      <div className="space-y-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-fg-dim" />
          <span className="font-mono text-[10px] text-fg-muted">docker image</span>
          <code className="ml-auto truncate rounded bg-surface-2 border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">auth-api:7zJ2cKx</code>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-fg-dim" />
          <span className="font-mono text-[10px] text-fg-muted">bundle size (est.)</span>
          <span className="ml-auto font-mono text-[10px] text-fg">~412 KB</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-fg-dim" />
          <span className="font-mono text-[10px] text-fg-muted">deps tree</span>
          <a href="#" className="ml-auto font-mono text-[10px] text-fg-muted hover:text-fg">view →</a>
        </div>
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-fg-dim" />
          <span className="font-mono text-[10px] text-fg-muted">SBOM</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">pending</span>
        </div>
      </div>
    </SideCard>
  );
}

/* =========================================================================
   STAGE TABS
   ========================================================================= */

function StageTabs() {
  const tabs = [
    { name: "Overview", key: "overview" },
    { name: "Install", key: "install", status: "done" as const, dur: "28s" },
    { name: "Lint", key: "lint", status: "done" as const, dur: "14s" },
    { name: "Test", key: "test", status: "active" as const, dur: "1m 02s" },
    { name: "Build", key: "build", status: "pending" as const },
    { name: "Package", key: "package", status: "pending" as const },
    { name: "Deploy", key: "deploy", status: "pending" as const },
    { name: "Diagnostics", key: "diag" },
  ];
  return (
    <section className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap border-b border-line bg-surface-2 px-4">
        {tabs.map((t) => {
          const active = t.key === "test";
          const dotCls =
            t.status === "done" ? "bg-cyan" :
            t.status === "active" ? "bg-cyan animate-pulse [box-shadow:0_0_6px_rgba(34,211,238,0.6)]" :
            t.status === "pending" ? "bg-line-strong" :
            "";
          return (
            <a
              key={t.key}
              href="#"
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-[12px] ${active ? "border-b-2 border-cyan text-fg" : "text-fg-muted hover:text-fg"}`}
            >
              {t.status && <span className={`size-1.5 rounded-full ${dotCls}`} />}
              {t.name}
              {t.dur && <span className="font-mono text-[10px] text-fg-dim mono-num">{t.dur}</span>}
            </a>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 px-5 py-4 lg:grid-cols-[1.4fr_1fr]">
        {/* full test output */}
        <div className="overflow-hidden rounded-lg border border-line bg-surface-2">
          <div className="flex items-center justify-between border-b border-line bg-surface px-3 py-2">
            <span className="font-mono text-[11px] text-fg-muted"><strong className="text-fg">Test output</strong> · stage 3 of 6</span>
            <span className="font-mono text-[10px] text-fg-dim">tap reporter</span>
          </div>
          <div className="max-h-[260px] overflow-y-auto px-3 py-2.5 font-mono text-[10.5px] leading-[1.85] text-fg-muted">
            <div className="text-cyan">TAP version 14</div>
            <div>1..68</div>
            <div className="text-green">ok 1 - auth.spec.ts &gt; valid login (12ms)</div>
            <div className="text-green">ok 2 - auth.spec.ts &gt; logout invalidates session (8ms)</div>
            <div className="text-green">ok 3 - key-validation.spec.ts &gt; valid key returns 200 (4ms)</div>
            <div className="text-green">ok 4 - key-validation.spec.ts &gt; expired returns 401 (3ms)</div>
            <div className="text-green">ok 5 - key-validation.spec.ts &gt; disabled returns 401 (3ms)</div>
            <div className="text-amber">ok 6 - key-validation.spec.ts # SLOW (1.2s)</div>
            <div className="text-green">ok 18 - identity.spec.ts &gt; create identity (22ms)</div>
            <div className="text-green">ok 30 - identity.spec.ts &gt; list ratelimits (4ms)</div>
            <div className="text-green">ok 41 - ratelimit.spec.ts &gt; fixed window basic (8ms)</div>
            <div className="text-green">ok 47 - ratelimit.spec.ts &gt; rejects when exceeded (12ms)</div>
            <div className="text-cyan animate-pulse">› ratelimit.spec.ts &gt; sliding window edge case (running 1.4s)</div>
          </div>
        </div>
        {/* slowest tests */}
        <div className="rounded-lg border border-line bg-surface-2 px-3 py-2.5">
          <div className="mb-2 flex items-center justify-between">
            <h5 className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">Slowest tests</h5>
            <span className="font-mono text-[10px] text-fg-dim">5 of 47</span>
          </div>
          {[
            ["key-validation.spec.ts > slow path", "1.2s"],
            ["identity.spec.ts > with 1k keys", "0.84s"],
            ["ratelimit.spec.ts > token bucket", "0.42s"],
            ["ratelimit.spec.ts > sliding window", "0.31s"],
            ["auth.spec.ts > sso google", "0.21s"],
          ].map(([n, d]) => (
            <div key={n} className="grid grid-cols-[1fr_50px] items-center gap-2 border-t border-line py-1.5 text-xs first:border-t-0 first:pt-0">
              <span className="truncate font-mono text-[11px] text-fg-muted">{n}</span>
              <span className="mono-num text-right text-[11px] text-fg">{d}</span>
            </div>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-2 text-[10px]">
            <div className="rounded border border-line bg-surface px-2 py-1.5">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-muted">coverage</div>
              <div className="mono-num text-[14px] font-semibold text-fg">89.4%</div>
              <div className="font-mono text-[9.5px] text-amber">↓ 0.02 vs main</div>
            </div>
            <div className="rounded border border-line bg-surface px-2 py-1.5">
              <div className="font-mono text-[9.5px] uppercase tracking-wider text-fg-muted">flaky</div>
              <div className="mono-num text-[14px] font-semibold text-fg">2</div>
              <div className="font-mono text-[9.5px] text-fg-dim">last 7d</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   EVENT TICKER
   ========================================================================= */

const EVENTS: Array<{ ts: string; kind: "start" | "ok" | "warn" | "info"; text: string }> = [
  { ts: "14:04:17", kind: "info", text: "Coverage updated · 89.4% (−0.02%)" },
  { ts: "14:04:14", kind: "info", text: "Snapshot updated: ratelimit fixtures" },
  { ts: "14:04:11", kind: "ok", text: "Test passed: handles 429 from upstream" },
  { ts: "14:04:08", kind: "info", text: "Test suite started: ratelimit.spec.ts" },
  { ts: "14:03:54", kind: "ok", text: "Test suite finished: identity.spec.ts (11/11)" },
  { ts: "14:03:38", kind: "warn", text: "WARN slow test: key-validation.spec.ts · 1.2s" },
  { ts: "14:03:01", kind: "ok", text: "Test suite finished: key-validation.spec.ts (18/18)" },
  { ts: "14:02:46", kind: "start", text: "Stage started: test" },
  { ts: "14:02:45", kind: "ok", text: "Stage finished: lint & typecheck (14s)" },
  { ts: "14:02:31", kind: "start", text: "Stage started: lint & typecheck" },
];

function EventTicker() {
  return (
    <section className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-medium">Live event ticker</h3>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan">
          <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
          streaming · 10 most recent
        </span>
      </div>
      <ul>
        {EVENTS.map((e, i) => {
          const dotCls =
            e.kind === "start" ? "bg-cyan" :
            e.kind === "ok" ? "bg-green" :
            e.kind === "warn" ? "bg-amber" :
            "bg-fg-muted";
          const txtCls =
            e.kind === "start" ? "text-cyan" :
            e.kind === "warn" ? "text-amber" :
            e.kind === "ok" ? "text-green" :
            "text-fg-muted";
          return (
            <li key={i} className="grid grid-cols-[80px_14px_1fr] items-center gap-3 border-t border-line px-5 py-2 text-xs first:border-t-0 hover:bg-surface-2">
              <span className="font-mono text-[10.5px] text-fg-dim mono-num">{e.ts}</span>
              <span className={`size-1.5 rounded-full ${dotCls}`} />
              <span className={`font-mono text-[11px] ${txtCls}`}>{e.text}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* =========================================================================
   COMPARE LAST BUILD
   ========================================================================= */

function CompareLastBuild() {
  const stages: Array<[string, string, "faster" | "slower" | "same"]> = [
    ["Install", "−8s", "faster"],
    ["Lint", "+3s", "slower"],
    ["Test", "—", "same"],
    ["Build", "—", "same"],
    ["Package", "—", "same"],
    ["Deploy", "—", "same"],
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Compare with last successful build</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <Link to="/app/build" className="font-mono text-cyan hover:underline">bld_aN7OqRl5...</Link>
            {" · auth-api · main · 47m ago · 3m 42s · "}
            <span className="text-green">all stages green</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-fg-muted">
          <span className="font-mono text-[11px] mono-num">net delta:</span>
          <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[11px] text-green mono-num">−5s overall</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line md:grid-cols-3 lg:grid-cols-6">
        {stages.map(([name, delta, tone]) => (
          <div key={name} className="flex flex-col gap-1 bg-surface px-4 py-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{name}</span>
            <span className={`mono-num text-[14px] font-semibold tracking-tight ${
              tone === "faster" ? "text-green" : tone === "slower" ? "text-amber" : "text-fg-dim"
            }`}>{delta}</span>
            <span className="font-mono text-[10px] text-fg-dim">{tone === "same" ? "not run yet" : tone}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ANNOTATIONS
   ========================================================================= */

function Annotations() {
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Annotations</h3>
        <span className="font-mono text-[11px] text-fg-muted">2 PR comments · 1 AI suggestion</span>
      </div>
      <div className="space-y-px bg-line">
        <Comment
          author="chronark"
          avatar={A.chronark}
          ts="6m ago"
          source="PR #5804"
          text="LGTM, ready to merge after this build. Ratelimit changes look solid — let me know if the soak test trips."
        />
        <Comment
          author="ogzhanolguncu"
          avatar={A.ogzhan}
          ts="14m ago"
          source="PR #5804"
          text="Bumping the test timeout from 1s to 5s for sliding-window edge cases — they're flaky on slow runners."
        />
        <div className="flex gap-3 bg-surface px-5 py-3">
          <span className="grid size-7 shrink-0 place-items-center rounded-full border border-purple/30 bg-purple/[0.08] font-mono text-[10px] font-bold text-purple">AI</span>
          <div className="min-w-0 flex-1">
            <div className="mb-0.5 flex items-center gap-2 text-xs">
              <span className="font-medium text-purple">Unkey AI</span>
              <span className="rounded border border-purple/30 bg-purple/[0.06] px-1 py-px font-mono text-[9px] uppercase tracking-wider text-purple">suggestion</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">just now</span>
            </div>
            <div className="text-[12.5px] text-fg-muted">
              This commit changes <code className="rounded bg-surface-2 border border-line px-1 font-mono text-[11px] text-fg">ratelimit.ts</code> logic — recommend running the synthetic check after deploy. <a href="#" className="text-cyan">Open synthetic →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Comment({ author, avatar, ts, source, text }: { author: string; avatar: string; ts: string; source: string; text: string }) {
  return (
    <div className="flex gap-3 bg-surface px-5 py-3">
      <img className="size-7 shrink-0 rounded-full border border-white/10" src={avatar} alt="" />
      <div className="min-w-0 flex-1">
        <div className="mb-0.5 flex items-center gap-2 text-xs">
          <span className="font-medium text-fg">{author}</span>
          <span className="font-mono text-[10px] text-fg-dim">on {source}</span>
          <span className="ml-auto font-mono text-[10px] text-fg-dim">{ts}</span>
        </div>
        <div className="text-[12.5px] text-fg-muted">{text}</div>
      </div>
    </div>
  );
}

/* =========================================================================
   TRIGGER PATHS — what runs after this build
   ========================================================================= */

function TriggerPaths() {
  const paths: Array<{ name: string; sub: string; tone: "default" | "next" }> = [
    { name: "staging deploy", sub: "auto · iad1, lhr1", tone: "next" },
    { name: "smoke synthetic", sub: "1 endpoint · 30s", tone: "default" },
    { name: "5min soak", sub: "p99 < 80ms gate", tone: "default" },
    { name: "canary 10%", sub: "iad1 only · 10min", tone: "default" },
    { name: "full prod", sub: "all 4 regions", tone: "default" },
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-[13px] font-medium">If this succeeds · next steps</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-promote pipeline · est. 18m to full prod</div>
        </div>
        <Link to="/app/workflows" className="font-mono text-[11px] text-fg-muted hover:text-fg">Edit pipeline →</Link>
      </div>
      <div className="flex items-stretch gap-1 overflow-x-auto py-2">
        {paths.map((p, i) => (
          <div key={p.name} className="flex shrink-0 items-center gap-1">
            <div className={`flex w-[150px] flex-col gap-1 rounded-md border px-3 py-2 ${
              p.tone === "next" ? "border-cyan/40 bg-cyan/[0.05]" : "border-line-strong bg-surface-2"
            }`}>
              <span className={`font-mono text-[11px] uppercase tracking-wider ${p.tone === "next" ? "text-cyan" : "text-fg"}`}>{p.name}</span>
              <span className="font-mono text-[10px] text-fg-dim">{p.sub}</span>
            </div>
            {i < paths.length - 1 && (
              <svg width="22" height="14" viewBox="0 0 22 14" className="shrink-0 text-fg-dim">
                <path d="M0 7 L18 7" stroke="currentColor" strokeWidth="1.2" />
                <path d="M14 3 L18 7 L14 11" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BOTTOM BAR
   ========================================================================= */

function BottomBar() {
  return (
    <section className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red/20 bg-red/[0.02] px-5 py-3.5">
      <div className="flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-wider text-red">Danger zone</span>
        <span className="text-[12px] text-fg-muted">Cancelling will halt the test stage and discard partial artifacts.</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <Link to="/app/oncall" className="font-mono text-[11px] text-fg-muted hover:text-fg">If this fails, who pages? →</Link>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-1.5 text-xs font-medium text-amber hover:bg-amber/10">⏭ Skip test stage</button>
        <button className="rounded-md border border-red/40 bg-red/[0.10] px-3.5 py-1.5 text-xs font-semibold text-red hover:bg-red/15">✕ Cancel build</button>
      </div>
    </section>
  );
}
