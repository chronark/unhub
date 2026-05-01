import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/profiler")({
  component: ProfilerPage,
});

function ProfilerPage() {
  return (
    <>
      <Header />
      <Toolbar />
      <FlameGraph />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <TopFunctions />
        <RegressionsPanel />
      </div>
      <Metadata />
      <ProfileTimeline />
    </>
  );
}

function Header() {
  return (
    <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Profiler</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span>Always-on CPU/memory profiling · sample-rate 100Hz · </span>
          <strong className="font-mono text-fg">auth-api</strong>
          <span>selected</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ pprof</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↗ Share</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">Capture now</button>
      </div>
    </section>
  );
}

function Toolbar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
      <button className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[12px] hover:bg-surface">
        <span className="size-1.5 rounded-full bg-blue" />
        <span className="font-mono text-fg">auth-api</span>
        <span className="font-mono text-[10px] text-fg-dim">v1.42.3</span>
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
      </button>
      <span className="hidden h-5 w-px bg-line lg:block" />
      <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
        {(["CPU", "Memory (alloc)", "Goroutines", "Lock contention", "Off-CPU"] as const).map((t, i) => (
          <button
            key={t}
            className={`px-2.5 py-1.5 text-[11px] ${i === 0 ? "bg-fg text-canvas font-medium" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <span className="hidden h-5 w-px bg-line lg:block" />
      <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
        {["5m", "15m", "1h", "6h", "24h"].map((r) => (
          <button key={r} className={`px-2 py-1.5 font-mono text-[11px] ${r === "5m" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}>{r}</button>
        ))}
      </div>
      <label className="ml-auto inline-flex items-center gap-2 rounded-md border border-cyan/40 bg-cyan/[0.05] px-2.5 py-1.5 text-[11px] text-cyan">
        <input type="checkbox" defaultChecked className="size-3 rounded border-cyan/40" />
        compare to baseline (last week)
      </label>
    </div>
  );
}

type Frame = { name: string; loc: string; pct: number; offset: number; level: number; color: string; hot?: boolean };

