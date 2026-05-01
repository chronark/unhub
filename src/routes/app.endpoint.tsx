import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/endpoint")({
  component: RouteDetail,
});

function RouteDetail() {
  return (
    <>
      <Header />
      <KpiStrip />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex min-w-0 flex-col gap-4">
          <Throughput />
          <Latency />
          <StatusBreakdown />
        </div>
        <aside className="flex flex-col gap-4">
          <TopConsumers />
          <RegionDistribution />
          <CacheCard />
          <ErrorsRecent />
        </aside>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Schema />
        <div className="flex flex-col gap-4">
          <FirewallMatches />
          <LinkedDeploys />
        </div>
      </div>
      <Anomalies />
      <CompareBar />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2.5 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/app/api">APIs</Link>
        <span className="text-fg-dim">/</span>
        <span>production-api</span>
        <span className="text-fg-dim">/</span>
        <span>Routes</span>
        <span className="text-fg-dim">/</span>
        <span className="font-mono text-fg">POST /v1/keys.verify</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-md bg-green/15 border border-green/30 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-green">POST</span>
            <h1 className="truncate font-mono text-[26px] font-semibold leading-[1.1] tracking-tighter text-fg">/v1/keys.verify</h1>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-green ring-3 ring-green/15 [box-shadow:0_0_8px_rgba(52,211,153,0.5)]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-green">live</span>
            <span className="text-fg-dim">·</span>
            <span><strong className="font-mono font-medium text-fg">3,201</strong> req/s tail</span>
            <span className="text-fg-dim">·</span>
            <span>handled by <Link to="/app/deploy" className="font-mono text-fg hover:underline">auth-api · v1.42.3</Link></span>
            <span className="text-fg-dim">·</span>
            <span>across <strong className="font-mono font-medium text-fg">4</strong> regions</span>
            <span className="text-fg-dim">·</span>
            <span>OpenAPI <a href="#" className="font-mono text-fg hover:underline">v0.18</a></span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/app/playground" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View in playground →</Link>
          <Link to="/app/logs" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Open logs →</Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Export OpenAPI</button>
        </div>
      </div>
    </section>
  );
}

