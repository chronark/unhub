import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/slos")({
  component: SlosPage,
});

function SlosPage() {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col gap-16 py-10">
      <Header />
      <Hero />
      <ActiveSlos />
      <ServiceBudgets />
      <BurnRateAlerts />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex items-start justify-between gap-8">
      <div className="max-w-2xl">
        <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
          Service Level Objectives
        </h1>
        <p className="mt-3 text-[17px] leading-[1.45] text-fg-muted">
          Eight SLOs across six services. One is burning, two are at risk, the rest are within
          budget.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 pt-2">
        <Link
          to="/v2/alerts"
          className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
        >
          Alerts
        </Link>
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
          Export
        </button>
        <button className="rounded-md bg-fg px-3 py-1.5 text-[13px] font-medium text-canvas hover:bg-fg/90">
          New SLO
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Burning right now</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="rounded-2xl border border-red/30 bg-surface p-8">
          <div className="flex items-center gap-2 text-[13px] text-red">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            <span className="font-mono uppercase tracking-wider">Fast-burn alert</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-fg-muted">paged 47m ago</span>
          </div>
          <h2 className="mt-5 text-[28px] font-semibold leading-[1.15] tracking-tight">
            <span className="text-fg">auth-api availability</span>{" "}
            <span className="text-fg-muted">is consuming budget 4× faster than allowed.</span>
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-[1.5] text-fg-muted">
            At this rate the 30-day error budget runs out in 1.4 days. Latest 5xx burst traced to
            POST <span className="font-mono text-fg">/v1/keys.verify</span> in iad1 after deploy
            v2.0.132 (rolled back).
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link
              to="/v2/incidents"
              className="rounded-md border border-red/40 bg-red/10 px-3 py-1.5 text-[13px] text-red hover:bg-red/15"
            >
              Open incident INC-2418
            </Link>
            <Link
              to="/v2/runbooks"
              className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
            >
              Runbook
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <HeroStat label="Burn rate" value="4.0" unit="×" tone="red" sub="vs 1× normal" />
          <HeroStat label="Budget left" value="12" unit="%" tone="red" sub="1.4d at this rate" />
          <HeroStat label="At-risk SLOs" value="2" tone="amber" sub="db-query · drain-delivery" />
          <HeroStat label="Within budget" value="5" tone="green" sub="all services stable" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  unit,
  tone,
  sub,
}: {
  label: string;
  value: string;
  unit?: string;
  tone: "red" | "amber" | "green" | "fg";
  sub: string;
}) {
  const cls =
    tone === "red"
      ? "text-red"
      : tone === "amber"
      ? "text-amber"
      : tone === "green"
      ? "text-green"
      : "text-fg";
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`mono-num text-[32px] font-semibold leading-none tracking-tight ${cls}`}>
        {value}
        {unit && <span className="ml-0.5 text-[16px] font-normal text-fg-muted">{unit}</span>}
      </span>
      <span className="text-[13px] text-fg-muted">{sub}</span>
    </div>
  );
}

/* =========================================================================
   FILTER BAR + SLO LIST
   ========================================================================= */

