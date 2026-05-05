import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/web-vitals")({
  component: WebVitalsPage,
});

function WebVitalsPage() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Headline />
      <HeroStats />
      <SitesSection />
      <RoutesSection />
      <RegressionSection />
      <BreakdownSection />
      <LabSection />
      <ScoresSection />
      <LeaderboardSection />
      <AlertsSection />
      <SuggestionsSection />
    </div>
  );
}

/* =========================================================================
   Shared
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {sub && <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

type Tone = "green" | "amber" | "red" | "muted";
type Status = "good" | "needs" | "poor";

function toneText(t: Tone | undefined) {
  return t === "green" ? "text-green" : t === "amber" ? "text-amber" : t === "red" ? "text-red" : "text-fg";
}

function StatusBadge({ s }: { s: Status }) {
  const map = {
    good: "border-green/30 bg-green/[0.08] text-green",
    needs: "border-amber/30 bg-amber/[0.08] text-amber",
    poor: "border-red/30 bg-red/[0.08] text-red",
  } as const;
  const label = s === "good" ? "good" : s === "needs" ? "needs work" : "poor";
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${map[s]}`}>
      {label}
    </span>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <Eyebrow>Real-User Monitoring</Eyebrow>
          <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tighter text-fg">
            Web Vitals
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
            Field performance from <span className="mono-num text-fg">4.2M</span> real page loads
            across <span className="text-fg">4 sites</span> over the last 30 days.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Last 30 days
          </button>
          <Link
            to="/v2/synthetics"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Synthetics
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Configure
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HEADLINE INSIGHT
   ========================================================================= */

function Headline() {
  return (
    <section>
      <Eyebrow>Today</Eyebrow>
      <h2 className="mt-3 max-w-3xl text-[28px] font-semibold leading-snug tracking-tight text-fg">
        All three Core Web Vitals are <span className="text-green">passing</span>, but
        <span className="text-red"> /v2/key/:id</span> regressed to a 4.2s LCP after release{" "}
        <Link to="/v2/deploy" className="text-cyan hover:underline">v2.0.131</Link> 14 days ago.
      </h2>
      <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-fg-muted">
        That single route accounts for 284k loads / 24h and disproportionately impacts mobile users
        in Brazil and India.
      </p>
    </section>
  );
}

/* =========================================================================
   HERO STATS — 3 large numbers
   ========================================================================= */