function KpiStrip() {
  const items = [
    { lbl: "Throughput", v: "3,201", unit: " req/s", delta: "↑ 8.4% vs prev 30d", up: true, spark: "M0,22 L8,20 L16,18 L24,21 L32,16 L40,18 L48,14 L56,12 L64,10 L72,8 L80,6" },
    { lbl: "p50 latency", v: "8", unit: "ms", delta: "↓ 1ms vs v1.42.2", up: true, spark: "M0,12 L10,11 L20,12 L30,11 L40,12 L50,11 L60,12 L70,11 L80,11" },
    { lbl: "p95 latency", v: "32", unit: "ms", delta: "stable", spark: "M0,12 L10,12 L20,11 L30,13 L40,12 L50,13 L60,12 L70,13 L80,12" },
    { lbl: "p99 latency", v: "71", unit: "ms", delta: "spike day 22 · 142ms", color: "amber" as const, spark: "M0,16 L10,15 L20,14 L30,15 L40,14 L50,4 L60,12 L70,14 L80,13" },
    { lbl: "Error rate", v: "0.02", unit: "%", delta: "642 of 2.7M last 24h", spark: "M0,18 L10,17 L20,18 L30,16 L40,17 L50,18 L60,17 L70,18 L80,17" },
    { lbl: "Cache hit", v: "87.4", unit: "%", delta: "↑ 2.1pp · 412ms saved p99", up: true, spark: "M0,18 L10,16 L20,14 L30,12 L40,11 L50,9 L60,8 L70,7 L80,6" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {items.map((k) => (
        <div key={k.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${k.color === "amber" ? "text-amber" : ""}`}>
            {k.v}
            {k.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${k.up ? "text-green" : k.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{k.delta}</span>
          <svg className="absolute bottom-2.5 right-3 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path d={k.spark} fill="none" stroke={k.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function CardHead({ title, sub, legend, right }: { title: string; sub: string; legend?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
      <div>
        <h3 className="text-[13px] font-semibold">{title}</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
      </div>
      {legend && <div className="flex items-center gap-3 font-mono text-[11px] text-fg-muted">{legend}</div>}
      {right}
    </div>
  );
}

function Swatch({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="inline-block size-2 rounded-sm" style={{ background: color }} />
      {label}
    </span>
  );
}

function Throughput() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Throughput"
        sub="req/s · 30 days · area = total · line = median"
        legend={
          <>
            <Swatch color="rgba(250,250,250,0.18)" label="total" />
            <Swatch color="var(--color-fg)" label="median" />
          </>
        }
        right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">Export</a>}
      />
      <svg className="h-[220px] w-full" viewBox="0 0 800 220" preserveAspectRatio="none">
        {[20, 70, 120, 170].map((y) => <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
        {[[24, "5k"], [74, "3.75k"], [124, "2.5k"], [174, "1.25k"]].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[100, "Apr 1"], [240, "Apr 8"], [380, "Apr 15"], [520, "Apr 22"], [660, "Apr 29"], [780, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="208" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {/* area */}
        <path
          fill="rgba(250,250,250,0.08)"
          d="M40,135 L70,128 L100,124 L130,118 L160,112 L190,108 L220,104 L250,98 L280,94 L310,88 L340,82 L370,78 L400,72 L430,68 L460,62 L490,58 L520,52 L550,46 L580,42 L610,38 L640,32 L670,28 L700,32 L730,38 L760,30 L790,24 L800,22 L800,180 L40,180 Z"
        />
        {/* spike on day 22 region */}
        <line x1="528" y1="20" x2="528" y2="180" stroke="var(--color-amber)" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
        <text x="532" y="32" className="font-mono text-[9px]" fill="var(--color-amber)">day 22 · v2.0.119</text>
        {/* median line */}
        <path
          fill="none"
          stroke="var(--color-fg)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          d="M40,135 L70,128 L100,124 L130,118 L160,112 L190,108 L220,104 L250,98 L280,94 L310,88 L340,82 L370,78 L400,72 L430,68 L460,62 L490,58 L520,52 L550,46 L580,42 L610,38 L640,32 L670,28 L700,32 L730,38 L760,30 L790,24"
        />
      </svg>
      <div className="mt-3.5 grid grid-cols-4 gap-3 border-t border-line pt-3">
        {[
          ["Total · 30d", "8.32 B", "req"],
          ["Peak", "5,142", " rps · Apr 28"],
          ["Avg", "3,201", " rps"],
          ["Growth", "+38%", "", "text-green"],
        ].map(([lbl, val, suffix, cls]) => (
          <div key={lbl} className="flex flex-col gap-0.5">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <span className={`mono-num text-base font-semibold tracking-tight ${cls ?? ""}`}>
              {val}<span className="text-[11px] font-normal text-fg-muted">{suffix}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Latency() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Latency percentiles"
        sub="p50 / p95 / p99 over 30 days · p99 spike on day 22"
        legend={
          <>
            <Swatch color="var(--color-fg-dim)" label="p50" />
            <Swatch color="var(--color-fg-muted)" label="p95" />
            <Swatch color="var(--color-fg)" label="p99" />
          </>
        }
      />
      <svg className="h-[200px] w-full" viewBox="0 0 800 200" preserveAspectRatio="none">
        {[20, 65, 110, 155].map((y) => <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
        {[[24, "200ms"], [69, "150"], [114, "100"], [159, "50"]].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[100, "Apr 1"], [240, "Apr 8"], [380, "Apr 15"], [520, "Apr 22"], [660, "Apr 29"], [780, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="186" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {/* p50 */}
        <path
          fill="none"
          stroke="var(--color-fg-dim)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          d="M40,148 L80,148 L120,147 L160,148 L200,147 L240,148 L280,147 L320,148 L360,148 L400,147 L440,148 L480,147 L520,148 L560,148 L600,147 L640,148 L680,147 L720,148 L760,147 L800,148"
        />
        {/* p95 */}
        <path
          fill="none"
          stroke="var(--color-fg-muted)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          d="M40,128 L80,126 L120,128 L160,124 L200,126 L240,124 L280,128 L320,126 L360,124 L400,126 L440,124 L480,126 L520,124 L560,126 L600,124 L640,126 L680,124 L720,126 L760,124 L800,126"
        />
        {/* p99 with spike on day 22 */}
        <path
          fill="none"
          stroke="var(--color-fg)"
          strokeWidth="1.7"
          strokeLinejoin="round"
          d="M40,108 L80,106 L120,108 L160,104 L200,106 L240,108 L280,104 L320,106 L360,104 L400,108 L440,104 L480,108 L520,28 L560,52 L600,84 L640,98 L680,104 L720,108 L760,104 L800,106"
        />
        {/* spike marker */}
        <circle cx="520" cy="28" r="3" fill="var(--color-amber)" />
        <line x1="520" y1="20" x2="520" y2="172" stroke="var(--color-amber)" strokeWidth="0.6" strokeDasharray="3 3" opacity="0.45" />
        <text x="528" y="22" className="font-mono text-[9px]" fill="var(--color-amber)">142ms · deploy v2.0.119</text>
      </svg>
      <div className="mt-3.5 grid grid-cols-5 gap-2.5 border-t border-line pt-3">
        {[["p50", "8", "ms"], ["p90", "21", "ms"], ["p95", "32", "ms"], ["p99", "71", "ms"], ["target", "150", "ms"]].map(([lbl, val, unit]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className="mono-num text-base font-semibold">{val}<span className="text-[11px] font-normal text-fg-muted">{unit}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatusBreakdown() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Status code breakdown"
        sub="Stacked daily share · 30 days"
        legend={
          <>
            <Swatch color="var(--color-green)" label="200" />
            <Swatch color="var(--color-amber)" label="401" />
            <Swatch color="rgba(251,191,36,0.55)" label="429" />
            <Swatch color="var(--color-red)" label="5xx" />
          </>
        }
      />
      <svg className="h-[200px] w-full" viewBox="0 0 800 200" preserveAspectRatio="none">
        {[20, 65, 110, 155].map((y) => <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
        {[[24, "100%"], [69, "75"], [114, "50"], [159, "25"]].map(([y, label]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {[[100, "Apr 1"], [240, "Apr 8"], [380, "Apr 15"], [520, "Apr 22"], [660, "Apr 29"], [780, "May 1"]].map(([x, label]) => (
          <text key={String(x)} x={x as number} y="186" textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{label}</text>
        ))}
        {/* 200 — base, fills most */}
        <path fill="rgba(52,211,153,0.55)" d="M40,30 L80,30 L120,28 L160,30 L200,29 L240,30 L280,28 L320,30 L360,28 L400,30 L440,28 L480,30 L520,38 L560,32 L600,30 L640,28 L680,30 L720,28 L760,30 L800,28 L800,170 L40,170 Z" />
        {/* 401 stripe */}
        <path fill="rgba(251,191,36,0.55)" d="M40,22 L80,22 L120,20 L160,22 L200,21 L240,22 L280,20 L320,22 L360,20 L400,22 L440,20 L480,22 L520,30 L560,24 L600,22 L640,20 L680,22 L720,20 L760,22 L800,20 L800,30 L760,30 L720,28 L680,30 L640,28 L600,30 L560,32 L520,38 L480,30 L440,28 L400,30 L360,28 L320,30 L280,28 L240,30 L200,29 L160,30 L120,28 L80,30 L40,30 Z" />
        {/* 429 thin */}
        <path fill="rgba(251,191,36,0.3)" d="M40,18 L80,18 L120,17 L160,18 L200,18 L240,18 L280,17 L320,18 L360,17 L400,18 L440,17 L480,18 L520,24 L560,20 L600,18 L640,17 L680,18 L720,17 L760,18 L800,17 L800,20 L760,22 L720,20 L680,22 L640,20 L600,22 L560,24 L520,30 L480,22 L440,20 L400,22 L360,20 L320,22 L280,20 L240,22 L200,21 L160,22 L120,20 L80,22 L40,22 Z" />
        {/* 5xx slim red */}
        <path fill="rgba(248,113,113,0.6)" d="M40,16 L80,16 L120,15 L160,16 L200,15 L240,16 L280,15 L320,16 L360,15 L400,16 L440,15 L480,16 L520,20 L560,17 L600,16 L640,15 L680,16 L720,15 L760,16 L800,15 L800,17 L760,18 L720,17 L680,18 L640,17 L600,18 L560,20 L520,24 L480,18 L440,17 L400,18 L360,17 L320,18 L280,17 L240,18 L200,18 L160,18 L120,17 L80,18 L40,18 Z" />
      </svg>
      <div className="mt-3.5 grid grid-cols-4 gap-2.5 border-t border-line pt-3">
        {[
          ["200", "8.30 B", "99.74%"],
          ["401", "18.4 M", "0.22%"],
          ["429", "2.84 M", "0.034%"],
          ["5xx", "642 k", "0.008%", "text-red"],
        ].map(([lbl, val, share, cls]) => (
          <div key={lbl}>
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{lbl}</span>
            <div className={`mono-num text-base font-semibold ${cls ?? ""}`}>{val}</div>
            <div className="font-mono text-[10px] text-fg-dim">{share}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopConsumers() {
  const rows: Array<[string, string, number, string, string, string, string]> = [
    ["fireworks-ai", "ws_fireworks_xa3", 92, "1.84 M", "9ms", "0.01%", "0.4%"],
    ["cal.com", "ws_calcom_92k", 18, "412 k", "11ms", "0.02%", "0.2%"],
    ["mintlify", "ws_mintlify_pl", 12, "284 k", "10ms", "0.04%", "0.1%"],
    ["midday", "ws_midday_q4n", 8, "184 k", "12ms", "0.02%", "0.0%"],
    ["dub", "ws_dub_sf2", 5, "121 k", "9ms", "0.01%", "0.0%"],
    ["papermark", "ws_papermark_88x", 3, "82 k", "13ms", "0.03%", "0.1%"],
    ["formbricks", "ws_formbricks_72b", 2, "44 k", "11ms", "0.04%", "0.0%"],
    ["resend", "ws_resend_qe1", 1, "28 k", "10ms", "0.02%", "0.0%"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Top consumers · this route" sub="By req/24h · production" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">All →</a>} />
      <div className="grid grid-cols-[1fr_60px_60px_60px_55px] gap-2 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>identity</span>
        <span className="text-right">req/24h</span>
        <span className="text-right">mean</span>
        <span className="text-right">err %</span>
        <span className="text-right">rl %</span>
      </div>
      {rows.map(([name, ws, share, req, mean, err, rl]) => (
        <Link
          key={name}
          to="/app/identity"
          className="grid grid-cols-[1fr_60px_60px_60px_55px] items-center gap-2 border-t border-line py-2 text-xs hover:bg-surface-2"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-medium text-fg">{name}</span>
              <span className="h-1 w-12 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${share}%` }} /></span>
            </div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{ws}</div>
          </div>
          <span className="mono-num text-right text-[11px] text-fg">{req}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{mean}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{err}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{rl}</span>
        </Link>
      ))}
      <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
        <span>fireworks-ai is <span className="text-fg-muted">57.4% of total traffic</span></span>
        <a href="#" className="hover:text-fg">Group by tag →</a>
      </div>
    </div>
  );
}