function ActiveSlos() {
  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>All objectives</Eyebrow>
          <h3 className="mt-2 text-[20px] font-semibold tracking-tight">
            Eight SLOs, ranked by urgency
          </h3>
        </div>
        <FilterBar />
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {SLOS.map((s, i) => (
          <SloCard key={s.id} slo={s} expanded={i === 0} />
        ))}
      </div>
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-3 text-[13px]">
      <div className="flex items-center gap-1">
        {["All", "Burning", "At-risk", "Healthy", "Paused"].map((t, i) => (
          <button
            key={t}
            className={`rounded-md px-2.5 py-1 ${
              i === 0
                ? "bg-surface-2 text-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <span className="h-4 w-px bg-line" />
      <div className="flex items-center gap-1.5 font-mono text-[12px] text-fg-muted">
        <span>30d</span>
        <span className="text-fg-dim">window</span>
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
  const ring =
    slo.status === "burning"
      ? "border-red/30"
      : slo.status === "at-risk"
      ? "border-amber/25"
      : "border-line";
  return (
    <div className={`overflow-hidden rounded-xl border ${ring} bg-surface`}>
      <div className="grid grid-cols-[8px_1fr_auto_auto] items-center gap-6 px-6 py-5">
        <span className={`size-2 rounded-full bg-${tone}`} />
        <div className="min-w-0">
          <div className="flex items-baseline gap-3 text-[16px] font-medium text-fg">
            <span className="truncate">{slo.name}</span>
            <span className="font-mono text-[12px] text-fg-muted">{slo.service}</span>
          </div>
          <div className="mt-1.5 truncate text-[13px] text-fg-muted">{slo.hint}</div>
        </div>
        <div className="flex items-center gap-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Current
            </div>
            <div className={`mono-num mt-0.5 text-[18px] font-semibold ${toneClass}`}>
              {slo.current}
            </div>
            <div className="mono-num text-[12px] text-fg-dim">target {slo.target}</div>
          </div>
          <div className="w-[140px]">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                Budget
              </span>
              <span className={`mono-num text-[14px] font-semibold ${toneClass}`}>
                {slo.budgetPct}%
              </span>
            </div>
            <span className="mt-2 block h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full bg-${tone}`}
                style={{ width: `${slo.budgetPct}%` }}
              />
            </span>
            <div className={`mono-num mt-1.5 text-[12px] ${toneClass}`}>
              {slo.burnRate.toFixed(1)}× burn
            </div>
          </div>
        </div>
        <button className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
          {expanded ? "Collapse" : "Expand"}
        </button>
      </div>
      {expanded && <SloDetail slo={slo} />}
    </div>
  );
}

function SloDetail({ slo }: { slo: Slo }) {
  return (
    <div className="border-t border-line bg-canvas/40 px-6 py-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <BudgetTimeline slo={slo} />
        <BurnRateChart slo={slo} />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <BurningWindows />
        <SloMeta slo={slo} />
      </div>
    </div>
  );
}

/* 30-day timeline · cells colored green/amber/red by daily budget consumption */
function BudgetTimeline({ slo }: { slo: Slo }) {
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
    c === "red" ? "bg-red/70" : c === "amber" ? "bg-amber/70" : "bg-green/40";
  return (
    <div>
      <Eyebrow>Error budget · 30 days</Eyebrow>
      <div className="mt-3 flex items-end justify-between gap-6">
        <p className="text-[14px] text-fg-muted">Daily consumption — darker means more eaten.</p>
        <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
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
      <div
        className="mt-5 grid gap-1"
        style={{ gridTemplateColumns: "repeat(30, 1fr)" }}
      >
        {cells.map((c, i) => (
          <div key={i} className={`aspect-square rounded ${cls(c)}`} title={`day ${i + 1}`} />
        ))}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-dim">
        <span>Apr 1</span>
        <span>Apr 15</span>
        <span>May 1</span>
      </div>
      <div className="mt-7 grid grid-cols-4 gap-6">
        <Tile lbl="Target" val={slo.target} />
        <Tile
          lbl="Current"
          val={slo.current}
          tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "fg"}
        />
        <Tile
          lbl="Budget left"
          val={`${slo.budgetPct}%`}
          tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"}
        />
        <Tile
          lbl="Days left"
          val={slo.status === "burning" ? "1.4d" : slo.status === "at-risk" ? "5.8d" : "26d"}
        />
      </div>
    </div>
  );
}

function Tile({
  lbl,
  val,
  tone,
}: {
  lbl: string;
  val: string;
  tone?: "red" | "amber" | "green" | "fg";
}) {
  const cls =
    tone === "red"
      ? "text-red"
      : tone === "amber"
      ? "text-amber"
      : tone === "green"
      ? "text-green"
      : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{lbl}</span>
      <span className={`mono-num text-[18px] font-semibold ${cls}`}>{val}</span>
    </div>
  );
}

