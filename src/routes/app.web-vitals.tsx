import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/web-vitals")({
  component: WebVitalsPage,
});

function WebVitalsPage() {
  return (
    <>
      <Header />
      <HeroBanner />
      <KpiStrip />
      <SitesTabs />
      <PerRouteTable />
      <RouteDetail />
      <ScoreSummary />
      <Leaderboard />
      <FieldVsLab />
      <RegressionAlerts />
      <Suggestions />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Web Vitals</h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Real-User Monitoring</span>
          <span className="text-fg-dim">·</span>
          <span>
            <strong className="mono-num font-medium text-fg">4.2M</strong> page loads / 24h
          </span>
          <span className="text-fg-dim">·</span>
          <span>all <strong className="font-medium text-fg">4 sites</strong></span>
          <span className="text-fg-dim">·</span>
          <span>
            <strong className="font-medium text-fg">4d</strong> since metric change
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          Last 30 days
        </button>
        <Link
          to="/app/synthetics"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Synthetics
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          Configure
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO BANNER (cyan border, mini sparklines)
   ========================================================================= */

function HeroBanner() {
  const items: Array<[string, string, string]> = [
    ["LCP", "1.42s", "M0,18 L8,16 L16,15 L24,14 L32,12 L40,11 L48,10 L56,9 L64,8 L72,7 L80,6"],
    ["INP", "84ms", "M0,12 L8,13 L16,12 L24,11 L32,10 L40,11 L48,10 L56,9 L64,10 L72,8 L80,7"],
    ["CLS", "0.04", "M0,16 L8,15 L16,16 L24,14 L32,15 L40,12 L48,11 L56,10 L64,9 L72,8 L80,7"],
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.06] via-surface to-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-5">
        <span className="grid size-9 shrink-0 place-items-center rounded-md border border-cyan/30 bg-cyan/10 text-cyan">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m9 11 3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold tracking-tight text-fg">
            75th-percentile LCP is <span className="text-green">1.42s</span> · INP{" "}
            <span className="text-green">84ms</span> · CLS{" "}
            <span className="text-green">0.04</span>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            All <strong className="text-green">GREEN</strong> per Web Vitals thresholds. Field data from{" "}
            <span className="mono-num text-fg">4.2M</span> real visitors over the last 30 days.
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {items.map(([lbl, val, spark]) => (
            <div key={lbl} className="flex items-center gap-2">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{lbl}</div>
                <div className="mono-num text-[14px] font-semibold leading-none tracking-tight text-green">
                  {val}
                </div>
              </div>
              <svg className="h-6 w-16" viewBox="0 0 80 24">
                <path d={spark} fill="none" stroke="var(--color-green)" strokeWidth="1.4" strokeLinejoin="round" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP (8)
   ========================================================================= */

type Tone = "green" | "amber" | "red" | "muted";

function KpiStrip() {
  const items: Array<{ lbl: string; v: string; unit?: string; delta: string; tone?: Tone; spark: string }> = [
    {
      lbl: "Page loads · 24h",
      v: "4.21",
      unit: "M",
      delta: "↑ 8.4% vs prev",
      spark: "M0,18 L10,16 L20,14 L30,15 L40,12 L50,10 L60,9 L70,7 L80,5",
    },
    {
      lbl: "p75 LCP",
      v: "1.42",
      unit: "s",
      delta: "good · target ≤ 2.5s",
      tone: "green",
      spark: "M0,12 L10,11 L20,10 L30,11 L40,9 L50,10 L60,8 L70,9 L80,7",
    },
    {
      lbl: "p75 INP",
      v: "84",
      unit: "ms",
      delta: "good · target ≤ 200ms",
      tone: "green",
      spark: "M0,11 L10,12 L20,10 L30,11 L40,9 L50,11 L60,8 L70,9 L80,7",
    },
    {
      lbl: "p75 CLS",
      v: "0.04",
      delta: "good · target ≤ 0.1",
      tone: "green",
      spark: "M0,10 L10,11 L20,9 L30,11 L40,10 L50,9 L60,8 L70,9 L80,7",
    },
    {
      lbl: "p75 TTFB",
      v: "240",
      unit: "ms",
      delta: "good · target ≤ 800ms",
      tone: "green",
      spark: "M0,12 L10,11 L20,10 L30,11 L40,9 L50,10 L60,8 L70,9 L80,8",
    },
    {
      lbl: "p75 FCP",
      v: "1.10",
      unit: "s",
      delta: "good · target ≤ 1.8s",
      tone: "green",
      spark: "M0,12 L10,11 L20,10 L30,9 L40,10 L50,9 L60,8 L70,7 L80,6",
    },
    {
      lbl: "Bounce rate",
      v: "28",
      unit: "%",
      delta: "↓ 2pp vs prev",
      spark: "M0,10 L10,12 L20,11 L30,13 L40,12 L50,14 L60,13 L70,15 L80,14",
    },
    {
      lbl: "JS errors / session",
      v: "0.04",
      unit: "%",
      delta: "1.7k errors total",
      spark: "M0,16 L10,15 L20,16 L30,15 L40,14 L50,16 L60,15 L70,14 L80,15",
    },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-4 lg:grid-cols-8">
      {items.map((k) => (
        <div key={k.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-3.5 py-3.5 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.lbl}</span>
          <span
            className={`mono-num text-[22px] font-semibold leading-none tracking-tighter ${
              k.tone === "green" ? "text-green" : k.tone === "amber" ? "text-amber" : k.tone === "red" ? "text-red" : "text-fg"
            }`}
          >
            {k.v}
            {k.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span
            className={`mono-num text-[10px] ${
              k.tone === "green" ? "text-green" : k.tone === "amber" ? "text-amber" : k.tone === "red" ? "text-red" : "text-fg-muted"
            }`}
          >
            {k.delta}
          </span>
          <svg className="absolute bottom-2 right-3 h-6 w-16" viewBox="0 0 80 24">
            <path
              d={k.spark}
              fill="none"
              stroke={
                k.tone === "green"
                  ? "var(--color-green)"
                  : k.tone === "amber"
                  ? "var(--color-amber)"
                  : k.tone === "red"
                  ? "var(--color-red)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SITES TABS
   ========================================================================= */

function SitesTabs() {
  const sites: Array<[string, string, boolean]> = [
    ["app.unkey.com", "1.42s LCP · 84ms INP", true],
    ["status.unkey.com", "0.84s LCP · 42ms INP", false],
    ["docs.unkey.com", "1.18s LCP · 62ms INP", false],
    ["marketing-site.unkey.com", "1.62s LCP · 92ms INP", false],
  ];
  return (
    <nav className="mb-4 flex w-max max-w-full flex-wrap items-center gap-1 overflow-x-auto rounded-lg border border-line-strong bg-surface p-[3px]">
      {sites.map(([name, sub, on]) => (
        <button
          key={name}
          className={`flex flex-col items-start gap-px whitespace-nowrap rounded-md px-3 py-1.5 text-xs ${
            on ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
          }`}
        >
          <span className="font-mono text-[11px] font-medium">{name}</span>
          <span className="mono-num text-[9px] text-fg-dim">{sub}</span>
        </button>
      ))}
    </nav>
  );
}

/* =========================================================================
   PER-ROUTE TABLE
   ========================================================================= */

type Status = "good" | "needs" | "poor";

const ROUTES: Array<{
  route: string;
  loads: string;
  lcp: string;
  inp: string;
  cls: string;
  ttfb: string;
  fcp: string;
  bounce: string;
  errs: string;
  status: Status;
  active?: boolean;
}> = [
  { route: "/", loads: "1.41M", lcp: "1.18s", inp: "62ms", cls: "0.02", ttfb: "180ms", fcp: "0.94s", bounce: "32%", errs: "0.02%", status: "good" },
  { route: "/app", loads: "842k", lcp: "1.62s", inp: "94ms", cls: "0.04", ttfb: "240ms", fcp: "1.18s", bounce: "12%", errs: "0.04%", status: "good" },
  { route: "/app/api", loads: "412k", lcp: "1.84s", inp: "110ms", cls: "0.05", ttfb: "260ms", fcp: "1.32s", bounce: "8%", errs: "0.04%", status: "good" },
  { route: "/app/key/:id", loads: "284k", lcp: "4.20s", inp: "248ms", cls: "0.18", ttfb: "412ms", fcp: "1.64s", bounce: "6%", errs: "0.18%", status: "poor", active: true },
  { route: "/app/deploy", loads: "188k", lcp: "1.94s", inp: "118ms", cls: "0.06", ttfb: "280ms", fcp: "1.42s", bounce: "11%", errs: "0.06%", status: "good" },
  { route: "/login", loads: "168k", lcp: "0.94s", inp: "48ms", cls: "0.01", ttfb: "140ms", fcp: "0.78s", bounce: "42%", errs: "0.01%", status: "good" },
  { route: "/signup", loads: "142k", lcp: "1.12s", inp: "56ms", cls: "0.02", ttfb: "160ms", fcp: "0.88s", bounce: "38%", errs: "0.02%", status: "good" },
  { route: "/api/*", loads: "124k", lcp: "—", inp: "—", cls: "—", ttfb: "92ms", fcp: "—", bounce: "—", errs: "0.08%", status: "good" },
  { route: "/onboarding", loads: "98k", lcp: "2.80s", inp: "184ms", cls: "0.09", ttfb: "320ms", fcp: "1.84s", bounce: "18%", errs: "0.04%", status: "needs" },
  { route: "/billing", loads: "84k", lcp: "1.62s", inp: "98ms", cls: "0.04", ttfb: "240ms", fcp: "1.20s", bounce: "14%", errs: "0.03%", status: "good" },
  { route: "/docs/*", loads: "412k", lcp: "1.18s", inp: "68ms", cls: "0.02", ttfb: "180ms", fcp: "0.92s", bounce: "48%", errs: "0.02%", status: "good" },
  { route: "/blog/*", loads: "184k", lcp: "1.42s", inp: "82ms", cls: "0.03", ttfb: "210ms", fcp: "1.04s", bounce: "62%", errs: "0.02%", status: "good" },
  { route: "/pricing", loads: "98k", lcp: "1.32s", inp: "72ms", cls: "0.03", ttfb: "200ms", fcp: "0.98s", bounce: "44%", errs: "0.01%", status: "good" },
  { route: "/changelog", loads: "62k", lcp: "1.28s", inp: "70ms", cls: "0.02", ttfb: "190ms", fcp: "0.96s", bounce: "52%", errs: "0.02%", status: "good" },
];

function StatusBadge({ s }: { s: Status }) {
  const map = {
    good: { label: "good", cls: "border-green/30 bg-green/[0.08] text-green" },
    needs: { label: "needs work", cls: "border-amber/30 bg-amber/[0.08] text-amber" },
    poor: { label: "poor", cls: "border-red/30 bg-red/[0.08] text-red" },
  } as const;
  const m = map[s];
  return (
    <span className={`inline-flex items-center rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${m.cls}`}>
      {m.label}
    </span>
  );
}

function PerRouteTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Per-route performance · app.unkey.com</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 routes · sorted by traffic · click row to expand</div>
        </div>
        <div className="flex items-center gap-1.5">
          {(["LCP", "INP", "CLS", "TTFB", "FCP"] as const).map((m, i) => (
            <button
              key={m}
              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                i === 0 ? "border-cyan/30 bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted hover:text-fg"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-[1.5fr_70px_70px_70px_60px_70px_70px_70px_60px_80px] gap-3 border-b border-line bg-surface-2/40 px-4 py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>route</span>
        <span className="text-right">loads</span>
        <span className="text-right">p75 LCP</span>
        <span className="text-right">p75 INP</span>
        <span className="text-right">CLS</span>
        <span className="text-right">TTFB</span>
        <span className="text-right">FCP</span>
        <span className="text-right">bounce</span>
        <span className="text-right">errs</span>
        <span>status</span>
      </div>
      {ROUTES.map((r) => {
        const tone =
          r.status === "poor"
            ? "text-red"
            : r.status === "needs"
            ? "text-amber"
            : "text-fg";
        return (
          <div
            key={r.route}
            className={`grid grid-cols-[1.5fr_70px_70px_70px_60px_70px_70px_70px_60px_80px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2 ${
              r.active ? "bg-red/[0.04] ring-1 ring-inset ring-red/20" : ""
            }`}
          >
            <span className="truncate text-fg">{r.route}</span>
            <span className="mono-num text-right text-fg-muted">{r.loads}</span>
            <span className={`mono-num text-right ${tone}`}>{r.lcp}</span>
            <span className={`mono-num text-right ${tone}`}>{r.inp}</span>
            <span className={`mono-num text-right ${tone}`}>{r.cls}</span>
            <span className="mono-num text-right text-fg-muted">{r.ttfb}</span>
            <span className="mono-num text-right text-fg-muted">{r.fcp}</span>
            <span className="mono-num text-right text-fg-muted">{r.bounce}</span>
            <span className="mono-num text-right text-fg-muted">{r.errs}</span>
            <span>
              <StatusBadge s={r.status} />
            </span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   ROUTE DETAIL — /app/key/:id
   ========================================================================= */

function RouteDetail() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-red/20 bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-red/[0.04] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.5)]" />
          <h3 className="font-mono text-[13px] font-semibold text-fg">/app/key/:id</h3>
          <StatusBadge s="poor" />
          <span className="font-mono text-[10px] text-fg-muted">
            p75 LCP <span className="text-red">4.20s</span> · 284k loads / 24h
          </span>
        </div>
        <button className="rounded text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        <Histogram label="LCP · ms" buckets={[8, 14, 22, 28, 32, 28, 24, 18, 14, 22, 28, 24]} thresholds={[2500, 4000]} />
        <Histogram label="INP · ms" buckets={[18, 22, 28, 24, 18, 14, 12, 16, 22, 28, 24, 18]} thresholds={[200, 500]} />
        <Histogram label="CLS" buckets={[28, 24, 18, 14, 12, 14, 18, 22, 28, 24, 18, 14]} thresholds={[0.1, 0.25]} />
        <Histogram label="TTFB · ms" buckets={[14, 18, 24, 28, 24, 18, 14, 18, 22, 24, 18, 14]} thresholds={[800, 1800]} />
      </div>

      <div className="border-t border-line p-5">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="text-[12px] font-semibold tracking-tight">p75 LCP · last 30 days</h4>
            <div className="mt-0.5 text-[11px] text-fg-muted">With deploy markers · regression annotated</div>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-fg" /> p75 LCP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-cyan" /> deploy
            </span>
          </div>
        </div>
        <svg className="h-[180px] w-full" viewBox="0 0 800 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => (
            <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />
          ))}
          {[
            [24, "5s"],
            [64, "3.75"],
            [104, "2.5"],
            [144, "1.25"],
          ].map(([y, label]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">
              {label}
            </text>
          ))}
          {/* good band */}
          <rect x="40" y="118" width="760" height="22" fill="rgba(52,211,153,0.04)" />
          {/* needs band */}
          <rect x="40" y="60" width="760" height="58" fill="rgba(251,191,36,0.04)" />
          {/* poor band */}
          <rect x="40" y="20" width="760" height="40" fill="rgba(248,113,113,0.04)" />

          {/* p75 LCP — flat then jump 14d ago */}
          <path
            d="M40,124 L80,122 L120,124 L160,120 L200,122 L240,118 L280,120 L320,124 L360,120 L400,122 L440,118 L460,52 L480,48 L520,46 L560,42 L600,44 L640,46 L680,42 L720,40 L760,38 L800,42"
            fill="none"
            stroke="var(--color-fg)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* threshold lines */}
          <line x1="40" y1="60" x2="800" y2="60" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          <line x1="40" y1="118" x2="800" y2="118" stroke="var(--color-green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

          {/* deploy markers */}
          {[120, 240, 360, 460, 580, 700].map((x) => (
            <g key={x}>
              <line x1={x} y1="20" x2={x} y2="160" stroke="var(--color-cyan)" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
              <circle cx={x} cy="160" r="2.5" fill="var(--color-cyan)" />
            </g>
          ))}
          {/* regression annotation */}
          <line x1="460" y1="20" x2="460" y2="170" stroke="var(--color-red)" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="468" y="22" width="240" height="34" rx="4" fill="var(--color-canvas)" stroke="var(--color-red)" strokeOpacity="0.4" />
          <text x="476" y="36" className="font-mono" fontSize="10" fill="var(--color-red)">
            ↑ regression in v2.0.131
          </text>
          <text x="476" y="50" className="font-mono" fontSize="9" fill="var(--color-fg-muted)">
            14 days ago · p75 LCP +2.6s
          </text>

          {[[80, "Apr 1"], [240, "Apr 8"], [400, "Apr 15"], [560, "Apr 22"], [780, "May 1"]].map(([x, label]) => (
            <text key={String(x)} x={x as number} y="172" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--color-fg-dim)">
              {label}
            </text>
          ))}
        </svg>
        <div className="mt-2 border-t border-line pt-2 text-[11px] text-fg-muted">
          Regression introduced in{" "}
          <Link to="/app/deploy" className="font-mono text-cyan hover:underline">
            v2.0.131
          </Link>{" "}
          · ~14 days ago. p75 LCP went from <span className="font-mono text-fg">1.6s</span> to{" "}
          <span className="font-mono text-red">4.2s</span>.
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-2">
        <ContributorsCard />
        <DeviceCompareCard />
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-[1fr_1fr_1fr]">
        <CountriesCard />
        <BrowsersCard />
        <ConnectionCard />
      </div>

      <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-2">
        <LcpElementCard />
        <LongTasksCard />
      </div>

      <SlowSessionsCard />
    </section>
  );
}

function Histogram({
  label,
  buckets,
  thresholds,
}: {
  label: string;
  buckets: number[];
  thresholds: [number, number];
}) {
  const max = Math.max(...buckets);
  const total = buckets.length;
  const goodCut = Math.floor(total / 3);
  const needsCut = Math.floor((total * 2) / 3);
  return (
    <div className="bg-surface px-4 py-4">
      <div className="mb-2 flex items-baseline justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</h4>
        <span className="mono-num text-[9px] text-fg-dim">
          ≤{thresholds[0]} · ≤{thresholds[1]}
        </span>
      </div>
      <div className="flex h-[100px] items-end gap-1">
        {buckets.map((b, i) => {
          const tone = i < goodCut ? "bg-green" : i < needsCut ? "bg-amber" : "bg-red";
          return (
            <div
              key={i}
              className={`flex-1 rounded-t-sm ${tone} opacity-80`}
              style={{ height: `${(b / max) * 100}%` }}
            />
          );
        })}
      </div>
      <div className="mt-2 flex justify-between font-mono text-[9px] text-fg-dim">
        <span className="text-green">good</span>
        <span className="text-amber">needs</span>
        <span className="text-red">poor</span>
      </div>
    </div>
  );
}

function ContributorsCard() {
  const rows: Array<[string, string, number, boolean]> = [
    ["LCP image (hero)", "1.80s", 80, true],
    ["Render-blocking JS", "1.40s", 62, false],
    ["Server response (TTFB)", "0.41s", 18, false],
    ["CSS parsing", "0.28s", 12, false],
    ["Hydration", "0.18s", 8, false],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">Top contributors to LCP</h4>
      <div className="text-[11px] text-fg-muted mb-3">Breakdown of the median 4.2s LCP for /app/key/:id</div>
      <div className="space-y-2.5">
        {rows.map(([lbl, val, w, hot]) => (
          <div key={lbl} className="grid grid-cols-[160px_1fr_70px] items-center gap-3 text-xs">
            <span className={`truncate ${hot ? "font-medium text-red" : "text-fg"}`}>{lbl}</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full rounded ${hot ? "bg-red" : "bg-fg-muted"}`}
                style={{ width: `${w}%` }}
              />
            </span>
            <span className={`mono-num text-right text-[11px] ${hot ? "text-red" : "text-fg"}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DeviceCompareCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">By device</h4>
      <div className="text-[11px] text-fg-muted mb-3">Mobile vs desktop · p75 LCP</div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
        {[
          { lbl: "Mobile", v: "6.2s", share: "62%", tone: "red" as const },
          { lbl: "Desktop", v: "1.8s", share: "38%", tone: "green" as const },
        ].map((d) => (
          <div key={d.lbl} className="bg-surface px-3.5 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{d.lbl}</div>
            <div className={`mono-num mt-1 text-[20px] font-semibold tracking-tighter ${d.tone === "red" ? "text-red" : "text-green"}`}>
              {d.v}
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">
              {d.share} of traffic ·{" "}
              {d.tone === "red" ? <span className="text-red">POOR</span> : <span className="text-green">GOOD</span>}
            </div>
            <div className="mt-2.5 flex h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${d.tone === "red" ? "bg-red" : "bg-green"}`} style={{ width: d.share }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-[11px] text-amber">
        ⚠ Mobile is <span className="font-mono">3.4×</span> slower than desktop. Consider mobile-first optimization.
      </div>
    </div>
  );
}

function CountriesCard() {
  const countries: Array<[string, string, string, number, Tone]> = [
    ["United States", "🇺🇸", "1.6s", 38, "green"],
    ["Germany", "🇩🇪", "1.8s", 32, "green"],
    ["United Kingdom", "🇬🇧", "1.7s", 28, "green"],
    ["Japan", "🇯🇵", "2.4s", 24, "green"],
    ["France", "🇫🇷", "1.9s", 22, "green"],
    ["India", "🇮🇳", "3.6s", 18, "amber"],
    ["Brazil", "🇧🇷", "4.8s", 14, "amber"],
    ["Canada", "🇨🇦", "1.8s", 12, "green"],
    ["Australia", "🇦🇺", "2.2s", 10, "green"],
    ["Netherlands", "🇳🇱", "1.7s", 8, "green"],
    ["Singapore", "🇸🇬", "2.1s", 6, "green"],
    ["South Korea", "🇰🇷", "2.4s", 4, "green"],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">By country · p75 LCP</h4>
      <div className="text-[11px] text-fg-muted mb-3">Top 12 countries by traffic share</div>
      <div className="space-y-1.5">
        {countries.map(([name, flag, val, share, tone]) => (
          <div key={name} className="grid grid-cols-[20px_1fr_50px_50px] items-center gap-2 text-[11px]">
            <span className="text-[12px] leading-none">{flag}</span>
            <span className="truncate text-fg">{name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${tone === "amber" ? "bg-amber" : tone === "red" ? "bg-red" : "bg-fg-muted"}`}
                style={{ width: `${share * 2.5}%` }}
              />
            </span>
            <span
              className={`mono-num text-right text-[10px] ${
                tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg"
              }`}
            >
              {val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BrowsersCard() {
  const browsers: Array<[string, string, string, Tone]> = [
    ["Chrome", "62%", "1.6s", "green"],
    ["Safari", "22%", "2.1s", "green"],
    ["Firefox", "10%", "1.8s", "green"],
    ["Edge", "6%", "1.7s", "green"],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">By browser</h4>
      <div className="text-[11px] text-fg-muted mb-3">Distribution of LCP samples</div>
      <div className="space-y-3">
        {browsers.map(([b, share, val]) => (
          <div key={b}>
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-[11px] text-fg">{b}</span>
              <span className="mono-num text-[10px] text-fg-muted">
                {share} · <span className="text-green">{val}</span>
              </span>
            </div>
            <div className="grid h-1.5 grid-cols-[3fr_1fr_1fr] gap-px overflow-hidden rounded bg-surface-2">
              <span className="bg-green" />
              <span className="bg-amber/40" />
              <span className="bg-red/30" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ConnectionCard() {
  const conns: Array<[string, string, string, Tone]> = [
    ["WiFi", "62%", "1.4s", "green"],
    ["4G", "28%", "2.1s", "green"],
    ["3G", "8%", "4.6s", "amber"],
    ["slow-3G", "2%", "8.2s", "red"],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">By connection</h4>
      <div className="text-[11px] text-fg-muted mb-3">Network type · p75 LCP</div>
      <div className="space-y-2">
        {conns.map(([c, share, val, tone]) => (
          <div key={c} className="grid grid-cols-[60px_60px_1fr_60px] items-center gap-2 text-[11px]">
            <span className="text-fg">{c}</span>
            <span className="mono-num text-fg-muted">{share}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${
                  tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-fg-muted"
                }`}
                style={{ width: tone === "red" ? "92%" : tone === "amber" ? "62%" : "28%" }}
              />
            </span>
            <span
              className={`mono-num text-right ${
                tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg"
              }`}
            >
              {val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LcpElementCard() {
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">Largest LCP element</h4>
      <div className="text-[11px] text-fg-muted mb-3">The single element responsible for LCP timing</div>
      <div className="rounded-md border border-red/20 bg-red/[0.04] p-3">
        <div className="flex items-start gap-3">
          <div className="size-12 shrink-0 rounded bg-gradient-to-br from-red/40 to-amber/40" />
          <div className="min-w-0 flex-1">
            <code className="block break-all font-mono text-[11px] text-fg">/og-default.png</code>
            <div className="mt-1 flex flex-wrap gap-2 font-mono text-[10px] text-fg-muted">
              <span>1920×1080</span>
              <span className="text-fg-dim">·</span>
              <span className="text-red">412 KB</span>
              <span className="text-fg-dim">·</span>
              <span>PNG</span>
              <span className="text-fg-dim">·</span>
              <span>load 1.62s</span>
            </div>
            <div className="mt-2 flex gap-2">
              <Link to="/app" className="rounded border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] text-cyan hover:bg-cyan/10">
                Optimize image →
              </Link>
              <span className="rounded border border-line-strong bg-surface px-2 py-px font-mono text-[10px] text-fg-muted">
                Convert to AVIF
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
        {[["seen on", "1.4M"], ["above fold", "94%"], ["est. savings", "−1.6s"]].map(([k, v]) => (
          <div key={k} className="bg-surface px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{k}</div>
            <div className="mono-num mt-0.5 text-[14px] font-semibold tracking-tight">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LongTasksCard() {
  const tasks: Array<[string, string, string]> = [
    ["renderKeyDetail", "412ms", "src/app/key/[id]/page.tsx:42"],
    ["@stripe.js → init", "248ms", "third-party"],
    ["hydrateRoot", "184ms", "react-dom/client.js"],
    ["@segment → load", "142ms", "third-party"],
    ["highlight.js → init", "98ms", "src/components/Code.tsx:18"],
    ["framer-motion → init", "82ms", "src/components/Page.tsx:12"],
  ];
  return (
    <div className="bg-surface px-5 py-4">
      <h4 className="mb-2 text-[12px] font-semibold tracking-tight">Long tasks · &gt; 50ms</h4>
      <div className="text-[11px] text-fg-muted mb-3">Top 6 main-thread blockers · sampled from real sessions</div>
      <div className="space-y-1">
        {tasks.map(([name, dur, src]) => (
          <div key={name} className="rounded border border-line bg-surface-2 px-2.5 py-1.5">
            <div className="flex items-baseline justify-between gap-2 text-[11px]">
              <span className="truncate font-mono text-fg">{name}</span>
              <span className="mono-num shrink-0 text-amber">{dur}</span>
            </div>
            <div className="truncate font-mono text-[9px] text-fg-dim">{src}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlowSessionsCard() {
  const sessions: Array<[string, string, string, string, string]> = [
    ["id_2x8Nm9pQ", "🇧🇷 Brazil", "5.8s", "iPhone · Safari", "12s ago"],
    ["id_4mKfJa9p", "🇮🇳 India", "5.2s", "Android · Chrome", "1m ago"],
    ["id_8nR2TqLp", "🇧🇷 Brazil", "4.9s", "iPhone · Safari", "2m ago"],
    ["id_5xVnPlFs", "🇮🇩 Indonesia", "4.7s", "Android · Chrome", "4m ago"],
    ["id_7zJmRb6k", "🇧🇷 Brazil", "4.6s", "Desktop · Firefox", "8m ago"],
    ["id_9wQrKnLm", "🇿🇦 South Africa", "4.4s", "Android · Chrome", "12m ago"],
    ["id_3xQv9Lp7", "🇮🇳 India", "4.2s", "iPhone · Safari", "18m ago"],
    ["id_6tNpQrLm", "🇲🇽 Mexico", "4.1s", "Android · Chrome", "22m ago"],
  ];
  return (
    <div className="border-t border-line bg-surface px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold tracking-tight">Recent slow sessions</h4>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 sessions · p75 LCP &gt; 4s · click to replay</div>
        </div>
        <Link to="/app/replay" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          Open replay →
        </Link>
      </div>
      <div className="grid grid-cols-[120px_1fr_70px_1fr_80px_60px] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>user</span>
        <span>country</span>
        <span className="text-right">LCP</span>
        <span>device</span>
        <span className="text-right">when</span>
        <span></span>
      </div>
      {sessions.map(([uid, country, lcp, device, when]) => (
        <div
          key={uid}
          className="grid grid-cols-[120px_1fr_70px_1fr_80px_60px] items-center gap-3 border-t border-line py-1.5 text-[11px] hover:bg-surface-2"
        >
          <Link to="/app/identity" className="truncate font-mono text-cyan hover:underline">
            {uid}
          </Link>
          <span className="truncate text-fg-muted">{country}</span>
          <span className="mono-num text-right text-red">{lcp}</span>
          <span className="truncate font-mono text-fg-muted">{device}</span>
          <span className="mono-num text-right text-fg-dim">{when}</span>
          <Link to="/app/replay" className="text-right font-mono text-[10px] text-cyan hover:underline">
            replay →
          </Link>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   SCORE SUMMARY
   ========================================================================= */

function ScoreSummary() {
  const scores: Array<[string, number, string]> = [
    ["Performance", 87, "+2 vs main"],
    ["Accessibility", 96, "+1 vs main"],
    ["SEO", 92, "—"],
    ["Best practices", 100, "+4 vs main"],
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {scores.map(([lbl, score, delta]) => {
        const tone = score >= 90 ? "text-green" : score >= 50 ? "text-amber" : "text-red";
        const stroke = score >= 90 ? "var(--color-green)" : score >= 50 ? "var(--color-amber)" : "var(--color-red)";
        const circ = 2 * Math.PI * 28;
        const dash = (score / 100) * circ;
        return (
          <div key={lbl} className="flex items-center gap-4 bg-surface px-5 py-4">
            <svg width="68" height="68" viewBox="0 0 68 68">
              <circle cx="34" cy="34" r="28" fill="none" stroke="var(--color-line-strong)" strokeWidth="4" />
              <circle
                cx="34"
                cy="34"
                r="28"
                fill="none"
                stroke={stroke}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={`${dash} ${circ}`}
                transform="rotate(-90 34 34)"
              />
              <text x="34" y="38" textAnchor="middle" className="font-mono" fontSize="14" fontWeight="600" fill={stroke}>
                {score}
              </text>
            </svg>
            <div>
              <div className="text-[12px] font-semibold tracking-tight text-fg">{lbl}</div>
              <div className="mt-1 font-mono text-[10px] text-fg-muted">
                <span className={tone}>{score >= 90 ? "good" : score >= 50 ? "needs" : "poor"}</span>
                <span className="mx-1.5 text-fg-dim">·</span>
                <span className={delta.startsWith("+") ? "text-green" : "text-fg-dim"}>{delta}</span>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   LEADERBOARD
   ========================================================================= */

function Leaderboard() {
  const teams: Array<[string, string, string, Tone]> = [
    ["dashboard", "1.42s", "↑ 0.18s vs prev", "green"],
    ["docs", "1.18s", "↓ 0.04s", "green"],
    ["marketing", "1.62s", "↑ 0.06s", "green"],
    ["billing", "1.84s", "↑ 0.12s", "green"],
    ["onboarding", "2.80s", "↑ 0.42s", "amber"],
    ["api-gateway", "—", "—", "muted"],
  ];
  const customers: Array<[string, string, string, Tone]> = [
    ["fireworks-ai", "1.18s", "1.28M sessions", "green"],
    ["cal.com", "1.42s", "684k sessions", "green"],
    ["mintlify", "1.62s", "412k sessions", "green"],
    ["midday", "1.84s", "284k sessions", "green"],
    ["dub", "2.40s", "184k sessions", "amber"],
    ["papermark", "1.32s", "142k sessions", "green"],
  ];
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LeaderCard title="By team" sub="p75 LCP · last 7 days" rows={teams} colLabel="team" />
      <LeaderCard title="By customer" sub="Top 6 customers by sessions" rows={customers} colLabel="customer" />
    </section>
  );
}

function LeaderCard({
  title,
  sub,
  rows,
  colLabel,
}: {
  title: string;
  sub: string;
  rows: Array<[string, string, string, Tone]>;
  colLabel: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">{title}</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
        </div>
        <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          All →
        </a>
      </div>
      <div className="grid grid-cols-[24px_1fr_70px_1fr] gap-3 border-b border-line py-1.5 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
        <span>#</span>
        <span>{colLabel}</span>
        <span className="text-right">LCP</span>
        <span>note</span>
      </div>
      {rows.map(([n, val, note, tone], i) => (
        <div key={n} className="grid grid-cols-[24px_1fr_70px_1fr] items-center gap-3 border-t border-line py-1.5 text-[11px] hover:bg-surface-2">
          <span className="mono-num text-fg-dim">{i + 1}</span>
          <span className="truncate font-mono text-fg">{n}</span>
          <span className={`mono-num text-right ${tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg"}`}>
            {val}
          </span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{note}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   FIELD vs LAB
   ========================================================================= */

function FieldVsLab() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-surface-2 px-4 py-2.5">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Field data vs lab data</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Real users (field, this page) vs{" "}
            <Link to="/app/synthetics" className="text-cyan hover:underline">
              synthetic checks
            </Link>{" "}
            (lab)
          </div>
        </div>
        <Link to="/app/synthetics" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          Open synthetics →
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {[
          { lbl: "p75 LCP", field: "1.42s", lab: "0.94s", diff: "+51%", tone: "amber" as const },
          { lbl: "p75 INP", field: "84ms", lab: "62ms", diff: "+35%", tone: "amber" as const },
          { lbl: "p75 TTFB", field: "240ms", lab: "210ms", diff: "+14%", tone: "muted" as const },
        ].map((m) => (
          <div key={m.lbl} className="bg-surface px-5 py-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{m.lbl}</div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">field (real)</div>
                <div className="mono-num mt-0.5 text-[18px] font-semibold tracking-tight">{m.field}</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">lab (probe)</div>
                <div className="mono-num mt-0.5 text-[18px] font-semibold tracking-tight text-fg-muted">{m.lab}</div>
              </div>
            </div>
            <div
              className={`mt-2 font-mono text-[10px] ${
                m.tone === "amber" ? "text-amber" : "text-fg-muted"
              }`}
            >
              lab is {m.diff} faster
              {m.tone === "amber" && " · &gt; 20% gap"}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-amber/[0.04] px-4 py-2.5 text-[11px] text-amber">
        ⚠ Lab is faster than field by &gt; 20% on LCP and INP. Synthetic probes underestimate user-felt latency
        — likely due to local CDN cache hits and faster origin networks.
      </div>
    </section>
  );
}

/* =========================================================================
   REGRESSION ALERTS
   ========================================================================= */

function RegressionAlerts() {
  const alerts: Array<[string, string, string, Tone]> = [
    [
      "/app/key/:id · LCP regression",
      "p75 LCP went from 1.6s to 4.2s after v2.0.131",
      "14d",
      "red",
    ],
    [
      "/onboarding · LCP threshold breach",
      "p75 LCP crossed 2.5s threshold — now in 'needs improvement'",
      "4d",
      "amber",
    ],
    [
      "Mobile p75 LCP exceeds 5s",
      "Mobile users seeing 6.2s on /app/key/:id — desktop is fine at 1.8s",
      "1d",
      "red",
    ],
    [
      "Brazil region degraded",
      "p75 LCP from BR is 4.8s (vs 1.6s US) — possible CDN miss-rate spike",
      "8h",
      "amber",
    ],
  ];
  return (
    <section className="mb-4 rounded-xl border border-line bg-surface p-5">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="text-[13px] font-semibold tracking-tight">Regression alerts</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Auto-detected anomalies in field metrics · last 30 days</div>
        </div>
        <Link to="/app/alerts" className="font-mono text-[11px] text-fg-muted hover:text-fg">
          All alerts →
        </Link>
      </div>
      <div className="space-y-1">
        {alerts.map(([title, sub, when, tone]) => (
          <Link
            key={title}
            to="/app/alerts"
            className={`flex items-start gap-3 rounded-md border px-3 py-2.5 transition-colors hover:bg-surface-2 ${
              tone === "red" ? "border-red/20 bg-red/[0.03]" : "border-amber/20 bg-amber/[0.03]"
            }`}
          >
            <span
              className={`mt-1 size-1.5 shrink-0 rounded-full ${
                tone === "red" ? "bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.5)]" : "bg-amber"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className={`text-[12px] font-medium ${tone === "red" ? "text-red" : "text-amber"}`}>{title}</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
            </div>
            <span className="mono-num shrink-0 font-mono text-[10px] text-fg-dim">{when}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SUGGESTIONS
   ========================================================================= */

function Suggestions() {
  const cards: Array<[string, string, string]> = [
    [
      "Preload hero image",
      "Add <link rel=preload> for /og-default.png — saves ~600ms on LCP for /app/key/:id",
      "−0.6s LCP",
    ],
    [
      "Defer 3rd-party scripts",
      "Stripe, Segment, framer-motion init on idle — currently blocks main thread for 472ms",
      "−0.5s INP",
    ],
    [
      "Lazy-load below-fold",
      "12 components above 4000px viewport are loaded eagerly — defer with React.lazy",
      "−180KB JS",
    ],
    [
      "Use AVIF on /og-* images",
      "Convert 28 PNG hero images to AVIF — average 78% smaller, all browsers supported",
      "−1.2MB / page",
    ],
  ];
  return (
    <section className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
      {cards.map(([title, body, savings]) => (
        <div key={title} className="rounded-xl border border-purple/30 bg-gradient-to-br from-purple/[0.06] via-surface to-surface px-4 py-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-purple">
              Suggestion
            </span>
            <span className="rounded-full border border-purple/30 bg-purple/[0.08] px-1.5 py-px font-mono text-[9px] text-purple">
              {savings}
            </span>
          </div>
          <h4 className="text-[12px] font-semibold tracking-tight">{title}</h4>
          <p className="mt-1.5 text-[11px] leading-snug text-fg-muted">{body}</p>
          <button className="mt-3 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            View fix →
          </button>
        </div>
      ))}
    </section>
  );
}
