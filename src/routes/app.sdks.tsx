import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/sdks")({
  component: SdksPage,
});

const A = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
};

function SdksPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <OfficialGrid />
      <TypeScriptDeepDive />
      <CommunitySdks />
      <DriftHeatmap />
      <AutoPrCard />
      <MigrationGuides />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 border-b border-line pb-5">
      <div className="mb-2 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/app">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Customer SDKs</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Customer SDKs</h1>
          <p className="mt-2 text-sm text-fg-muted">
            Adoption and version-drift across <strong className="font-mono text-fg">412</strong> customers ·{" "}
            <strong className="text-fg">8</strong> official SDKs ·{" "}
            <strong className="text-fg">14</strong> community SDKs
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export adoption CSV</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌨ Subscribe to drift alerts</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Publish new SDK</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 7 tiles
   ========================================================================= */

function KpiStrip() {
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      <KpiTile lbl="Official SDKs">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">8</div>
        <div className="mono-num text-[10px] text-fg-muted">+ 14 community</div>
      </KpiTile>
      <KpiTile lbl="Customers using">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">412</div>
        <div className="mono-num text-[10px] text-green">↑ 18% vs Q1</div>
      </KpiTile>
      <KpiTile lbl="Calls from SDKs">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">87<span className="text-[14px] text-fg-muted">%</span></div>
        <div className="mono-num text-[10px] text-fg-muted">of total · 13% raw HTTP</div>
      </KpiTile>
      <KpiTile lbl="Avg version-lag">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">47<span className="text-[14px] text-fg-muted">d</span></div>
        <div className="mono-num text-[10px] text-fg-muted">behind latest</div>
      </KpiTile>
      <KpiTile lbl="On deprecated">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-amber">12</div>
        <div className="mono-num text-[10px] text-amber">customers · EOL ≤90d</div>
      </KpiTile>
      <KpiTile lbl="Critical-fix outstanding" accent="red">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-red">4</div>
        <div className="mono-num text-[10px] text-red">CVE-2026-1428 · vulnerable</div>
      </KpiTile>
      <KpiTile lbl="Auto-update opt-in">
        <div className="mono-num text-[24px] font-semibold leading-none tracking-tighter text-fg">28<span className="text-[14px] text-fg-muted">%</span></div>
        <div className="mono-num text-[10px] text-fg-muted">115 of 412 customers</div>
      </KpiTile>
    </section>
  );
}