function RegionDistribution() {
  const regions: Array<[string, string, number, string, boolean?]> = [
    ["us-east-1", "iad", 78, "65ms"],
    ["eu-west-1", "lhr", 48, "82ms"],
    ["ap-south-1", "bom", 22, "98ms"],
    ["sa-east-1", "gru", 12, "210ms", true],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Region distribution" sub="Throughput · p99 by region" right={<a href="#" className="text-[11px] text-fg-muted hover:text-fg">Map</a>} />
      {regions.map(([name, city, load, p99, amber]) => (
        <div key={name} className="grid grid-cols-[120px_1fr_60px] items-center gap-2.5 py-2 text-xs border-t border-line first:border-t-0">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg">
            <span className={`size-1.5 rounded-full ${amber ? "bg-amber [box-shadow:0_0_4px_rgba(251,191,36,0.4)]" : "bg-fg-muted"}`} />
            {name}<span className="text-[10px] text-fg-dim">·{city}</span>
          </span>
          <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className={`block h-full ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${load}%` }} /></span>
          <span className={`mono-num text-right text-[11px] ${amber ? "text-amber" : "text-fg"}`}>{p99}</span>
        </div>
      ))}
      <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-fg-muted leading-relaxed">
        <strong className="font-mono text-amber">gru1</strong> p99 is <strong className="text-amber font-mono">+112ms</strong> vs other regions. Cross-region call to <code className="font-mono text-fg">auth-cache · iad</code> suspected.
      </div>
    </div>
  );
}

