import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/build")({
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
    <div className="flex flex-col gap-12">
      <PageHeader />
      <Hero />
      <StagesSection />
      <LiveSection />
      <DetailsSection />
      <CompareSection />
      <AnnotationsSection />
      <NextSection />
      <DangerZone />
    </div>
  );
}

/* =========================================================================
   EYEBROW
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

/* =========================================================================
   PAGE HEADER
   ========================================================================= */

function PageHeader() {
  return (
    <header className="flex flex-col gap-6">
      <nav className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/deploy">auth-api</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/builds">Builds</Link>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-[12px] text-fg">bld_zk4Kx7nQpL2vHrM</span>
      </nav>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-col gap-3">
          <span className="inline-flex items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            Running
          </span>
          <h1 className="text-[32px] font-semibold leading-tight tracking-tight text-fg">
            Build <span className="font-mono">bld_zk4Kx7nQpL2vHrM</span>
          </h1>
          <p className="max-w-2xl text-[15px] leading-relaxed text-fg-muted">
            Stage 3 of 6 in flight on <span className="text-fg">auth-api</span>. Tests are running and on pace; about a minute and a half left.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            <span className="font-mono text-purple">PR</span> #5804
          </button>
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Re-run</button>
          <button className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Pin</button>
          <button className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-2 text-[13px] font-medium text-red hover:bg-red/[0.08]">Cancel build</button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single biggest insight: ETA + progress
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-5">
          <Eyebrow>Estimated time remaining</Eyebrow>
          <div className="flex items-baseline gap-4">
            <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-cyan">
              1m 28s
            </span>
            <span className="text-[15px] text-fg-muted">53% complete</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <span
              className="block h-full bg-cyan/80 [box-shadow:0_0_10px_rgba(34,211,238,0.4)]"
              style={{ width: "53%" }}
            />
          </div>
          <p className="text-[14px] text-fg-muted">
            Started 2m 14s ago at 14:02:03 UTC. Currently in <span className="text-fg">test</span> stage on <span className="font-mono text-fg">runner_iad_3</span>.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-end border-t border-line pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <HeroFact label="Triggered by">
            <div className="flex items-center gap-2.5">
              <img className="size-7 rounded-full border border-white/10" src={A.perkinsjr} alt="" />
              <div>
                <div className="text-[14px] font-medium text-fg">perkinsjr</div>
                <div className="font-mono text-[11px] text-fg-muted">push to main</div>
              </div>
            </div>
          </HeroFact>
          <HeroFact label="Commit">
            <div className="font-mono text-[16px] font-semibold tracking-tight text-fg">7zJ2cKx</div>
            <div className="truncate font-mono text-[11px] text-fg-muted">fix(auth): handle 429 from upstream</div>
          </HeroFact>
          <HeroFact label="Targets">
            <div className="text-[14px] text-fg">auth-api</div>
            <div className="mt-1 flex flex-wrap gap-1 font-mono text-[11px] text-fg-muted">
              iad1 · lhr1 · bom1 · gru1
            </div>
          </HeroFact>
          <HeroFact label="Stage">
            <div className="text-[14px] text-fg">Test · 3 of 6</div>
            <div className="font-mono text-[11px] text-fg-muted">elapsed 1m 02s</div>
          </HeroFact>
        </dl>
      </div>
    </section>
  );
}

