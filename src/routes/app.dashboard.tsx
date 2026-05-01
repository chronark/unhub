import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/dashboard")({
  component: DashboardEditor,
});

function DashboardEditor() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_56px]">
      <div className="flex min-w-0 flex-col gap-4">
        <Toolbar />
        <FilterChips />
        <WidgetGrid />
        <BottomBar />
      </div>
      <WidgetLibrary />
    </div>
  );
}

function Toolbar() {
  return (
    <section className="sticky top-0 z-20 -mx-7 border-b border-line bg-canvas/85 px-7 pb-3 pt-1 backdrop-blur">
      <div className="mb-2 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/app/dashboards" className="hover:text-fg">Dashboards</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">API health overview</span>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="grid size-7 place-items-center rounded border border-line-strong bg-surface text-amber" aria-label="Star">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
            <path d="m8 1.5 1.91 4.62 4.99.4-3.8 3.27 1.16 4.86L8 12.13l-4.27 2.52L4.9 9.79l-3.8-3.27 4.99-.4Z" />
          </svg>
        </button>
        <input
          defaultValue="API health overview"
          className="min-w-[260px] flex-1 rounded-md border border-transparent bg-transparent px-2 py-1 text-[20px] font-semibold tracking-tight text-fg outline-none hover:border-line focus:border-line-strong focus:bg-surface"
        />
        <span className="rounded-full border border-line-strong bg-surface px-2 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">v14</span>

        <div className="ml-auto flex flex-wrap items-center gap-2">
          <ToolbarPicker label="$env" value="production" />
          <ToolbarPicker label="$api" value="production-api" />
          <ToolbarPicker label="$region" value="all" />
          <span className="hidden h-5 w-px bg-line lg:block" />
          <TimeRange />
          <RefreshDropdown />
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs hover:bg-surface-2">Share</button>
          <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs hover:bg-surface-2">
            <span className="text-base leading-none text-fg-muted">+</span> Add widget
          </button>
          <button className="inline-flex items-center gap-1.5 rounded-md border border-cyan/40 bg-cyan/[0.08] px-2.5 py-1.5 text-xs text-cyan hover:bg-cyan/[0.14]">
            <span className="size-1.5 rounded-full bg-cyan" /> Edit layout
          </button>
        </div>
      </div>
    </section>
  );
}

function ToolbarPicker({ label, value }: { label: string; value: string }) {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2 py-1.5 font-mono text-[11px] hover:bg-surface-2">
      <span className="text-fg-muted">{label}=</span>
      <span className="text-fg">{value}</span>
      <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
        <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
      </svg>
    </button>
  );
}

function TimeRange() {
  const ranges = ["1h", "6h", "24h", "7d", "30d", "Custom"];
  return (
    <div className="flex items-center gap-px overflow-hidden rounded-md border border-line-strong bg-surface">
      {ranges.map((r) => (
        <button
          key={r}
          className={`px-2 py-1.5 font-mono text-[11px] ${r === "24h" ? "bg-fg text-canvas" : "text-fg-muted hover:bg-surface-2 hover:text-fg"}`}
        >
          {r === "Custom" ? r : `Last ${r}`}
        </button>
      ))}
    </div>
  );
}

function RefreshDropdown() {
  return (
    <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2 py-1.5 font-mono text-[11px] text-fg-muted hover:text-fg">
      <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M8 2.5a5.487 5.487 0 0 0-4.131 1.869l1.204 1.204A.25.25 0 0 1 4.896 6H1.25A.25.25 0 0 1 1 5.75V2.104a.25.25 0 0 1 .427-.177l1.38 1.38A7.001 7.001 0 0 1 14.95 7.16a.75.75 0 1 1-1.49.178A5.501 5.501 0 0 0 8 2.5Z" /></svg>
      Refresh: <span className="text-fg">1m</span>
    </button>
  );
}