function HeroStats() {
  const items: Array<{ lbl: string; val: string; unit?: string; target: string; spark: string }> = [
    {
      lbl: "p75 LCP",
      val: "1.42",
      unit: "s",
      target: "Largest Contentful Paint · target ≤ 2.5s",
      spark: "M0,18 L10,16 L20,15 L30,14 L40,12 L50,11 L60,10 L70,9 L80,8",
    },
    {
      lbl: "p75 INP",
      val: "84",
      unit: "ms",
      target: "Interaction to Next Paint · target ≤ 200ms",
      spark: "M0,12 L10,13 L20,12 L30,11 L40,10 L50,11 L60,10 L70,9 L80,8",
    },
    {
      lbl: "p75 CLS",
      val: "0.04",
      target: "Cumulative Layout Shift · target ≤ 0.1",
      spark: "M0,16 L10,15 L20,16 L30,14 L40,15 L50,12 L60,11 L70,10 L80,9",
    },
  ];

  return (
    <section>
      <Eyebrow>Core Web Vitals · 75th percentile</Eyebrow>
      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-3">
        {items.map((k) => (
          <div key={k.lbl}>
            <div className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">{k.lbl}</div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-green">
                {k.val}
              </span>
              {k.unit && <span className="text-[18px] font-normal text-fg-muted">{k.unit}</span>}
            </div>
            <svg className="mt-4 h-8 w-32" viewBox="0 0 80 24">
              <path d={k.spark} fill="none" stroke="var(--color-green)" strokeWidth="1.4" strokeLinejoin="round" />
            </svg>
            <p className="mt-3 text-[13px] text-fg-muted">{k.target}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SITES
   ========================================================================= */

function SitesSection() {
  const sites: Array<{ name: string; lcp: string; inp: string; on: boolean }> = [
    { name: "app.unkey.com", lcp: "1.42s", inp: "84ms", on: true },
    { name: "status.unkey.com", lcp: "0.84s", inp: "42ms", on: false },
    { name: "docs.unkey.com", lcp: "1.18s", inp: "62ms", on: false },
    { name: "marketing-site.unkey.com", lcp: "1.62s", inp: "92ms", on: false },
  ];
  return (
    <section>
      <Eyebrow>Sites</Eyebrow>
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {sites.map((s) => (
          <button
            key={s.name}
            className={`flex flex-col gap-3 px-5 py-4 text-left transition-colors ${
              s.on ? "bg-surface-2" : "bg-surface hover:bg-surface-2"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[13px] text-fg">{s.name}</span>
              {s.on && <span className="size-1.5 rounded-full bg-cyan" />}
            </div>
            <div className="flex gap-5 font-mono text-[11px] text-fg-muted">
              <span>LCP <span className="mono-num text-fg">{s.lcp}</span></span>
              <span>INP <span className="mono-num text-fg">{s.inp}</span></span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ROUTES TABLE
   ========================================================================= */

const ROUTES: Array<{
  route: string;
  loads: string;
  lcp: string;
  inp: string;
  cls: string;
  status: Status;
  active?: boolean;
}> = [
  { route: "/", loads: "1.41M", lcp: "1.18s", inp: "62ms", cls: "0.02", status: "good" },
  { route: "/v2", loads: "842k", lcp: "1.62s", inp: "94ms", cls: "0.04", status: "good" },
  { route: "/v2/api", loads: "412k", lcp: "1.84s", inp: "110ms", cls: "0.05", status: "good" },
  { route: "/v2/key/:id", loads: "284k", lcp: "4.20s", inp: "248ms", cls: "0.18", status: "poor", active: true },
  { route: "/v2/deploy", loads: "188k", lcp: "1.94s", inp: "118ms", cls: "0.06", status: "good" },
  { route: "/login", loads: "168k", lcp: "0.94s", inp: "48ms", cls: "0.01", status: "good" },
  { route: "/signup", loads: "142k", lcp: "1.12s", inp: "56ms", cls: "0.02", status: "good" },
  { route: "/onboarding", loads: "98k", lcp: "2.80s", inp: "184ms", cls: "0.09", status: "needs" },
  { route: "/billing", loads: "84k", lcp: "1.62s", inp: "98ms", cls: "0.04", status: "good" },
  { route: "/docs/*", loads: "412k", lcp: "1.18s", inp: "68ms", cls: "0.02", status: "good" },
  { route: "/blog/*", loads: "184k", lcp: "1.42s", inp: "82ms", cls: "0.03", status: "good" },
  { route: "/pricing", loads: "98k", lcp: "1.32s", inp: "72ms", cls: "0.03", status: "good" },
];

function RoutesSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Routes"
        title="Per-route performance"
        sub="12 routes on app.unkey.com, sorted by traffic. Anomalies shown inline."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_90px_90px_90px_70px_90px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Route</span>
          <span className="text-right">Loads</span>
          <span className="text-right">p75 LCP</span>
          <span className="text-right">p75 INP</span>
          <span className="text-right">CLS</span>
          <span>Status</span>
        </div>
        {ROUTES.map((r) => {
          const tone =
            r.status === "poor" ? "text-red" : r.status === "needs" ? "text-amber" : "text-fg";
          return (
            <div
              key={r.route}
              className={`grid grid-cols-[2fr_90px_90px_90px_70px_90px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${
                r.active ? "bg-red/[0.04]" : ""
              }`}
            >
              <span className="truncate font-mono text-fg">{r.route}</span>
              <span className="mono-num text-right text-fg-muted">{r.loads}</span>
              <span className={`mono-num text-right ${tone}`}>{r.lcp}</span>
              <span className={`mono-num text-right ${tone}`}>{r.inp}</span>
              <span className={`mono-num text-right ${tone}`}>{r.cls}</span>
              <span>
                <StatusBadge s={r.status} />
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   REGRESSION FOCUS — /v2/key/:id
   ========================================================================= */

function RegressionSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Regression · /v2/key/:id"
        title="p75 LCP jumped from 1.6s to 4.2s 14 days ago"
        sub="Released in v2.0.131. Field data shows the regression is concentrated on mobile devices and emerging-market networks."
        action={
          <Link
            to="/v2/deploy"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Open deploy
          </Link>
        }
      />

      <div className="rounded-xl border border-line bg-surface p-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <Eyebrow>p75 LCP · last 30 days</Eyebrow>
            <p className="mt-1 text-[13px] text-fg-muted">Deploy markers in cyan, regression in red.</p>
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-fg" /> p75 LCP
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-cyan" /> deploy
            </span>
          </div>
        </div>
        <svg className="h-[200px] w-full" viewBox="0 0 800 180" preserveAspectRatio="none">
          {[20, 60, 100, 140].map((y) => (
            <line key={y} x1="40" y1={y} x2="800" y2={y} stroke="var(--color-line)" />
          ))}
          {[
            [24, "5s"],
            [64, "3.75"],
            [104, "2.5"],
            [144, "1.25"],
          ].map(([y, label]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">
              {label}
            </text>
          ))}
          <rect x="40" y="118" width="760" height="22" fill="rgba(52,211,153,0.04)" />
          <rect x="40" y="60" width="760" height="58" fill="rgba(251,191,36,0.04)" />
          <rect x="40" y="20" width="760" height="40" fill="rgba(248,113,113,0.04)" />

          <path
            d="M40,124 L80,122 L120,124 L160,120 L200,122 L240,118 L280,120 L320,124 L360,120 L400,122 L440,118 L460,52 L480,48 L520,46 L560,42 L600,44 L640,46 L680,42 L720,40 L760,38 L800,42"
            fill="none"
            stroke="var(--color-fg)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="40" y1="60" x2="800" y2="60" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          <line x1="40" y1="118" x2="800" y2="118" stroke="var(--color-green)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />

          {[120, 240, 360, 460, 580, 700].map((x) => (
            <g key={x}>
              <line x1={x} y1="20" x2={x} y2="160" stroke="var(--color-cyan)" strokeWidth="1" strokeDasharray="2 3" opacity="0.4" />
              <circle cx={x} cy="160" r="2.5" fill="var(--color-cyan)" />
            </g>
          ))}
          <line x1="460" y1="20" x2="460" y2="170" stroke="var(--color-red)" strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="476" y="36" className="font-mono" fontSize="11" fill="var(--color-red)">
            v2.0.131 · +2.6s
          </text>

          {[[80, "Apr 1"], [240, "Apr 8"], [400, "Apr 15"], [560, "Apr 22"], [780, "May 1"]].map(([x, label]) => (
            <text key={String(x)} x={x as number} y="174" textAnchor="middle" className="font-mono" fontSize="10" fill="var(--color-fg-dim)">
              {label}
            </text>
          ))}
        </svg>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        <Histogram label="LCP · ms" buckets={[8, 14, 22, 28, 32, 28, 24, 18, 14, 22, 28, 24]} />
        <Histogram label="INP · ms" buckets={[18, 22, 28, 24, 18, 14, 12, 16, 22, 28, 24, 18]} />
        <Histogram label="CLS" buckets={[28, 24, 18, 14, 12, 14, 18, 22, 28, 24, 18, 14]} />
        <Histogram label="TTFB · ms" buckets={[14, 18, 24, 28, 24, 18, 14, 18, 22, 24, 18, 14]} />
      </div>
    </section>
  );
}

function Histogram({ label, buckets }: { label: string; buckets: number[] }) {
  const max = Math.max(...buckets);
  const total = buckets.length;
  const goodCut = Math.floor(total / 3);
  const needsCut = Math.floor((total * 2) / 3);
  return (
    <div className="bg-surface px-5 py-5">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mt-4 flex h-[88px] items-end gap-1">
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
      <div className="mt-3 flex justify-between font-mono text-[10px] text-fg-dim">
        <span className="text-green">good</span>
        <span className="text-amber">needs</span>
        <span className="text-red">poor</span>
      </div>
    </div>
  );
}

/* =========================================================================
   BREAKDOWNS
   ========================================================================= */

function BreakdownSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Where the time goes"
        title="Breakdowns for /v2/key/:id"
        sub="Top contributors and audience segments behind the 4.2s LCP."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Contributors />
        <DeviceCompare />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Countries />
        <Browsers />
        <Connections />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LcpElement />
        <LongTasks />
      </div>
      <SlowSessions />
    </section>
  );
}

function Contributors() {
  const rows: Array<[string, string, number, boolean]> = [
    ["LCP image (hero)", "1.80s", 80, true],
    ["Render-blocking JS", "1.40s", 62, false],
    ["Server response (TTFB)", "0.41s", 18, false],
    ["CSS parsing", "0.28s", 12, false],
    ["Hydration", "0.18s", 8, false],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Top contributors to LCP</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Median 4.2s broken down</h4>
      <div className="mt-6 space-y-4">
        {rows.map(([lbl, val, w, hot]) => (
          <div key={lbl} className="grid grid-cols-[1fr_80px] items-center gap-4">
            <div>
              <div className="flex items-baseline justify-between text-[13px]">
                <span className={hot ? "font-medium text-red" : "text-fg"}>{lbl}</span>
                <span className={`mono-num text-[12px] ${hot ? "text-red" : "text-fg-muted"}`}>{val}</span>
              </div>
              <div className="mt-1.5 h-1 overflow-hidden rounded bg-surface-2">
                <span
                  className={`block h-full ${hot ? "bg-red" : "bg-fg-muted"}`}
                  style={{ width: `${w}%` }}
                />
              </div>
            </div>
            <div />
          </div>
        ))}
      </div>
    </div>
  );
}

function DeviceCompare() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Device</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">
        Mobile is <span className="text-red">3.4×</span> slower than desktop
      </h4>
      <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
        {[
          { lbl: "Mobile", v: "6.2s", share: "62%", tone: "red" as const },
          { lbl: "Desktop", v: "1.8s", share: "38%", tone: "green" as const },
        ].map((d) => (
          <div key={d.lbl} className="bg-surface px-5 py-5">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{d.lbl}</div>
            <div className={`mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter ${d.tone === "red" ? "text-red" : "text-green"}`}>
              {d.v}
            </div>
            <div className="mt-3 font-mono text-[11px] text-fg-muted">{d.share} of traffic</div>
            <div className="mt-3 flex h-1 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${d.tone === "red" ? "bg-red" : "bg-green"}`} style={{ width: d.share }} />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[13px] text-fg-muted">
        Mobile-first optimization is the highest-leverage fix.
      </p>
    </div>
  );
}

function Countries() {
  const countries: Array<[string, string, string, number, Tone]> = [
    ["United States", "🇺🇸", "1.6s", 38, "green"],
    ["Germany", "🇩🇪", "1.8s", 32, "green"],
    ["United Kingdom", "🇬🇧", "1.7s", 28, "green"],
    ["Japan", "🇯🇵", "2.4s", 24, "green"],
    ["France", "🇫🇷", "1.9s", 22, "green"],
    ["India", "🇮🇳", "3.6s", 18, "amber"],
    ["Brazil", "🇧🇷", "4.8s", 14, "amber"],
    ["Canada", "🇨🇦", "1.8s", 12, "green"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Country</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Top 8 by traffic</h4>
      <div className="mt-6 space-y-3">
        {countries.map(([name, flag, val, share, tone]) => (
          <div key={name} className="grid grid-cols-[20px_1fr_1fr_50px] items-center gap-3 text-[13px]">
            <span className="text-[14px] leading-none">{flag}</span>
            <span className="truncate text-fg">{name}</span>
            <span className="h-1 overflow-hidden rounded bg-surface-2">
              <span
                className={`block h-full ${tone === "amber" ? "bg-amber" : "bg-fg-muted"}`}
                style={{ width: `${share * 2.5}%` }}
              />
            </span>
            <span className={`mono-num text-right text-[12px] ${toneText(tone)}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Browsers() {
  const browsers: Array<[string, string, string]> = [
    ["Chrome", "62%", "1.6s"],
    ["Safari", "22%", "2.1s"],
    ["Firefox", "10%", "1.8s"],
    ["Edge", "6%", "1.7s"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Browser</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Sample distribution</h4>
      <div className="mt-6 space-y-5">
        {browsers.map(([b, share, val]) => (
          <div key={b}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="text-fg">{b}</span>
              <span className="mono-num text-[12px] text-fg-muted">
                {share} · <span className="text-green">{val}</span>
              </span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: share }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Connections() {
  const conns: Array<[string, string, string, Tone]> = [
    ["WiFi", "62%", "1.4s", "green"],
    ["4G", "28%", "2.1s", "green"],
    ["3G", "8%", "4.6s", "amber"],
    ["slow-3G", "2%", "8.2s", "red"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Connection</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Network type · p75 LCP</h4>
      <div className="mt-6 space-y-3">
        {conns.map(([c, share, val, tone]) => (
          <div key={c} className="grid grid-cols-[60px_1fr_60px] items-center gap-3 text-[13px]">
            <span className="text-fg">{c}</span>
            <span className="font-mono text-[12px] text-fg-muted">{share}</span>
            <span className={`mono-num text-right text-[12px] ${toneText(tone)}`}>{val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function LcpElement() {
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Largest LCP element</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Hero image dominates LCP</h4>

      <div className="mt-6 flex items-start gap-4 rounded-md border border-red/20 bg-red/[0.04] p-4">
        <div className="size-14 shrink-0 rounded bg-gradient-to-br from-red/40 to-amber/40" />
        <div className="min-w-0 flex-1">
          <code className="block break-all font-mono text-[13px] text-fg">/og-default.png</code>
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-fg-muted">
            <span>1920×1080</span>
            <span className="text-red">412 KB</span>
            <span>PNG</span>
            <span>load 1.62s</span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-6">
        {[["Seen on", "1.4M"], ["Above fold", "94%"], ["Est. savings", "−1.6s"]].map(([k, v]) => (
          <div key={k}>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{k}</div>
            <div className="mono-num mt-2 text-[20px] font-semibold tracking-tight text-fg">{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LongTasks() {
  const tasks: Array<[string, string, string]> = [
    ["renderKeyDetail", "412ms", "src/app/key/[id]/page.tsx:42"],
    ["@stripe.js → init", "248ms", "third-party"],
    ["hydrateRoot", "184ms", "react-dom/client.js"],
    ["@segment → load", "142ms", "third-party"],
    ["highlight.js → init", "98ms", "src/components/Code.tsx:18"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface p-6">
      <Eyebrow>Long tasks · &gt; 50ms</Eyebrow>
      <h4 className="mt-2 text-[16px] font-semibold tracking-tight text-fg">Main-thread blockers</h4>
      <div className="mt-6 space-y-3">
        {tasks.map(([name, dur, src]) => (
          <div key={name} className="flex items-baseline justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate font-mono text-[13px] text-fg">{name}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">{src}</div>
            </div>
            <span className="mono-num shrink-0 text-[13px] text-amber">{dur}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SlowSessions() {
  const sessions: Array<[string, string, string, string, string]> = [
    ["id_2x8Nm9pQ", "🇧🇷 Brazil", "5.8s", "iPhone · Safari", "12s ago"],
    ["id_4mKfJa9p", "🇮🇳 India", "5.2s", "Android · Chrome", "1m ago"],
    ["id_8nR2TqLp", "🇧🇷 Brazil", "4.9s", "iPhone · Safari", "2m ago"],
    ["id_5xVnPlFs", "🇮🇩 Indonesia", "4.7s", "Android · Chrome", "4m ago"],
    ["id_7zJmRb6k", "🇧🇷 Brazil", "4.6s", "Desktop · Firefox", "8m ago"],
    ["id_9wQrKnLm", "🇿🇦 South Africa", "4.4s", "Android · Chrome", "12m ago"],
  ];
  return (
    <div className="mt-6">
      <SectionHead
        eyebrow="Slow sessions"
        title="Recent sessions with LCP &gt; 4s"
        action={
          <Link to="/v2/replay" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            Open replay
          </Link>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[140px_1fr_70px_1fr_90px] gap-4 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>User</span>
          <span>Country</span>
          <span className="text-right">LCP</span>
          <span>Device</span>
          <span className="text-right">When</span>
        </div>
        {sessions.map(([uid, country, lcp, device, when]) => (
          <div
            key={uid}
            className="grid grid-cols-[140px_1fr_70px_1fr_90px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
          >
            <Link to="/v2/identity" className="truncate font-mono text-cyan hover:underline">
              {uid}
            </Link>
            <span className="truncate text-fg-muted">{country}</span>
            <span className="mono-num text-right text-red">{lcp}</span>
            <span className="truncate font-mono text-fg-muted">{device}</span>
            <span className="mono-num text-right text-fg-dim">{when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   FIELD vs LAB
   ========================================================================= */

function LabSection() {
  const items = [
    { lbl: "p75 LCP", field: "1.42s", lab: "0.94s", diff: "+51%", tone: "amber" as const },
    { lbl: "p75 INP", field: "84ms", lab: "62ms", diff: "+35%", tone: "amber" as const },
    { lbl: "p75 TTFB", field: "240ms", lab: "210ms", diff: "+14%", tone: "muted" as const },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Field vs lab"
        title="Synthetic probes underestimate user-felt latency"
        sub="Lab is more than 20% faster on LCP and INP — likely due to local CDN cache hits and faster origin networks."
        action={
          <Link to="/v2/synthetics" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            Open synthetics
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        {items.map((m) => (
          <div key={m.lbl} className="bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{m.lbl}</div>
            <div className="mt-5 grid grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Field</div>
                <div className="mono-num mt-2 text-[24px] font-semibold tracking-tight text-fg">{m.field}</div>
              </div>
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Lab</div>
                <div className="mono-num mt-2 text-[24px] font-semibold tracking-tight text-fg-muted">{m.lab}</div>
              </div>
            </div>
            <div className={`mt-5 font-mono text-[12px] ${m.tone === "amber" ? "text-amber" : "text-fg-muted"}`}>
              lab is {m.diff} faster
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SCORES
   ========================================================================= */

function ScoresSection() {
  const scores: Array<[string, number, string]> = [
    ["Performance", 87, "+2 vs main"],
    ["Accessibility", 96, "+1 vs main"],
    ["SEO", 92, "—"],
    ["Best practices", 100, "+4 vs main"],
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Lighthouse scores"
        title="Latest synthetic run"
        sub="From the most recent build of app.unkey.com."
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {scores.map(([lbl, score, delta]) => {
          const stroke = score >= 90 ? "var(--color-green)" : score >= 50 ? "var(--color-amber)" : "var(--color-red)";
          const tone = score >= 90 ? "text-green" : score >= 50 ? "text-amber" : "text-red";
          const circ = 2 * Math.PI * 28;
          const dash = (score / 100) * circ;
          return (
            <div key={lbl} className="flex items-center gap-5 bg-surface px-6 py-6">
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
                <text x="34" y="39" textAnchor="middle" className="font-mono" fontSize="15" fontWeight="600" fill={stroke}>
                  {score}
                </text>
              </svg>
              <div>
                <div className="text-[14px] font-semibold tracking-tight text-fg">{lbl}</div>
                <div className="mt-2 font-mono text-[11px] text-fg-muted">
                  <span className={tone}>{score >= 90 ? "good" : score >= 50 ? "needs" : "poor"}</span>
                  <span className="mx-1.5 text-fg-dim">·</span>
                  <span className={delta.startsWith("+") ? "text-green" : "text-fg-dim"}>{delta}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   LEADERBOARD
   ========================================================================= */

function LeaderboardSection() {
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
    <section>
      <SectionHead eyebrow="Leaderboards" title="Performance by team and customer" sub="Top six in each cohort, p75 LCP." />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <LeaderCard title="By team" rows={teams} colLabel="Team" />
        <LeaderCard title="By customer" rows={customers} colLabel="Customer" />
      </div>
    </section>
  );
}

function LeaderCard({
  title,
  rows,
  colLabel,
}: {
  title: string;
  rows: Array<[string, string, string, Tone]>;
  colLabel: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-baseline justify-between border-b border-line px-6 py-4">
        <h3 className="text-[14px] font-semibold tracking-tight text-fg">{title}</h3>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          All
        </a>
      </div>
      <div className="grid grid-cols-[24px_1fr_80px_1fr] gap-3 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>#</span>
        <span>{colLabel}</span>
        <span className="text-right">LCP</span>
        <span>Note</span>
      </div>
      {rows.map(([n, val, note, tone], i) => (
        <div key={n} className="grid grid-cols-[24px_1fr_80px_1fr] items-center gap-3 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2">
          <span className="mono-num text-fg-dim">{i + 1}</span>
          <span className="truncate font-mono text-fg">{n}</span>
          <span className={`mono-num text-right ${toneText(tone)}`}>{val}</span>
          <span className="truncate font-mono text-[12px] text-fg-muted">{note}</span>
        </div>
      ))}
    </div>
  );
}

/* =========================================================================
   ALERTS
   ========================================================================= */

function AlertsSection() {
  const alerts: Array<[string, string, string, Tone]> = [
    ["/v2/key/:id · LCP regression", "p75 LCP went from 1.6s to 4.2s after v2.0.131", "14d", "red"],
    ["/onboarding · LCP threshold breach", "p75 LCP crossed 2.5s — now in 'needs improvement'", "4d", "amber"],
    ["Mobile p75 LCP exceeds 5s", "Mobile users seeing 6.2s on /app/key/:id — desktop is fine at 1.8s", "1d", "red"],
    ["Brazil region degraded", "p75 LCP from BR is 4.8s (vs 1.6s US) — possible CDN miss-rate spike", "8h", "amber"],
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Alerts"
        title="Auto-detected anomalies"
        sub="Field metric anomalies from the last 30 days."
        action={
          <Link to="/v2/alerts" className="font-mono text-[12px] text-fg-muted hover:text-fg">
            All alerts
          </Link>
        }
      />
      <div className="space-y-3">
        {alerts.map(([title, sub, when, tone]) => (
          <Link
            key={title}
            to="/v2/alerts"
            className={`flex items-start gap-4 rounded-xl border px-5 py-4 transition-colors hover:bg-surface-2 ${
              tone === "red" ? "border-red/20 bg-red/[0.03]" : "border-amber/20 bg-amber/[0.03]"
            }`}
          >
            <span
              className={`mt-2 size-1.5 shrink-0 rounded-full ${
                tone === "red" ? "bg-red" : "bg-amber"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className={`text-[14px] font-medium ${tone === "red" ? "text-red" : "text-amber"}`}>{title}</div>
              <div className="mt-1 text-[13px] text-fg-muted">{sub}</div>
            </div>
            <span className="mono-num shrink-0 font-mono text-[12px] text-fg-dim">{when}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SUGGESTIONS
   ========================================================================= */

function SuggestionsSection() {
  const cards: Array<[string, string, string]> = [
    ["Preload hero image", "Add <link rel=preload> for /og-default.png — saves ~600ms on LCP for /app/key/:id", "−0.6s LCP"],
    ["Defer 3rd-party scripts", "Stripe, Segment, framer-motion init on idle — currently blocks main thread for 472ms", "−0.5s INP"],
    ["Lazy-load below-fold", "12 components above 4000px viewport are loaded eagerly — defer with React.lazy", "−180KB JS"],
    ["Use AVIF on /og-* images", "Convert 28 PNG hero images to AVIF — average 78% smaller, all browsers supported", "−1.2MB / page"],
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Suggestions"
        title="Ranked fixes"
        sub="Highest-leverage changes based on field data."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {cards.map(([title, body, savings]) => (
          <div key={title} className="rounded-xl border border-line bg-surface p-6">
            <div className="flex items-center justify-between">
              <Eyebrow>Suggestion</Eyebrow>
              <span className="rounded-full border border-purple/30 bg-purple/[0.08] px-2 py-px font-mono text-[10px] text-purple">
                {savings}
              </span>
            </div>
            <h4 className="mt-3 text-[16px] font-semibold tracking-tight text-fg">{title}</h4>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">{body}</p>
            <button className="mt-5 font-mono text-[12px] text-cyan hover:underline">
              View fix
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