function HeroFact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/* =========================================================================
   STAGES — horizontal progression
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

function StagesSection() {
  return (
    <section>
      <Eyebrow>Pipeline</Eyebrow>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-[24px] font-semibold tracking-tight text-fg">Six stages, one running</h2>
        <span className="font-mono text-[12px] text-fg-muted">
          2 done · 1 running · 3 pending · est. 4m 12s
        </span>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {STAGES.map((s, i) => (
          <StageNode key={s.name} s={s} idx={i} />
        ))}
      </div>
    </section>
  );
}

function StageNode({ s, idx }: { s: (typeof STAGES)[number]; idx: number }) {
  const tone =
    s.status === "active"
      ? "border-cyan/40 bg-cyan/[0.04]"
      : s.status === "done"
        ? "border-line bg-surface"
        : "border-line bg-surface";
  const head = s.status === "active" ? "text-cyan" : s.status === "done" ? "text-fg" : "text-fg-muted";
  return (
    <div className={`flex flex-col gap-3 rounded-xl border px-4 py-4 ${tone}`}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-fg-dim mono-num">{String(idx + 1).padStart(2, "0")}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
          {s.status === "done" && <span className="text-green">Done</span>}
          {s.status === "active" && <span className="text-cyan">Running</span>}
          {s.status === "pending" && <span className="text-fg-dim">Pending</span>}
        </span>
      </div>
      <div className={`text-[15px] font-medium ${head}`}>{s.name}</div>
      <div className="font-mono text-[11px] text-fg-muted">{s.sub}</div>
      <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
        <span
          className={`mono-num text-[13px] ${
            s.status === "active" ? "text-cyan" : s.status === "done" ? "text-fg" : "text-fg-dim"
          }`}
        >
          {s.dur || "—"}
        </span>
        <span className="truncate font-mono text-[11px] text-fg-muted">{s.meta}</span>
      </div>
      {s.status === "active" && (
        <div className="h-1 overflow-hidden rounded-full bg-surface-2">
          <span className="block h-full bg-cyan/80" style={{ width: "68%" }} />
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   LIVE — log + currently running
   ========================================================================= */

type LogKind = "info" | "ok" | "warn" | "err" | "section" | "step" | "test";

const LOG: Array<{ ts: string; kind: LogKind; text: string }> = [
  { ts: "14:02:03", kind: "section", text: "Stage 1 · Install" },
  { ts: "14:02:03", kind: "step", text: "Resolving bun.lockb · key: bun-lock-89f3a" },
  { ts: "14:02:04", kind: "ok", text: "Cache hit · restored 142/148 packages in 1.8s" },
  { ts: "14:02:06", kind: "step", text: "bun install --frozen-lockfile" },
  { ts: "14:02:18", kind: "ok", text: "6 new packages resolved · 0 lockfile drift · 12.0s" },
  { ts: "14:02:31", kind: "section", text: "Stage 2 · Lint & typecheck" },
  { ts: "14:02:31", kind: "step", text: "biome check src/" },
  { ts: "14:02:35", kind: "ok", text: "biome · 142 files · 0 errors · 0 warnings · 4.0s" },
  { ts: "14:02:35", kind: "step", text: "tsc --noEmit" },
  { ts: "14:02:45", kind: "ok", text: "TypeScript · 0 errors · 10.0s" },
  { ts: "14:02:45", kind: "section", text: "Stage 3 · Test" },
  { ts: "14:02:45", kind: "step", text: "bun test --coverage --reporter=tap" },
  { ts: "14:02:46", kind: "info", text: "Test suite: auth.spec.ts" },
  { ts: "14:02:48", kind: "ok", text: "Test suite: auth.spec.ts · 12 passed" },
  { ts: "14:02:48", kind: "info", text: "Test suite: key-validation.spec.ts" },
  { ts: "14:02:51", kind: "ok", text: "valid key returns 200" },
  { ts: "14:02:51", kind: "ok", text: "expired key returns 401" },
  { ts: "14:02:52", kind: "ok", text: "disabled key returns 401" },
  { ts: "14:02:52", kind: "ok", text: "unknown key returns 404" },
  { ts: "14:02:53", kind: "ok", text: "key with wrong workspace returns 403" },
  { ts: "14:02:53", kind: "warn", text: "slow test · key-validation.spec.ts: 1.2s" },
  { ts: "14:02:54", kind: "ok", text: "Test suite: key-validation.spec.ts · 18 passed" },
  { ts: "14:02:54", kind: "info", text: "Test suite: identity.spec.ts" },
  { ts: "14:02:58", kind: "ok", text: "identity creation · 8 passed" },
  { ts: "14:03:01", kind: "ok", text: "Test suite: identity.spec.ts · 11 passed" },
  { ts: "14:03:02", kind: "info", text: "Test suite: ratelimit.spec.ts" },
  { ts: "14:03:04", kind: "ok", text: "fixed window basic" },
  { ts: "14:03:05", kind: "ok", text: "fixed window reset" },
  { ts: "14:03:07", kind: "ok", text: "sliding window basic" },
  { ts: "14:03:09", kind: "warn", text: "clock-skew detected · 0.4ms · stub adjusted" },
  { ts: "14:03:11", kind: "ok", text: "token bucket refill" },
  { ts: "14:03:14", kind: "ok", text: "rejects when exceeded" },
  { ts: "14:03:16", kind: "test", text: "ratelimit.spec.ts › sliding window edge case" },
];

