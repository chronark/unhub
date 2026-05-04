import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/metrics")({
  component: MetricsExplorer,
});

function MetricsExplorer() {
  return (
    <div className="mx-auto flex max-w-[1400px] flex-col gap-12 px-2 py-6">
      <Header />
      <Hero />
      <QuerySection />
      <ResultsSection />
      <LibrarySection />
      <CorrelatedLogs />
    </div>
  );
}

/* ───────────────────────── header ───────────────────────── */

function Header() {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">Metrics</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Query 847 indexed metrics across your workspace with a 30-day retention window.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Export CSV</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Permalink</button>
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Run query</button>
      </div>
    </header>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-5">
        <Eyebrow>Active query</Eyebrow>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <code className="block whitespace-pre-wrap break-all font-mono text-[16px] leading-relaxed">
            <span className="text-fg-muted">rate</span><span className="text-fg-dim">(</span>
            <span className="text-cyan">http_requests_total</span>
            <span className="text-fg-dim">{"{"}</span>
            <span className="text-fg-muted">api</span>
            <span className="text-fg-dim">=</span>
            <span className="text-green">"production-api"</span>
            <span className="text-fg-dim">, </span>
            <span className="text-fg-muted">region</span>
            <span className="text-fg-dim">!=</span>
            <span className="text-green">"bom1"</span>
            <span className="text-fg-dim">{"}"}</span>
            <span className="text-fg-dim">[</span>
            <span className="text-amber">5m</span>
            <span className="text-fg-dim">])</span>
            {"  "}
            <span className="text-purple">by</span>
            <span className="text-fg-dim"> (</span>
            <span className="text-cyan">region</span>
            <span className="text-fg-dim">, </span>
            <span className="text-cyan">status</span>
            <span className="text-fg-dim">)</span>
          </code>
          <div className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-[13px] text-fg-muted">
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-0.5 font-mono text-[11px] text-cyan">parsed ok</span>
            <span className="font-mono text-[11px] text-fg-dim">PromQL · 4 series · 312 datapoints/series · 42ms</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <Eyebrow>Headline</Eyebrow>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <div className="text-[13px] text-fg-muted">iad1 · 200 OK</div>
          <div className="mt-3 flex items-baseline gap-3">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">1,824</span>
            <span className="text-[14px] text-fg-muted">req/s</span>
          </div>
          <div className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-green">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M8 3.5l5 6H3z" /></svg>
            +12.4% vs last week
          </div>
          <div className="mt-6 grid grid-cols-2 gap-6 border-t border-line pt-5">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-fg-dim">Total throughput</div>
              <div className="mono-num mt-1 text-[18px] text-fg">3,465 r/s</div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-fg-dim">Error rate</div>
              <div className="mono-num mt-1 text-[18px] text-red">0.35%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── query section ───────────────────────── */

function QuerySection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Variables &amp; range</Eyebrow>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight text-fg">Scope of the current run</h2>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[11px] text-fg-dim">
          <span className="size-1.5 rounded-full bg-green" /> live · 4 series · 312 dp/series
        </span>
      </div>

      <div className="rounded-2xl border border-line bg-surface px-6 py-5">
        <div className="flex flex-wrap items-center gap-2">
          {[
            ["$env", "production"],
            ["$api", "production-api"],
            ["$region", "iad1, lhr1, gru1"],
            ["$customer", "*"],
          ].map(([k, v]) => (
            <button key={k} className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[13px] hover:bg-surface-2">
              <span className="text-cyan">{k}</span>
              <span className="text-fg-dim">=</span>
              <span className="text-fg">{v}</span>
              <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
            </button>
          ))}
          <button className="rounded-md border border-dashed border-line-strong bg-transparent px-3 py-2 font-mono text-[13px] text-fg-muted hover:bg-surface">+ var</button>

          <div className="ml-auto flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
            {["15m", "1h", "6h", "24h", "7d"].map((r) => (
              <button key={r} className={`px-3 py-2 font-mono text-[12px] ${r === "1h" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}>Last {r}</button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Aggregations</span>
          {(["Sum", "Avg", "p95", "p99", "Rate", "Group-by"] as const).map((op, i) => (
            <button key={op} className={`rounded-md border px-2.5 py-1 font-mono text-[12px] hover:bg-surface ${i === 4 ? "border-cyan/30 bg-cyan/[0.05] text-cyan" : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"}`}>
              {op}
            </button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-fg-dim">⌘↵ to run · ⌘/ to comment</span>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── results section ───────────────────────── */

const SERIES = [
  { region: "iad1", status: "200", color: "var(--color-fg)", val: "1,824 r/s", change: "+12.4%", changeUp: true, spark: "M0,12 L10,11 L20,10 L30,9 L40,8 L50,7 L60,6 L70,5 L80,4" },
  { region: "lhr1", status: "200", color: "var(--color-fg-muted)", val: "1,142 r/s", change: "+8.1%", changeUp: true, spark: "M0,14 L10,12 L20,11 L30,10 L40,9 L50,9 L60,8 L70,7 L80,6" },
  { region: "gru1", status: "200", color: "var(--color-blue)", val: "487 r/s", change: "−2.4%", changeUp: false, spark: "M0,10 L10,11 L20,10 L30,12 L40,11 L50,12 L60,11 L70,12 L80,11" },
  { region: "iad1", status: "5xx", color: "var(--color-red)", val: "12 r/s", change: "+47%", changeUp: false, spark: "M0,16 L10,15 L20,14 L30,13 L40,12 L50,10 L60,8 L70,6 L80,4" },
];

function ResultsSection() {
  return (
    <section className="flex flex-col gap-5">
      <div>
        <Eyebrow>Results</Eyebrow>
        <h2 className="mt-2 text-[18px] font-medium tracking-tight text-fg">rate(http_requests_total) by region, status</h2>
      </div>

      <div className="rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="flex items-center gap-2">
          {(["Graph", "Table", "Logs", "Top values"] as const).map((tab, i) => (
            <button key={tab} className={`rounded-md px-3 py-1.5 text-[13px] ${i === 0 ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}>{tab}</button>
          ))}
          <span className="ml-auto font-mono text-[11px] text-fg-dim">resolution 10s · 312 dp/series</span>
        </div>

        <svg className="mt-6 h-[300px] w-full" viewBox="0 0 800 260" preserveAspectRatio="none">
          {[30, 80, 130, 180, 230].map((y) => <line key={y} x1="50" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
          {[[34, "2k"], [84, "1.5k"], [134, "1k"], [184, "500"], [234, "0"]].map(([y, label]) => (
            <text key={String(y)} x="44" y={y as number} textAnchor="end" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">{label}</text>
          ))}
          {[[100, "10:00"], [240, "10:15"], [380, "10:30"], [520, "10:45"], [680, "11:00"], [780, "11:15"]].map(([x, label]) => (
            <text key={String(x)} x={x as number} y="252" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">{label}</text>
          ))}

          <path d="M50,80 L120,76 L190,72 L260,70 L330,68 L400,66 L470,64 L540,62 L610,60 L680,58 L750,56 L800,54 L800,140 L750,138 L680,140 L610,142 L540,144 L470,146 L400,148 L330,150 L260,152 L190,154 L120,156 L50,160 Z" fill="rgba(34,211,238,0.05)" />
          <path d="M50,80 L120,76 L190,72 L260,70 L330,68 L400,66 L470,64 L540,62 L610,60 L680,58 L750,56 L800,54" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1" strokeDasharray="2 3" />
          <path d="M50,160 L120,156 L190,154 L260,152 L330,150 L400,148 L470,146 L540,144 L610,142 L680,140 L750,138 L800,140" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1" strokeDasharray="2 3" />

          <path d="M50,118 L120,114 L190,110 L260,116 L330,108 L400,104 L470,108 L540,98 L610,100 L680,94 L750,92 L800,90"
                fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

          <path d="M50,200 L120,198 L190,196 L260,194 L330,192 L400,190 L470,188 L540,184 L610,182 L680,180 L750,176 L800,174"
                fill="none" stroke="var(--color-blue)" strokeWidth="1.6" />
          <path d="M50,150 L120,148 L190,144 L260,142 L330,138 L400,136 L470,132 L540,128 L610,124 L680,120 L750,118 L800,114"
                fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.6" />
          <path d="M50,108 L120,102 L190,96 L260,92 L330,86 L400,82 L470,78 L540,72 L610,66 L680,60 L750,54 L800,50"
                fill="none" stroke="var(--color-fg)" strokeWidth="2" />
          <path d="M50,228 L120,228 L190,228 L260,226 L330,228 L400,228 L470,228 L540,222 L610,228 L680,224 L750,228 L800,228"
                fill="none" stroke="var(--color-red)" strokeWidth="1.4" />

          <line x1="540" y1="30" x2="540" y2="230" stroke="var(--color-fg-dim)" strokeDasharray="2 3" opacity="0.5" />
          <circle cx="540" cy="72" r="2.5" fill="var(--color-fg)" />
          <circle cx="540" cy="128" r="2.5" fill="var(--color-fg-muted)" />
          <circle cx="540" cy="184" r="2.5" fill="var(--color-blue)" />
          <circle cx="540" cy="222" r="2.5" fill="var(--color-red)" />
          <rect x="548" y="60" width="146" height="68" rx="4" fill="var(--color-canvas)" stroke="var(--color-line-strong)" />
          <text x="556" y="76" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">10:42 · last 1m</text>
          <text x="556" y="92" className="font-mono" fontSize="10" fill="var(--color-fg)">iad1·200  1,824</text>
          <text x="556" y="105" className="font-mono" fontSize="10" fill="var(--color-fg-muted)">lhr1·200  1,142</text>
          <text x="556" y="118" className="font-mono" fontSize="10" fill="var(--color-blue)">gru1·200    487</text>
        </svg>

        <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-line pt-5">
          {SERIES.map((s) => (
            <button key={`${s.region}-${s.status}`} className="inline-flex items-center gap-2 rounded-md border border-transparent px-2 py-1 font-mono text-[12px] text-fg-muted hover:border-line-strong hover:text-fg">
              <span className="inline-block size-2 rounded-sm" style={{ background: s.color }} />
              <span>region=<span className="text-fg">{s.region}</span></span>
              <span className="text-fg-dim">·</span>
              <span>status=<span className="text-fg">{s.status}</span></span>
            </button>
          ))}
          <span className="ml-auto inline-flex items-center gap-3 font-mono text-[11px] text-fg-dim">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-px w-3 border-t border-dashed border-fg-dim" />
              week-over-week
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block size-1.5 rounded-sm bg-cyan/30" />
              anomaly band (μ±2σ)
            </span>
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-3 px-6 py-4">
          <h3 className="text-[14px] font-medium text-fg">Top series</h3>
          <span className="font-mono text-[11px] text-fg-muted">grouped by region, status · sorted by rps</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">query took <strong className="font-medium text-fg">42ms</strong></span>
        </div>
        <div className="grid grid-cols-[1fr_120px_120px] gap-6 border-t border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Series</span>
          <span className="text-right">Current</span>
          <span className="text-right">Δ vs last week</span>
        </div>
        {SERIES.map((s) => (
          <div key={`${s.region}-${s.status}`} className="grid grid-cols-[1fr_120px_120px] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2">
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-sm" style={{ background: s.color }} />
              <span className="font-mono text-[13px]">
                <span className="text-fg-muted">region=</span><span className="text-fg">{s.region}</span>
                <span className="text-fg-dim">, </span>
                <span className="text-fg-muted">status=</span><span className={s.status === "5xx" ? "text-red" : "text-fg"}>{s.status}</span>
              </span>
              <svg className="ml-2 h-4 w-20" viewBox="0 0 80 18" preserveAspectRatio="none">
                <path d={s.spark} fill="none" stroke={s.color} strokeWidth="1.2" />
              </svg>
            </div>
            <span className="mono-num text-right text-[14px] text-fg">{s.val}</span>
            <span className={`mono-num text-right text-[13px] ${s.changeUp ? "text-green" : s.status === "5xx" ? "text-red" : "text-amber"}`}>{s.change}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── library section ───────────────────────── */

const APP_METRICS: Array<[string, string, string]> = [
  ["http_requests_total", "8.4 k card · 12s ago", "counter"],
  ["http_request_duration_seconds", "8.4 k card · 12s ago", "histogram"],
  ["http_response_size_bytes", "8.4 k card · 14s ago", "histogram"],
  ["key_verifications_total", "412 k card · 4s ago", "counter"],
  ["key_verifications_duration_seconds", "412 k card · 4s ago", "histogram"],
  ["ratelimit_decisions_total", "84 k card · 6s ago", "counter"],
  ["gateway_decisions_total", "1.2 k card · 18s ago", "counter"],
  ["errors_total", "2.4 k card · 8s ago", "counter"],
];
const INFRA_METRICS: Array<[string, string, string]> = [
  ["cpu_usage_percent", "32 series · 4s ago", "gauge"],
  ["memory_used_bytes", "32 series · 4s ago", "gauge"],
  ["network_egress_bytes", "32 series · 4s ago", "counter"],
  ["build_duration_seconds", "342 series · 14m ago", "histogram"],
  ["container_restarts_total", "32 series · 1h ago", "counter"],
];
const CUSTOM_METRICS: Array<[string, string, string]> = [
  ["dashboard.signups_total", "1 series · today", "counter"],
  ["dashboard.churn_rate", "1 series · today", "gauge"],
  ["dashboard.mrr_dollars", "1 series · today", "gauge"],
  ["billing.invoice_failure_total", "1 series · 2h", "counter"],
];

function LibrarySection() {
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Library</Eyebrow>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight text-fg">Catalog, saved queries &amp; recent activity</h2>
        </div>
        <span className="font-mono text-[11px] text-fg-dim">847 metrics indexed</span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Catalog />
        <div className="flex flex-col gap-6">
          <SendSaveCard />
          <SavedQueriesCard />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <RecentCard />
        <FunctionsCard />
        <VariablesCard />
      </div>
    </section>
  );
}

function Catalog() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[14px] font-medium text-fg">Metrics catalog</h3>
        <span className="mono-num font-mono text-[11px] text-fg-dim">847 total</span>
      </div>
      <div className="mb-5 flex h-9 items-center gap-2 rounded-md border border-line-strong bg-canvas px-3">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" /></svg>
        <input placeholder="Filter metrics..." className="w-full bg-transparent text-[13px] text-fg placeholder:text-fg-dim outline-none" />
      </div>

      <CatGroup label="Application" count={134}>
        {APP_METRICS.map(([n, meta, kind]) => <MetricRow key={n} name={n} meta={meta} kind={kind} active={n === "http_requests_total"} />)}
      </CatGroup>
      <CatGroup label="Infrastructure" count={284}>
        {INFRA_METRICS.map(([n, meta, kind]) => <MetricRow key={n} name={n} meta={meta} kind={kind} />)}
      </CatGroup>
      <CatGroup label="Custom" count={36}>
        {CUSTOM_METRICS.map(([n, meta, kind]) => <MetricRow key={n} name={n} meta={meta} kind={kind} />)}
      </CatGroup>
      <CatGroup label="Tracing" count={42} collapsed />
      <CatGroup label="Logs" count={188} collapsed />
      <CatGroup label="Synthetic" count={14} collapsed />
    </div>
  );
}

function CatGroup({ label, count, collapsed, children }: { label: string; count: number; collapsed?: boolean; children?: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-4 first:border-t-0 first:pt-0">
      <button className="mb-2 flex w-full items-center gap-2 text-left">
        <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className={`text-fg-dim transition-transform ${collapsed ? "-rotate-90" : ""}`}><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-fg-muted">{label}</span>
        <span className="ml-auto mono-num text-[11px] text-fg-dim">{count}</span>
      </button>
      {!collapsed && <div className="space-y-px">{children}</div>}
    </div>
  );
}

function MetricRow({ name, meta, kind, active }: { name: string; meta: string; kind: string; active?: boolean }) {
  return (
    <button className={`group block w-full rounded-md px-3 py-2 text-left ${active ? "bg-cyan/[0.06] ring-1 ring-cyan/30" : "hover:bg-surface-2"}`}>
      <div className="flex items-center gap-2.5">
        <span className={`size-1.5 rounded-full ${kind === "counter" ? "bg-fg-muted" : kind === "histogram" ? "bg-cyan" : "bg-blue"}`} />
        <span className={`truncate font-mono text-[13px] ${active ? "text-cyan" : "text-fg"}`}>{name}</span>
      </div>
      <div className="mt-1 flex items-center gap-2 pl-4 font-mono text-[11px] text-fg-dim">
        <span className="rounded border border-line bg-surface-2 px-1.5 py-px uppercase tracking-wider">{kind}</span>
        <span>{meta}</span>
      </div>
    </button>
  );
}

function SendSaveCard() {
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <h3 className="mb-4 text-[14px] font-medium text-fg">Send or save</h3>
      <div className="flex flex-col gap-2.5">
        <button className="w-full rounded-md border border-fg bg-fg px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">Add to dashboard</button>
        <button className="w-full rounded-md border border-amber/40 bg-amber/[0.06] px-4 py-2.5 text-[13px] font-medium text-amber hover:bg-amber/[0.12]">Create alert from this query</button>
        <button className="w-full rounded-md border border-line-strong bg-surface px-4 py-2.5 text-[13px] text-fg-muted hover:text-fg">Save query</button>
      </div>
    </div>
  );
}

function SavedQueriesCard() {
  const items: Array<[string, string]> = [
    ["p99 by route", "rate / histogram_quantile"],
    ["error budget burn", "sum(errors) / sum(req)"],
    ["fireworks-ai requests", "rate(...) {customer}"],
    ["cold start by region", "histogram_quantile(0.99)"],
    ["postgres connections", "pg_stat_activity"],
    ["build duration p95", "histogram_quantile(0.95)"],
    ["weekly active keys", "count(distinct key_id)"],
    ["webhook retries", "rate(retries_total)"],
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface">
      <div className="flex items-center justify-between px-6 py-4">
        <h3 className="text-[14px] font-medium text-fg">Saved queries</h3>
        <a href="#" className="text-[12px] text-fg-muted hover:text-fg">View all →</a>
      </div>
      <div className="border-t border-line">
        {items.map(([n, sub], i) => (
          <button key={n} className={`group block w-full text-left hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="px-6 py-3">
              <div className="truncate text-[13px] font-medium text-fg">{n}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">{sub}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function RecentCard() {
  const items: Array<[string, string]> = [
    ["10:42:18", "rate(http_requests_total)..."],
    ["10:39:02", "histogram_quantile(0.99, ...)"],
    ["10:34:11", "topk(5, sum by (route))"],
    ["10:28:47", "rate(errors_total)..."],
    ["10:22:18", "memory_used_bytes / total"],
    ["10:18:02", "rate(verifications_total)"],
    ["10:14:32", "sum(rate(...)) - offset 1w"],
    ["10:11:18", "cpu_usage_percent..."],
    ["10:07:42", "container_restarts_total"],
    ["10:01:28", "build_duration_seconds"],
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <h3 className="mb-4 text-[14px] font-medium text-fg">Recent runs</h3>
      <div className="flex flex-col">
        {items.map(([when, q], i) => (
          <div key={i} className={`flex items-baseline justify-between gap-3 py-2.5 text-[12px] ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="truncate font-mono text-[12px] text-fg-muted">{q}</span>
            <span className="mono-num shrink-0 font-mono text-[11px] text-fg-dim">{when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FunctionsCard() {
  const fns = ["rate", "increase", "delta", "sum", "avg", "min", "max", "topk", "bottomk", "histogram_quantile", "abs", "ceil", "floor", "round"];
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <h3 className="mb-4 text-[14px] font-medium text-fg">Functions</h3>
      <div className="grid grid-cols-2 gap-1.5 font-mono text-[12px]">
        {fns.map((fn) => (
          <button key={fn} className="rounded-md border border-line bg-surface-2 px-2.5 py-1.5 text-left text-fg-muted hover:text-fg">{fn}()</button>
        ))}
      </div>
    </div>
  );
}

function VariablesCard() {
  const vars: Array<[string, string]> = [
    ["$env", "label_values(env)"],
    ["$api", "label_values(http_requests_total{env=$env}, api)"],
    ["$region", "label_values(region)"],
    ["$customer", "label_values(identity)"],
  ];
  return (
    <div className="rounded-2xl border border-line bg-surface px-6 py-5">
      <h3 className="mb-4 text-[14px] font-medium text-fg">Variable definitions</h3>
      <div className="flex flex-col">
        {vars.map(([k, def], i) => (
          <div key={k} className={`grid grid-cols-[64px_1fr] gap-3 py-2.5 text-[12px] ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="font-mono text-[12px] text-cyan">{k}</span>
            <span className="truncate font-mono text-[11px] text-fg-muted">{def}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── correlated logs ───────────────────────── */

function CorrelatedLogs() {
  const logs: Array<[string, "ok" | "warn" | "err", string, string, string]> = [
    ["10:42:18.421", "warn", "POST /v1/keys.verify", "iad1", "112ms · 429"],
    ["10:42:18.388", "ok", "POST /v1/keys.verify", "iad1", "8ms · 200"],
    ["10:42:18.341", "ok", "POST /v1/keys.verify", "lhr1", "11ms · 200"],
    ["10:42:18.221", "err", "POST /v1/keys.verify", "gru1", "312ms · 503"],
    ["10:42:18.118", "warn", "POST /v1/keys.verify", "iad1", "9ms · 429"],
    ["10:42:18.014", "ok", "POST /v1/ratelimit/limit", "iad1", "9ms · 200"],
  ];
  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Eyebrow>Correlated logs</Eyebrow>
          <h2 className="mt-2 text-[18px] font-medium tracking-tight text-fg">Matching the current query window</h2>
        </div>
        <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open in logs explorer →</Link>
      </div>

      <div className="rounded-2xl border border-line bg-surface">
        <div className="flex items-center gap-3 px-6 py-4">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono text-[12px] text-fg-muted">
            <strong className="font-medium text-fg">6 of 4,213</strong> events streaming live
          </span>
        </div>
        {logs.map(([ts, lvl, route, region, res], i) => {
          const lvlCls = lvl === "err" ? "text-red" : lvl === "warn" ? "text-amber" : "text-fg-muted";
          const dot = lvl === "err" ? "bg-red" : lvl === "warn" ? "bg-amber" : "bg-green";
          return (
            <div key={i} className="grid grid-cols-[150px_1fr_180px] items-center gap-6 border-t border-line px-6 py-3.5 font-mono text-[13px] hover:bg-surface-2">
              <span className="text-fg-dim">{ts}</span>
              <div className="flex min-w-0 items-center gap-3">
                <span className={`inline-flex shrink-0 items-center gap-1.5 text-[11px] uppercase tracking-wider ${lvlCls}`}>
                  <span className={`size-1.5 rounded-full ${dot}`} /> {lvl}
                </span>
                <span className="truncate text-fg">{route}</span>
                <span className="text-fg-dim">· {region}</span>
              </div>
              <span className={`text-right ${lvlCls}`}>{res}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── shared ───────────────────────── */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}