/* Last-6h burn rate vs. fast-burn / slow-burn thresholds */
function BurnRateChart({ slo }: { slo: Slo }) {
  const path =
    slo.status === "burning"
      ? "M0,80 L20,76 L40,72 L60,64 L80,52 L100,42 L120,36 L140,28 L160,24 L180,18 L200,16 L220,14"
      : slo.status === "at-risk"
      ? "M0,80 L20,78 L40,72 L60,68 L80,60 L100,52 L120,46 L140,42 L160,36 L180,30 L200,28 L220,24"
      : "M0,80 L20,80 L40,82 L60,80 L80,78 L100,80 L120,78 L140,80 L160,80 L180,82 L200,80 L220,80";
  return (
    <div>
      <Eyebrow>Burn rate · last 6h</Eyebrow>
      <div className="mt-3 flex items-baseline justify-between gap-6">
        <p className="text-[14px] text-fg-muted">Compared with fast-burn and slow-burn alerts.</p>
        <span
          className={`mono-num text-[26px] font-semibold leading-none tracking-tight ${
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
      <svg className="mt-5 h-[160px] w-full" viewBox="0 0 220 100" preserveAspectRatio="none">
        {[20, 50, 80].map((y) => (
          <line key={y} x1="0" y1={y} x2="220" y2={y} stroke="var(--color-line)" />
        ))}
        <line
          x1="0"
          y1="20"
          x2="220"
          y2="20"
          stroke="var(--color-red)"
          strokeDasharray="3 3"
          strokeWidth="0.8"
          opacity="0.7"
        />
        <text x="218" y="17" textAnchor="end" className="font-mono fill-red" fontSize="7">
          fast 14.4×
        </text>
        <line
          x1="0"
          y1="50"
          x2="220"
          y2="50"
          stroke="var(--color-amber)"
          strokeDasharray="3 3"
          strokeWidth="0.8"
          opacity="0.7"
        />
        <text x="218" y="47" textAnchor="end" className="font-mono fill-amber" fontSize="7">
          slow 6×
        </text>
        <line
          x1="0"
          y1="80"
          x2="220"
          y2="80"
          stroke="var(--color-fg-dim)"
          strokeDasharray="2 3"
          strokeWidth="0.6"
        />
        <text x="218" y="89" textAnchor="end" className="font-mono fill-fg-dim" fontSize="7">
          1×
        </text>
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
      <div className="mt-7 grid grid-cols-3 gap-6">
        <Tile
          lbl="1h burn"
          val={`${(slo.burnRate * 1.1).toFixed(1)}×`}
          tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"}
        />
        <Tile
          lbl="6h burn"
          val={`${slo.burnRate.toFixed(1)}×`}
          tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "green"}
        />
        <Tile
          lbl="Alert"
          val={slo.status === "burning" ? "FAST" : slo.status === "at-risk" ? "SLOW" : "—"}
          tone={slo.status === "burning" ? "red" : slo.status === "at-risk" ? "amber" : "fg"}
        />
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
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Recent burning windows</Eyebrow>
          <p className="mt-2 text-[14px] text-fg-muted">
            Top three incidents that consumed budget in the last 30 days.
          </p>
        </div>
        <Link to="/v2/incidents" className="text-[13px] text-fg-muted hover:text-fg">
          All incidents →
        </Link>
      </div>
      <div className="mt-5">
        {rows.map((r, idx) => (
          <div
            key={r.ref}
            className={`grid grid-cols-[200px_1fr_120px_90px] items-center gap-6 py-4 text-[13px] ${
              idx === 0 ? "" : "border-t border-line"
            }`}
          >
            <div>
              <div className="mono-num text-[13px] text-fg">{r.ts}</div>
              <div className="mono-num text-[12px] text-fg-dim">{r.span}</div>
            </div>
            <span className="truncate text-fg-muted">{r.cause}</span>
            <span
              className={`mono-num text-right ${r.sev === "red" ? "text-red" : "text-amber"}`}
            >
              -{r.cost}
            </span>
            <Link
              to="/v2/alert"
              className="text-right font-mono text-[12px] text-fg-muted hover:text-fg"
            >
              {r.ref} →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

function SloMeta({ slo }: { slo: Slo }) {
  return (
    <div>
      <Eyebrow>Definition</Eyebrow>
      <dl className="mt-5 flex flex-col">
        <KV k="SLI" v="success_rate(http_status < 500)" mono />
        <KV k="numerator" v="count(status < 500)" mono />
        <KV k="denominator" v="count(*)" mono />
        <KV k="window" v={`${slo.windowText} rolling`} />
        <KV k="target" v={slo.target} />
        <KV k="owner" v="@chronark" mono />
        <KV k="page on" v="fast-burn (1h+5m) · slow-burn (6h)" />
        <KV k="last reset" v="Apr 1, 2026" />
      </dl>
      <div className="mt-6 flex gap-2">
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
          Pause
        </button>
        <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
          Edit threshold
        </button>
      </div>
    </div>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-b border-line py-3 last:border-b-0">
      <span className="text-[13px] text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-[13px] text-fg" : "text-[13px] text-fg"}>{v}</span>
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
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Error budget by service</Eyebrow>
          <h3 className="mt-2 text-[20px] font-semibold tracking-tight">
            Aggregated 30-day budget across owners
          </h3>
        </div>
        <Link to="/v2/topology" className="text-[13px] text-fg-muted hover:text-fg">
          Topology →
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {services.map((s, i) => (
          <div
            key={s.name}
            className={`grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-5 ${
              i === 0 || i === 1 ? "" : "border-t border-line"
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className={`size-2 rounded-full bg-${s.status}`} />
              <span className="font-mono text-[14px] text-fg">{s.name}</span>
            </div>
            <span
              className={`mono-num text-[18px] font-semibold ${
                s.status === "red"
                  ? "text-red"
                  : s.status === "amber"
                  ? "text-amber"
                  : "text-green"
              }`}
            >
              {s.pct}%
            </span>
            <span className="col-span-2 block h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full bg-${s.status}`}
                style={{ width: `${s.pct}%` }}
              />
            </span>
            <span className="font-mono text-[12px] text-fg-dim">
              {s.slos} SLO{s.slos === 1 ? "" : "s"}
            </span>
            <span className="text-right text-[12px] text-fg-muted">{s.hint}</span>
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
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>Burn rate alert config</Eyebrow>
          <h3 className="mt-2 text-[20px] font-semibold tracking-tight">
            Multi-window alerts that page on-call
          </h3>
        </div>
        <div className="flex gap-2">
          <Link
            to="/v2/runbooks"
            className="rounded-md px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg"
          >
            Runbooks
          </Link>
          <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">
            New alert
          </button>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {alerts.map((a) => (
          <div
            key={a.id}
            className="rounded-xl border border-line bg-surface p-6"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`size-2 rounded-full ${
                    a.tone === "red"
                      ? "bg-red"
                      : a.tone === "amber"
                      ? "bg-amber"
                      : "bg-fg-muted"
                  }`}
                />
                <span className="text-[16px] font-medium text-fg">{a.name}</span>
              </div>
              <span className="font-mono text-[11px] text-fg-dim">{a.id}</span>
            </div>
            <div
              className={`mono-num mt-5 text-[28px] font-semibold leading-none tracking-tight ${
                a.tone === "red"
                  ? "text-red"
                  : a.tone === "amber"
                  ? "text-amber"
                  : "text-fg"
              }`}
            >
              {a.threshold}
            </div>
            <div className="mt-1.5 text-[13px] text-fg-muted">{a.window}</div>

            <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5 text-[13px]">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Pages
                </span>
                <span className="text-fg">{a.page}</span>
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                  Attached
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {a.slos.map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div
              className={`mt-5 font-mono text-[11px] ${
                a.tone === "red"
                  ? "text-red"
                  : a.tone === "amber"
                  ? "text-amber"
                  : "text-fg-dim"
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

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </span>
  );
}
