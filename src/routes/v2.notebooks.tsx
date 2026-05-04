import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/notebooks")({
  component: NotebooksPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function NotebooksPage() {
  return (
    <div className="space-y-12 pb-16">
      <Header />
      <HeroLiveNotebook />
      <SummarySection />
      <NotebooksSection />
      <TemplatesSection />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <RecentActivity />
        <ScheduledRuns />
      </div>
      <AiCopilot />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="border-b border-line pb-8">
      <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg-muted">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Notebooks</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight text-fg">
            Notebooks
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Investigate metrics, logs, and incidents together — a shared canvas for SQL, LogQL, charts, and Python.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Import .ipynb
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            From template
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New notebook
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight: the live RCA notebook
   ========================================================================= */

function HeroLiveNotebook() {
  return (
    <section>
      <Eyebrow color="cyan">Live now</Eyebrow>
      <div className="mt-3 overflow-hidden rounded-2xl border border-cyan/30 bg-surface [box-shadow:0_0_60px_-24px_rgba(34,211,238,0.35)]">
        <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr]">
          {/* Left: title, status, summary */}
          <div className="border-b border-line p-8 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">RCA in progress</span>
              <span className="text-fg-dim">·</span>
              <span className="font-mono text-[11px] text-fg-dim">saved 14m ago</span>
            </div>
            <h2 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight text-fg">
              ap-south-1 5xx incident investigation
            </h2>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              Region-local 5xx spike in <span className="font-mono text-fg">bom1</span> at 14:02 UTC traced to deploy{" "}
              <span className="font-mono text-fg">dpl_8nR2T</span> — connection pool mismatch in{" "}
              <span className="font-mono text-fg">auth-api</span>. Rolled back 14:18 UTC.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-6">
              <HeroStat label="Customers affected" value="412" />
              <HeroStat label="Requests impacted" value="8.4k" />
              <HeroStat label="p-value" value="0.0021" tone="green" />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3.5 py-2 text-[13px] font-medium text-cyan hover:bg-cyan/20">
                Open notebook
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
                Run all
              </button>
              <div className="ml-auto flex items-center gap-2">
                <div className="flex -space-x-1.5">
                  {(["chronark", "perkinsjr", "ogzhan"] as const).map((u) => (
                    <img
                      key={u}
                      src={AV[u]}
                      alt={u}
                      style={{ width: 22, height: 22 }}
                      className="rounded-full border-2 border-surface ring-1 ring-cyan/40"
                      title={u}
                    />
                  ))}
                </div>
                <span className="font-mono text-[11px] text-cyan">3 editing</span>
              </div>
            </div>
          </div>

          {/* Right: the chart that tells the story */}
          <div className="p-8">
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-[13px] font-medium text-fg">Error rate by region</span>
              <span className="font-mono text-[11px] text-fg-dim">last 75 min</span>
            </div>
            <svg viewBox="0 0 600 200" className="w-full">
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1="40"
                  y1={20 + i * 36}
                  x2="590"
                  y2={20 + i * 36}
                  stroke="var(--color-line)"
                  strokeWidth="1"
                />
              ))}
              {["5%", "4%", "3%", "2%", "1%", "0"].map((l, i) => (
                <text key={l} x="32" y={24 + i * 36} fontSize="10" fill="var(--color-fg-dim)" textAnchor="end" fontFamily="JetBrains Mono">
                  {l}
                </text>
              ))}
              {["13:30", "13:45", "14:00", "14:15", "14:30"].map((l, i) => (
                <text key={l} x={50 + i * 135} y="194" fontSize="10" fill="var(--color-fg-dim)" textAnchor="middle" fontFamily="JetBrains Mono">
                  {l}
                </text>
              ))}
              <line x1="290" y1="20" x2="290" y2="170" stroke="var(--color-red)" strokeWidth="1" strokeDasharray="4 3" />
              <text x="294" y="32" fontSize="10" fill="var(--color-red)" fontFamily="JetBrains Mono">14:02 incident</text>

              {/* bom1 — the spike */}
              <path
                d="M40,164 L100,163 L160,162 L220,163 L260,162 L280,90 L300,36 L360,40 L420,48 L480,52 L540,46 L590,42"
                stroke="var(--color-red)"
                strokeWidth="2.4"
                fill="none"
              />
              {/* other regions */}
              <path
                d="M40,162 L100,161 L160,162 L220,161 L280,162 L340,161 L400,162 L460,161 L520,162 L590,161"
                stroke="var(--color-fg-dim)"
                strokeWidth="1.2"
                fill="none"
              />
            </svg>
            <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-fg-muted">
                <span className="size-1.5 rounded-full bg-red" /> bom1
              </span>
              <span className="inline-flex items-center gap-1.5 text-fg-dim">
                <span className="size-1.5 rounded-full bg-fg-dim" /> iad1, fra1, sfo1
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value, tone }: { label: string; value: string; tone?: "green" | "cyan" | "default" }) {
  const valueColor = tone === "green" ? "text-green" : tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1.5 text-[28px] font-semibold leading-none tracking-tight ${valueColor}`}>
        {value}
      </div>
    </div>
  );
}

/* =========================================================================
   SUMMARY — three large stats
   ========================================================================= */

function SummarySection() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <BigStat label="Total notebooks" value="14" sub="11 published · 3 drafts" />
        <BigStat label="Cells executed · 24h" value="412" sub="up 18% vs prior day" tone="green" />
        <BigStat label="Active editors" value="4" sub="2 in the same notebook" tone="cyan" live />
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  sub,
  tone,
  live,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "green" | "cyan";
  live?: boolean;
}) {
  const valueColor = tone === "cyan" ? "text-cyan" : "text-fg";
  const subColor = tone === "green" ? "text-green" : tone === "cyan" ? "text-cyan" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        {live && (
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
        )}
        {label}
      </div>
      <div className={`mono-num mt-3 text-[36px] font-semibold leading-none tracking-tight ${valueColor}`}>
        {value}
      </div>
      <div className={`mt-3 text-[13px] ${subColor}`}>{sub}</div>
    </div>
  );
}

/* =========================================================================
   NOTEBOOKS SECTION
   ========================================================================= */

type Notebook = {
  id: string;
  title: string;
  abstract: string;
  author: keyof typeof AV;
  tags: string[];
  cells: number;
  lastEdited: string;
  lastRun: string;
  liveEditors: Array<keyof typeof AV>;
  pinned?: boolean;
  status: "draft" | "published" | "archived";
};

const NOTEBOOKS: Notebook[] = [
  {
    id: "nb-bom1",
    title: "ap-south-1 5xx incident investigation",
    abstract: "Live RCA notebook for the bom1 5xx spike that started 14:02 UTC. SQL + LogQL + Python.",
    author: "chronark",
    tags: ["incidents", "live"],
    cells: 32,
    lastEdited: "14m ago",
    lastRun: "14m",
    liveEditors: ["chronark", "perkinsjr", "ogzhan"],
    pinned: true,
    status: "published",
  },
  { id: "nb-finops", title: "Q1 FinOps review", abstract: "Per-customer cost roll-up, top 20 drains, MoM trend, anomalies.", author: "perkinsjr", tags: ["FinOps", "monthly-review"], cells: 18, lastEdited: "2d ago", lastRun: "2d", liveEditors: ["perkinsjr"], status: "published" },
  { id: "nb-fireworks", title: "Customer Fireworks-AI growth analysis", abstract: "Usage decay vs onboarding cohort. Forecasting next 90d.", author: "ogzhan", tags: ["customer-success"], cells: 14, lastEdited: "5h ago", lastRun: "5h", liveEditors: ["ogzhan", "perkinsjr"], status: "published" },
  { id: "nb-rule-effect", title: "Gateway rule effectiveness analysis", abstract: "Which gateway rules actually moved the needle on 401s last month.", author: "chronark", tags: ["FinOps"], cells: 22, lastEdited: "1d ago", lastRun: "1d", liveEditors: ["chronark"], status: "published" },
  { id: "nb-pm-tpl", title: "Postmortem template — service-level", abstract: "Reusable scaffold: timeline, blast radius, RCA, action items.", author: "perkinsjr", tags: ["postmortem-template"], cells: 9, lastEdited: "1w ago", lastRun: "—", liveEditors: [], status: "published" },
  { id: "nb-egress", title: "Why did egress spike on Apr 28?", abstract: "Joins network logs with deploy table to isolate the rogue worker.", author: "flo", tags: ["incidents", "FinOps"], cells: 12, lastEdited: "3d ago", lastRun: "3d", liveEditors: ["flo"], status: "published" },
  { id: "nb-elt", title: "ELT freshness audit", abstract: "Lag of every Snowflake table vs upstream Postgres.", author: "ogzhan", tags: ["FinOps"], cells: 8, lastEdited: "12h ago", lastRun: "12h", liveEditors: [], status: "published" },
  { id: "nb-top100", title: "Top 100 customers by ROI", abstract: "Revenue minus serving cost per identity, ranked.", author: "perkinsjr", tags: ["customer-success", "FinOps"], cells: 15, lastEdited: "4h ago", lastRun: "4h", liveEditors: ["perkinsjr", "chronark"], status: "published" },
  { id: "nb-cold", title: "Cold-start outliers — root cause", abstract: "p99 vs p999 latency split by region and runtime.", author: "flo", tags: ["incidents"], cells: 19, lastEdited: "8h ago", lastRun: "8h", liveEditors: [], status: "published" },
  { id: "nb-ai-fcst", title: "AI gateway cost forecast", abstract: "30-day projection with seasonality + provider price drift.", author: "chronark", tags: ["FinOps"], cells: 11, lastEdited: "6h ago", lastRun: "6h", liveEditors: ["chronark"], status: "draft" },
  { id: "nb-syn", title: "Synthetic test failure analysis", abstract: "Which check has failed > 5% in the last 14d, by region.", author: "ogzhan", tags: ["incidents"], cells: 7, lastEdited: "2d ago", lastRun: "2d", liveEditors: [], status: "published" },
  { id: "nb-cap", title: "Pre-launch capacity readiness", abstract: "Headroom check before the May 14 launch.", author: "perkinsjr", tags: ["monthly-review"], cells: 16, lastEdited: "3h ago", lastRun: "3h", liveEditors: ["perkinsjr", "chronark", "ogzhan"], status: "draft" },
];

function NotebooksSection() {
  const tabs = [
    ["All", "14", true],
    ["Drafts", "3"],
    ["Published", "11"],
    ["Mine", "5"],
    ["Archived", "2"],
  ] as const;

  return (
    <section>
      <div className="flex items-end justify-between gap-4">
        <div>
          <Eyebrow>All notebooks</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            12 notebooks across the workspace
          </h2>
        </div>
        <div className="flex max-w-[320px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          Search notebooks
          <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[11px] text-fg-dim">/</kbd>
        </div>
      </div>

      <div className="mt-5 flex gap-1 rounded-md border border-line-strong bg-surface p-1">
        {tabs.map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-2 rounded px-3 py-1.5 text-[13px] font-medium ${
              a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[11px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {NOTEBOOKS.map((n) => (
          <NotebookCard key={n.id} n={n} />
        ))}
      </div>
    </section>
  );
}

function NotebookCard({ n }: { n: Notebook }) {
  return (
    <div className="group flex flex-col rounded-xl border border-line bg-surface p-5 hover:border-line-strong">
      <div className="flex items-start justify-between gap-3">
        <h4 className="line-clamp-2 text-[15px] font-semibold leading-snug tracking-tight text-fg">
          {n.title}
        </h4>
        {n.status === "draft" && (
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-amber">
            draft
          </span>
        )}
      </div>
      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-fg-muted">{n.abstract}</p>

      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <div className="flex items-center gap-2.5">
          <img
            src={AV[n.author]}
            alt={n.author}
            style={{ width: 20, height: 20 }}
            className="rounded-full border border-white/10"
          />
          <span className="text-[13px] text-fg-muted">{n.author}</span>
        </div>
        {n.liveEditors.length > 0 ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-cyan">
            <span className="size-1.5 rounded-full bg-cyan" />
            {n.liveEditors.length} live
          </span>
        ) : (
          <span className="font-mono text-[11px] text-fg-dim">{n.lastEdited}</span>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function TemplatesSection() {
  const templates = [
    { name: "Incident investigation", desc: "RCA scaffold with SQL, LogQL, and chart cells.", cells: 12 },
    { name: "FinOps monthly review", desc: "Per-customer cost roll-up with anomaly flags.", cells: 8 },
    { name: "Customer growth analysis", desc: "Cohort retention, usage decay, forecast.", cells: 14 },
    { name: "Postmortem", desc: "Timeline, blast radius, action items, owner.", cells: 9 },
    { name: "RCA timeline", desc: "Visual timeline with deploy and alert overlays.", cells: 7 },
    { name: "Capacity planning", desc: "Headroom forecast for the next 30 days.", cells: 11 },
    { name: "A/B test analysis", desc: "Bayesian and frequentist with sequential checks.", cells: 13 },
    { name: "Top customers report", desc: "Revenue, usage, NPS for the top 100 identities.", cells: 10 },
  ];
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Templates</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            Start from a proven scaffold
          </h2>
        </div>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          Browse all
        </a>
      </div>
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {templates.map((t) => (
          <div
            key={t.name}
            className="rounded-xl border border-line bg-surface p-5 hover:border-line-strong"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
              {t.cells} cells
            </div>
            <h4 className="mt-3 text-[15px] font-medium tracking-tight text-fg">{t.name}</h4>
            <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-fg-muted">{t.desc}</p>
            <button className="mt-5 w-full rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-[13px] font-medium hover:bg-line-strong">
              Use template
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT ACTIVITY
   ========================================================================= */

type Act = {
  ts: string;
  who: keyof typeof AV;
  verb: string;
  target: string;
  detail?: string;
  type: "edit" | "run" | "comment" | "schedule" | "share";
};

const ACTS: Act[] = [
  { ts: "2m ago", who: "chronark", verb: "edited", target: "ap-south-1 5xx incident investigation", detail: "added cell 12 (action items)", type: "edit" },
  { ts: "8m ago", who: "perkinsjr", verb: "ran", target: "ap-south-1 5xx · cell 7 (sql)", detail: "184ms · 12 rows", type: "run" },
  { ts: "14m ago", who: "ogzhan", verb: "commented on", target: "Customer Fireworks-AI growth analysis", detail: "\"the cohort window looks too tight\"", type: "comment" },
  { ts: "32m ago", who: "perkinsjr", verb: "scheduled run completed", target: "Q1 FinOps review", detail: "ok · 4.2s", type: "schedule" },
  { ts: "48m ago", who: "chronark", verb: "shared", target: "Top 100 customers by ROI", detail: "with #unkey-leadership", type: "share" },
  { ts: "1h ago", who: "flo", verb: "ran", target: "Why did egress spike on Apr 28?", detail: "ok · 12.4s", type: "run" },
  { ts: "2h ago", who: "ogzhan", verb: "edited", target: "Synthetic test failure analysis", detail: "fixed bom1 region filter", type: "edit" },
];

function RecentActivity() {
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Recent activity</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            What the team is doing
          </h2>
        </div>
        <a href="#" className="font-mono text-[12px] text-fg-muted hover:text-fg">
          View all
        </a>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {ACTS.map((a, i) => {
            const verbColor =
              a.type === "edit"
                ? "text-cyan"
                : a.type === "run"
                ? "text-green"
                : a.type === "comment"
                ? "text-purple"
                : a.type === "schedule"
                ? "text-amber"
                : "text-fg";
            return (
              <div key={i} className="flex items-start gap-4 px-5 py-4 hover:bg-surface-2/50">
                <img src={AV[a.who]} alt={a.who} style={{ width: 28, height: 28 }} className="rounded-full border border-white/10" />
                <div className="min-w-0 flex-1">
                  <div className="text-[13px] text-fg-muted">
                    <span className="font-medium text-fg">{a.who}</span>{" "}
                    <span className={verbColor}>{a.verb}</span>{" "}
                    <span className="text-fg">{a.target}</span>
                  </div>
                  {a.detail && (
                    <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{a.detail}</div>
                  )}
                </div>
                <span className="shrink-0 font-mono text-[11px] text-fg-dim">{a.ts}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCHEDULED RUNS
   ========================================================================= */

function ScheduledRuns() {
  const rows = [
    { name: "ap-south-1 5xx investigation", cron: "*/15 * * * *", next: "in 2m", last: "ok · 1.2s" },
    { name: "ELT freshness audit", cron: "*/30 * * * *", next: "in 14m", last: "ok · 412ms" },
    { name: "AI gateway cost forecast", cron: "0 6 * * *", next: "in 19h", last: "ok · 12.4s" },
    { name: "Q1 FinOps review", cron: "0 9 * * MON", next: "in 2d", last: "ok · 4.2s" },
  ];
  return (
    <section>
      <div className="flex items-end justify-between">
        <div>
          <Eyebrow>Scheduled runs</Eyebrow>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">
            4 notebooks on a cron, all healthy
          </h2>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Add schedule
        </button>
      </div>
      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_auto_auto] gap-6 border-b border-line bg-surface-2/40 px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Notebook</span>
          <span>Next run</span>
          <span>Last result</span>
        </div>
        <div className="divide-y divide-line">
          {rows.map((r) => (
            <div
              key={r.name}
              className="grid grid-cols-[1fr_auto_auto] items-center gap-6 px-5 py-4 hover:bg-surface-2/50"
            >
              <div className="min-w-0">
                <div className="truncate text-[14px] text-fg">{r.name}</div>
                <code className="font-mono text-[11px] text-fg-dim">{r.cron}</code>
              </div>
              <span className="font-mono text-[12px] text-cyan">{r.next}</span>
              <span className="font-mono text-[12px] text-green">{r.last}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AI COPILOT
   ========================================================================= */

function AiCopilot() {
  const prompts = [
    "Why did egress spike yesterday? Investigate and write a notebook.",
    "Find which customers have the highest churn risk.",
    "Run an A/B test analysis for the new onboarding flow.",
  ];
  return (
    <section className="overflow-hidden rounded-2xl border border-purple/30 bg-gradient-to-br from-purple/[0.06] to-surface p-8 [box-shadow:0_0_60px_-24px_rgba(192,132,252,0.3)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-purple ring-3 ring-purple/20" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-purple">AI co-pilot</span>
          </div>
          <h3 className="mt-3 text-[24px] font-semibold leading-tight tracking-tight text-fg">
            Ask the assistant to investigate
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Describe what you want to know in plain English. The assistant builds a notebook with SQL,
            LogQL, charts, and Python — then runs it.
          </p>
        </div>
        <Link
          to="/v2/assistant"
          className="rounded-md border border-purple/40 bg-purple/10 px-4 py-2 text-[13px] font-medium text-purple hover:bg-purple/20"
        >
          Open assistant
        </Link>
      </div>
      <div className="mt-7 grid grid-cols-1 gap-3 md:grid-cols-3">
        {prompts.map((p) => (
          <Link
            key={p}
            to="/v2/assistant"
            className="rounded-xl border border-purple/20 bg-surface px-4 py-4 hover:border-purple/40"
          >
            <div className="font-mono text-[11px] uppercase tracking-wider text-purple">Prompt</div>
            <div className="mt-2 text-[13px] leading-relaxed text-fg-muted">{p}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED — eyebrow label
   ========================================================================= */

function Eyebrow({ children, color }: { children: React.ReactNode; color?: "cyan" }) {
  const tone = color === "cyan" ? "text-cyan" : "text-fg-dim";
  return (
    <span className={`font-mono text-[11px] uppercase tracking-[0.14em] ${tone}`}>{children}</span>
  );
}