function CacheCard() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Cache" sub="Edge cache + hot-key cache · last 24h" right={<Link to="/app/kv" className="text-[11px] text-fg-muted hover:text-fg">KV →</Link>} />
      <div className="mb-3 grid grid-cols-3 gap-2.5">
        {[["hit rate", "87.4%"], ["evictions", "412/h"], ["latency saved", "412 ms"]].map(([k, v]) => (
          <div key={k}>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</div>
            <div className="mono-num text-base font-semibold text-fg">{v}</div>
          </div>
        ))}
      </div>
      <div className="h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-cyan" style={{ width: "87.4%" }} />
      </div>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>2.36M hits</span>
        <span>340k miss</span>
      </div>
      <div className="mt-3.5 border-t border-line pt-3">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">top cache misses · key prefix</div>
        {[
          ["uk_live_2x8N", "12.8 k", "iad"],
          ["uk_live_4mKf", "8.4 k", "lhr"],
          ["uk_live_9wQr", "4.2 k", "bom"],
          ["uk_test_*", "3.1 k", "all"],
        ].map(([prefix, n, reg]) => (
          <div key={prefix} className="grid grid-cols-[1fr_60px_50px] items-center gap-2 border-t border-line py-1.5 text-[11px] first:border-t-0">
            <code className="truncate font-mono text-[11px] text-fg">{prefix}</code>
            <span className="mono-num text-right text-fg-muted">{n}</span>
            <span className="font-mono text-right text-[10px] text-fg-dim">{reg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ErrorsRecent() {
  const events: Array<[string, string, string, string]> = [
    ["10:42:18", "iad", "fireworks-ai", "upstream timeout · auth-primary"],
    ["10:38:04", "bom", "cal.com", "db-disconnect · pool exhaust"],
    ["10:31:22", "iad", "midday", "upstream timeout · auth-primary"],
    ["10:28:11", "gru", "internal", "context deadline exceeded"],
    ["10:22:48", "iad", "mintlify", "redis-conn refused · auth-cache"],
    ["10:18:33", "lhr", "fireworks-ai", "upstream timeout · auth-primary"],
    ["10:14:09", "iad", "papermark", "panic · nil ptr in keyhash"],
    ["10:08:51", "iad", "fireworks-ai", "upstream timeout · auth-primary"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Errors · recent" sub="Last 8 5xx events" right={<Link to="/app/logs" className="text-[11px] text-fg-muted hover:text-fg">Logs →</Link>} />
      {events.map(([ts, reg, ident, reason], i) => (
        <div key={i} className="grid grid-cols-[60px_38px_1fr] items-start gap-2 border-t border-line py-2 text-[11px] first:border-t-0 hover:bg-surface-2">
          <span className="font-mono text-[10px] text-fg-dim mono-num">{ts}</span>
          <span className="rounded border border-line bg-surface-2 px-1 py-px text-center font-mono text-[9px] uppercase tracking-wider text-fg-muted">{reg}</span>
          <div className="min-w-0">
            <div className="truncate text-fg-muted"><span className="text-fg">{ident}</span></div>
            <div className="truncate font-mono text-[10px] text-red/85">{reason}</div>
          </div>
        </div>
      ))}
      <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-dim">
        <span>top reason · <span className="text-fg-muted">upstream timeout · 312/642</span></span>
        <a href="#" className="hover:text-fg">Group →</a>
      </div>
    </div>
  );
}

function Schema() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead
        title="Schema"
        sub="Derived from OpenAPI · production-api v0.18"
        right={
          <div className="flex gap-1.5">
            {["Request", "Response", "Errors"].map((t, i) => (
              <button
                key={t}
                className={`rounded-md border px-2.5 py-1 text-[11px] ${i === 0 ? "border-line-strong bg-surface-2 text-fg" : "border-line bg-surface text-fg-muted hover:text-fg"}`}
              >
                {t}
              </button>
            ))}
          </div>
        }
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">request body · application/json</span>
            <a href="#" className="font-mono text-[10px] text-fg-dim hover:text-fg">copy</a>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-3.5 font-mono text-[11.5px] leading-[1.7] text-fg-muted">
{`{
  `}<span className="text-cyan">"key"</span>{`: `}<span className="text-amber">"uk_live_2x8Nm9pQ…"</span>{`,        `}<span className="text-fg-dim">// </span><span className="text-red">required</span>{` · string
  `}<span className="text-cyan">"apiId"</span>{`: `}<span className="text-amber">"api_3xQv9LpKn"</span>{`,            `}<span className="text-fg-dim">// </span><span className="text-red">required</span>{` · string
  `}<span className="text-cyan">"ratelimit"</span>{`: {
    `}<span className="text-cyan">"cost"</span>{`: `}<span className="text-green">1</span>{`                       `}<span className="text-fg-dim">// optional · int ≥ 1</span>{`
  },
  `}<span className="text-cyan">"identity"</span>{`: {
    `}<span className="text-cyan">"externalId"</span>{`: `}<span className="text-amber">"user_812"</span>{`           `}<span className="text-fg-dim">// optional</span>{`
  },
  `}<span className="text-cyan">"tags"</span>{`: [`}<span className="text-amber">"region:iad"</span>{`, `}<span className="text-amber">"plan:pro"</span>{`]   `}<span className="text-fg-dim">// optional · string[]</span>{`
}`}
          </pre>
          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-fg-dim">
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">key required</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">apiId required</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">max 4 KB</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">2 examples</span>
          </div>
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">200 response · application/json</span>
            <a href="#" className="font-mono text-[10px] text-fg-dim hover:text-fg">copy</a>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-3.5 font-mono text-[11.5px] leading-[1.7] text-fg-muted">
{`{
  `}<span className="text-cyan">"valid"</span>{`: `}<span className="text-green">true</span>{`,
  `}<span className="text-cyan">"keyId"</span>{`: `}<span className="text-amber">"key_3xQv9LpKn"</span>{`,
  `}<span className="text-cyan">"ownerId"</span>{`: `}<span className="text-amber">"user_812"</span>{`,
  `}<span className="text-cyan">"meta"</span>{`: { `}<span className="text-cyan">"plan"</span>{`: `}<span className="text-amber">"enterprise"</span>{` },
  `}<span className="text-cyan">"ratelimit"</span>{`: {
    `}<span className="text-cyan">"limit"</span>{`: `}<span className="text-green">1000</span>{`,
    `}<span className="text-cyan">"remaining"</span>{`: `}<span className="text-green">847</span>{`,
    `}<span className="text-cyan">"reset"</span>{`: `}<span className="text-green">1714583248</span>{`
  },
  `}<span className="text-cyan">"identity"</span>{`: {
    `}<span className="text-cyan">"id"</span>{`: `}<span className="text-amber">"id_2x8Nm9pQrSt4Vw"</span>{`,
    `}<span className="text-cyan">"externalId"</span>{`: `}<span className="text-amber">"user_812"</span>
{`  }
}`}
          </pre>
          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] text-fg-dim">
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">200 ok</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">401 invalid</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">429 ratelimited</span>
            <span className="rounded border border-line bg-surface-2 px-1.5 py-px">5xx upstream</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FirewallMatches() {
  const rules: Array<[string, string, string, "amber" | "fg"]> = [
    ["block · path traversal", "/v1/keys.verify · ../*", "412", "fg"],
    ["block · empty user-agent", "/v1/keys.verify", "186", "fg"],
    ["ratelimit · per identity", "by header · 1k/min", "2,847", "amber"],
    ["block · scrape signature", "ua=python-requests/*", "84", "fg"],
    ["allow · CIDR exempt", "fireworks-ai · 10.42.0.0/16", "1.8M", "fg"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Firewall · matching this route" sub="Active rules · hits in last 24h" right={<Link to="/app/gateway" className="text-[11px] text-fg-muted hover:text-fg">Gateway →</Link>} />
      {rules.map(([name, expr, hits, color]) => (
        <div key={name} className="grid grid-cols-[1fr_70px] items-center gap-3 border-t border-line py-2 text-xs first:border-t-0 hover:bg-surface-2">
          <div className="min-w-0">
            <div className="truncate text-fg">{name}</div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{expr}</div>
          </div>
          <span className={`mono-num text-right text-[11px] ${color === "amber" ? "text-amber" : "text-fg-muted"}`}>{hits}</span>
        </div>
      ))}
      <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-[11px] text-fg-muted">
        <span>5 active · 1 disabled</span>
        <a href="#" className="hover:text-fg">+ New rule</a>
      </div>
    </div>
  );
}

function LinkedDeploys() {
  const deploys: Array<[string, string, string, string, boolean?]> = [
    ["auth-api", "v1.42.3", "live · 14m", "1,824 rps", true],
    ["auth-api", "v1.42.4-rc.2", "staging", "—"],
    ["auth-api", "pr-184", "preview", "12 rps"],
    ["auth-cache", "v0.6.1", "live · 2d", "—"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <CardHead title="Linked deploys" sub="Services that handle this route" right={<Link to="/app/deploys" className="text-[11px] text-fg-muted hover:text-fg">All →</Link>} />
      {deploys.map(([svc, ver, state, rps, live], i) => (
        <Link key={i} to="/app/deploy" className="grid grid-cols-[1fr_90px_90px_70px] items-center gap-3 border-t border-line py-2.5 text-xs first:border-t-0 hover:bg-surface-2">
          <div className="flex items-center gap-2">
            <span className={`size-1.5 rounded-full ${live ? "bg-green ring-3 ring-green/15 [box-shadow:0_0_6px_rgba(52,211,153,0.5)]" : "bg-fg-muted"}`} />
            <span className="text-fg">{svc}</span>
          </div>
          <span className="font-mono text-[11px] text-fg">{ver}</span>
          <span className="font-mono text-[10px] text-fg-muted">{state}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{rps}</span>
        </Link>
      ))}
    </div>
  );
}

function Anomalies() {
  return (
    <section className="mt-4 rounded-xl border border-amber/35 bg-amber/[0.04] p-5">
      <div className="mb-2 flex items-start gap-3">
        <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-amber/40 bg-amber/15 font-mono text-[11px] font-semibold text-amber">!</span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[13px] font-semibold text-amber">Anomalies · AI-flagged</h3>
            <span className="rounded border border-amber/40 bg-amber/15 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">2 active</span>
          </div>
          <div className="mt-2.5 space-y-2.5 text-[12.5px] leading-relaxed text-fg-muted">
            <div>
              <strong className="text-fg">p99 spike on day 22</strong> · jumped from 71ms to 142ms at 14:18 UTC. Strongly correlates with deploy <Link to="/app/deploy" className="font-mono text-amber hover:underline">v2.0.119</Link> rolled out 2 minutes earlier — JWT key rotation introduced a cold-path lookup. Recovered after <span className="font-mono">v2.0.120</span> at 17:42.
            </div>
            <div>
              <strong className="text-fg">gru1 latency drift</strong> · p99 in sa-east-1 has trended <span className="font-mono text-amber">+112ms</span> above other regions for 9 days. Cross-region call to <code className="font-mono text-fg">auth-cache · iad</code> suspected — consider deploying a regional replica.
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2">Open incident</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2">Snooze 7d</button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:bg-surface-2">View detection</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CompareBar() {
  return (
    <section className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-5 py-3.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Compare to</span>
      <div className="flex items-center gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-xs text-fg">
          POST /v1/keys
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
            <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
          </svg>
        </button>
        <span className="font-mono text-[11px] text-fg-dim">vs</span>
        <span className="font-mono text-xs text-fg">/v1/keys.verify</span>
      </div>
      <span className="font-mono text-[11px] text-fg-dim">overlay 30d · throughput · latency · errors</span>
      <div className="ml-auto flex gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted hover:bg-surface-2">Reset</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">Overlay</button>
      </div>
    </section>
  );
}