function KpiTile({ lbl, children, accent }: { lbl: string; children: React.ReactNode; accent?: "red" }) {
  return (
    <div className={`relative flex min-h-[100px] flex-col gap-1 px-4 py-4 ${accent === "red" ? "bg-red/[0.03] ring-1 ring-red/30" : "bg-surface hover:bg-surface-2"}`}>
      <span className={`font-mono text-[10px] font-medium uppercase tracking-wider ${accent === "red" ? "text-red" : "text-fg-muted"}`}>{lbl}</span>
      {children}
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
    <section className="mb-4">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight">Official SDKs</h2>
          <div className="text-[11px] text-fg-muted">8 languages · auto-generated from <Link to="/app/contracts" className="text-fg-muted hover:text-fg">/app/contracts</Link> spec · maintained by Unkey</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">view release pipeline →</a>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {OFFICIAL.map((s) => (
          <div key={s.name} className="relative flex flex-col gap-2.5 bg-surface p-4 hover:bg-surface-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-md border border-line-strong bg-surface-2 font-mono text-[11px] font-semibold text-fg">
                  {s.emoji}
                </span>
                <div>
                  <div className="text-[13px] font-medium text-fg">{s.lang}</div>
                  <div className="font-mono text-[10px] text-fg-dim">{s.name}</div>
                </div>
              </div>
              {s.status === "maintenance" && (
                <span className="rounded-full border border-amber/40 bg-amber/[0.08] px-2 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  needs maintenance
                </span>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <span className="mono-num text-[18px] font-semibold tracking-tight text-fg">v{s.version}</span>
              <span className="font-mono text-[10px] text-fg-dim">{s.license}</span>
            </div>

            <div>
              <div className="mb-1 flex justify-between font-mono text-[10px] text-fg-dim">
                <span>distribution</span>
                <span>{s.dist.length} version cohorts</span>
              </div>
              <div className="flex h-1.5 w-full overflow-hidden rounded bg-surface-2">
                {s.dist.map((d, i) => (
                  <span key={i} style={{ width: `${d.pct}%`, background: d.color }} />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-line pt-2 text-[11px]">
              <div>
                <div className="font-mono text-[9px] uppercase text-fg-dim">downloads/mo</div>
                <div className="mono-num text-[12px] text-fg">{s.downloads}</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase text-fg-dim">customers</div>
                <div className="mono-num text-[12px] text-fg">{s.customers}</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase text-fg-dim">issues / PRs</div>
                <div className="mono-num text-[12px] text-fg">
                  {s.issues}<span className="text-fg-dim"> / </span>{s.prs}
                </div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase text-fg-dim">last published</div>
                <div className="mono-num text-[12px] text-fg">{s.published}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TYPESCRIPT DEEP-DIVE
   ========================================================================= */

function TypeScriptDeepDive() {
  return (
    <section className="mb-4 overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.03] to-surface">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2/40 px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-md border border-cyan/40 bg-cyan/[0.08] font-mono text-[12px] font-semibold text-cyan">TS</span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[18px] font-semibold tracking-tight text-fg">@unkey/api</h2>
              <span className="font-mono text-[11px] text-fg-muted">/ TypeScript</span>
              <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                primary SDK
              </span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">218 customers · 412k downloads/mo · v0.20.4 latest · published 2d ago</div>
          </div>
        </div>
        <div className="flex gap-2">
          <a href="https://github.com" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] hover:bg-surface-2">↗ github.com/unkeyed/sdk-ts</a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] hover:bg-surface-2">↗ npm</a>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.5fr_1fr]">
        <div className="space-y-px bg-line">
          <VersionDistribution />
          <UsingTable />
          <ReleaseTimeline />
        </div>
        <div className="space-y-px bg-line">
          <CriticalFixCard />
          <SurfaceCoverage />
          <GenRatioCard />
          <TestCoverageCard />
          <GithubStats />
          <DeprecationCard />
          <TelemetryCard />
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
    <div className="bg-surface p-5">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-[13px] font-semibold tracking-tight">Version distribution</h3>
        <span className="font-mono text-[10px] text-fg-muted">218 customers · last 24h</span>
      </div>
      <div className="flex h-3 w-full overflow-hidden rounded bg-surface-2 ring-1 ring-line">
        {VERSIONS.map((v) => (
          <span key={v.ver} title={`${v.ver} — ${v.pct}%`} style={{ width: `${v.pct}%`, background: v.color }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-1 gap-1.5 text-[11px] sm:grid-cols-5">
        {VERSIONS.map((v) => (
          <div key={v.ver} className="flex items-center gap-2">
            <span className="size-2 rounded-sm" style={{ background: v.color }} />
            <div className="min-w-0 flex-1">
              <div className="mono-num truncate text-[11px] text-fg">{v.ver}</div>
              <div className="font-mono text-[9px] uppercase text-fg-dim">{v.lbl} · {v.pct}%</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CriticalFixCard() {
  return (
    <div className="bg-red/[0.03] p-5 ring-1 ring-inset ring-red/20">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-md border border-red/40 bg-red/[0.08] font-mono text-[10px] text-red">!</span>
        <h3 className="text-[12px] font-semibold tracking-tight text-fg">Critical-fix coverage</h3>
      </div>
      <div className="mono-num text-[14px] font-semibold text-fg">CVE-2026-1428</div>
      <div className="mt-1 font-mono text-[10px] text-fg-muted">patched in <span className="text-fg">0.18.4+</span> · auth-bypass under fork conditions</div>
      <div className="mt-3 mono-num text-[24px] font-semibold tracking-tighter text-fg">84<span className="text-[14px] text-fg-muted">%</span></div>
      <div className="font-mono text-[10px] text-fg-muted">patched · 16% (12 customers) on vulnerable versions</div>
      <div className="mt-3 h-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-green" style={{ width: "84%" }} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {["fireworks-ai", "cal.com", "mintlify", "midday"].map((c) => (
          <Link key={c} to="/app/customer" className="font-mono text-[10px] text-red hover:text-fg">
            {c} ↗
          </Link>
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
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-semibold tracking-tight">Customers using @unkey/api</h3>
        <span className="font-mono text-[10px] text-fg-muted">12 of 218 · sorted by calls</span>
      </div>
      <div className="grid grid-cols-[1.4fr_90px_90px_80px_120px_90px_60px] gap-2 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>customer</span>
        <span className="text-right">version</span>
        <span className="text-right">calls/24h</span>
        <span className="text-right">last update</span>
        <span>risk tier</span>
        <span className="text-right">auto-update</span>
        <span />
      </div>
      {USING_ROWS.map((r) => (
        <div key={r.customer} className="grid grid-cols-[1.4fr_90px_90px_80px_120px_90px_60px] items-center gap-2 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <Link to="/app/customer" className="font-mono text-[12px] text-fg hover:underline">{r.customer}</Link>
          <span className="mono-num text-right text-fg">{r.ver}</span>
          <span className="mono-num text-right text-fg">{r.calls}</span>
          <span className="mono-num text-right text-fg-muted">{r.updated}</span>
          <span>
            <RiskPill risk={r.risk} />
          </span>
          <span className="text-right">
            <span className={`inline-flex h-4 w-7 items-center rounded-full border ${r.auto ? "border-green/40 bg-green/20" : "border-line-strong bg-surface-2"} px-px`}>
              <span className={`block size-3 rounded-full transition-transform ${r.auto ? "translate-x-3 bg-green" : "translate-x-0 bg-fg-dim"}`} />
            </span>
          </span>
          <button className="font-mono text-[10px] text-fg-muted hover:text-fg">notify</button>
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
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <h3 className="text-[13px] font-semibold tracking-tight">Release timeline</h3>
        <span className="font-mono text-[10px] text-fg-muted">last 12 versions</span>
      </div>
      <div className="space-y-px bg-line">
        {RELEASES.map((r, i) => (
          <div key={r.v} className="flex items-start gap-3 bg-surface px-5 py-2.5 hover:bg-surface-2">
            <div className="relative shrink-0 pt-1">
              <span className={`size-2 rounded-full ${i === 0 ? "bg-cyan ring-2 ring-cyan/30" : "bg-fg-dim"}`} />
              {i < RELEASES.length - 1 && <span className="absolute left-1/2 top-3 h-6 w-px -translate-x-1/2 bg-line" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="mono-num text-[12px] font-medium text-fg">v{r.v}</span>
                <span className="font-mono text-[10px] text-fg-dim">{r.date}</span>
                {r.breaking && (
                  <span className="rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">breaking</span>
                )}
              </div>
              <div className="text-[11px] text-fg-muted">{r.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SurfaceCoverage() {
  return (
    <div className="bg-surface p-5">
      <h3 className="mb-2 text-[12px] font-semibold tracking-tight">API-surface coverage</h3>
      <div className="flex items-baseline gap-2">
        <span className="mono-num text-[24px] font-semibold tracking-tighter text-green">47<span className="text-[14px] text-fg-muted"> / 47</span></span>
        <span className="font-mono text-[10px] text-green">✓ complete</span>
      </div>
      <div className="mt-2 font-mono text-[10px] text-fg-muted">every endpoint in <Link to="/app/contracts" className="hover:text-fg">/app/contracts</Link> is wrapped</div>
      <div className="mt-3 grid grid-cols-7 gap-px overflow-hidden rounded">
        {Array.from({ length: 47 }).map((_, i) => (
          <span key={i} className="aspect-square bg-green/40" />
        ))}
      </div>
    </div>
  );
}

function GenRatioCard() {
  return (
    <div className="bg-surface p-5">
      <h3 className="mb-2 text-[12px] font-semibold tracking-tight">Auto-generated vs hand-written</h3>
      <div className="flex h-1.5 w-full overflow-hidden rounded bg-surface-2">
        <span style={{ width: "84%", background: "var(--color-cyan)" }} />
        <span style={{ width: "16%", background: "var(--color-fg-dim)" }} />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] text-fg-muted">
        <span><span className="text-cyan">84%</span> generated</span>
        <span><span className="text-fg">16%</span> hand-written</span>
      </div>
      <div className="mt-2 font-mono text-[10px] text-fg-dim">source: <Link to="/app/contracts" className="hover:text-fg">/app/contracts</Link> spec</div>
    </div>
  );
}

function TestCoverageCard() {
  return (
    <div className="bg-surface p-5">
      <h3 className="mb-2 text-[12px] font-semibold tracking-tight">Test coverage</h3>
      <div className="flex items-baseline gap-2">
        <span className="mono-num text-[24px] font-semibold tracking-tighter text-fg">94<span className="text-[14px] text-fg-muted">%</span></span>
        <span className="font-mono text-[10px] text-green">+2.4% last release</span>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div><div className="text-fg-dim">unit</div><div className="text-fg">96%</div></div>
        <div><div className="text-fg-dim">integration</div><div className="text-fg">91%</div></div>
        <div><div className="text-fg-dim">e2e</div><div className="text-fg">88%</div></div>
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
    <div className="bg-surface p-5">
      <h3 className="mb-2 text-[12px] font-semibold tracking-tight">GitHub</h3>
      <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
        <div>
          <div className="text-[10px] text-fg-dim">stars</div>
          <div className="mono-num text-[14px] text-fg">★ 2.4k</div>
        </div>
        <div>
          <div className="text-[10px] text-fg-dim">forks</div>
          <div className="mono-num text-[14px] text-fg">⑂ 184</div>
        </div>
        <div>
          <div className="text-[10px] text-fg-dim">contribs</div>
          <div className="mono-num text-[14px] text-fg">42</div>
        </div>
      </div>
      <div className="mt-3 flex -space-x-1.5">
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
    <div className="bg-amber/[0.03] p-5 ring-1 ring-inset ring-amber/20">
      <div className="mb-1 flex items-center gap-2">
        <span className="grid size-5 place-items-center rounded border border-amber/40 bg-amber/[0.08] font-mono text-[9px] text-amber">⚠</span>
        <h3 className="text-[12px] font-semibold tracking-tight">Deprecation announcement</h3>
      </div>
      <div className="text-[11px] text-fg">0.16.x EOL in <span className="mono-num text-amber">90 days</span></div>
      <div className="mt-1 font-mono text-[10px] text-fg-muted">4 customers affected · auto-bump PR scheduled</div>
      <Link to="/app/agents" className="mt-3 inline-flex items-center gap-1 rounded-md border border-amber/30 bg-amber/[0.06] px-2 py-1 font-mono text-[10px] text-amber hover:bg-amber/10">
        view PR-proposer schedule →
      </Link>
    </div>
  );
}

function TelemetryCard() {
  return (
    <div className="bg-surface p-5">
      <h3 className="mb-2 text-[12px] font-semibold tracking-tight">Telemetry opt-in</h3>
      <div className="flex items-baseline gap-2">
        <span className="mono-num text-[20px] font-semibold tracking-tighter text-fg">412 / 412</span>
        <span className="font-mono text-[10px] text-green">100%</span>
      </div>
      <div className="mt-1 font-mono text-[10px] text-fg-muted">aggregate-only · no user identifiers</div>
      <div className="mt-2 h-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full w-full bg-green" />
      </div>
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Community SDKs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 packages · maintained by community · 6 verified by Unkey</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">submit yours →</a>
      </div>
      <div className="grid grid-cols-[1.5fr_90px_1fr_90px_90px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>package</span>
        <span>language</span>
        <span>author</span>
        <span className="text-right">downloads/mo</span>
        <span className="text-right">last published</span>
        <span />
      </div>
      {COMMUNITY.map((c) => (
        <div key={c.name} className="grid grid-cols-[1.5fr_90px_1fr_90px_90px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <span className="font-mono text-[12px] text-fg">{c.name}</span>
          <span className="font-mono text-[11px] text-fg-muted">{c.lang}</span>
          <span className="font-mono text-[11px] text-fg-muted">{c.author}</span>
          <span className="mono-num text-right text-fg">{c.downloads}</span>
          <span className="mono-num text-right text-fg-muted">{c.published}</span>
          <span>
            {c.verified && (
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan/40 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                ✓ verified
              </span>
            )}
          </span>
        </div>
      ))}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Drift heatmap</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 SDKs × top-12 customers · cell = lag-vs-latest</div>
        </div>
        <div className="flex flex-wrap gap-3 font-mono text-[10px] text-fg-muted">
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-green" /> current</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-fg-muted" /> 1 behind</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-amber" /> stale</span>
          <span className="inline-flex items-center gap-1.5"><span className="size-2.5 rounded-sm bg-red" /> critical</span>
        </div>
      </div>
      <div className="overflow-x-auto p-5">
        <div className="inline-grid" style={{ gridTemplateColumns: `120px repeat(${HEAT_CUSTOMERS.length}, 28px)` }}>
          <span />
          {HEAT_CUSTOMERS.map((c) => (
            <span key={c} className="rotate-[-45deg] origin-bottom-left translate-y-2 font-mono text-[10px] text-fg-muted whitespace-nowrap">{c}</span>
          ))}
          {HEAT_SDKS.map((sdk, ri) => (
            <>
              <span key={`l-${sdk}`} className="border-r border-line py-1 pr-3 text-right font-mono text-[10px] text-fg-muted">{sdk}</span>
              {HEAT_CUSTOMERS.map((c, ci) => (
                <span
                  key={`${sdk}-${c}`}
                  title={`${sdk} × ${c}`}
                  className="m-px size-6 rounded-sm"
                  style={{ background: colorFor(HEAT_DATA[ri]?.[ci] ?? 4), opacity: HEAT_DATA[ri]?.[ci] === 4 ? 0.3 : 0.85 }}
                />
              ))}
            </>
          ))}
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
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-br from-purple/[0.04] to-surface px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-8 place-items-center rounded-md border border-purple/40 bg-purple/[0.08] font-mono text-[12px] text-purple">AI</span>
          <div>
            <div className="text-[13px] font-semibold tracking-tight text-fg">PR-proposer agent</div>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              Will open <strong className="font-mono text-purple">bump-version PRs</strong> next Monday for 12 customers on deprecated versions · auto-tested via{" "}
              <Link to="/app/agents" className="text-purple hover:text-fg">/app/agents</Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <img src={A.chronark} alt="" className="!size-5" />
            <img src={A.perkinsjr} alt="" className="!size-5" />
            <span className="font-mono text-[10px] text-fg-muted">2 reviewers</span>
          </div>
          <Link to="/app/agents" className="rounded-md border border-purple/30 bg-purple/[0.06] px-3 py-1.5 font-mono text-[11px] text-purple hover:bg-purple/10">
            configure agent →
          </Link>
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
    <section className="mb-4">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h2 className="text-[16px] font-semibold tracking-tight">Migration guides</h2>
          <div className="text-[11px] text-fg-muted">step-by-step upgrades · run in CI · link from changelog</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">all guides →</a>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {GUIDES.map((g) => (
          <a key={g.title} href="#" className="flex flex-col gap-2 bg-surface p-4 hover:bg-surface-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">migration guide</span>
              <ComplexityPill level={g.complexity} />
            </div>
            <h3 className="text-[14px] font-semibold tracking-tight text-fg">{g.title}</h3>
            <p className="text-[11px] leading-relaxed text-fg-muted">{g.desc}</p>
            <div className="mt-auto flex items-center justify-between border-t border-line pt-2 font-mono text-[10px] text-fg-muted">
              <span>⏱ {g.time} read</span>
              <span className="text-fg hover:underline">read guide →</span>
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
    <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${m.color}`}>
      {level}
    </span>
  );
}