const FRAMES_BY_LEVEL: Frame[][] = [
  // L0 — root
  [{ name: "main", loc: "cmd/server/main.go:18", pct: 100, offset: 0, level: 0, color: "var(--color-fg-muted)" }],
  // L1
  [
    { name: "http.Server.serve", loc: "net/http/server.go:3142", pct: 92, offset: 0, level: 1, color: "var(--color-blue)" },
    { name: "metrics.tick", loc: "internal/metrics.go:42", pct: 8, offset: 92, level: 1, color: "var(--color-fg-dim)" },
  ],
  // L2
  [
    { name: "router.serveHTTP", loc: "internal/router/router.go:218", pct: 88, offset: 0, level: 2, color: "var(--color-blue)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:62", pct: 4, offset: 88, level: 2, color: "var(--color-fg-dim)" },
    { name: "metrics.publish", loc: "internal/metrics.go:120", pct: 8, offset: 92, level: 2, color: "var(--color-fg-dim)" },
  ],
  // L3
  [
    { name: "auth.handler", loc: "internal/auth/handler.go:92", pct: 78, offset: 0, level: 3, color: "var(--color-cyan)" },
    { name: "ratelimit.handler", loc: "internal/ratelimit/handler.go:48", pct: 10, offset: 78, level: 3, color: "var(--color-amber)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:88", pct: 4, offset: 88, level: 3, color: "var(--color-fg-dim)" },
    { name: "metrics.publish", loc: "internal/metrics.go:142", pct: 8, offset: 92, level: 3, color: "var(--color-fg-dim)" },
  ],
  // L4
  [
    { name: "key.lookup", loc: "internal/keys/lookup.go:144", pct: 56, offset: 0, level: 4, color: "var(--color-cyan)" },
    { name: "jwt.verify", loc: "internal/auth/jwt.go:84", pct: 14, offset: 56, level: 4, color: "var(--color-blue)" },
    { name: "policy.evaluate", loc: "internal/policy/eval.go:212", pct: 8, offset: 70, level: 4, color: "var(--color-blue)" },
    { name: "redis.do", loc: "internal/cache/redis.go:48", pct: 10, offset: 78, level: 4, color: "var(--color-purple)" },
    { name: "audit.flush", loc: "internal/audit/flush.go:88", pct: 4, offset: 88, level: 4, color: "var(--color-fg-dim)" },
  ],
  // L5
  [
    { name: "connection_pool.acquire", loc: "internal/db/pool.go:84", pct: 38, offset: 0, level: 5, color: "var(--color-red)", hot: true },
    { name: "db.exec", loc: "internal/db/exec.go:212", pct: 18, offset: 38, level: 5, color: "var(--color-cyan)" },
    { name: "rsa.verify", loc: "crypto/rsa/pkcs1v15.go:282", pct: 14, offset: 56, level: 5, color: "var(--color-blue)" },
    { name: "regex.match", loc: "internal/policy/regex.go:42", pct: 8, offset: 70, level: 5, color: "var(--color-blue)" },
    { name: "redis.do", loc: "internal/cache/redis.go:62", pct: 10, offset: 78, level: 5, color: "var(--color-purple)" },
  ],
  // L6
  [
    { name: "sync.Mutex.Lock", loc: "sync/mutex.go:80", pct: 24, offset: 0, level: 6, color: "var(--color-red)" },
    { name: "net.Dial", loc: "net/dial.go:212", pct: 14, offset: 24, level: 6, color: "var(--color-amber)" },
    { name: "pq.parseRow", loc: "vendor/lib/pq/conn.go:418", pct: 16, offset: 38, level: 6, color: "var(--color-cyan)" },
    { name: "bigInt.expMod", loc: "math/big/int.go:1102", pct: 12, offset: 56, level: 6, color: "var(--color-blue)" },
  ],
  // L7
  [
    { name: "runtime.gopark", loc: "runtime/proc.go:412", pct: 12, offset: 0, level: 7, color: "var(--color-fg-muted)" },
    { name: "runtime.semacquire", loc: "runtime/sema.go:84", pct: 12, offset: 12, level: 7, color: "var(--color-fg-muted)" },
    { name: "syscall.connect", loc: "syscall/zsyscall_linux.go:1247", pct: 14, offset: 24, level: 7, color: "var(--color-amber)" },
    { name: "io.ReadFull", loc: "io/io.go:347", pct: 8, offset: 38, level: 7, color: "var(--color-fg-muted)" },
  ],
];

