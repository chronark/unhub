import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/metrics")({
  component: MetricsExplorer,
});

function MetricsExplorer() {
  return (
    <>
      <Header />
      <QueryBar />
      <VariableBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[260px_1fr_320px]">
        <Catalog />
        <Center />
        <Context />
      </div>
      <LogStrip />
    </>
  );
}

function Header() {
  return (
    <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Metrics</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          Query and explore metrics from your workspace
          <span className="mx-1.5 text-fg-dim">·</span>
          <strong className="font-medium text-fg">847 metrics</strong> indexed
          <span className="mx-1.5 text-fg-dim">·</span>
          <span>retention 30d</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Export CSV</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Permalink</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">Run</button>
      </div>
    </section>
  );
}

function QueryBar() {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line bg-surface-2 px-4 py-2">
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">PromQL</span>
        <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">parsed ok</span>
        <div className="ml-auto flex items-center gap-1.5">
          {(["Sum", "Avg", "p95", "p99", "Rate", "Group-by"] as const).map((op, i) => (
            <button key={op} className={`rounded-md border px-2 py-1 font-mono text-[10px] hover:bg-surface ${i === 4 ? "border-cyan/30 bg-cyan/[0.05] text-cyan" : "border-line-strong bg-surface-2 text-fg-muted hover:text-fg"}`}>
              {op}
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 py-3.5">
        <code className="block whitespace-pre-wrap break-all font-mono text-[13px] leading-relaxed">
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
        <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-line pt-2 text-[10px] text-fg-muted">
          <span className="font-mono uppercase tracking-wider">examples</span>
          {[
            "sum(rate(...)) by (route)",
            "histogram_quantile(0.99, ...)",
            "topk(5, sum(...))",
            "rate(...)[5m] - rate(...)[5m] offset 1w",
          ].map((s) => (
            <button key={s} className="rounded-full border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted hover:text-fg">{s}</button>
          ))}
          <span className="ml-auto font-mono text-fg-dim">⌘↵ to run · ⌘/ to comment</span>
        </div>
      </div>
    </div>
  );
}

function VariableBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Variables</span>
      {[
        ["$env", "production"],
        ["$api", "production-api"],
        ["$region", "iad1, lhr1, gru1"],
        ["$customer", "*"],
      ].map(([k, v]) => (
        <button key={k} className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] hover:bg-surface-2">
          <span className="text-cyan">{k}=</span>
          <span className="text-fg">{v}</span>
          <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
        </button>
      ))}
      <button className="rounded-md border border-dashed border-line-strong bg-transparent px-2 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface">+ var</button>
      <span className="mx-2 hidden h-5 w-px bg-line lg:block" />
      <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
        {["15m", "1h", "6h", "24h", "7d"].map((r) => (
          <button key={r} className={`px-2 py-1 font-mono text-[11px] ${r === "1h" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}>Last {r}</button>
        ))}
      </div>
      <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-dim">
        <span className="size-1.5 rounded-full bg-green" /> 4 series · 312 datapoints/series
      </span>
    </div>
  );
}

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

function Catalog() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-3.5 py-3.5">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Metrics catalog</h4>
        <span className="mono-num font-mono text-[10px] text-fg-dim">847</span>
      </div>
      <div className="mb-3 flex h-7 items-center gap-2 rounded-md border border-line-strong bg-canvas px-2">
        <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" /></svg>
        <input placeholder="filter metrics..." className="w-full bg-transparent text-[11px] text-fg placeholder:text-fg-dim outline-none" />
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
    </aside>
  );
}

function CatGroup({ label, count, collapsed, children }: { label: string; count: number; collapsed?: boolean; children?: React.ReactNode }) {
  return (
    <div className="mb-3 border-t border-line pt-2.5 first:border-t-0 first:pt-0">
      <button className="mb-1 flex w-full items-center gap-1.5 text-left">
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className={`text-fg-dim transition-transform ${collapsed ? "-rotate-90" : ""}`}><path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" /></svg>
        <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</span>
        <span className="ml-auto mono-num text-[10px] text-fg-dim">{count}</span>
      </button>
      {!collapsed && <div className="space-y-px">{children}</div>}
    </div>
  );
}

function MetricRow({ name, meta, kind, active }: { name: string; meta: string; kind: string; active?: boolean }) {
  return (
    <button className={`group block w-full rounded px-2 py-1.5 text-left ${active ? "bg-cyan/[0.06] ring-1 ring-cyan/30" : "hover:bg-surface-2"}`}>
      <div className="flex items-center gap-2">
        <span className={`size-1 rounded-full ${kind === "counter" ? "bg-fg-muted" : kind === "histogram" ? "bg-cyan" : "bg-blue"}`} />
        <span className={`truncate font-mono text-[11px] ${active ? "text-cyan" : "text-fg"}`}>{name}</span>
      </div>
      <div className="mt-0.5 flex items-center gap-2 pl-3 font-mono text-[10px] text-fg-dim">
        <span className="rounded border border-line bg-surface-2 px-1 py-px uppercase tracking-wider">{kind}</span>
        <span>{meta}</span>
      </div>
    </button>
  );
}

const SERIES = [
  { region: "iad1", status: "200", color: "var(--color-fg)", val: "1,824 r/s", change: "+12.4%", changeUp: true, spark: "M0,12 L10,11 L20,10 L30,9 L40,8 L50,7 L60,6 L70,5 L80,4" },
  { region: "lhr1", status: "200", color: "var(--color-fg-muted)", val: "1,142 r/s", change: "+8.1%", changeUp: true, spark: "M0,14 L10,12 L20,11 L30,10 L40,9 L50,9 L60,8 L70,7 L80,6" },
  { region: "gru1", status: "200", color: "var(--color-blue)", val: "487 r/s", change: "−2.4%", changeUp: false, spark: "M0,10 L10,11 L20,10 L30,12 L40,11 L50,12 L60,11 L70,12 L80,11" },
  { region: "iad1", status: "5xx", color: "var(--color-red)", val: "12 r/s", change: "+47%", changeUp: false, spark: "M0,16 L10,15 L20,14 L30,13 L40,12 L50,10 L60,8 L70,6 L80,4" },
];

function Center() {
  return (
    <div className="flex flex-col gap-4">
      <ChartCard />
      <ResultsTable />
    </div>
  );
}

function ChartCard() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
        <h3 className="text-[13px] font-semibold tracking-tight text-fg">rate(http_requests_total) by region, status</h3>
        <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">4 series</span>
        <div className="ml-auto flex gap-1">
          {(["Graph", "Table", "Logs", "Top values"] as const).map((tab, i) => (
            <button key={tab} className={`rounded px-2.5 py-1 text-[11px] ${i === 0 ? "bg-fg text-canvas" : "text-fg-muted hover:text-fg"}`}>{tab}</button>
          ))}
        </div>
      </div>
      <div className="px-4 py-4">
        <svg className="h-[260px] w-full" viewBox="0 0 800 260" preserveAspectRatio="none">
          {/* gridlines */}
          {[30, 80, 130, 180, 230].map((y) => <line key={y} x1="50" y1={y} x2="800" y2={y} stroke="var(--color-line)" />)}
          {[[34, "2k"], [84, "1.5k"], [134, "1k"], [184, "500"], [234, "0"]].map(([y, label]) => (
            <text key={String(y)} x="44" y={y as number} textAnchor="end" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">{label}</text>
          ))}
          {[[100, "10:00"], [240, "10:15"], [380, "10:30"], [520, "10:45"], [680, "11:00"], [780, "11:15"]].map(([x, label]) => (
            <text key={String(x)} x={x as number} y="252" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">{label}</text>
          ))}

          {/* anomaly band (cyan tinted) */}
          <path d="M50,80 L120,76 L190,72 L260,70 L330,68 L400,66 L470,64 L540,62 L610,60 L680,58 L750,56 L800,54 L800,140 L750,138 L680,140 L610,142 L540,144 L470,146 L400,148 L330,150 L260,152 L190,154 L120,156 L50,160 Z" fill="rgba(34,211,238,0.05)" />
          <path d="M50,80 L120,76 L190,72 L260,70 L330,68 L400,66 L470,64 L540,62 L610,60 L680,58 L750,56 L800,54" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1" strokeDasharray="2 3" />
          <path d="M50,160 L120,156 L190,154 L260,152 L330,150 L400,148 L470,146 L540,144 L610,142 L680,140 L750,138 L800,140" fill="none" stroke="rgba(34,211,238,0.3)" strokeWidth="1" strokeDasharray="2 3" />

          {/* week-over-week ghost line (us-east) */}
          <path d="M50,118 L120,114 L190,110 L260,116 L330,108 L400,104 L470,108 L540,98 L610,100 L680,94 L750,92 L800,90"
                fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />

          {/* gru1 — lowest */}
          <path d="M50,200 L120,198 L190,196 L260,194 L330,192 L400,190 L470,188 L540,184 L610,182 L680,180 L750,176 L800,174"
                fill="none" stroke="var(--color-blue)" strokeWidth="1.6" />
          {/* lhr1 */}
          <path d="M50,150 L120,148 L190,144 L260,142 L330,138 L400,136 L470,132 L540,128 L610,124 L680,120 L750,118 L800,114"
                fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.6" />
          {/* iad1 200 */}
          <path d="M50,108 L120,102 L190,96 L260,92 L330,86 L400,82 L470,78 L540,72 L610,66 L680,60 L750,54 L800,50"
                fill="none" stroke="var(--color-fg)" strokeWidth="1.8" />
          {/* iad1 5xx (small spike) */}
          <path d="M50,228 L120,228 L190,228 L260,226 L330,228 L400,228 L470,228 L540,222 L610,228 L680,224 L750,228 L800,228"
                fill="none" stroke="var(--color-red)" strokeWidth="1.4" />
          {/* hover crosshair */}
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
        {/* legend below */}
        <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-line pt-2.5">
          {SERIES.map((s) => (
            <button key={`${s.region}-${s.status}`} className="inline-flex items-center gap-1.5 rounded border border-transparent px-2 py-1 font-mono text-[11px] text-fg-muted hover:border-line-strong hover:text-fg">
              <span className="inline-block size-2 rounded-sm" style={{ background: s.color }} />
              region=<span className="text-fg">{s.region}</span>
              <span className="text-fg-dim">·</span>
              status=<span className="text-fg">{s.status}</span>
            </button>
          ))}
          <span className="ml-auto inline-flex items-center gap-2 font-mono text-[10px] text-fg-dim">
            <span className="inline-block h-px w-3" style={{ borderTop: "1px dashed var(--color-fg-dim)" }} />
            week-over-week
            <span className="inline-block size-1 rounded-sm bg-cyan/30" />
            anomaly band (μ±2σ)
          </span>
        </div>
      </div>
    </div>
  );
}

function ResultsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-4 py-2.5">
        <h3 className="text-[12px] font-semibold tracking-tight text-fg">Series</h3>
        <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">grouped by region, status</span>
        <div className="ml-auto flex gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">sort: rps ↓</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">show: top 10</button>
        </div>
      </div>
      <div className="grid grid-cols-[24px_1fr_90px_70px_90px] gap-3 border-b border-line px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span /><span>series</span><span className="text-right">current</span><span className="text-right">Δ</span><span>spark</span>
      </div>
      {SERIES.map((s, i) => (
        <div key={`${s.region}-${s.status}`} className="grid grid-cols-[24px_1fr_90px_70px_90px] items-center gap-3 border-t border-line px-4 py-2 hover:bg-surface-2">
          <span className="size-2 rounded-sm" style={{ background: s.color }} />
          <span className="truncate font-mono text-[11px]">
            <span className="text-fg-muted">region=</span><span className="text-fg">{s.region}</span>
            <span className="text-fg-dim">, </span>
            <span className="text-fg-muted">status=</span><span className={s.status === "5xx" ? "text-red" : "text-fg"}>{s.status}</span>
          </span>
          <span className="mono-num text-right text-[11px] text-fg">{s.val}</span>
          <span className={`mono-num text-right text-[11px] ${s.changeUp ? "text-green" : s.status === "5xx" ? "text-red" : "text-amber"}`}>{s.change}</span>
          <svg className="h-4 w-full" viewBox="0 0 80 18" preserveAspectRatio="none">
            <path d={s.spark} fill="none" stroke={s.color} strokeWidth="1.2" />
          </svg>
          <span className="col-start-2 col-end-6 -mt-1 hidden md:block">
            {/* breadcrumb of next-level dims */}
          </span>
          {i < SERIES.length - 1 && null}
        </div>
      ))}
      <div className="border-t border-line bg-surface-2 px-4 py-2 text-[10px] text-fg-muted">
        4 series · 312 datapoints/series · resolution 10s · query took <strong className="font-mono text-fg">42ms</strong>
      </div>
    </div>
  );
}

function Context() {
  return (
    <aside className="flex flex-col gap-3.5">
      <SideCard title="Send / save" action={null}>
        <button className="mb-2 w-full rounded-md border border-fg bg-fg py-2 text-[12px] font-semibold text-canvas hover:bg-fg/90">+ Add to dashboard</button>
        <button className="mb-2 w-full rounded-md border border-amber/40 bg-amber/[0.06] py-2 text-[12px] font-medium text-amber hover:bg-amber/[0.12]">+ Create alert from this query</button>
        <button className="w-full rounded-md border border-line-strong bg-surface py-2 text-[12px] text-fg-muted hover:text-fg">Save query</button>
      </SideCard>

      <SideCard title="Saved queries" action={<a href="#" className="font-sans text-[11px] normal-case tracking-normal text-fg-muted hover:text-fg">All →</a>}>
        {[
          ["p99 by route", "rate / histogram_quantile"],
          ["error budget burn", "sum(errors) / sum(req)"],
          ["fireworks-ai requests", "rate(...) {customer}"],
          ["cold start by region", "histogram_quantile(0.99)"],
          ["postgres connections", "pg_stat_activity"],
          ["build duration p95", "histogram_quantile(0.95)"],
          ["weekly active keys", "count(distinct key_id)"],
          ["webhook retries", "rate(retries_total)"],
        ].map(([n, sub], i) => (
          <button key={n} className={`group block w-full text-left ${i > 0 ? "border-t border-line" : ""}`}>
            <div className="px-1 py-2">
              <div className="truncate text-[12px] font-medium text-fg group-hover:text-fg">{n}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-fg-muted">{sub}</div>
            </div>
          </button>
        ))}
      </SideCard>

      <SideCard title="Recent" action={null}>
        {[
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
        ].map(([when, q], i) => (
          <div key={i} className={`flex items-baseline justify-between gap-2 py-1.5 text-[11px] ${i > 0 ? "border-t border-line" : ""}`}>
            <span className="truncate font-mono text-[10px] text-fg-muted">{q}</span>
            <span className="mono-num shrink-0 text-[10px] text-fg-dim">{when}</span>
          </div>
        ))}
      </SideCard>

      <SideCard title="Functions" action={null}>
        <div className="grid grid-cols-2 gap-1 font-mono text-[10px]">
          {["rate", "increase", "delta", "sum", "avg", "min", "max", "topk", "bottomk", "histogram_quantile", "abs", "ceil", "floor", "round"].map((fn) => (
            <button key={fn} className="rounded border border-line bg-surface-2 px-2 py-1 text-left text-fg-muted hover:text-fg">{fn}()</button>
          ))}
        </div>
      </SideCard>

      <SideCard title="Variable definitions" action={null}>
        {[
          ["$env", "label_values(env)"],
          ["$api", "label_values(http_requests_total{env=$env}, api)"],
          ["$region", "label_values(region)"],
          ["$customer", "label_values(identity)"],
        ].map(([k, def]) => (
          <div key={k} className="grid grid-cols-[60px_1fr] gap-2 border-t border-line py-1.5 text-[11px] first:border-t-0">
            <span className="font-mono text-[11px] text-cyan">{k}</span>
            <span className="truncate font-mono text-[10px] text-fg-muted">{def}</span>
          </div>
        ))}
      </SideCard>
    </aside>
  );
}

function SideCard({ title, action, children }: { title: string; action: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-3.5">
      <h4 className="mb-2.5 flex items-center justify-between font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        <span>{title}</span>
        {action}
      </h4>
      {children}
    </div>
  );
}

function LogStrip() {
  const logs: Array<[string, "ok" | "warn" | "err", string, string, string]> = [
    ["10:42:18.421", "warn", "POST /v1/keys.verify", "iad1", "112ms · 429"],
    ["10:42:18.388", "ok", "POST /v1/keys.verify", "iad1", "8ms · 200"],
    ["10:42:18.341", "ok", "POST /v1/keys.verify", "lhr1", "11ms · 200"],
    ["10:42:18.221", "err", "POST /v1/keys.verify", "gru1", "312ms · 503"],
    ["10:42:18.118", "warn", "POST /v1/keys.verify", "iad1", "9ms · 429"],
    ["10:42:18.014", "ok", "POST /v1/ratelimit/limit", "iad1", "9ms · 200"],
  ];
  return (
    <section className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-2.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs text-fg-muted">
          <strong className="font-medium text-fg">Correlated logs</strong> · matching current query window · 6 of 4,213
        </span>
        <Link to="/app/logs" className="ml-auto font-mono text-[11px] text-fg-muted hover:text-fg">Open in logs explorer →</Link>
      </div>
      {logs.map(([ts, lvl, route, region, res], i) => {
        const lvlCls = lvl === "err" ? "text-red" : lvl === "warn" ? "text-amber" : "text-fg-muted";
        const dot = lvl === "err" ? "bg-red" : lvl === "warn" ? "bg-amber" : "bg-fg-muted";
        return (
          <div key={i} className="grid grid-cols-[120px_50px_1fr_80px_140px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{ts}</span>
            <span className={`inline-flex items-center gap-1 text-[10px] ${lvlCls}`}>
              <span className={`size-1 rounded-full ${dot}`} /> {lvl}
            </span>
            <span className="truncate text-fg">{route}</span>
            <span className="text-fg-dim">{region}</span>
            <span className={`text-right ${lvlCls}`}>{res}</span>
          </div>
        );
      })}
    </section>
  );
}