function FilterChips() {
  const chips: Array<[string, string, "cyan" | "muted"]> = [
    ["env", "production", "cyan"],
    ["api", "production-api", "cyan"],
    ["region", "iad1, lhr1, bom1, gru1", "muted"],
    ["status", "all", "muted"],
    ["customer", "*", "muted"],
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Filters</span>
      {chips.map(([k, v, color]) => (
        <span
          key={k}
          className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] ${color === "cyan" ? "border-cyan/30 bg-cyan/[0.05] text-cyan" : "border-line-strong bg-surface text-fg-muted"}`}
        >
          <span className="text-[10px] opacity-80">{k}:</span>
          <span className={color === "cyan" ? "text-cyan" : "text-fg"}>{v}</span>
          <span className="text-[10px] opacity-60">×</span>
        </span>
      ))}
      <button className="rounded-md border border-dashed border-line-strong bg-transparent px-2 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface">+ filter</button>
      <span className="ml-auto flex items-center gap-2 font-mono text-[11px] text-fg-dim">
        <span className="size-1.5 rounded-full bg-green" /> live · 4,213 events/s
      </span>
    </div>
  );
}

function Panel({
  title,
  span,
  children,
  height,
  badge,
  link,
  linkTo,
  linkHref,
}: {
  title: string;
  span: 3 | 4 | 6 | 12;
  children: React.ReactNode;
  height?: string;
  badge?: React.ReactNode;
  link?: string;
  linkTo?: "/app/logs" | "/app/alerts";
  linkHref?: string;
}) {
  const colCls =
    span === 12
      ? "col-span-12"
      : span === 6
      ? "col-span-12 lg:col-span-6"
      : span === 4
      ? "col-span-12 md:col-span-6 lg:col-span-4"
      : "col-span-6 md:col-span-3";
  return (
    <div className={`group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface ${colCls}`}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-1 rounded-full bg-fg-dim opacity-0 transition-opacity group-hover:opacity-100" />
          <h3 className="truncate text-[12px] font-semibold tracking-tight text-fg">{title}</h3>
          {badge}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {link &&
            (linkTo ? (
              <Link to={linkTo} className="font-mono text-[10px] text-fg-muted hover:text-fg">
                {link} →
              </Link>
            ) : (
              <a href={linkHref || "#"} className="font-mono text-[10px] text-fg-muted hover:text-fg">
                {link} →
              </a>
            ))}
          <button className="grid size-5 place-items-center rounded text-fg-dim hover:bg-surface-2 hover:text-fg" aria-label="Options">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-5.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
            </svg>
          </button>
        </div>
      </div>
      <div className={`flex flex-1 flex-col px-3.5 py-3 ${height || ""}`}>{children}</div>
    </div>
  );
}

function WidgetGrid() {
  return (
    <section className="grid grid-cols-12 gap-4">
      {/* row 1 — 4 KPI big numbers */}
      <Panel title="Verifications · 24h" span={3}>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Last 24h</span>
        <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter">14.2 <span className="text-[14px] font-normal text-fg-muted tracking-tight">M</span></div>
        <span className="mt-2 mono-num text-[11px] text-green">↑ 8.2% vs prev 24h</span>
        <svg className="mt-auto h-7 w-full" viewBox="0 0 100 28" preserveAspectRatio="none">
          <path d="M0,22 L10,20 L20,18 L30,20 L40,16 L50,14 L60,12 L70,10 L80,8 L90,6 L100,4" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
        </svg>
      </Panel>
      <Panel title="p99 latency" span={3}>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">All routes</span>
        <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter">87 <span className="text-[14px] font-normal text-fg-muted tracking-tight">ms</span></div>
        <span className="mt-2 mono-num text-[11px] text-green">↓ 4ms vs 24h avg</span>
        <svg className="mt-auto h-7 w-full" viewBox="0 0 100 28" preserveAspectRatio="none">
          <path d="M0,12 L10,10 L20,14 L30,12 L40,16 L50,12 L60,14 L70,10 L80,12 L90,8 L100,10" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
        </svg>
      </Panel>
      <Panel title="Error rate" span={3}>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">5xx · 24h</span>
        <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter">0.02 <span className="text-[14px] font-normal text-fg-muted tracking-tight">%</span></div>
        <span className="mt-2 mono-num text-[11px] text-fg-muted">2,847 of 14M</span>
        <div className="mt-auto flex h-6 items-end gap-px">
          {[3, 4, 2, 5, 3, 4, 7, 5, 4, 3, 6, 4, 3, 5, 3, 4, 6, 4, 5, 3, 4, 6, 4, 3].map((h, i) => (
            <span key={i} className="flex-1 rounded-[1px] bg-fg-muted" style={{ height: `${h * 10}%` }} />
          ))}
        </div>
      </Panel>
      <Panel title="Active keys" span={3}>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Verified · last 7d</span>
        <div className="mt-2 mono-num text-[32px] font-semibold leading-none tracking-tighter">3,418</div>
        <span className="mt-2 mono-num text-[11px] text-fg-muted">+ 142 new this week</span>
        <span className="mt-auto inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-dim">
          <span className="size-1 rounded-full bg-green" /> 38 customers
        </span>
      </Panel>

      {/* row 2 — verifications-over-time + status-codes-stack */}
      <Panel title="Verifications over time" span={6} badge={<Legend items={[["us-east-1", "var(--color-fg)"], ["eu-west-1", "var(--color-fg-muted)"], ["ap-south-1", "var(--color-fg-dim)"], ["sa-east-1", "var(--color-blue)"]]} />}>
        <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          {[[24, "5k"], [64, "3.75k"], [104, "2.5k"], [144, "1.25k"]].map(([y, label]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">{label}</text>
          ))}
          {[[80, "00"], [200, "06"], [320, "12"], [440, "18"], [560, "24"]].map(([x, label]) => (
            <text key={String(x)} x={x as number} y="172" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">{label}</text>
          ))}
          {/* sa-east-1 (blue, lowest) */}
          <path d="M40,140 L80,138 L120,140 L160,136 L200,134 L240,132 L280,130 L320,128 L360,124 L400,122 L440,120 L480,118 L520,116 L560,114 L600,112"
                fill="none" stroke="var(--color-blue)" strokeWidth="1.4" />
          {/* ap-south-1 */}
          <path d="M40,118 L80,114 L120,116 L160,108 L200,104 L240,100 L280,96 L320,90 L360,86 L400,82 L440,78 L480,72 L520,68 L560,64 L600,60"
                fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
          {/* eu-west-1 */}
          <path d="M40,90 L80,86 L120,82 L160,74 L200,68 L240,62 L280,56 L320,50 L360,46 L400,42 L440,38 L480,34 L520,30 L560,28 L600,24"
                fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
          {/* us-east-1 */}
          <path d="M40,68 L80,60 L120,54 L160,48 L200,40 L240,32 L280,28 L320,22 L360,18 L400,14 L440,12 L480,10 L520,8 L560,8 L600,6"
                fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
        </svg>
        <div className="mt-2 grid grid-cols-4 gap-2 border-t border-line pt-2.5">
          {[["Total", "14.2 M"], ["Peak", "5,142 rps"], ["Avg", "3,892 rps"], ["Drop", "0"]].map(([k, v]) => (
            <div key={k}>
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{k}</span>
              <div className="mono-num text-[12px] font-semibold tracking-tight text-fg">{v}</div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Status code breakdown" span={6} badge={<Legend items={[["2xx", "var(--color-fg-muted)"], ["4xx", "var(--color-amber)"], ["5xx", "var(--color-red)"]]} />}>
        <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          {/* 2xx baseline area */}
          <path d="M40,30 L80,28 L120,32 L160,28 L200,26 L240,30 L280,28 L320,32 L360,28 L400,30 L440,28 L480,32 L520,30 L560,28 L600,30 L600,160 L40,160 Z" fill="rgba(161,161,170,0.18)" />
          <path d="M40,30 L80,28 L120,32 L160,28 L200,26 L240,30 L280,28 L320,32 L360,28 L400,30 L440,28 L480,32 L520,30 L560,28 L600,30" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
          {/* 4xx narrow band */}
          <path d="M40,148 L80,146 L120,148 L160,144 L200,146 L240,142 L280,144 L320,140 L360,142 L400,138 L440,140 L480,136 L520,138 L560,134 L600,132 L600,160 L40,160 Z" fill="rgba(251,191,36,0.18)" />
          <path d="M40,148 L80,146 L120,148 L160,144 L200,146 L240,142 L280,144 L320,140 L360,142 L400,138 L440,140 L480,136 L520,138 L560,134 L600,132" fill="none" stroke="var(--color-amber)" strokeWidth="1.2" />
          {/* 5xx tiny */}
          <path d="M40,158 L80,158 L120,156 L160,158 L200,158 L240,156 L280,144 L320,158 L360,158 L400,158 L440,158 L480,158 L520,156 L560,158 L600,158" fill="none" stroke="var(--color-red)" strokeWidth="1.2" />
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2.5">
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">2xx</span><div className="mono-num text-[12px] font-semibold text-fg">14.18 M</div></div>
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">4xx</span><div className="mono-num text-[12px] font-semibold text-amber">28.4 k</div></div>
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">5xx</span><div className="mono-num text-[12px] font-semibold text-red">2,847</div></div>
        </div>
      </Panel>

      {/* row 3 — percentiles + top routes + region health */}
      <Panel title="Latency percentiles" span={4} badge={<Legend items={[["p50", "var(--color-fg-dim)"], ["p95", "var(--color-fg-muted)"], ["p99", "var(--color-fg)"]]} />}>
        <svg className="h-[150px] w-full" viewBox="0 0 400 150" preserveAspectRatio="none">
          {[20, 60, 100, 130].map((y) => <line key={y} x1="36" y1={y} x2="400" y2={y} stroke="var(--color-line)" />)}
          {[[24, "100"], [64, "75"], [104, "50"], [134, "25"]].map(([y, label]) => (
            <text key={String(y)} x="30" y={y as number} textAnchor="end" className="font-mono" fontSize="8" fill="var(--color-fg-dim)">{label}</text>
          ))}
          <path d="M36,40 L80,42 L120,38 L160,40 L200,38 L240,42 L280,40 L320,38 L360,40 L400,38" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" />
          <path d="M36,80 L80,82 L120,80 L160,82 L200,80 L240,82 L280,80 L320,78 L360,80 L400,80" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" />
          <path d="M36,120 L80,122 L120,118 L160,120 L200,122 L240,118 L280,120 L320,118 L360,120 L400,118" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" />
        </svg>
        <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2.5">
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p50</span><div className="mono-num text-[12px] font-semibold">9 ms</div></div>
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p95</span><div className="mono-num text-[12px] font-semibold">52 ms</div></div>
          <div><span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p99</span><div className="mono-num text-[12px] font-semibold">87 ms</div></div>
        </div>
      </Panel>

      <Panel title="Top routes" span={4}>
        <div className="grid grid-cols-[1fr_60px_50px] gap-2 pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>route</span>
          <span className="text-right">req/s</span>
          <span className="text-right">p99</span>
        </div>
        {([
          ["GET /v1/keys.verify", 76, "3,201", "12ms"],
          ["POST /v1/keys", 22, "1,842", "47ms"],
          ["GET /v1/ratelimit", 19, "1,624", "8ms"],
          ["GET /v1/api.list", 11, "942", "18ms"],
          ["POST /v1/ratelimit/limit", 8, "681", "14ms"],
          ["GET /v1/analytics", 4, "324", "142ms", true],
        ] as Array<[string, number, string, string, boolean?]>).map(([path, share, rps, p99, amber]) => (
          <div key={path} className="grid grid-cols-[1fr_60px_50px] items-center gap-2 border-t border-line py-1.5 text-[11px]">
            <span className="truncate font-mono text-[11px] text-fg">{path}</span>
            <span className={`mono-num text-right ${amber ? "text-amber" : "text-fg"}`}>{rps}</span>
            <span className={`mono-num text-right ${amber ? "text-amber" : "text-fg-muted"}`}>{p99}</span>
            <span className="col-span-3 -mt-1 h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full rounded ${amber ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${share}%` }} />
            </span>
          </div>
        ))}
      </Panel>

      <Panel title="Region health" span={4}>
        <div className="grid grid-cols-2 gap-2.5">
          {([
            ["us-east-1", "iad1", "984", "38ms", false],
            ["eu-west-1", "lhr1", "612", "44ms", false],
            ["ap-south-1", "bom1", "412", "82ms", true],
            ["sa-east-1", "gru1", "176", "94ms", false],
          ] as Array<[string, string, string, string, boolean]>).map(([name, code, rps, p99, amber]) => (
            <div key={name} className="rounded-lg border border-line bg-surface-2 px-3 py-2.5">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full ${amber ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" : "bg-green"}`} />
                <span className="font-mono text-[11px] text-fg">{name}</span>
                <span className="ml-auto font-mono text-[9px] uppercase tracking-wider text-fg-dim">{code}</span>
              </div>
              <div className="mt-2 grid grid-cols-2 gap-x-2 font-mono text-[10px] text-fg-muted">
                <span><span className="text-fg">{rps}</span> rps</span>
                <span className={amber ? "text-amber" : ""}><span className={amber ? "text-amber" : "text-fg"}>{p99}</span> p99</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-auto pt-2 font-mono text-[10px] text-fg-dim">avg latency 9ms · 4/4 healthy</div>
      </Panel>

      {/* row 4 — top consumers + recent alerts */}
      <Panel title="Top consumers" span={6}>
        <div className="grid grid-cols-[24px_1fr_80px_70px] gap-3 border-b border-line pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span /><span>customer</span><span className="text-right">req · 24h</span><span>trend</span>
        </div>
        {([
          [1, "fireworks-ai", "ws_fireworks_xa3", "2.13 M", "M0,12 L10,11 L20,10 L30,8 L40,7 L50,6 L60,5 L70,4 L80,3"],
          [2, "cal.com", "ws_calcom_92k", "1.84 M", "M0,10 L10,11 L20,9 L30,10 L40,8 L50,9 L60,7 L70,8 L80,6"],
          [3, "mintlify", "ws_mintlify_pl", "1.21 M", "M0,8 L10,9 L20,7 L30,9 L40,8 L50,7 L60,9 L70,8 L80,7"],
          [4, "midday", "ws_midday_q4n", "842 k", "M0,14 L10,12 L20,13 L30,11 L40,12 L50,10 L60,11 L70,9 L80,8"],
          [5, "dub", "ws_dub_sf2", "601 k", "M0,12 L10,12 L20,11 L30,12 L40,10 L50,11 L60,10 L70,11 L80,10"],
          [6, "papermark", "ws_papermark_88x", "412 k", "M0,12 L10,11 L20,12 L30,11 L40,10 L50,11 L60,9 L70,10 L80,9"],
          [7, "formbricks", "ws_formbricks_72b", "288 k", "M0,14 L10,13 L20,14 L30,12 L40,13 L50,11 L60,12 L70,10 L80,11"],
          [8, "languine", "ws_languine_94c", "218 k", "M0,16 L10,14 L20,15 L30,13 L40,14 L50,12 L60,13 L70,11 L80,12"],
        ] as Array<[number, string, string, string, string]>).map(([rank, name, sub, req, spark]) => (
          <div key={rank} className="grid grid-cols-[24px_1fr_80px_70px] items-center gap-3 border-t border-line py-1.5 text-[11px] hover:bg-surface-2">
            <span className="mono-num text-[10px] text-fg-dim">#{rank}</span>
            <div className="min-w-0">
              <div className="truncate font-medium text-fg">{name}</div>
              <div className="truncate font-mono text-[10px] text-fg-muted">{sub}</div>
            </div>
            <span className="mono-num text-right text-fg">{req}</span>
            <svg className="h-5 w-full" viewBox="0 0 80 16">
              <path d={spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.2" />
            </svg>
          </div>
        ))}
      </Panel>

      <Panel title="Recent alerts" span={6} link="All alerts" linkHref="/app/alerts">
        {([
          ["sa-east-1 cold start regression", "p99 cold-start crossed 300ms threshold", "warn", "amber", "12m ago"],
          ["fireworks-ai 4xx spike", "429 ratelimited 412 in last 5m", "warn", "amber", "47m ago"],
          ["postgres-replica-eu lag", "lag 4.2s · streaming OK", "info", "blue", "1h"],
          ["disk pressure · iad1-04", "disk usage 88% on cache pod", "ok", "muted", "3h"],
        ] as Array<[string, string, string, string, string]>).map(([title, sub, lvl, color, ago], i) => (
          <div key={i} className="grid grid-cols-[1fr_60px] items-start gap-3 border-t border-line py-2 first:border-t-0">
            <div className="flex min-w-0 items-start gap-2.5">
              <span className={`mt-1 size-1.5 shrink-0 rounded-full ${color === "amber" ? "bg-amber [box-shadow:0_0_6px_rgba(251,191,36,0.5)]" : color === "red" ? "bg-red" : color === "blue" ? "bg-blue" : "bg-fg-muted"}`} />
              <div className="min-w-0">
                <div className="truncate text-[12px] font-medium text-fg">{title}</div>
                <div className="truncate font-mono text-[10px] text-fg-muted">{sub}</div>
              </div>
              <span className={`shrink-0 rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${color === "amber" ? "border-amber/30 bg-amber/[0.06] text-amber" : color === "red" ? "border-red/30 bg-red/[0.06] text-red" : color === "blue" ? "border-blue/30 bg-blue/[0.06] text-blue" : "border-line-strong bg-surface-2 text-fg-muted"}`}>{lvl}</span>
            </div>
            <span className="mono-num text-right text-[10px] text-fg-dim">{ago}</span>
          </div>
        ))}
      </Panel>

      {/* row 5 — log tail full-width */}
      <Panel title="Live log tail" span={12} link="Open logs" linkTo="/app/logs" badge={<span className="ml-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-fg-muted"><span className="size-1.5 rounded-full bg-green" /> tailing</span>}>
        <div className="grid grid-cols-[120px_50px_1fr_140px_70px_70px] gap-3 border-b border-line pb-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>timestamp</span>
          <span>lvl</span>
          <span>route · key</span>
          <span>identity</span>
          <span className="text-right">latency</span>
          <span className="text-right">result</span>
        </div>
        {([
          ["10:42:18.421", "warn", "POST /v1/keys.verify", "k_2pLwSm…", "—", "iad1", "112ms", "429 · ratelimited"],
          ["10:42:18.388", "ok", "POST /v1/keys.verify", "k_3xQv9Lp…", "fireworks-ai", "iad1", "8ms", "200 · valid"],
          ["10:42:18.341", "ok", "POST /v1/keys.verify", "k_8nR2Tq…", "cal.com", "lhr1", "11ms", "200 · valid"],
          ["10:42:18.221", "err", "POST /v1/keys.verify", "k_1aBcDe…", "—", "gru1", "312ms", "503 · 5xx"],
          ["10:42:18.118", "warn", "POST /v1/keys.verify", "k_2pLwSm…", "—", "iad1", "9ms", "429 · ratelimited"],
          ["10:42:18.014", "ok", "POST /v1/keys.verify", "k_3xQv9Lp…", "fireworks-ai", "iad1", "9ms", "200 · valid"],
          ["10:42:17.991", "warn", "GET /v1/keys.verify", "k_old_test…", "—", "iad1", "4ms", "401 · expired"],
          ["10:42:17.872", "ok", "POST /v1/ratelimit/limit", "k_4mKfJa…", "midday", "iad1", "7ms", "200 · valid"],
        ] as Array<[string, string, string, string, string, string, string, string]>).map(([ts, lvl, route, key, id, _region, lat, res], i) => {
          const lvlCls = lvl === "err" ? "text-red" : lvl === "warn" ? "text-amber" : "text-fg-muted";
          const dot = lvl === "err" ? "bg-red" : lvl === "warn" ? "bg-amber" : "bg-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[120px_50px_1fr_140px_70px_70px] items-center gap-3 border-t border-line py-1 font-mono text-[11px] hover:bg-surface-2">
              <span className="text-fg-dim mono-num">{ts}</span>
              <span className={`inline-flex items-center gap-1 text-[10px] ${lvlCls}`}>
                <span className={`size-1 rounded-full ${dot}`} /> {lvl}
              </span>
              <span className="truncate">
                <span className="text-fg-muted">{route}</span>
                <span className="ml-2 text-fg">{key}</span>
              </span>
              <span className="truncate text-fg-muted">{id}</span>
              <span className="text-right text-fg-muted">{lat}</span>
              <span className={`text-right ${lvlCls}`}>{res}</span>
            </div>
          );
        })}
      </Panel>
    </section>
  );
}

function Legend({ items }: { items: Array<[string, string]> }) {
  return (
    <span className="ml-2 hidden items-center gap-2.5 font-mono text-[10px] text-fg-muted lg:inline-flex">
      {items.map(([label, color]) => (
        <span key={label} className="inline-flex items-center gap-1">
          <span className="inline-block size-1.5 rounded-sm" style={{ background: color }} />
          {label}
        </span>
      ))}
    </span>
  );
}

const WIDGET_TYPES: Array<[string, React.ReactNode]> = [
  ["number", <NumIcon key="number" />],
  ["line", <LineIcon key="line" />],
  ["bar", <BarIcon key="bar" />],
  ["area", <AreaIcon key="area" />],
  ["stack", <StackIcon key="stack" />],
  ["gauge", <GaugeIcon key="gauge" />],
  ["table", <TableIcon key="table" />],
  ["log", <LogIcon key="log" />],
  ["list", <ListIcon key="list" />],
  ["geo", <GeoIcon key="geo" />],
  ["heatmap", <HeatmapIcon key="heatmap" />],
  ["flame", <FlameIcon key="flame" />],
];

function WidgetLibrary() {
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 flex flex-col items-stretch gap-1 rounded-xl border border-line bg-surface p-1.5">
        <div className="px-1 pb-1 pt-1 text-center font-mono text-[9px] uppercase tracking-wider text-fg-dim">add</div>
        {WIDGET_TYPES.map(([name, icon]) => (
          <button
            key={name}
            className="group flex h-10 flex-col items-center justify-center gap-0.5 rounded-md border border-transparent text-fg-muted hover:border-line hover:bg-surface-2 hover:text-fg"
            title={`Add ${name} widget`}
          >
            {icon}
            <span className="font-mono text-[8px] uppercase tracking-wider">{name}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

function BottomBar() {
  return (
    <div className="sticky bottom-3 z-10 mt-2 flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface/90 px-3 py-2 backdrop-blur">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Layout</span>
      <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">12 widgets · 5 rows</span>
      <span className="ml-3 text-[11px] text-fg-muted">Auto-saved 12s ago · <a href="#" className="hover:text-fg">view history</a></span>
      <div className="ml-auto flex flex-wrap gap-1.5">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted hover:bg-surface-2 hover:text-fg">Set as default</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted hover:bg-surface-2 hover:text-fg">Save as new</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-xs text-fg-muted hover:bg-surface-2 hover:text-fg">Export JSON</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">Save</button>
      </div>
    </div>
  );
}

/* —————————————————— widget icons (tiny inline SVG) —————————————————— */
function NumIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <text x="3" y="11" fontSize="11" fontFamily="var(--font-mono)" fill="currentColor" stroke="none">42</text>
    </svg>
  );
}
function LineIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 11 L5 7 L8 9 L11 4 L15 6" />
    </svg>
  );
}
function BarIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
      <rect x="2" y="6" width="2.5" height="6" />
      <rect x="6" y="3" width="2.5" height="9" />
      <rect x="10" y="8" width="2.5" height="4" />
    </svg>
  );
}
function AreaIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M1 11 L5 7 L8 9 L11 4 L15 6 L15 12 L1 12 Z" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}
function StackIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
      <rect x="2" y="9" width="12" height="2" opacity="0.4" />
      <rect x="2" y="6" width="12" height="2" opacity="0.6" />
      <rect x="2" y="3" width="12" height="2" />
    </svg>
  );
}
function GaugeIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M2 11 A6 6 0 0 1 14 11" />
      <path d="M8 11 L11 6" />
    </svg>
  );
}
function TableIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="1.5" y="2.5" width="13" height="9" />
      <path d="M1.5 5 L14.5 5" />
      <path d="M6 2.5 L6 11.5" />
    </svg>
  );
}
function LogIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.2">
      <path d="M2 4 L14 4 M2 7 L10 7 M2 10 L12 10" />
    </svg>
  );
}
function ListIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
      <circle cx="3" cy="4" r="1" />
      <circle cx="3" cy="7" r="1" />
      <circle cx="3" cy="10" r="1" />
      <rect x="6" y="3" width="8" height="2" opacity="0.6" />
      <rect x="6" y="6" width="6" height="2" opacity="0.6" />
      <rect x="6" y="9" width="7" height="2" opacity="0.6" />
    </svg>
  );
}
function GeoIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="8" cy="7" r="5.5" />
      <path d="M2.5 7 L13.5 7 M8 1.5 A6 8 0 0 1 8 12.5 M8 1.5 A6 8 0 0 0 8 12.5" />
    </svg>
  );
}
function HeatmapIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
      {[0, 1, 2].map((y) => [0, 1, 2, 3].map((x) => (
        <rect key={`${x}-${y}`} x={x * 3.5 + 1.5} y={y * 3 + 2.5} width="2.5" height="2.5" opacity={0.2 + ((x + y) % 4) * 0.2} />
      )))}
    </svg>
  );
}
function FlameIcon() {
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
      <rect x="2" y="2" width="12" height="2" opacity="0.85" />
      <rect x="2" y="5" width="7" height="2" opacity="0.7" />
      <rect x="9" y="5" width="5" height="2" opacity="0.55" />
      <rect x="2" y="8" width="4" height="2" opacity="0.55" />
      <rect x="6" y="8" width="3" height="2" opacity="0.4" />
      <rect x="9" y="8" width="3" height="2" opacity="0.4" />
    </svg>
  );
}
