import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/slos")({
  component: SlosPage,
});

function SlosPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <div className="mb-6 flex flex-col gap-3">
        {SLOS.map((s, i) => (
          <SloCard key={s.id} slo={s} expanded={i === 0} />
        ))}
      </div>
      <ServiceBudgets />
      <BurnRateAlerts />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Service Level Objectives</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">8</span>
          <span>SLOs</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-red" />
            </span>
            <span className="text-red">1 burning</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber">2 at-risk</span>
          <span className="text-fg-dim">·</span>
          <span>MTTR within budget</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/alerts"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Alerts
        </Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⤓ Export
        </button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New SLO
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    {
      lbl: "Active SLOs",
      v: "8",
      delta: "across 6 services",
      spark: "M0,16 L20,16 L40,15 L60,14 L80,13",
    },
    {
      lbl: "Burning fast",
      v: "1",
      delta: "auth-api · 4× burn",
      color: "red" as const,
      spark: "M0,20 L10,18 L20,16 L30,14 L40,11 L50,9 L60,7 L70,5 L80,3",
    },
    {
      lbl: "At-risk",
      v: "2",
      delta: "db-query · drain-delivery",
      color: "amber" as const,
      spark: "M0,18 L10,17 L20,18 L30,15 L40,16 L50,13 L60,14 L70,10 L80,8",
    },
    {
      lbl: "Within budget",
      v: "5",
      delta: "all healthy · stable",
      color: "green" as const,
      spark: "M0,14 L20,14 L40,13 L60,13 L80,12",
    },
    {
      lbl: "Avg budget remain",
      v: "62",
      unit: "%",
      delta: "↓ 9pp this period",
      spark: "M0,8 L10,9 L20,11 L30,12 L40,13 L50,14 L60,15 L70,17 L80,18",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20 pointer-events-none" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-4 py-2.5">
      <div className="flex flex-wrap items-center gap-1.5">
        {["All", "Burning", "At-risk", "Healthy", "Paused"].map((t, i) => (
          <button
            key={t}
            className={`rounded-md px-2.5 py-1 font-mono text-[11px] ${
              i === 0
                ? "border border-line-strong bg-surface-2 text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
        <span className="mx-2 h-4 w-px bg-line" />
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          service: any
          <span className="text-fg-dim">▾</span>
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[11px] text-fg-muted hover:text-fg">
          owner: any
          <span className="text-fg-dim">▾</span>
        </button>
      </div>
      <div className="flex items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">window</span>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["7d", "30d", "90d"].map((w, i) => (
            <button
              key={w}
              className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                i === 1 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
              }`}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SLO DATA
   ========================================================================= */

type Slo = {
  id: string;
  name: string;
  service: string;
  target: string;
  windowText: string;
  current: string;
  budgetPct: number;
  burnRate: number;
  status: "burning" | "at-risk" | "healthy";
  hint: string;
};

const SLOS: Slo[] = [
  {
    id: "slo_auth_avail",
    name: "API availability",
    service: "auth-api",
    target: "99.95%",
    windowText: "30 days",
    current: "99.94%",
    budgetPct: 12,
    burnRate: 4.0,
    status: "burning",
    hint: "Slightly under target · burning 4× normal · alert paged 47m ago",
  },
  {
    id: "slo_keys_verify_p99",
    name: "p99 latency · POST /v1/keys.verify",
    service: "auth-api",
    target: "< 100ms · 99% of time",
    windowText: "7 days",
    current: "98.2%",
    budgetPct: 78,
    burnRate: 0.6,
    status: "healthy",
    hint: "Steady · slightly slower over weekend",
  },
  {
    id: "slo_webhook_delivery",
    name: "Webhook delivery success rate",
    service: "webhook-worker",
    target: "> 99% delivered (≤ 3 retries)",
    windowText: "30 days",
    current: "99.84%",
    budgetPct: 84,
    burnRate: 0.5,
    status: "healthy",
    hint: "Median deliver in 412ms · 14 customer endpoints flapping",
  },
  {
    id: "slo_db_query_p95",
    name: "Database query latency p95 < 50ms",
    service: "billing-worker",
    target: "99% of queries",
    windowText: "30 days",
    current: "98.4%",
    budgetPct: 32,
    burnRate: 4.2,
    status: "at-risk",
    hint: "Auto-vacuum on `usage_events` · burning quickly since 03:14",
  },
  {
    id: "slo_build_success",
    name: "Build success rate > 95%",
    service: "ci-runner",
    target: "≥ 95% of pushes",
    windowText: "30 days",
    current: "98.2%",
    budgetPct: 92,
    burnRate: 0.3,
    status: "healthy",
    hint: "342 builds · 5 failed · 6 flaky retries",
  },
  {
    id: "slo_drain_delivery",
    name: "Log drain delivery > 99%",
    service: "drain-pipeline",
    target: "> 99% delivered",
    windowText: "30 days",
    current: "98.92%",
    budgetPct: 28,
    burnRate: 3.1,
    status: "at-risk",
    hint: "Datadog drain `dr_42x` flapping · 2.4k events queued",
  },
  {
    id: "slo_cold_start",
    name: "Cold start p99 < 200ms",
    service: "edge-runtime",
    target: "99.5% of cold starts",
    windowText: "30 days",
    current: "99.7%",
    budgetPct: 88,
    burnRate: 0.4,
    status: "healthy",
    hint: "All regions green · gru1 312ms tail (excluded)",
  },
  {
    id: "slo_dashboard_load",
    name: "Customer dashboard load p95 < 2s",
    service: "web-dashboard",
    target: "99% of page loads",
    windowText: "30 days",
    current: "99.34%",
    budgetPct: 71,
    burnRate: 0.7,
    status: "healthy",
    hint: "Median 612ms · LCP improvement after v2.0.131",
  },
];

/* =========================================================================
   SLO CARD — collapsed and expanded
   ========================================================================= */

function SloCard({ slo, expanded }: { slo: Slo; expanded: boolean }) {
  const tone =
    slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green";
  const toneClass =
    slo.status === "burning"
      ? "text-red"
      : slo.status === "at-risk"
      ? "text-amber"
      : "text-green";
  const bgRing =
    slo.status === "burning"
      ? "border-red/30"
      : slo.status === "at-risk"
      ? "border-amber/30"
      : "border-line";
  return (
    <div className={`overflow-hidden rounded-xl border ${bgRing} bg-surface`}>
      <div className="grid grid-cols-[18px_1fr_140px_140px_120px_180px] items-center gap-4 px-5 py-3.5">
        <span
          className={`size-1.5 rounded-full bg-${tone} ${
            slo.status === "burning"
              ? "[box-shadow:0_0_8px_rgba(248,113,113,0.6)]"
              : slo.status === "at-risk"
              ? "[box-shadow:0_0_6px_rgba(251,191,36,0.5)]"
              : ""
          }`}
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[13px] font-medium text-fg">
            <span className="truncate">{slo.name}</span>
            <span className="font-mono text-[10px] text-fg-dim">·</span>
            <span className="truncate font-mono text-[11px] text-fg-muted">{slo.service}</span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-fg-muted">{slo.hint}</div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">target</div>
          <div className="mono-num text-[12px] text-fg">{slo.target}</div>
          <div className="font-mono text-[10px] text-fg-dim">{slo.windowText}</div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">current</div>
          <div className={`mono-num text-[14px] font-semibold ${toneClass}`}>{slo.current}</div>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">budget</span>
            <span className={`mono-num text-[11px] font-semibold ${toneClass}`}>{slo.budgetPct}%</span>
          </div>
          <span className="mt-1 block h-1 overflow-hidden rounded bg-surface-2">
            <span
              className={`block h-full bg-${tone}`}
              style={{ width: `${slo.budgetPct}%` }}
            />
          </span>
        </div>
        <div className="flex items-center justify-end gap-3">
          <span className="text-right">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">burn</span>
            <span className={`block mono-num text-[12px] font-semibold ${toneClass}`}>
              {slo.burnRate.toFixed(1)}×
            </span>
          </span>
          <button className="rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[11px] text-fg-muted hover:text-fg">
            {expanded ? "Collapse" : "Expand"}
          </button>
        </div>
      </div>
      {expanded && <SloDetail slo={slo} />}
    </div>
  );
}

function SloDetail({ slo }: { slo: Slo }) {
  return (
    <div className="border-t border-line bg-canvas/40 px-5 py-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        <BudgetTimeline slo={slo} />
        <BurnRateChart slo={slo} />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        <BurningWindows />
        <SloMeta slo={slo} />
      </div>
    </div>
  );
}

/* 30-day timeline · cells colored green/amber/red by daily budget consumption */
function BudgetTimeline({ slo }: { slo: Slo }) {
  // deterministic cells with last few days bad (matches "burning")
  const cells = Array.from({ length: 30 }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898 + 78.233) * 43758.5453) % 1;
    if (slo.status === "burning") {
      if (i >= 26) return "red" as const;
      if (i >= 22) return r > 0.5 ? "amber" : "green";
      return r > 0.92 ? "amber" : "green";
    }
    if (slo.status === "at-risk") {
      if (i >= 27) return "amber" as const;
      return r > 0.88 ? "amber" : "green";
    }
    return r > 0.95 ? "amber" : "green";
  });
  const cls = (c: typeof cells[number]) =>
    c === "red"
      ? "bg-red/70"
      : c === "amber"
      ? "bg-amber/70"
      : "bg-green/40";
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <div className="text-[12px] font-medium text-fg">Error budget · 30 days</div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            daily consumption · darker = budget eaten
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-green/50" />within
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-amber/70" />burning
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-sm bg-red/70" />exhausted
          </span>
        </div>
      </div>
      <div className="grid gap-0.5" style={{ gridTemplateColumns: "repeat(30, 1fr)" }}>
        {cells.map((c, i) => (
          <div
            key={i}
            className={`aspect-square rounded-[2px] border border-white/[0.02] ${cls(c)}`}
            title={`day ${i + 1}`}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>Apr 1</span>
        <span>Apr 15</span>
        <span>May 1</span>
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2.5 border-t border-line pt-3">
        <Tile lbl="Target" val={slo.target} />
        <Tile lbl="Current" val={slo.current} tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "fg"} />
        <Tile lbl="Budget left" val={`${slo.budgetPct}%`} tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"} />
        <Tile lbl="Days left" val={slo.status === "burning" ? "1.4d" : slo.status === "at-risk" ? "5.8d" : "26d"} />
      </div>
    </div>
  );
}

function Tile({ lbl, val, tone }: { lbl: string; val: string; tone?: "red" | "amber" | "green" | "fg" }) {
  const cls = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
      <div className={`mono-num text-base font-semibold ${cls}`}>{val}</div>
    </div>
  );
}

/* Last-6h burn rate vs. fast-burn / slow-burn thresholds */
function BurnRateChart({ slo }: { slo: Slo }) {
  // burn rate path · ends elevated for burning
  const path =
    slo.status === "burning"
      ? "M0,80 L20,76 L40,72 L60,64 L80,52 L100,42 L120,36 L140,28 L160,24 L180,18 L200,16 L220,14"
      : slo.status === "at-risk"
      ? "M0,80 L20,78 L40,72 L60,68 L80,60 L100,52 L120,46 L140,42 L160,36 L180,30 L200,28 L220,24"
      : "M0,80 L20,80 L40,82 L60,80 L80,78 L100,80 L120,78 L140,80 L160,80 L180,82 L200,80 L220,80";
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <div className="text-[12px] font-medium text-fg">Burn rate · last 6h</div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">vs fast-burn / slow-burn alert thresholds</div>
        </div>
        <span
          className={`mono-num text-[18px] font-semibold leading-none tracking-tight ${
            slo.status === "burning"
              ? "text-red"
              : slo.status === "at-risk"
              ? "text-amber"
              : "text-green"
          }`}
        >
          {slo.burnRate.toFixed(1)}×
        </span>
      </div>
      <svg className="h-[140px] w-full" viewBox="0 0 220 100" preserveAspectRatio="none">
        {[20, 50, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="var(--color-line)" />
        ))}
        {/* fast-burn threshold (14.4×) */}
        <line x1="0" y1="20" x2="220" y2="20" stroke="var(--color-red)" strokeDasharray="3 3" strokeWidth="0.8" opacity="0.7" />
        <text x="218" y="17" textAnchor="end" className="font-mono fill-red" fontSize="7">fast 14.4×</text>
        {/* slow-burn threshold (6×) */}
        <line x1="0" y1="50" x2="220" y2="50" stroke="var(--color-amber)" strokeDasharray="3 3" strokeWidth="0.8" opacity="0.7" />
        <text x="218" y="47" textAnchor="end" className="font-mono fill-amber" fontSize="7">slow 6×</text>
        {/* baseline 1× */}
        <line x1="0" y1="80" x2="220" y2="80" stroke="var(--color-fg-dim)" strokeDasharray="2 3" strokeWidth="0.6" />
        <text x="218" y="89" textAnchor="end" className="font-mono fill-fg-dim" fontSize="7">1×</text>
        {/* burn area */}
        <path
          d={`${path} L220,100 L0,100 Z`}
          fill={
            slo.status === "burning"
              ? "rgba(248,113,113,0.12)"
              : slo.status === "at-risk"
              ? "rgba(251,191,36,0.10)"
              : "rgba(52,211,153,0.08)"
          }
        />
        <path
          d={path}
          fill="none"
          stroke={
            slo.status === "burning"
              ? "var(--color-red)"
              : slo.status === "at-risk"
              ? "var(--color-amber)"
              : "var(--color-green)"
          }
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2.5 border-t border-line pt-3">
        <Tile lbl="1h burn" val={`${(slo.burnRate * 1.1).toFixed(1)}×`} tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"} />
        <Tile lbl="6h burn" val={`${slo.burnRate.toFixed(1)}×`} tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"} />
        <Tile lbl="alert" val={slo.status === "burning" ? "FAST" : slo.status === "at-risk" ? "SLOW" : "—"} tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "fg"} />
      </div>
    </div>
  );
}

