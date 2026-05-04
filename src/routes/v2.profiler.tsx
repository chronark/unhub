import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/profiler")({
  component: ProfilerPage,
});

function ProfilerPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <Hero />
      <FlameSection />
      <TimelineSection />
      <FunctionsSection />
      <RegressionsSection />
      <MetadataSection />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
      <div className="max-w-2xl">
        <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-green" />
          </span>
          <span>Live profiling</span>
        </div>
        <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight text-fg">Profiler</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Always-on CPU and memory sampling for <span className="font-mono text-fg">auth-api</span>, captured at 100 Hz across the last 5 minutes.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Export pprof</button>
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Share</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Capture now</button>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <div className="mb-5 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Primary insight</div>
      <div className="rounded-2xl border border-red/30 bg-red/[0.04] p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-red/40 bg-red/[0.08] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-red">
              <span className="size-1.5 rounded-full bg-red" />
              Hot path
            </div>
            <div className="mono-num text-[64px] font-semibold leading-none tracking-tight text-red">38%</div>
            <h2 className="mt-3 text-[20px] font-semibold tracking-tight text-fg">
              <span className="font-mono">connection_pool.acquire</span> dominates self time
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fg-muted">
              Up from 20% one week ago. Pool is configured at 8 connections per pod &mdash; investigate raising the limit before next deploy.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
              <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">internal/db/pool.go:84</a>
              <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">View commit</a>
              <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-fg-muted hover:bg-surface-2 hover:text-fg">Diff vs baseline</a>
            </div>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-1">
            <Stat label="Self time" value="2,484 ms" tone="fg" />
            <Stat label="Cumulative time" value="8,412 ms" tone="muted" />
            <Stat label="Samples captured" value="28,412" tone="muted" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "fg" | "muted" }) {
  return (
    <div className="flex items-baseline justify-between gap-4 bg-surface px-5 py-4">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`mono-num text-[18px] font-semibold ${tone === "fg" ? "text-fg" : "text-fg-muted"}`}>{value}</span>
    </div>
  );
}

type Frame = { name: string; loc: string; pct: number; offset: number; level: number; color: string; hot?: boolean };

const FRAMES_BY_LEVEL: Frame[][] = [
  [{ name: "main", loc: "cmd/server/main.go:18", pct: 100, offset: 0, level: 0, color: "var(--color-fg-muted)" }],
  [
    { name: "http.Server.serve", loc: "net/http/server.go:3142", pct: 92, offset: 0, level: 1, color: "var(--color-blue)" },
    { name: "metrics.tick", loc: "internal/metrics.go:42", pct: 8, offset: 92, level: 1, color: "var(--color-fg-dim)" },
  ],
  [
    { name: "router.serveHTTP", loc: "internal/router/router.go:218", pct: 88, offset: 0, level: 2, color: "var(--color-blue)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:62", pct: 4, offset: 88, level: 2, color: "var(--color-fg-dim)" },
    { name: "metrics.publish", loc: "internal/metrics.go:120", pct: 8, offset: 92, level: 2, color: "var(--color-fg-dim)" },
  ],
  [
    { name: "auth.handler", loc: "internal/auth/handler.go:92", pct: 78, offset: 0, level: 3, color: "var(--color-cyan)" },
    { name: "ratelimit.handler", loc: "internal/ratelimit/handler.go:48", pct: 10, offset: 78, level: 3, color: "var(--color-amber)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:88", pct: 4, offset: 88, level: 3, color: "var(--color-fg-dim)" },
    { name: "metrics.publish", loc: "internal/metrics.go:142", pct: 8, offset: 92, level: 3, color: "var(--color-fg-dim)" },
  ],
  [
    { name: "key.lookup", loc: "internal/keys/lookup.go:144", pct: 56, offset: 0, level: 4, color: "var(--color-cyan)" },
    { name: "jwt.verify", loc: "internal/auth/jwt.go:84", pct: 14, offset: 56, level: 4, color: "var(--color-blue)" },
    { name: "policy.evaluate", loc: "internal/policy/eval.go:212", pct: 8, offset: 70, level: 4, color: "var(--color-blue)" },
    { name: "redis.do", loc: "internal/cache/redis.go:48", pct: 10, offset: 78, level: 4, color: "var(--color-purple)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:88", pct: 4, offset: 88, level: 4, color: "var(--color-fg-dim)" },
  ],
  [
    { name: "connection_pool.acquire", loc: "internal/db/pool.go:84", pct: 38, offset: 0, level: 5, color: "var(--color-red)", hot: true },
    { name: "db.exec", loc: "internal/db/exec.go:212", pct: 18, offset: 38, level: 5, color: "var(--color-cyan)" },
    { name: "rsa.verify", loc: "crypto/rsa/pkcs1v15.go:282", pct: 14, offset: 56, level: 5, color: "var(--color-blue)" },
    { name: "regex.match", loc: "internal/policy/regex.go:42", pct: 8, offset: 70, level: 5, color: "var(--color-blue)" },
    { name: "redis.do", loc: "internal/cache/redis.go:62", pct: 10, offset: 78, level: 5, color: "var(--color-purple)" },
  ],
  [
    { name: "sync.Mutex.Lock", loc: "sync/mutex.go:80", pct: 24, offset: 0, level: 6, color: "var(--color-red)" },
    { name: "net.Dial", loc: "net/dial.go:212", pct: 14, offset: 24, level: 6, color: "var(--color-amber)" },
    { name: "pq.parseRow", loc: "vendor/lib/pq/conn.go:418", pct: 16, offset: 38, level: 6, color: "var(--color-cyan)" },
    { name: "bigInt.expMod", loc: "math/big/int.go:1102", pct: 12, offset: 56, level: 6, color: "var(--color-blue)" },
  ],
  [
    { name: "runtime.gopark", loc: "runtime/proc.go:412", pct: 12, offset: 0, level: 7, color: "var(--color-fg-muted)" },
    { name: "runtime.semacquire", loc: "runtime/sema.go:84", pct: 12, offset: 12, level: 7, color: "var(--color-fg-muted)" },
    { name: "syscall.connect", loc: "syscall/zsyscall_linux.go:1247", pct: 14, offset: 24, level: 7, color: "var(--color-amber)" },
    { name: "io.ReadFull", loc: "io/io.go:347", pct: 8, offset: 38, level: 7, color: "var(--color-fg-muted)" },
  ],
];