function LiveSection() {
  return (
    <section>
      <Eyebrow>Live</Eyebrow>
      <h2 className="mb-6 text-[24px] font-semibold tracking-tight text-fg">Streaming from the runner</h2>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1fr]">
        <LiveLog />
        <CurrentlyRunning />
      </div>
    </section>
  );
}

function LiveLog() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-cyan" />
        </span>
        <span className="text-[13px] text-fg">Stream</span>
        <span className="font-mono text-[11px] text-fg-muted">stage test · runner_iad_3</span>
        <span className="ml-auto font-mono text-[11px] text-cyan">tail on</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-5 py-2.5 font-mono text-[11px] text-fg-muted">
        <span>filter:</span>
        <span className="rounded bg-surface-2 px-2 py-0.5 text-fg">ok</span>
        <span className="rounded bg-surface-2 px-2 py-0.5 text-fg">warn</span>
        <span className="rounded bg-surface-2 px-2 py-0.5 text-fg">err</span>
        <span className="text-fg-dim">info</span>
        <span className="text-fg-dim">debug</span>
        <span className="ml-auto">
          <Link to="/v2/logs" className="text-fg-muted hover:text-fg">
            Open in /app/logs →
          </Link>
        </span>
      </div>
      <div className="max-h-[460px] overflow-y-auto px-5 py-4 font-mono text-[12px] leading-[1.85] text-fg-muted">
        {LOG.map((l, i) => (
          <LogLine key={i} l={l} />
        ))}
        <div className="mt-3 flex items-center gap-2 border-t border-cyan/20 pt-3 text-cyan">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span>ratelimit.spec.ts › sliding window edge case</span>
          <span className="ml-auto text-[11px] text-fg-dim">running 1.4s</span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-px border-t border-line bg-line">
        <LogStat label="Lines / sec" value="12.4" tone="cyan" />
        <LogStat label="Streamed" value="412" unit="KB" />
        <LogStat label="Buffered" value="1.2k" unit="lines" />
      </div>
    </div>
  );
}

function LogStat({ label, value, unit, tone }: { label: string; value: string; unit?: string; tone?: "cyan" }) {
  return (
    <div className="flex flex-col gap-1 bg-surface px-5 py-3.5">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</span>
      <span className={`mono-num text-[18px] font-semibold tracking-tight ${tone === "cyan" ? "text-cyan" : "text-fg"}`}>
        {value}
        {unit && <span className="ml-1 text-[12px] font-normal text-fg-muted">{unit}</span>}
      </span>
    </div>
  );
}

function LogLine({ l }: { l: { ts: string; kind: LogKind; text: string } }) {
  if (l.kind === "section") {
    return (
      <div className="mt-4 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
        {l.text}
      </div>
    );
  }
  const cls =
    l.kind === "ok"
      ? "text-green"
      : l.kind === "warn"
        ? "text-amber"
        : l.kind === "err"
          ? "text-red"
          : l.kind === "step"
            ? "text-fg"
            : l.kind === "test"
              ? "text-cyan"
              : "text-fg-muted";
  return (
    <div className="flex gap-4">
      <span className="select-none text-fg-dim">{l.ts}</span>
      <span className={`min-w-0 ${cls}`}>{l.text}</span>
    </div>
  );
}