function BurningWindows() {
  const rows = [
    {
      ts: "10:14 → 10:42",
      span: "28m",
      cause: "POST /v1/keys.verify p99 spike to 412ms · iad1",
      cost: "4.8% budget",
      sev: "red",
      ref: "INC-2418",
    },
    {
      ts: "08:02 → 08:31",
      span: "29m",
      cause: "5xx burst from gateway after deploy v2.0.132 · rolled back",
      cost: "3.2% budget",
      sev: "red",
      ref: "INC-2417",
    },
    {
      ts: "Apr 28 22:14 → 23:08",
      span: "54m",
      cause: "auth-api elevated tail latency · ap-south-1 cold start",
      cost: "2.1% budget",
      sev: "amber",
      ref: "INC-2401",
    },
  ];
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div>
          <div className="text-[12px] font-medium text-fg">Recent burning windows</div>
          <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            top 3 incidents that consumed budget · last 30d
          </div>
        </div>
        <Link to="/app/incidents" className="text-[11px] text-fg-muted hover:text-fg">
          All incidents →
        </Link>
      </div>
      {rows.map((r) => (
        <div
          key={r.ref}
          className="grid grid-cols-[170px_50px_1fr_100px_70px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs first:border-t-0 hover:bg-surface-2"
        >
          <span className="font-mono text-[10px] text-fg-dim mono-num">{r.ts}</span>
          <span className="mono-num text-[11px] text-fg-muted">{r.span}</span>
          <span className="truncate text-[11px] text-fg-muted">{r.cause}</span>
          <span className={`mono-num text-right text-[11px] ${r.sev === "red" ? "text-red" : "text-amber"}`}>
            -{r.cost}
          </span>
          <Link to="/app/alert" className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">
            {r.ref} →
          </Link>
        </div>
      ))}
    </div>
  );
}