function SectionEyebrow({ label, hint }: { label: string; hint?: string }) {
  return (
    <div className="mb-5 flex items-baseline justify-between gap-3">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      {hint && <div className="font-mono text-[11px] text-fg-dim">{hint}</div>}
    </div>
  );
}

function FlameSection() {
  return (
    <section>
      <SectionEyebrow label="Flame graph" hint="CPU · last 5 min" />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-[22px] font-semibold tracking-tight text-fg">Where the time goes</h3>
          <p className="mt-1.5 text-[14px] text-fg-muted">Stacks rendered top-down. Click a frame to focus, scroll to zoom.</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] text-fg-muted">
          <Legend color="bg-red" label="recently changed" />
          <Legend color="bg-cyan" label="db" />
          <Legend color="bg-blue" label="auth" />
          <Legend color="bg-purple" label="cache" />
          <Legend color="bg-amber" label="ratelimit" />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex border-b border-line px-4 py-2 font-mono text-[10px] text-fg-dim">
          {[0, 20, 40, 60, 80, 100].map((p, i) => (
            <span key={p} className={`flex-1 ${i === 5 ? "text-right" : ""}`}>{p}%</span>
          ))}
        </div>

        <div className="relative space-y-1 px-4 py-5">
          {FRAMES_BY_LEVEL.map((row, l) => (
            <div key={l} className="relative h-[26px]">
              {row.map((f, i) => (
                <div
                  key={`${l}-${i}`}
                  className={`absolute inset-y-0 flex items-center overflow-hidden rounded-[3px] px-2 font-mono text-[10px] ${f.hot ? "ring-2 ring-red [box-shadow:0_0_12px_rgba(248,113,113,0.4)]" : ""}`}
                  style={{
                    left: `${f.offset}%`,
                    width: `calc(${f.pct}% - 1px)`,
                    background: f.color,
                    opacity: f.hot ? 1 : 0.85,
                    color: f.color === "var(--color-fg-dim)" || f.color === "var(--color-fg-muted)" ? "var(--color-fg)" : "var(--color-canvas)",
                  }}
                  title={`${f.name} · ${f.loc} · ${f.pct}%`}
                >
                  <span className="truncate font-semibold">{f.name}</span>
                  {f.pct >= 14 && <span className="ml-1.5 truncate opacity-80">{f.loc.split("/").pop()}</span>}
                  {f.pct >= 22 && <span className="ml-auto pl-2 opacity-80">{f.pct}%</span>}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`size-2 rounded-sm ${color}`} />
      {label}
    </span>
  );
}

const TOP_FUNCTIONS: Array<[string, string, string, string, string, boolean?]> = [
  ["connection_pool.acquire", "internal/db/pool.go:84", "38%", "44%", "10,824", true],
  ["sync.Mutex.Lock", "sync/mutex.go:80", "24%", "31%", "6,834"],
  ["pq.parseRow", "vendor/lib/pq/conn.go:418", "16%", "22%", "4,521"],
  ["rsa.verify", "crypto/rsa/pkcs1v15.go:282", "14%", "18%", "3,981"],
  ["net.Dial", "net/dial.go:212", "12%", "14%", "3,412"],
  ["bigInt.expMod", "math/big/int.go:1102", "12%", "14%", "3,201"],
  ["runtime.semacquire", "runtime/sema.go:84", "11%", "11%", "3,128"],
  ["redis.do", "internal/cache/redis.go:48", "10%", "12%", "2,847"],
  ["regex.match", "internal/policy/regex.go:42", "8%", "9%", "2,284"],
  ["audit.flush", "internal/audit/flush.go:62", "4%", "5%", "1,142"],
];

function FunctionsSection() {
  return (
    <section>
      <SectionEyebrow label="Top functions" hint="10 of 412 · ranked by self time" />
      <div className="mb-6 max-w-xl">
        <h3 className="text-[22px] font-semibold tracking-tight text-fg">Heaviest call sites</h3>
        <p className="mt-1.5 text-[14px] text-fg-muted">Self time is exclusive. Total includes downstream calls.</p>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_80px_80px] gap-6 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Function</span>
          <span className="text-right">Self</span>
          <span className="text-right">Total</span>
        </div>
        {TOP_FUNCTIONS.map(([fn, loc, self, total, samp, red], i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_80px_80px] items-center gap-6 px-6 py-4 hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""} ${red ? "bg-red/[0.03]" : ""}`}
          >
            <div className="min-w-0">
              <div className={`truncate font-mono text-[14px] ${red ? "text-red" : "text-fg"}`}>{fn}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">
                {loc} <span className="text-fg-dim/70">·</span> {samp} samples
              </div>
            </div>
            <span className={`mono-num text-right text-[15px] font-semibold ${red ? "text-red" : "text-fg"}`}>{self}</span>
            <span className="mono-num text-right text-[14px] text-fg-muted">{total}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const REGRESSIONS: Array<[string, string, string, string, string, boolean?]> = [
  ["connection_pool.acquire", "internal/db/pool.go", "+18 pp", "20% → 38%", "M0,16 L10,15 L20,14 L30,12 L40,10 L50,8 L60,6 L70,5 L80,3", true],
  ["pq.parseRow", "vendor/lib/pq/conn.go", "+6 pp", "10% → 16%", "M0,14 L10,13 L20,12 L30,11 L40,10 L50,8 L60,7 L70,6 L80,5"],
  ["regex.match", "internal/policy/regex.go", "+3 pp", "5% → 8%", "M0,12 L10,11 L20,11 L30,10 L40,9 L50,8 L60,8 L70,7 L80,6"],
];

function RegressionsSection() {
  return (
    <section>
      <SectionEyebrow label="Regressions" hint="vs baseline v1.42.2 · 1 week ago" />
      <div className="mb-6 max-w-xl">
        <h3 className="text-[22px] font-semibold tracking-tight text-fg">Slower than last week</h3>
        <p className="mt-1.5 text-[14px] text-fg-muted">Same percentile, same workload mix.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {REGRESSIONS.map(([fn, file, delta, range, spark, red]) => (
          <div key={fn} className="rounded-xl border border-line bg-surface p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className={`truncate font-mono text-[13px] ${red ? "text-red" : "text-amber"}`}>{fn}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{file}</div>
              </div>
              <span className={`mono-num shrink-0 rounded-md border px-2 py-0.5 text-[11px] ${red ? "border-red/30 bg-red/[0.06] text-red" : "border-amber/30 bg-amber/[0.06] text-amber"}`}>{delta}</span>
            </div>

            <svg className="mt-4 h-8 w-full" viewBox="0 0 80 18" preserveAspectRatio="none">
              <path d={spark} fill="none" stroke={red ? "var(--color-red)" : "var(--color-amber)"} strokeWidth="1.4" />
            </svg>
            <div className="mt-2 mono-num font-mono text-[11px] text-fg-muted">{range}</div>

            <div className="mt-4 flex items-center gap-3 border-t border-line pt-3 font-mono text-[11px]">
              <a href="#" className="text-fg-muted hover:text-fg">Commit</a>
              <a href="#" className="text-fg-muted hover:text-fg">Diff</a>
              <a href="#" className="text-fg-muted hover:text-fg">PR</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function TimelineSection() {
  const hots = [
    { x: 18, label: "spike · pool.acquire", color: "var(--color-red)" },
    { x: 42, label: "deploy v1.42.3", color: "var(--color-cyan)" },
    { x: 64, label: "spike · pool.acquire", color: "var(--color-red)" },
    { x: 86, label: "RC build", color: "var(--color-blue)" },
  ];
  return (
    <section>
      <SectionEyebrow label="Timeline" hint="last 24h · all regions" />
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="text-[22px] font-semibold tracking-tight text-fg">CPU usage over the day</h3>
          <p className="mt-1.5 text-[14px] text-fg-muted">Two pool-acquire spikes line up with the v1.42.3 rollout.</p>
        </div>
        <div className="flex items-baseline gap-6 font-mono text-[12px] text-fg-muted">
          <span>avg <strong className="mono-num text-[16px] font-semibold text-fg">42%</strong></span>
          <span>peak <strong className="mono-num text-[16px] font-semibold text-amber">88%</strong></span>
        </div>
      </div>

      <div className="rounded-xl border border-line bg-surface p-5">
        <svg className="h-[180px] w-full" viewBox="0 0 1000 120" preserveAspectRatio="none">
          {[20, 50, 80].map((y) => <line key={y} x1="40" y1={y} x2="1000" y2={y} stroke="var(--color-line)" />)}
          <text x="32" y="24" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">100</text>
          <text x="32" y="54" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">50</text>
          <text x="32" y="84" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">0%</text>

          <path
            d="M40,68 L80,66 L120,62 L160,64 L200,38 L240,52 L280,58 L320,60 L360,56 L400,50 L440,40 L480,32 L520,46 L560,52 L600,28 L640,16 L680,30 L720,42 L760,48 L800,52 L840,58 L880,42 L920,38 L960,46 L1000,52 L1000,90 L40,90 Z"
            fill="rgba(250,250,250,0.06)"
          />
          <path
            d="M40,68 L80,66 L120,62 L160,64 L200,38 L240,52 L280,58 L320,60 L360,56 L400,50 L440,40 L480,32 L520,46 L560,52 L600,28 L640,16 L680,30 L720,42 L760,48 L800,52 L840,58 L880,42 L920,38 L960,46 L1000,52"
            fill="none" stroke="var(--color-fg)" strokeWidth="1.4"
          />
          {hots.map((h) => {
            const cx = (h.x / 100) * 960 + 40;
            return (
              <g key={h.x}>
                <line x1={cx} y1="20" x2={cx} y2="90" stroke={h.color} strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
                <circle cx={cx} cy={20} r="3" fill={h.color} />
                <text x={cx + 5} y="14" className="font-mono" fontSize="9" fill={h.color}>{h.label}</text>
              </g>
            );
          })}
          {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map((l, i) => (
            <text key={l} x={40 + (i * 960) / 6} y="108" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">{l}</text>
          ))}
        </svg>
        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-4 font-mono text-[11px] text-fg-muted">
          <Legend color="bg-red" label="hot moment" />
          <Legend color="bg-cyan" label="deploy" />
          <Legend color="bg-blue" label="build" />
          <Link to="/v2/deploy" className="ml-auto text-fg-muted hover:text-fg">Open deploy v1.42.3 →</Link>
        </div>
      </div>
    </section>
  );
}

function MetadataSection() {
  const items: Array<[string, string]> = [
    ["Service", "auth-api"],
    ["Version", "v1.42.3"],
    ["Pod", "auth-api-iad1-7d4f"],
    ["Region", "us-east-1"],
    ["Captured over", "last 5 min"],
    ["Sample rate", "100 Hz"],
  ];
  return (
    <section>
      <SectionEyebrow label="Capture context" />
      <div className="grid gap-y-6 gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([k, v]) => (
          <div key={k} className="flex flex-col gap-1.5 border-t border-line pt-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{k}</span>
            <span className="font-mono text-[15px] text-fg">{v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