function CurrentlyRunning() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-cyan/30 bg-cyan/[0.02] px-6 py-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">Currently running</span>
        <div className="text-[22px] font-semibold tracking-tight text-fg">Test</div>
        <div className="truncate font-mono text-[12px] text-cyan">ratelimit.spec.ts</div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Elapsed</span>
          <span className="mono-num text-[28px] font-semibold tracking-tight text-cyan">1m 02s</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Expected</span>
          <span className="mono-num text-[28px] font-semibold tracking-tight text-fg">1m 18s</span>
        </div>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
        <span
          className="block h-full bg-cyan/80 [box-shadow:0_0_10px_rgba(34,211,238,0.4)]"
          style={{ width: "68%" }}
        />
      </div>

      <button className="rounded-md border border-amber/40 bg-amber/[0.04] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/[0.08]">
        Skip test stage
      </button>
    </div>
  );
}

/* =========================================================================
   DETAILS — tests, cache, resources, runner, artifacts
   ========================================================================= */

function DetailsSection() {
  return (
    <section>
      <Eyebrow>Details</Eyebrow>
      <h2 className="mb-8 text-[24px] font-semibold tracking-tight text-fg">Tests, cache, and runner</h2>

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        <TestsBlock />
        <CacheBlock />
        <ResourcesBlock />
      </div>

      <div className="mt-px grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-2">
        <RunnerBlock />
        <ArtifactsBlock />
      </div>
    </section>
  );
}

function DetailCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-5 bg-surface px-6 py-6">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</span>
      {children}
    </div>
  );
}