function SloMeta({ slo }: { slo: Slo }) {
  return (
    <div className="rounded-lg border border-line bg-surface p-4">
      <div className="mb-3 text-[12px] font-medium text-fg">Definition</div>
      <dl className="space-y-2 text-xs">
        <KV k="SLI" v="success_rate(http_status < 500)" mono />
        <KV k="numerator" v="count(status < 500)" mono />
        <KV k="denominator" v="count(*)" mono />
        <KV k="window" v={`${slo.windowText} rolling`} />
        <KV k="target" v={slo.target} />
        <KV k="owner" v="@chronark" mono />
        <KV k="page on" v="fast-burn (1h+5m) · slow-burn (6h)" />
        <KV k="last reset" v="Apr 1, 2026" />
      </dl>
      <div className="mt-4 flex gap-2 border-t border-line pt-3">
        <button className="flex-1 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          Pause SLO
        </button>
        <button className="flex-1 rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          Edit threshold
        </button>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1.5 text-[11px] text-fg-muted hover:text-fg">
          ⋯
        </button>
      </div>
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-line py-1.5 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-[11px] text-fg" : "text-[11px] text-fg"}>{v}</span>
    </div>
  );
}

/* =========================================================================
   ERROR BUDGET BY SERVICE
   ========================================================================= */