function FlameGraph() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
        <h3 className="text-[13px] font-semibold tracking-tight text-fg">CPU flame graph</h3>
        <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">100% · 28,412 samples</span>
        <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[10px] text-red">38% in connection_pool.acquire</span>
        <div className="ml-auto flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-red" /> recently changed</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-cyan" /> db</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-blue" /> auth</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-purple" /> cache</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-sm bg-amber" /> ratelimit</span>
        </div>
      </div>

      {/* percentage axis */}
      <div className="flex border-b border-line bg-surface-2 px-3 py-1 font-mono text-[9px] text-fg-dim">
        {[0, 20, 40, 60, 80, 100].map((p, i) => (
          <span key={p} className={`flex-1 ${i === 5 ? "text-right" : ""}`}>{p}%</span>
        ))}
      </div>

      <div className="relative space-y-[3px] px-3 py-3">
        {FRAMES_BY_LEVEL.map((row, l) => (
          <div key={l} className="relative h-[24px]">
            {row.map((f, i) => (
              <div
                key={`${l}-${i}`}
                className={`absolute inset-y-0 flex items-center overflow-hidden rounded-[2px] px-1.5 font-mono text-[10px] ${f.hot ? "ring-2 ring-red [box-shadow:0_0_12px_rgba(248,113,113,0.4)]" : ""}`}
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
                {f.pct >= 14 && <span className="ml-1 truncate opacity-80">{f.loc.split("/").pop()}</span>}
                {f.pct >= 22 && <span className="ml-auto pl-2 opacity-80">{f.pct}%</span>}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 font-mono text-[10px] text-fg-muted">
        <span>self time · <strong className="text-fg">2,484 ms</strong> · cum time · <strong className="text-fg">8,412 ms</strong></span>
        <span className="text-fg-dim">click frame to focus · scroll to zoom · ⌘+ / ⌘−</span>
      </div>
    </section>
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

function TopFunctions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
        <h3 className="text-[13px] font-semibold tracking-tight text-fg">Top functions</h3>
        <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">by self time</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">10 of 412</span>
      </div>
      <div className="grid grid-cols-[1fr_70px_70px_80px] gap-3 border-b border-line px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>function · file:line</span>
        <span className="text-right">self</span>
        <span className="text-right">total</span>
        <span className="text-right">samples</span>
      </div>
      {TOP_FUNCTIONS.map(([fn, loc, self, total, samp, red], i) => (
        <div key={i} className={`grid grid-cols-[1fr_70px_70px_80px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2 ${red ? "bg-red/[0.04]" : ""}`}>
          <div className="min-w-0">
            <div className={`truncate ${red ? "text-red" : "text-fg"}`}>{fn}</div>
            <div className="truncate font-mono text-[10px] text-fg-dim">{loc}</div>
          </div>
          <span className={`mono-num text-right ${red ? "text-red" : "text-fg"}`}>{self}</span>
          <span className="mono-num text-right text-fg-muted">{total}</span>
          <span className="mono-num text-right text-fg-dim">{samp}</span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        Pinned hot path: <strong className="font-mono text-fg">connection_pool.acquire</strong> consuming 38% self · investigate pool size (current: 8 conn/pod)
      </div>
    </div>
  );
}

function RegressionsPanel() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="border-b border-line bg-surface-2 px-4 py-2.5">
        <h4 className="text-[13px] font-semibold tracking-tight text-fg">Regressions</h4>
        <div className="mt-0.5 font-mono text-[10px] text-fg-muted">vs last week · same percentile</div>
      </div>
      {([
        ["connection_pool.acquire", "internal/db/pool.go", "+18 pp", "20% → 38%", "M0,16 L10,15 L20,14 L30,12 L40,10 L50,8 L60,6 L70,5 L80,3", true],
        ["pq.parseRow", "vendor/lib/pq/conn.go", "+6 pp", "10% → 16%", "M0,14 L10,13 L20,12 L30,11 L40,10 L50,8 L60,7 L70,6 L80,5"],
        ["regex.match", "internal/policy/regex.go", "+3 pp", "5% → 8%", "M0,12 L10,11 L20,11 L30,10 L40,9 L50,8 L60,8 L70,7 L80,6"],
      ] as Array<[string, string, string, string, string, boolean?]>).map(([fn, file, delta, range, spark, red]) => (
        <div key={fn} className="border-t border-line px-4 py-3">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className={`truncate font-mono text-[12px] ${red ? "text-red" : "text-amber"}`}>{fn}</span>
            <span className={`mono-num shrink-0 rounded border px-1.5 py-px text-[10px] ${red ? "border-red/30 bg-red/[0.05] text-red" : "border-amber/30 bg-amber/[0.05] text-amber"}`}>{delta}</span>
          </div>
          <div className="font-mono text-[10px] text-fg-muted">{file}</div>
          <div className="mt-2 flex items-center gap-2">
            <svg className="h-5 flex-1" viewBox="0 0 80 18" preserveAspectRatio="none">
              <path d={spark} fill="none" stroke={red ? "var(--color-red)" : "var(--color-amber)"} strokeWidth="1.4" />
            </svg>
            <span className="mono-num shrink-0 font-mono text-[10px] text-fg-muted">{range}</span>
          </div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[10px]">
            <a href="#" className="text-fg-muted hover:text-fg">View commit</a>
            <span className="text-fg-dim">·</span>
            <a href="#" className="text-fg-muted hover:text-fg">Diff profile</a>
            <span className="text-fg-dim">·</span>
            <a href="#" className="text-fg-muted hover:text-fg">Open PR</a>
          </div>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        Last baseline captured <strong className="font-mono text-fg">v1.42.2</strong> · 1 week ago
      </div>
    </aside>
  );
}

function Metadata() {
  return (
    <section className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3 lg:grid-cols-6">
      {[
        ["Service", "auth-api"],
        ["Version", "v1.42.3"],
        ["Pod", "auth-api-iad1-7d4f"],
        ["Region", "us-east-1"],
        ["Captured over", "last 5 min"],
        ["Sample rate", "100 Hz"],
      ].map(([k, v]) => (
        <div key={k} className="flex flex-col gap-1 bg-surface px-4 py-3">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</span>
          <span className="font-mono text-[12px] font-semibold text-fg">{v}</span>
        </div>
      ))}
    </section>
  );
}

function ProfileTimeline() {
  // hot moments
  const hots = [
    { x: 18, label: "spike · pool.acquire", color: "var(--color-red)" },
    { x: 42, label: "deploy v1.42.3", color: "var(--color-cyan)" },
    { x: 64, label: "spike · pool.acquire", color: "var(--color-red)" },
    { x: 86, label: "RC build", color: "var(--color-blue)" },
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2.5 flex items-baseline justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight text-fg">Profile timeline</h3>
          <div className="mt-0.5 font-mono text-[10px] text-fg-muted">CPU usage over 24h · auth-api · all regions · click hot moment to focus</div>
        </div>
        <div className="font-mono text-[11px] text-fg-muted">avg <strong className="text-fg">42%</strong> · peak <strong className="text-amber">88%</strong></div>
      </div>
      <svg className="h-[120px] w-full" viewBox="0 0 1000 120" preserveAspectRatio="none">
        {[20, 50, 80].map((y) => <line key={y} x1="40" y1={y} x2="1000" y2={y} stroke="var(--color-line)" />)}
        <text x="32" y="24" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">100</text>
        <text x="32" y="54" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">50</text>
        <text x="32" y="84" textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">0%</text>

        {/* CPU usage line */}
        <path
          d="M40,68 L80,66 L120,62 L160,64 L200,38 L240,52 L280,58 L320,60 L360,56 L400,50 L440,40 L480,32 L520,46 L560,52 L600,28 L640,16 L680,30 L720,42 L760,48 L800,52 L840,58 L880,42 L920,38 L960,46 L1000,52 L1000,90 L40,90 Z"
          fill="rgba(250,250,250,0.06)"
        />
        <path
          d="M40,68 L80,66 L120,62 L160,64 L200,38 L240,52 L280,58 L320,60 L360,56 L400,50 L440,40 L480,32 L520,46 L560,52 L600,28 L640,16 L680,30 L720,42 L760,48 L800,52 L840,58 L880,42 L920,38 L960,46 L1000,52"
          fill="none" stroke="var(--color-fg)" strokeWidth="1.4"
        />
        {/* hot moment markers */}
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
        {/* x axis labels */}
        {["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"].map((l, i) => (
          <text key={l} x={40 + (i * 960) / 6} y="108" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">{l}</text>
        ))}
      </svg>
      <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-line pt-2.5 text-[11px] text-fg-muted">
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" /> hot moment</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" /> deploy</span>
        <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-blue" /> build</span>
        <Link to="/app/deploy" className="ml-auto font-mono text-[11px] text-fg-muted hover:text-fg">Open deploy v1.42.3 →</Link>
      </div>
    </section>
  );
}
