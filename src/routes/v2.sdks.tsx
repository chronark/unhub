import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/sdks")({
  component: SdksPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function SdksPage() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Hero />
      <Highlights />
      <OfficialGrid />
      <TypeScriptDeepDive />
      <CommunitySdks />
      <DriftHeatmap />
      <AutoPrCard />
      <MigrationGuides />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Customer SDKs</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Customer SDKs</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Adoption and version-drift across our 8 official and 14 community SDKs.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export adoption CSV</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Subscribe to drift alerts</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Publish new SDK</button>
        </div>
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
      <Eyebrow>Top priority</Eyebrow>
      <div className="mt-3 overflow-hidden rounded-2xl border border-red/30 bg-red/[0.03]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
          <div className="px-8 py-10">
            <div className="font-mono text-[11px] uppercase tracking-wider text-red">Critical-fix outstanding</div>
            <div className="mt-4 mono-num text-[64px] font-semibold leading-none tracking-tighter text-red">
              4
            </div>
            <div className="mt-3 text-[17px] leading-relaxed text-fg">
              customers still on versions vulnerable to <span className="mono-num text-fg">CVE-2026-1428</span>
            </div>
            <div className="mt-2 text-[14px] text-fg-muted">
              Auth-bypass under fork conditions. Patched in <span className="mono-num text-fg">@unkey/api 0.18.4+</span>.
              <span className="mono-num text-green"> 84%</span> of fleet has rolled forward.
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["fireworks-ai", "cal.com", "mintlify", "midday"].map((c) => (
                <Link
                  key={c}
                  to="/v2/customer"
                  className="rounded-md border border-red/30 bg-red/[0.06] px-3 py-1.5 font-mono text-[12px] text-red hover:bg-red/10"
                >
                  {c}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-line bg-surface px-8 py-10 lg:border-l lg:border-t-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Patch coverage</div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="mono-num text-[48px] font-semibold leading-none tracking-tighter text-fg">84<span className="text-[24px] text-fg-muted">%</span></span>
              <span className="font-mono text-[12px] text-green">+ 3.2% past 7d</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-green" style={{ width: "84%" }} />
            </div>
            <div className="mt-3 mono-num text-[13px] text-fg-muted">
              206 of 218 customers · 12 still vulnerable
            </div>
            <Link
              to="/v2/agents"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
            >
              Schedule auto-bump PRs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HIGHLIGHTS — 3 large supporting stats
   ========================================================================= */

function Highlights() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <BigStat label="Customers using SDKs" value="412" sub="of total · 87% of all calls" trend="↑ 18% vs Q1" trendColor="text-green" />
        <BigStat label="Avg version-lag" value="47" unit="days" sub="behind latest release" />
        <BigStat label="On deprecated" value="12" sub="customers · EOL within 90d" trend="needs attention" trendColor="text-amber" />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  unit,
  sub,
  trend,
  trendColor = "text-fg-muted",
}: {
  label: string;
  value: string;
  unit?: string;
  sub: string;
  trend?: string;
  trendColor?: string;
}) {
  return (
    <div className="bg-surface px-7 py-8">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">{value}</span>
        {unit && <span className="text-[16px] text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-3 text-[13px] text-fg-muted">{sub}</div>
      {trend && <div className={`mt-1 font-mono text-[12px] ${trendColor}`}>{trend}</div>}
    </div>
  );
}

/* =========================================================================
   OFFICIAL SDK GRID — 8 cards
   ========================================================================= */

type OfficialSdk = {
  name: string;
  lang: string;
  emoji: string;
  version: string;
  license: string;
  downloads: string;
  customers: number;
  dist: Array<{ pct: number; color: string }>;
  issues: number;
  prs: number;
  published: string;
  status?: "maintenance" | "active";
};

const OFFICIAL: OfficialSdk[] = [
  {
    name: "@unkey/api",
    lang: "TypeScript",
    emoji: "TS",
    version: "0.20.4",
    license: "MIT",
    downloads: "412k",
    customers: 218,
    dist: [
      { pct: 47, color: "var(--color-green)" },
      { pct: 28, color: "var(--color-fg-muted)" },
      { pct: 18, color: "var(--color-fg-dim)" },
      { pct: 4, color: "var(--color-amber)" },
      { pct: 3, color: "var(--color-red)" },
    ],
    issues: 12,
    prs: 4,
    published: "2d ago",
    status: "active",
  },
  {
    name: "unkey-py",
    lang: "Python",
    emoji: "PY",
    version: "0.18.2",
    license: "MIT",
    downloads: "184k",
    customers: 92,
    dist: [
      { pct: 38, color: "var(--color-green)" },
      { pct: 32, color: "var(--color-fg-muted)" },
      { pct: 20, color: "var(--color-fg-dim)" },
      { pct: 8, color: "var(--color-amber)" },
      { pct: 2, color: "var(--color-red)" },
    ],
    issues: 8,
    prs: 2,
    published: "5d ago",
    status: "active",
  },
  {
    name: "unkey-go",
    lang: "Go",
    emoji: "GO",
    version: "0.4.1",
    license: "MIT",
    downloads: "62k",
    customers: 48,
    dist: [
      { pct: 64, color: "var(--color-green)" },
      { pct: 22, color: "var(--color-fg-muted)" },
      { pct: 14, color: "var(--color-fg-dim)" },
    ],
    issues: 4,
    prs: 1,
    published: "8d ago",
    status: "active",
  },
  {
    name: "unkey-rs",
    lang: "Rust",
    emoji: "RS",
    version: "0.2.0",
    license: "Apache-2.0",
    downloads: "18k",
    customers: 22,
    dist: [
      { pct: 78, color: "var(--color-green)" },
      { pct: 18, color: "var(--color-fg-muted)" },
      { pct: 4, color: "var(--color-amber)" },
    ],
    issues: 2,
    prs: 1,
    published: "12d ago",
    status: "active",
  },
  {
    name: "unkey-rb",
    lang: "Ruby",
    emoji: "RB",
    version: "0.8.4",
    license: "MIT",
    downloads: "12k",
    customers: 14,
    dist: [
      { pct: 52, color: "var(--color-green)" },
      { pct: 30, color: "var(--color-fg-muted)" },
      { pct: 18, color: "var(--color-fg-dim)" },
    ],
    issues: 3,
    prs: 0,
    published: "21d ago",
    status: "active",
  },
  {
    name: "unkey-php",
    lang: "PHP",
    emoji: "PHP",
    version: "0.6.2",
    license: "MIT",
    downloads: "9.4k",
    customers: 8,
    dist: [
      { pct: 48, color: "var(--color-green)" },
      { pct: 38, color: "var(--color-fg-muted)" },
      { pct: 14, color: "var(--color-amber)" },
    ],
    issues: 1,
    prs: 0,
    published: "34d ago",
    status: "active",
  },
  {
    name: "unkey-java",
    lang: "Java",
    emoji: "JV",
    version: "0.3.1",
    license: "Apache-2.0",
    downloads: "4.2k",
    customers: 6,
    dist: [
      { pct: 22, color: "var(--color-green)" },
      { pct: 28, color: "var(--color-fg-muted)" },
      { pct: 30, color: "var(--color-amber)" },
      { pct: 20, color: "var(--color-red)" },
    ],
    issues: 18,
    prs: 0,
    published: "184d ago",
    status: "maintenance",
  },
  {
    name: "Unkey.NET",
    lang: ".NET",
    emoji: "C#",
    version: "0.5.0",
    license: "MIT",
    downloads: "3.8k",
    customers: 4,
    dist: [
      { pct: 88, color: "var(--color-green)" },
      { pct: 12, color: "var(--color-fg-muted)" },
    ],
    issues: 1,
    prs: 1,
    published: "18d ago",
    status: "active",
  },
];

function OfficialGrid() {
  return (
    <section>
      <SectionHeader
        eyebrow="Official"
        title="Eight SDKs maintained by Unkey"
        meta="Auto-generated from contracts spec"
        cta={{ href: "#", label: "Release pipeline" }}
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {OFFICIAL.map((s) => (
          <div key={s.name} className="flex flex-col gap-4 bg-surface px-5 py-6 hover:bg-surface-2">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[12px] font-semibold text-fg">
                  {s.emoji}
                </span>
                <div>
                  <div className="text-[14px] font-medium text-fg">{s.lang}</div>
                  <div className="font-mono text-[11px] text-fg-dim">{s.name}</div>
                </div>
              </div>
              {s.status === "maintenance" && (
                <span className="rounded-full border border-amber/40 bg-amber/[0.08] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                  maintenance
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="mono-num text-[22px] font-semibold tracking-tighter text-fg">v{s.version}</span>
              <span className="font-mono text-[11px] text-fg-dim">{s.license}</span>
            </div>

            <div>
              <div className="flex h-1.5 w-full overflow-hidden rounded bg-surface-2">
                {s.dist.map((d, i) => (
                  <span key={i} style={{ width: `${d.pct}%`, background: d.color }} />
                ))}
              </div>
              <div className="mt-2 font-mono text-[10px] text-fg-dim">{s.dist.length} version cohorts</div>
            </div>

            <div className="grid grid-cols-2 gap-y-3 border-t border-line pt-4">
              <Stat label="Downloads/mo" value={s.downloads} />
              <Stat label="Customers" value={String(s.customers)} />
              <Stat label="Issues / PRs" value={`${s.issues} / ${s.prs}`} />
              <Stat label="Last published" value={s.published} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mono-num mt-1 text-[14px] text-fg">{value}</div>
    </div>
  );
}

/* =========================================================================
   TYPESCRIPT DEEP-DIVE
   ========================================================================= */

function TypeScriptDeepDive() {
  return (
    <section>
      <SectionHeader
        eyebrow="Spotlight"
        title="@unkey/api"
        meta="TypeScript · primary SDK"
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-7 py-6">
          <div className="flex items-center gap-4">
            <span className="grid size-11 place-items-center rounded-lg border border-cyan/40 bg-cyan/[0.08] font-mono text-[14px] font-semibold text-cyan">TS</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-[20px] font-semibold tracking-tight text-fg">@unkey/api</h3>
                <span className="font-mono text-[12px] text-fg-muted">TypeScript</span>
              </div>
              <div className="mt-1 mono-num text-[12px] text-fg-muted">218 customers · 412k downloads/mo · v0.20.4 · published 2d ago</div>
            </div>
          </div>
          <div className="flex gap-2">
            <a href="https://github.com" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[12px] hover:bg-surface-2">github</a>
            <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[12px] hover:bg-surface-2">npm</a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-px bg-line">
            <VersionDistribution />
            <UsingTable />
            <ReleaseTimeline />
          </div>
          <div className="space-y-px bg-line">
            <SurfaceCoverage />
            <TestCoverageCard />
            <GenRatioCard />
            <GithubStats />
            <DeprecationCard />
            <TelemetryCard />
          </div>
        </div>
      </div>
    </section>
  );
}

const VERSIONS = [
  { ver: "0.20.4", pct: 47, color: "var(--color-green)", lbl: "latest" },
  { ver: "0.20.3", pct: 28, color: "var(--color-fg-muted)", lbl: "stable" },
  { ver: "0.18 – 0.20.2", pct: 18, color: "var(--color-fg-dim)", lbl: "n-2" },
  { ver: "0.16 – 0.17", pct: 4, color: "var(--color-amber)", lbl: "deprecated soon" },
  { ver: "≤ 0.15", pct: 3, color: "var(--color-red)", lbl: "EOL" },
];

function VersionDistribution() {
  return (
    <div className="bg-surface px-7 py-7">
      <div className="flex items-center justify-between">
        <Eyebrow>Version distribution</Eyebrow>
        <span className="font-mono text-[11px] text-fg-muted">218 customers · last 24h</span>
      </div>
      <div className="mt-5 flex h-3 w-full overflow-hidden rounded bg-surface-2 ring-1 ring-line">
        {VERSIONS.map((v) => (
          <span key={v.ver} title={`${v.ver} — ${v.pct}%`} style={{ width: `${v.pct}%`, background: v.color }} />
        ))}
      </div>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
        {VERSIONS.map((v) => (
          <div key={v.ver} className="flex items-start gap-2">
            <span className="mt-1 size-2 shrink-0 rounded-sm" style={{ background: v.color }} />
            <div className="min-w-0 flex-1">
              <div className="mono-num truncate text-[12px] text-fg">{v.ver}</div>
              <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">{v.lbl} · {v.pct}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const USING_ROWS = [
  { customer: "fireworks-ai", ver: "0.20.4", calls: "1.2M", updated: "2h", risk: "safe", auto: true },
  { customer: "cal.com", ver: "0.20.3", calls: "892k", updated: "8h", risk: "safe", auto: true },
  { customer: "mintlify", ver: "0.18.4", calls: "412k", updated: "4d", risk: "needs-bump", auto: false },
  { customer: "midday", ver: "0.20.4", calls: "284k", updated: "1d", risk: "safe", auto: true },
  { customer: "dub", ver: "0.20.2", calls: "218k", updated: "2d", risk: "needs-bump", auto: false },
  { customer: "papermark", ver: "0.17.1", calls: "184k", updated: "47d", risk: "needs-bump", auto: false },
  { customer: "trigger.dev", ver: "0.20.4", calls: "142k", updated: "3h", risk: "safe", auto: true },
  { customer: "openstatus", ver: "0.18.4", calls: "92k", updated: "12d", risk: "safe", auto: false },
  { customer: "polar.sh", ver: "0.16.2", calls: "84k", updated: "92d", risk: "locked", auto: false },
  { customer: "morph-ai", ver: "0.15.0", calls: "62k", updated: "184d", risk: "locked", auto: false },
  { customer: "resend.com", ver: "0.20.3", calls: "48k", updated: "5d", risk: "safe", auto: true },
  { customer: "tier.run", ver: "0.18.2", calls: "32k", updated: "28d", risk: "needs-bump", auto: false },
];

function UsingTable() {
  return (
    <div className="bg-surface">
      <div className="flex items-center justify-between px-7 py-5">
        <Eyebrow>Top customers</Eyebrow>
        <span className="font-mono text-[11px] text-fg-muted">12 of 218 · sorted by calls</span>
      </div>
      <div className="grid grid-cols-[1.6fr_90px_100px_120px_70px] gap-3 border-b border-line px-7 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>Customer</span>
        <span className="text-right">Version</span>
        <span className="text-right">Calls/24h</span>
        <span>Risk</span>
        <span className="text-right">Auto</span>
      </div>
      {USING_ROWS.map((r) => (
        <div key={r.customer} className="grid grid-cols-[1.6fr_90px_100px_120px_70px] items-center gap-3 border-b border-line px-7 py-4 text-[13px] last:border-b-0 hover:bg-surface-2">
          <Link to="/v2/customer" className="font-mono text-[13px] text-fg hover:underline">{r.customer}</Link>
          <span className="mono-num text-right text-fg">{r.ver}</span>
          <div className="text-right">
            <div className="mono-num text-fg">{r.calls}</div>
            <div className="mono-num text-[10px] text-fg-dim">{r.updated} ago</div>
          </div>
          <span><RiskPill risk={r.risk} /></span>
          <span className="flex justify-end">
            <span className={`inline-flex h-4 w-7 items-center rounded-full border ${r.auto ? "border-green/40 bg-green/20" : "border-line-strong bg-surface-2"} px-px`}>
              <span className={`block size-3 rounded-full transition-transform ${r.auto ? "translate-x-3 bg-green" : "translate-x-0 bg-fg-dim"}`} />
            </span>
          </span>
        </div>
      ))}
    </div>
  );
}

function RiskPill({ risk }: { risk: string }) {
  const map: Record<string, { color: string; label: string }> = {
    safe: { color: "border-green/40 bg-green/[0.06] text-green", label: "safe" },
    "needs-bump": { color: "border-amber/40 bg-amber/[0.06] text-amber", label: "needs-bump" },
    locked: { color: "border-red/40 bg-red/[0.06] text-red", label: "locked" },
  };
  const m = map[risk] ?? map.safe;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-px font-mono text-[10px] ${m.color}`}>
      <span className="size-1 rounded-full bg-current" />
      {m.label}
    </span>
  );
}

const RELEASES = [
  { v: "0.20.4", date: "Apr 28", title: "Fix: handle 429 → 503 from upstream", breaking: false },
  { v: "0.20.3", date: "Apr 14", title: "Add streaming verifyKey response", breaking: false },
  { v: "0.20.2", date: "Apr 02", title: "Patch: identity scope encoding", breaking: false },
  { v: "0.20.0", date: "Mar 18", title: "Rename `keys.create` → `keys.issue`", breaking: true },
  { v: "0.19.4", date: "Mar 04", title: "Add ratelimit.async option", breaking: false },
  { v: "0.19.0", date: "Feb 12", title: "Drop CommonJS build · ESM only", breaking: true },
  { v: "0.18.4", date: "Jan 28", title: "Patch CVE-2026-1428", breaking: false },
  { v: "0.18.2", date: "Jan 14", title: "Add identity.list pagination", breaking: false },
  { v: "0.18.0", date: "Dec 22 '25", title: "Replace error.code with error.tag", breaking: true },
  { v: "0.17.1", date: "Dec 04 '25", title: "Add OTel instrumentation", breaking: false },
  { v: "0.17.0", date: "Nov 18 '25", title: "Move types to peer-dep zod@4", breaking: true },
  { v: "0.16.0", date: "Nov 02 '25", title: "Initial public release", breaking: false },
];

function ReleaseTimeline() {
  return (
    <div className="bg-surface">
      <div className="flex items-center justify-between px-7 py-5">
        <Eyebrow>Release timeline</Eyebrow>
        <span className="font-mono text-[11px] text-fg-muted">last 12 versions</span>
      </div>
      <div>
        {RELEASES.map((r, i) => (
          <div key={r.v} className="flex items-start gap-4 border-b border-line px-7 py-4 last:border-b-0 hover:bg-surface-2">
            <div className="relative shrink-0 pt-1.5">
              <span className={`block size-2 rounded-full ${i === 0 ? "bg-cyan ring-2 ring-cyan/30" : "bg-fg-dim"}`} />
              {i < RELEASES.length - 1 && <span className="absolute left-1/2 top-4 h-8 w-px -translate-x-1/2 bg-line" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="mono-num text-[13px] font-medium text-fg">v{r.v}</span>
                <span className="font-mono text-[11px] text-fg-dim">{r.date}</span>
                {r.breaking && (
                  <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">breaking</span>
                )}
              </div>
              <div className="mt-1 text-[13px] text-fg-muted">{r.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SurfaceCoverage() {
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>API-surface coverage</Eyebrow>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[28px] font-semibold tracking-tighter text-green">47<span className="text-[16px] text-fg-muted"> / 47</span></span>
        <span className="font-mono text-[11px] text-green">complete</span>
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">
        Every endpoint in <Link to="/v2/contracts" className="text-fg hover:underline">contracts</Link> is wrapped
      </div>
    </div>
  );
}

function GenRatioCard() {
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>Generated vs hand-written</Eyebrow>
      <div className="mt-4 flex h-2 w-full overflow-hidden rounded bg-surface-2">
        <span style={{ width: "84%", background: "var(--color-cyan)" }} />
        <span style={{ width: "16%", background: "var(--color-fg-dim)" }} />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[12px]">
        <span className="text-cyan">84% generated</span>
        <span className="text-fg-muted">16% hand-written</span>
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">
        Source: <Link to="/v2/contracts" className="text-fg hover:underline">contracts</Link> spec
      </div>
    </div>
  );
}

function TestCoverageCard() {
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>Test coverage</Eyebrow>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[28px] font-semibold tracking-tighter text-fg">94<span className="text-[16px] text-fg-muted">%</span></span>
        <span className="font-mono text-[11px] text-green">+2.4% last release</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Unit</div>
          <div className="mono-num mt-1 text-[14px] text-fg">96%</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Integration</div>
          <div className="mono-num mt-1 text-[14px] text-fg">91%</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">E2E</div>
          <div className="mono-num mt-1 text-[14px] text-fg">88%</div>
        </div>
      </div>
    </div>
  );
}

function GithubStats() {
  const contributors = [
    "https://avatars.githubusercontent.com/u/18246773?v=4",
    "https://avatars.githubusercontent.com/u/45409975?v=4",
    "https://avatars.githubusercontent.com/u/21091016?v=4",
    "https://avatars.githubusercontent.com/u/53355483?v=4",
    "https://avatars.githubusercontent.com/u/1?v=4",
    "https://avatars.githubusercontent.com/u/2?v=4",
    "https://avatars.githubusercontent.com/u/3?v=4",
    "https://avatars.githubusercontent.com/u/4?v=4",
  ];
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>GitHub</Eyebrow>
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Stars</div>
          <div className="mono-num mt-1 text-[16px] text-fg">2.4k</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Forks</div>
          <div className="mono-num mt-1 text-[16px] text-fg">184</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Contribs</div>
          <div className="mono-num mt-1 text-[16px] text-fg">42</div>
        </div>
      </div>
      <div className="mt-5 flex -space-x-1.5">
        {contributors.map((src, i) => (
          <img key={i} src={src} alt="" className="!size-6 ring-2 ring-surface" />
        ))}
        <span className="grid size-6 place-items-center rounded-full bg-surface-2 ring-2 ring-surface font-mono text-[9px] text-fg-muted">+34</span>
      </div>
    </div>
  );
}

function DeprecationCard() {
  return (
    <div className="bg-amber/[0.03] px-7 py-7 ring-1 ring-inset ring-amber/20">
      <div className="font-mono text-[11px] uppercase tracking-wider text-amber">Deprecation announcement</div>
      <div className="mt-3 text-[15px] text-fg">
        0.16.x EOL in <span className="mono-num text-amber">90 days</span>
      </div>
      <div className="mt-1 text-[13px] text-fg-muted">4 customers affected · auto-bump PR scheduled</div>
      <Link to="/v2/agents" className="mt-4 inline-flex items-center gap-1 rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 font-mono text-[11px] text-amber hover:bg-amber/10">
        View PR-proposer schedule
      </Link>
    </div>
  );
}

function TelemetryCard() {
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>Telemetry opt-in</Eyebrow>
      <div className="mt-4 flex items-baseline gap-2">
        <span className="mono-num text-[24px] font-semibold tracking-tighter text-fg">412 / 412</span>
        <span className="font-mono text-[11px] text-green">100%</span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="block h-full w-full bg-green" />
      </div>
      <div className="mt-3 text-[13px] text-fg-muted">Aggregate-only · no user identifiers</div>
    </div>
  );
}

/* =========================================================================
   COMMUNITY SDKs
   ========================================================================= */

const COMMUNITY = [
  { name: "unkey-elixir", lang: "Elixir", author: "j-morano", downloads: "1.4k", published: "12d", verified: true },
  { name: "unkey-swift", lang: "Swift", author: "appletea-dev", downloads: "984", published: "21d", verified: true },
  { name: "unkey-kotlin", lang: "Kotlin", author: "ktor-community", downloads: "742", published: "34d", verified: true },
  { name: "unkey-clojure", lang: "Clojure", author: "fnhouse", downloads: "412", published: "47d", verified: false },
  { name: "unkey-haskell", lang: "Haskell", author: "lambda-cat", downloads: "184", published: "62d", verified: false },
  { name: "unkey-dart", lang: "Dart", author: "flutterhub", downloads: "928", published: "8d", verified: true },
  { name: "unkey-zig", lang: "Zig", author: "ziglings", downloads: "62", published: "14d", verified: false },
  { name: "unkey-crystal", lang: "Crystal", author: "crystal-forge", downloads: "48", published: "84d", verified: false },
  { name: "unkey-deno", lang: "Deno", author: "deno-third-party", downloads: "284", published: "4d", verified: true },
  { name: "unkey-nim", lang: "Nim", author: "nim-lang", downloads: "32", published: "184d", verified: false },
  { name: "unkey-perl", lang: "Perl", author: "cpan-modules", downloads: "12", published: "284d", verified: false },
  { name: "unkey-julia", lang: "Julia", author: "julia-pkg", downloads: "92", published: "62d", verified: false },
  { name: "unkey-r", lang: "R", author: "rstudio-comm", downloads: "48", published: "92d", verified: false },
  { name: "unkey-bun", lang: "Bun", author: "oven-sh-comm", downloads: "412", published: "2d", verified: true },
];

function CommunitySdks() {
  return (
    <section>
      <SectionHeader
        eyebrow="Community"
        title="Fourteen community SDKs"
        meta="Six verified by Unkey"
        cta={{ href: "#", label: "Submit yours" }}
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1.5fr_120px_140px_60px] gap-4 border-b border-line px-7 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Package</span>
          <span className="text-right">Downloads/mo</span>
          <span className="text-right">Last published</span>
          <span />
        </div>
        {COMMUNITY.map((c) => (
          <div key={c.name} className="grid grid-cols-[1.5fr_120px_140px_60px] items-center gap-4 border-b border-line px-7 py-4 text-[13px] last:border-b-0 hover:bg-surface-2">
            <div>
              <div className="font-mono text-[13px] text-fg">{c.name}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{c.lang} · {c.author}</div>
            </div>
            <span className="mono-num text-right text-fg">{c.downloads}</span>
            <span className="mono-num text-right text-fg-muted">{c.published} ago</span>
            <span className="flex justify-end">
              {c.verified && (
                <span className="inline-flex items-center gap-1 rounded-full border border-cyan/40 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                  verified
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   DRIFT HEATMAP — 12 SDKs × 12 customers
   ========================================================================= */

const HEAT_SDKS = ["TS", "PY", "GO", "RS", "RB", "PHP", "JV", ".NET", "ELX", "SWFT", "KOT", "DRT"];
const HEAT_CUSTOMERS = [
  "fireworks-ai", "cal.com", "mintlify", "midday", "dub", "papermark",
  "trigger.dev", "openstatus", "polar.sh", "morph-ai", "resend.com", "tier.run",
];

// 0=current, 1=behind, 2=stale, 3=critical, 4=n/a
const HEAT_DATA: number[][] = [
  [0, 0, 1, 0, 1, 4, 4, 4, 4, 4, 4, 4],
  [0, 1, 4, 0, 4, 0, 4, 4, 4, 4, 4, 4],
  [1, 0, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4],
  [4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 4, 4],
  [4, 0, 4, 4, 1, 4, 4, 4, 4, 4, 4, 4],
  [4, 4, 4, 4, 4, 2, 4, 4, 4, 4, 4, 4],
  [4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4],
  [4, 0, 4, 4, 4, 4, 4, 1, 4, 4, 4, 4],
  [4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 4, 4],
  [4, 4, 4, 4, 4, 4, 4, 4, 4, 3, 4, 4],
  [0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 4],
  [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 1],
];

function DriftHeatmap() {
  const colorFor = (v: number) => {
    if (v === 0) return "var(--color-green)";
    if (v === 1) return "var(--color-fg-muted)";
    if (v === 2) return "var(--color-amber)";
    if (v === 3) return "var(--color-red)";
    return "var(--color-line-strong)";
  };
  return (
    <section>
      <SectionHeader
        eyebrow="Drift"
        title="SDK lag across top customers"
        meta="12 SDKs × 12 customers · cell = lag-vs-latest"
      />
      <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-wrap items-center gap-4 border-b border-line px-7 py-4 font-mono text-[11px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-green" /> current</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-fg-muted" /> 1 behind</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-amber" /> stale</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-red" /> critical</span>
        </div>
        <div className="overflow-x-auto px-7 py-7">
          <div className="inline-grid" style={{ gridTemplateColumns: `120px repeat(${HEAT_CUSTOMERS.length}, 32px)` }}>
            <span />
            {HEAT_CUSTOMERS.map((c) => (
              <span key={c} className="rotate-[-45deg] origin-bottom-left translate-y-2 font-mono text-[11px] text-fg-muted whitespace-nowrap">{c}</span>
            ))}
            {HEAT_SDKS.map((sdk, ri) => (
              <>
                <span key={`l-${sdk}`} className="py-1 pr-4 text-right font-mono text-[11px] text-fg-muted">{sdk}</span>
                {HEAT_CUSTOMERS.map((c, ci) => (
                  <span
                    key={`${sdk}-${c}`}
                    title={`${sdk} × ${c}`}
                    className="m-px size-7 rounded-sm"
                    style={{ background: colorFor(HEAT_DATA[ri]?.[ci] ?? 4), opacity: HEAT_DATA[ri]?.[ci] === 4 ? 0.3 : 0.85 }}
                  />
                ))}
              </>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AI AUTO-PR CARD
   ========================================================================= */

function AutoPrCard() {
  return (
    <section>
      <Eyebrow>Automation</Eyebrow>
      <div className="mt-3 overflow-hidden rounded-2xl border border-purple/30 bg-purple/[0.03]">
        <div className="flex flex-wrap items-center justify-between gap-4 px-7 py-6">
          <div className="flex items-center gap-4">
            <span className="grid size-10 place-items-center rounded-lg border border-purple/40 bg-purple/[0.08] font-mono text-[13px] text-purple">AI</span>
            <div>
              <div className="text-[16px] font-semibold tracking-tight text-fg">PR-proposer agent</div>
              <div className="mt-1 text-[13px] text-fg-muted">
                Will open <span className="font-mono text-purple">bump-version PRs</span> next Monday for 12 customers on deprecated versions.
                Auto-tested via <Link to="/v2/agents" className="text-purple hover:text-fg">agents</Link>.
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src={A.chronark} alt="" className="!size-6" />
              <img src={A.perkinsjr} alt="" className="!size-6" />
              <span className="font-mono text-[11px] text-fg-muted">2 reviewers</span>
            </div>
            <Link to="/v2/agents" className="rounded-md border border-purple/30 bg-purple/[0.06] px-3 py-2 font-mono text-[12px] text-purple hover:bg-purple/10">
              Configure agent
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MIGRATION GUIDES
   ========================================================================= */

const GUIDES = [
  { title: "TypeScript 0.16 → 0.20", desc: "Replace error.code with error.tag · drop CommonJS · zod@4 peer-dep", time: "12 min", complexity: "low" },
  { title: "Python 0.10 → 0.18", desc: "Async client now default · move to keyword-only args · pydantic v2", time: "18 min", complexity: "medium" },
  { title: "Go 0.3 → 0.4", desc: "Switch to context.Context everywhere · replace deprecated KeysClient", time: "8 min", complexity: "low" },
  { title: "Rust 0.1 → 0.2", desc: "tokio 1.x required · types moved to unkey-types crate · MSRV 1.75", time: "24 min", complexity: "high" },
];

function MigrationGuides() {
  return (
    <section>
      <SectionHeader
        eyebrow="Upgrades"
        title="Migration guides"
        meta="Step-by-step · run in CI · linked from changelog"
        cta={{ href: "#", label: "All guides" }}
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {GUIDES.map((g) => (
          <a key={g.title} href="#" className="flex flex-col gap-3 bg-surface px-6 py-6 hover:bg-surface-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Migration guide</span>
              <ComplexityPill level={g.complexity} />
            </div>
            <h3 className="text-[18px] font-semibold tracking-tight text-fg">{g.title}</h3>
            <p className="text-[14px] leading-relaxed text-fg-muted">{g.desc}</p>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-4 font-mono text-[11px]">
              <span className="text-fg-muted">{g.time} read</span>
              <span className="text-fg hover:underline">Read guide</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function ComplexityPill({ level }: { level: string }) {
  const map: Record<string, { color: string }> = {
    low: { color: "border-green/40 bg-green/[0.06] text-green" },
    medium: { color: "border-amber/40 bg-amber/[0.06] text-amber" },
    high: { color: "border-red/40 bg-red/[0.06] text-red" },
  };
  const m = map[level] ?? map.low;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${m.color}`}>
      {level}
    </span>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{children}</span>
  );
}

function SectionHeader({
  eyebrow,
  title,
  meta,
  cta,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  cta?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[24px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        {meta && <div className="mt-1 text-[14px] text-fg-muted">{meta}</div>}
      </div>
      {cta && (
        <a href={cta.href} className="font-mono text-[12px] text-fg-muted hover:text-fg">
          {cta.label}
        </a>
      )}
    </div>
  );
}