function TestsBlock() {
  const suites: Array<[string, number, number, "ok" | "running"]> = [
    ["auth.spec.ts", 12, 12, "ok"],
    ["key-validation.spec.ts", 18, 18, "ok"],
    ["identity.spec.ts", 11, 11, "ok"],
    ["ratelimit.spec.ts", 6, 27, "running"],
  ];
  return (
    <DetailCard label="Tests">
      <div className="flex items-baseline gap-3">
        <span className="mono-num text-[36px] font-semibold tracking-tight text-fg">47</span>
        <span className="text-[14px] text-fg-muted">of 68</span>
        <span className="ml-auto font-mono text-[11px] text-green">0 failed</span>
      </div>
      <div className="flex h-1.5 overflow-hidden rounded-full">
        <span className="bg-green" style={{ width: "69%" }} />
        <span className="animate-pulse bg-cyan" style={{ width: "9%" }} />
        <span className="bg-line-strong" style={{ width: "22%" }} />
      </div>
      <div className="flex flex-col gap-3">
        {suites.map(([name, done, total, st]) => (
          <div key={name} className="grid grid-cols-[1fr_auto] items-center gap-3">
            <span className="truncate font-mono text-[12px] text-fg">{name}</span>
            <span className={`mono-num text-[12px] ${st === "running" ? "text-cyan" : "text-fg-muted"}`}>
              {done}/{total}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-6 border-t border-line pt-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Coverage</span>
          <span className="mono-num text-[18px] font-semibold text-fg">89.4%</span>
          <span className="font-mono text-[11px] text-amber">−0.02 vs main</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Flaky</span>
          <span className="mono-num text-[18px] font-semibold text-fg">2</span>
          <span className="font-mono text-[11px] text-fg-dim">last 7d</span>
        </div>
      </div>
    </DetailCard>
  );
}

function CacheBlock() {
  return (
    <DetailCard label="Cache">
      <div className="flex items-baseline gap-3">
        <span className="mono-num text-[36px] font-semibold tracking-tight text-green">95%</span>
        <span className="text-[14px] text-fg-muted">hit rate</span>
      </div>
      <div className="flex flex-col gap-3 text-[13px]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[12px] text-fg-muted">Packages restored</span>
          <span className="mono-num text-fg">142 / 148</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[12px] text-fg-muted">Layer cache</span>
          <span className="mono-num text-fg">14 of 18</span>
        </div>
      </div>
      <div className="border-t border-line pt-4">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Saved vs cold</span>
          <span className="mono-num text-[24px] font-semibold tracking-tight text-green">2m 14s</span>
        </div>
      </div>
    </DetailCard>
  );
}

function ResourcesBlock() {
  return (
    <DetailCard label="Runner resources">
      <div className="flex items-baseline gap-3">
        <span className="mono-num text-[36px] font-semibold tracking-tight text-amber">94%</span>
        <span className="text-[14px] text-fg-muted">CPU peak</span>
      </div>
      <div className="flex flex-col gap-4">
        <ResRow lbl="Memory" v="1.2 GB / 4 GB" spark="M0,18 L8,16 L16,14 L24,13 L32,11 L40,10 L48,9 L56,8 L64,7 L72,7 L80,6" />
        <ResRow lbl="Disk i/o" v="42 MB/s" spark="M0,14 L8,12 L16,16 L24,11 L32,15 L40,10 L48,14 L56,9 L64,13 L72,8 L80,12" />
        <ResRow lbl="Network" v="1.4 MB/s" spark="M0,16 L8,15 L16,14 L24,13 L32,12 L40,10 L48,8 L56,9 L64,7 L72,6 L80,5" />
      </div>
    </DetailCard>
  );
}

function ResRow({ lbl, v, spark }: { lbl: string; v: string; spark: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{lbl}</span>
        <span className="mono-num text-[13px] text-fg">{v}</span>
      </div>
      <svg className="h-5 w-full" viewBox="0 0 80 20" preserveAspectRatio="none">
        <path d={spark} fill="none" stroke="var(--color-cyan)" strokeWidth="1.4" strokeLinejoin="round" opacity="0.7" />
      </svg>
    </div>
  );
}

function RunnerBlock() {
  const rows = [
    ["ID", "runner_iad_3"],
    ["Region", "us-east-1 · iad1"],
    ["OS", "linux/amd64"],
    ["CPU", "8 vCPU"],
    ["Memory", "16 GB"],
    ["Image", "unkey-build-runner:2.4.1"],
  ];
  return (
    <DetailCard label="Runner">
      <div className="flex flex-col">
        {rows.map(([k, v], i) => (
          <div
            key={k}
            className={`grid grid-cols-[120px_1fr] items-center gap-4 py-3 text-[13px] ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{k}</span>
            <span className="break-all font-mono text-[12px] text-fg">{v}</span>
          </div>
        ))}
      </div>
    </DetailCard>
  );
}

function ArtifactsBlock() {
  const rows: Array<[string, React.ReactNode]> = [
    ["Docker image", <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-fg">auth-api:7zJ2cKx</code>],
    ["Bundle size", <span className="mono-num text-[13px] text-fg">~412 KB</span>],
    ["Deps tree", <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">view →</a>],
    ["SBOM", <span className="font-mono text-[12px] text-fg-dim">pending</span>],
  ];
  return (
    <DetailCard label="Linked artifacts">
      <div className="flex flex-col">
        {rows.map(([k, v], i) => (
          <div
            key={k as string}
            className={`grid grid-cols-[140px_1fr] items-center gap-4 py-3 text-[13px] ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>
      <div className="border-t border-line pt-4 text-[12px] text-fg-muted">Artifacts populate as build stages complete.</div>
    </DetailCard>
  );
}

/* =========================================================================
   COMPARE WITH LAST BUILD
   ========================================================================= */

function CompareSection() {
  const stages: Array<[string, string, "faster" | "slower" | "same"]> = [
    ["Install", "−8s", "faster"],
    ["Lint", "+3s", "slower"],
    ["Test", "—", "same"],
    ["Build", "—", "same"],
    ["Package", "—", "same"],
    ["Deploy", "—", "same"],
  ];
  return (
    <section>
      <Eyebrow>Compare</Eyebrow>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[24px] font-semibold tracking-tight text-fg">Five seconds faster than last green</h2>
          <p className="mt-1 text-[14px] text-fg-muted">
            <Link to="/v2/build" className="font-mono text-cyan hover:underline">bld_aN7OqRl5...</Link>
            {" · auth-api · main · 47m ago · 3m 42s"}
          </p>
        </div>
        <span className="mono-num font-mono text-[14px] text-green">−5s overall</span>
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
        {stages.map(([name, delta, tone]) => (
          <div key={name} className="flex flex-col gap-2 bg-surface px-5 py-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{name}</span>
            <span
              className={`mono-num text-[20px] font-semibold tracking-tight ${
                tone === "faster" ? "text-green" : tone === "slower" ? "text-amber" : "text-fg-dim"
              }`}
            >
              {delta}
            </span>
            <span className="font-mono text-[11px] text-fg-dim">{tone === "same" ? "not run yet" : tone}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ANNOTATIONS + EVENTS
   ========================================================================= */

const EVENTS: Array<{ ts: string; kind: "start" | "ok" | "warn" | "info"; text: string }> = [
  { ts: "14:04:17", kind: "info", text: "Coverage updated · 89.4% (−0.02%)" },
  { ts: "14:04:14", kind: "info", text: "Snapshot updated: ratelimit fixtures" },
  { ts: "14:04:11", kind: "ok", text: "Test passed: handles 429 from upstream" },
  { ts: "14:04:08", kind: "info", text: "Test suite started: ratelimit.spec.ts" },
  { ts: "14:03:54", kind: "ok", text: "Test suite finished: identity.spec.ts (11/11)" },
  { ts: "14:03:38", kind: "warn", text: "Slow test: key-validation.spec.ts · 1.2s" },
  { ts: "14:03:01", kind: "ok", text: "Test suite finished: key-validation.spec.ts (18/18)" },
  { ts: "14:02:46", kind: "start", text: "Stage started: test" },
  { ts: "14:02:45", kind: "ok", text: "Stage finished: lint & typecheck (14s)" },
  { ts: "14:02:31", kind: "start", text: "Stage started: lint & typecheck" },
];

function AnnotationsSection() {
  return (
    <section>
      <Eyebrow>Activity</Eyebrow>
      <h2 className="mb-6 text-[24px] font-semibold tracking-tight text-fg">Comments and events</h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Annotations />
        <EventTicker />
      </div>
    </section>
  );
}

function Annotations() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="border-b border-line px-6 py-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Annotations</span>
      </div>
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
      <div className="flex gap-4 border-t border-line px-6 py-5">
        <span className="grid size-8 shrink-0 place-items-center rounded-full border border-purple/30 bg-purple/[0.06] font-mono text-[11px] font-bold text-purple">
          AI
        </span>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-2">
            <span className="text-[14px] font-medium text-purple">Unkey AI</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-purple">Suggestion</span>
            <span className="ml-auto font-mono text-[11px] text-fg-dim">just now</span>
          </div>
          <p className="text-[14px] leading-relaxed text-fg-muted">
            This commit changes <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[12px] text-fg">ratelimit.ts</code> logic — recommend running the synthetic check after deploy.{" "}
            <a href="#" className="text-cyan hover:underline">Open synthetic →</a>
          </p>
        </div>
      </div>
    </div>
  );
}

function Comment({
  author,
  avatar,
  ts,
  source,
  text,
}: {
  author: string;
  avatar: string;
  ts: string;
  source: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 border-t border-line px-6 py-5 first:border-t-0">
      <img className="size-8 shrink-0 rounded-full border border-white/10" src={avatar} alt="" />
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-[14px] font-medium text-fg">{author}</span>
          <span className="font-mono text-[11px] text-fg-dim">on {source}</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">{ts}</span>
        </div>
        <p className="text-[14px] leading-relaxed text-fg-muted">{text}</p>
      </div>
    </div>
  );
}

function EventTicker() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Live events</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
          streaming
        </span>
      </div>
      <ul>
        {EVENTS.map((e, i) => {
          const dotCls =
            e.kind === "start" ? "bg-cyan" : e.kind === "ok" ? "bg-green" : e.kind === "warn" ? "bg-amber" : "bg-fg-dim";
          const txtCls =
            e.kind === "start"
              ? "text-cyan"
              : e.kind === "warn"
                ? "text-amber"
                : e.kind === "ok"
                  ? "text-green"
                  : "text-fg-muted";
          return (
            <li
              key={i}
              className={`grid grid-cols-[64px_10px_1fr] items-center gap-3 px-6 py-3 text-[13px] ${i > 0 ? "border-t border-line" : ""}`}
            >
              <span className="mono-num font-mono text-[11px] text-fg-dim">{e.ts}</span>
              <span className={`size-1.5 rounded-full ${dotCls}`} />
              <span className={`font-mono text-[12px] ${txtCls}`}>{e.text}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* =========================================================================
   NEXT STEPS
   ========================================================================= */

function NextSection() {
  const paths: Array<{ name: string; sub: string; tone: "default" | "next" }> = [
    { name: "Staging deploy", sub: "auto · iad1, lhr1", tone: "next" },
    { name: "Smoke synthetic", sub: "1 endpoint · 30s", tone: "default" },
    { name: "5min soak", sub: "p99 < 80ms gate", tone: "default" },
    { name: "Canary 10%", sub: "iad1 only · 10min", tone: "default" },
    { name: "Full prod", sub: "all 4 regions", tone: "default" },
  ];
  return (
    <section>
      <Eyebrow>If this succeeds</Eyebrow>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-[24px] font-semibold tracking-tight text-fg">About 18 minutes to full prod</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Auto-promote pipeline runs after this build turns green.</p>
        </div>
        <Link to="/v2/workflows" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          Edit pipeline →
        </Link>
      </div>
      <div className="flex items-stretch gap-3 overflow-x-auto pb-2">
        {paths.map((p, i) => (
          <div key={p.name} className="flex shrink-0 items-center gap-3">
            <div
              className={`flex w-[180px] flex-col gap-1.5 rounded-xl border px-4 py-4 ${
                p.tone === "next" ? "border-cyan/40 bg-cyan/[0.04]" : "border-line bg-surface"
              }`}
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                  p.tone === "next" ? "text-cyan" : "text-fg-dim"
                }`}
              >
                Step {i + 1}
              </span>
              <span className="text-[15px] font-medium text-fg">{p.name}</span>
              <span className="font-mono text-[11px] text-fg-muted">{p.sub}</span>
            </div>
            {i < paths.length - 1 && (
              <svg width="24" height="14" viewBox="0 0 22 14" className="shrink-0 text-fg-dim">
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
   DANGER ZONE
   ========================================================================= */

function DangerZone() {
  return (
    <section className="rounded-2xl border border-red/20 bg-red/[0.02] px-8 py-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-red">Danger zone</span>
          <p className="text-[14px] text-fg-muted">
            Cancelling halts the test stage and discards partial artifacts.{" "}
            <Link to="/v2/oncall" className="text-fg-muted underline-offset-2 hover:text-fg hover:underline">
              Who pages if this fails?
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/[0.08]">
            Skip test stage
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[13px] font-semibold text-red hover:bg-red/[0.10]">
            Cancel build
          </button>
        </div>
      </div>
    </section>
  );
}