function ServiceBudgets() {
  const services = [
    { name: "auth-api", pct: 12, status: "red" as const, slos: 2, hint: "1 burning" },
    { name: "billing-worker", pct: 32, status: "amber" as const, slos: 1, hint: "db p95 at-risk" },
    { name: "drain-pipeline", pct: 28, status: "amber" as const, slos: 1, hint: "delivery flapping" },
    { name: "webhook-worker", pct: 84, status: "green" as const, slos: 1, hint: "healthy" },
    { name: "edge-runtime", pct: 88, status: "green" as const, slos: 1, hint: "all regions ok" },
    { name: "ci-runner", pct: 92, status: "green" as const, slos: 1, hint: "98.2% success" },
    { name: "web-dashboard", pct: 71, status: "green" as const, slos: 1, hint: "p95 < 2s" },
    { name: "mail-service", pct: 64, status: "amber" as const, slos: 0, hint: "no SLO yet" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Error budget by service</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Aggregated across all SLOs in the service · 30-day rolling window
          </div>
        </div>
        <Link to="/app/topology" className="text-[11px] text-fg-muted hover:text-fg">
          Topology →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => (
          <div key={s.name} className="bg-surface px-4 py-3.5 hover:bg-surface-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full bg-${s.status}`} />
                <span className="font-mono text-[12px] text-fg">{s.name}</span>
              </div>
              <span className={`mono-num text-[12px] font-semibold ${s.status === "red" ? "text-red" : s.status === "amber" ? "text-amber" : "text-green"}`}>
                {s.pct}%
              </span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full bg-${s.status}`}
                style={{ width: `${s.pct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-dim">
              <span>{s.slos} SLO{s.slos === 1 ? "" : "s"}</span>
              <span>{s.hint}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BURN RATE ALERTS CONFIG
   ========================================================================= */

function BurnRateAlerts() {
  const alerts = [
    {
      id: "br_fast",
      name: "Fast burn",
      window: "1h short · 5m long",
      threshold: "14.4×",
      page: "PagerDuty · oncall-platform",
      slos: ["auth-api availability", "p99 keys.verify"],
      tone: "red" as const,
      hits: "2 fired in last 24h",
    },
    {
      id: "br_slow",
      name: "Slow burn",
      window: "6h short · 30m long",
      threshold: "6×",
      page: "Slack · #oncall",
      slos: ["db query p95", "drain delivery"],
      tone: "amber" as const,
      hits: "5 fired in last 24h",
    },
    {
      id: "br_pre",
      name: "Pre-budget · advisory",
      window: "24h",
      threshold: "1.0× sustained",
      page: "Slack · #slo-watch",
      slos: ["all 8 SLOs"],
      tone: "fg" as const,
      hits: "monitoring · no page",
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Burn rate alert config</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Multi-window, multi-burn-rate alerts that page on-call
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to="/app/runbooks"
            className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg"
          >
            Runbooks
          </Link>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">
            + New alert
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {alerts.map((a) => (
          <div key={a.id} className="bg-surface px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`size-1.5 rounded-full ${
                    a.tone === "red"
                      ? "bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.5)]"
                      : a.tone === "amber"
                      ? "bg-amber"
                      : "bg-fg-muted"
                  }`}
                />
                <span className="text-[13px] font-medium text-fg">{a.name}</span>
              </div>
              <span className="font-mono text-[10px] text-fg-dim">{a.id}</span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px]">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">window</span>
                <span className="mono-num text-[11px] text-fg">{a.window}</span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">threshold</span>
                <span
                  className={`mono-num text-[12px] font-semibold ${
                    a.tone === "red" ? "text-red" : a.tone === "amber" ? "text-amber" : "text-fg"
                  }`}
                >
                  {a.threshold}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">page</span>
                <span className="text-[11px] text-fg">{a.page}</span>
              </div>
            </div>
            <div className="mt-3 border-t border-line pt-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">attached SLOs</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {a.slos.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div
              className={`mt-3 font-mono text-[10px] ${
                a.tone === "red" ? "text-red" : a.tone === "amber" ? "text-amber" : "text-fg-dim"
              }`}
            >
              {a.hits}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
