import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/notebooks")({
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
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <NotebooksGrid />
      <SelectedNotebookView />
      <TemplatesSection />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
        <RecentActivity />
        <ScheduledRuns />
      </div>
      <AiCopilot />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Notebooks</span>
        </div>
        <h1 className="flex items-center gap-2.5 text-[28px] font-semibold leading-[1.1] tracking-tighter">
          <span className="relative inline-flex size-6 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06] [box-shadow:0_0_18px_rgba(34,211,238,0.18)]">
            <span className="font-mono text-[11px] font-bold text-cyan">N</span>
          </span>
          Notebooks
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Investigate metrics, logs, and incidents in shared notebooks</span>
          <span className="text-fg-dim">·</span>
          <span><strong className="mono-num text-fg">14</strong> notebooks</span>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            <strong className="text-cyan mono-num">4</strong>
            <span>active editors right now</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          ⤴ Import .ipynb
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          From template
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New notebook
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
    { lbl: "Notebooks", v: "14", delta: "11 published · 3 drafts", spark: "M0,16 L20,15 L40,14 L60,14 L80,13" },
    { lbl: "Cells executed · 24h", v: "412", delta: "↑ 18% vs prev", up: true, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Active editors", v: "4", color: "cyan" as const, delta: "live · 2 in same notebook", spark: "M0,16 L20,14 L40,15 L60,12 L80,10" },
    { lbl: "Recently viewed", v: "8", delta: "last 7 days", spark: "M0,17 L20,16 L40,15 L60,15 L80,14" },
    { lbl: "Shared with team", v: "12", delta: "47 viewers · 14 editors", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "cyan" ? "text-cyan" : "text-fg"}`}>
            {x.v}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"}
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
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const tabs = [
    ["All", "14", true],
    ["Drafts", "3"],
    ["Published", "11"],
    ["Archived", "2"],
    ["Mine", "5"],
  ] as const;
  const tags = ["incidents", "FinOps", "customer-success", "monthly-review", "postmortem-template"];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {tabs.map(([l, n, a]) => (
          <a
            key={l as string}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
              a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {l}
            <span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search title · cell content · author
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <a
            key={t}
            href="#"
            className="rounded-md border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            #{t}
          </a>
        ))}
      </div>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

/* =========================================================================
   NOTEBOOKS GRID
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

function NotebooksGrid() {
  return (
    <section className="mb-6">
      <div className="section-eyebrow">
        <span>All notebooks</span>
        <span className="num">{NOTEBOOKS.length}</span>
        <span className="rule" />
        <span className="text-fg-dim normal-case tracking-normal">click any card to open · live cursors visible</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {NOTEBOOKS.map((n) => (
          <NotebookCard key={n.id} n={n} />
        ))}
      </div>
    </section>
  );
}

function NotebookCard({ n }: { n: Notebook }) {
  const ringCls = n.pinned ? "border-cyan/40 [box-shadow:0_0_24px_-12px_rgba(34,211,238,0.3)]" : "border-line";
  return (
    <div className={`relative flex flex-col rounded-xl border bg-surface p-4 hover:border-line-strong ${ringCls}`}>
      {n.pinned && (
        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
          ★ pinned
        </div>
      )}
      <h4 className="line-clamp-2 pr-16 text-[14px] font-semibold leading-tight tracking-tight text-fg">
        {n.title}
      </h4>
      <p className="mt-1.5 line-clamp-2 text-[11px] text-fg-muted">{n.abstract}</p>

      <div className="mt-3 flex flex-wrap gap-1">
        {n.tags.map((t) => (
          <span
            key={t}
            className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] text-fg-muted"
          >
            #{t}
          </span>
        ))}
        {n.status === "draft" && (
          <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
            draft
          </span>
        )}
      </div>

      <div className="mt-3 flex items-end justify-between border-t border-line pt-3">
        <div className="flex items-center gap-2">
          <img
            src={AV[n.author]}
            alt={n.author}
            style={{ width: 18, height: 18 }}
            className="rounded-full border border-white/10"
          />
          <span className="text-[11px] text-fg-muted">{n.author}</span>
        </div>
        <div className="font-mono text-[9px] text-fg-dim">
          <span className="mono-num text-fg">{n.cells}</span> cells · last run {n.lastRun}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center">
          {n.liveEditors.length > 0 ? (
            <div className="flex -space-x-1.5">
              {n.liveEditors.slice(0, 3).map((u) => (
                <img
                  key={u}
                  src={AV[u]}
                  alt={u}
                  style={{ width: 16, height: 16 }}
                  className="rounded-full border-2 border-surface ring-1 ring-cyan/50"
                />
              ))}
              {n.liveEditors.length > 3 && (
                <span className="grid size-4 place-items-center rounded-full border-2 border-surface bg-surface-2 font-mono text-[8px] text-fg-muted">
                  +{n.liveEditors.length - 3}
                </span>
              )}
              <span className="ml-2 inline-flex items-center gap-1 font-mono text-[9px] text-cyan">
                <span className="size-1 rounded-full bg-cyan" />
                live
              </span>
            </div>
          ) : (
            <span className="font-mono text-[9px] text-fg-dim">edited {n.lastEdited}</span>
          )}
        </div>
        <div className="flex gap-1.5 text-fg-dim">
          <button title="Star" className="hover:text-amber">★</button>
          <button title="Share" className="hover:text-fg">↗</button>
          <button title="Archive" className="hover:text-red">⌧</button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED NOTEBOOK VIEW
   ========================================================================= */

function SelectedNotebookView() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-cyan/30 bg-surface [box-shadow:0_0_36px_-16px_rgba(34,211,238,0.25)]">
      <NotebookTitleBar />
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_280px]">
        <NotebookCells />
        <NotebookSidebar />
      </div>
    </section>
  );
}

function NotebookTitleBar() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface-2/30 px-5 py-3">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-fg-muted">
          <span>Notebooks</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg-muted">incidents</span>
          <span className="text-fg-dim">/</span>
        </div>
        <input
          defaultValue="ap-south-1 5xx incident investigation"
          className="min-w-[260px] flex-1 rounded-md border border-transparent bg-transparent px-2 py-1 text-[18px] font-semibold tracking-tight text-fg outline-none hover:border-line focus:border-line-strong focus:bg-surface"
        />
        <span className="rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
          live
        </span>
        <span className="font-mono text-[10px] text-fg-dim">saved 14m ago</span>
      </div>
      <div className="flex items-center gap-3">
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
        <span className="font-mono text-[10px] text-cyan">3 editing</span>
        <div className="ml-2 flex gap-1.5">
          <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/20">
            ▶ Run all
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
            ⏰ Schedule
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
            ↗ Share
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
            ⤓ Export
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] hover:bg-surface-2">
            + Add cell
          </button>
        </div>
      </div>
    </div>
  );
}

function NotebookCells() {
  return (
    <div className="bg-surface px-6 py-5">
      <CellMd1 />
      <CellMd2 />
      <CellSql1 />
      <CellChart1 />
      <CellMd3 />
      <CellLogql />
      <CellSql2 />
      <CellChart2 />
      <CellMd4 />
      <CellPython />
      <CellChart3 />
      <CellMd5 />
    </div>
  );
}

/* =========================================================================
   CELL CHROME
   ========================================================================= */

function CellShell({
  index,
  type,
  meta,
  children,
}: {
  index: number;
  type: "markdown" | "sql" | "logql" | "chart" | "python";
  meta?: string;
  children: React.ReactNode;
}) {
  const typeColor: Record<string, string> = {
    markdown: "border-fg-dim/30 bg-surface-2 text-fg-muted",
    sql: "border-cyan/30 bg-cyan/10 text-cyan",
    logql: "border-amber/30 bg-amber/[0.06] text-amber",
    chart: "border-purple/30 bg-purple/10 text-purple",
    python: "border-green/30 bg-green/[0.06] text-green",
  };
  return (
    <div className="group/cell relative mb-4 -ml-7 flex gap-1.5 pl-7">
      <div className="absolute left-0 top-0 flex flex-col items-center pt-1 text-[9px] text-fg-dim">
        <span className="font-mono">[{index}]</span>
      </div>
      <div className="flex-1 overflow-hidden rounded-lg border border-line">
        <div className="flex items-center justify-between border-b border-line bg-surface-2/40 px-3 py-1.5">
          <div className="flex items-center gap-2">
            <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${typeColor[type]}`}>
              {type}
            </span>
            {meta && <span className="font-mono text-[10px] text-fg-dim">{meta}</span>}
          </div>
          <div className="flex items-center gap-2 text-fg-dim opacity-0 transition-opacity group-hover/cell:opacity-100">
            <button title="Run" className="hover:text-cyan">▶</button>
            <button title="Move up" className="hover:text-fg">↑</button>
            <button title="Move down" className="hover:text-fg">↓</button>
            <button title="Delete" className="hover:text-red">×</button>
          </div>
        </div>
        <div className="bg-surface">{children}</div>
      </div>
    </div>
  );
}

/* ----- Markdown cells ----- */

function CellMd1() {
  return (
    <CellShell index={1} type="markdown">
      <div className="px-5 py-4">
        <h2 className="text-[20px] font-semibold tracking-tight text-fg"># ap-south-1 5xx incident — investigation log</h2>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
          We started seeing elevated 5xx responses from the <code className="rounded bg-surface-2 px-1 font-mono text-[12px] text-fg">auth-api</code> service
          in <code className="rounded bg-surface-2 px-1 font-mono text-[12px] text-fg">bom1</code> at 14:02 UTC. Pageant fired at 14:04. PagerDuty acked
          at 14:05 by chronark. This notebook is the live RCA.
        </p>
        <ul className="mt-2 space-y-1 text-[12px] text-fg-muted">
          <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-cyan" /> Region: <code className="rounded bg-surface-2 px-1 font-mono text-[11px] text-fg">bom1 / ap-south-1</code></li>
          <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-cyan" /> Started: 14:02 UTC · still ongoing at notebook last-save</li>
          <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-cyan" /> Blast radius: 412 customers, ~8.4k req affected</li>
          <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-cyan" /> Lead investigator: chronark · pair: perkinsjr, ogzhan</li>
        </ul>
      </div>
    </CellShell>
  );
}

function CellMd2() {
  return (
    <CellShell index={2} type="markdown">
      <div className="px-5 py-4">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">## Hypothesis</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
          Initial guess: a deploy at 13:58 UTC introduced a regression in the connection pool. We&apos;ll
          isolate the error class first, then correlate timing against the deploys table.
        </p>
      </div>
    </CellShell>
  );
}

function CellMd3() {
  return (
    <CellShell index={5} type="markdown">
      <div className="px-5 py-4">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">## Smoking gun</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
          The chart above isolates <span className="font-mono text-fg">bom1</span> — error rate jumps from
          0.04% to 4.8% precisely at 14:02 UTC. No other region is affected. This rules out a global outage
          and strongly suggests a region-local change.
        </p>
      </div>
    </CellShell>
  );
}

function CellMd4() {
  return (
    <CellShell index={9} type="markdown">
      <div className="px-5 py-4">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">## Root cause</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
          The Python cell below establishes statistical significance (p = 0.0021) for the deploy-correlation
          hypothesis. Combined with the regression: deploy{" "}
          <code className="rounded bg-surface-2 px-1 font-mono text-[12px] text-fg">dpl_8nR2T</code> introduced a
          connection pool size mismatch in <code className="rounded bg-surface-2 px-1 font-mono text-[12px] text-fg">auth-api</code>{" "}
          that only manifests under bom1&apos;s burst pattern.
        </p>
      </div>
    </CellShell>
  );
}

function CellMd5() {
  return (
    <CellShell index={12} type="markdown">
      <div className="px-5 py-4">
        <h3 className="text-[16px] font-semibold tracking-tight text-fg">## Action items</h3>
        <div className="mt-3 space-y-1.5 text-[13px]">
          {[
            { done: true, txt: "Roll back dpl_8nR2T (chronark, 14:18 UTC)" },
            { done: true, txt: "Confirm error rate returned to baseline" },
            { done: false, txt: "Add chaos test for pool-saturation in bom1", link: "/app/runbooks" },
            { done: false, txt: "Write postmortem with this notebook attached", link: "/app/postmortem" },
            { done: false, txt: "Update auth-api runbook step 4 with this signal", link: "/app/runbooks" },
            { done: false, txt: "Open Linear issue for connection pool sizing audit" },
          ].map((a, i) => (
            <label key={i} className="flex items-start gap-2 text-fg-muted">
              <input type="checkbox" defaultChecked={a.done} className="mt-1 size-3 accent-cyan" readOnly />
              <span className={a.done ? "text-fg-dim line-through" : "text-fg-muted"}>
                {a.txt}
                {a.link && (
                  <Link to={a.link} className="ml-1.5 text-cyan hover:underline">
                    →
                  </Link>
                )}
              </span>
            </label>
          ))}
        </div>
      </div>
    </CellShell>
  );
}

/* ----- SQL cells ----- */

function CellSql1() {
  return (
    <CellShell index={3} type="sql" meta="ran 14m ago · 412ms · 412 rows">
      <pre className="overflow-x-auto bg-surface-2/40 px-5 py-4 font-mono text-[12px] leading-relaxed">
{`SELECT
  region,
  status,
  error_class,
  COUNT(*) AS hits,
  AVG(latency_ms) AS p_avg
FROM logs
WHERE region = 'bom1'
  AND status >= 500
  AND timestamp > now() - interval '1 hour'
GROUP BY region, status, error_class
ORDER BY hits DESC;`}
      </pre>
      <div className="border-t border-line bg-surface-2/30 px-5 py-3">
        <div className="grid grid-cols-[80px_70px_1fr_70px_60px] gap-2 border-b border-line pb-1 font-mono text-[9px] uppercase tracking-wider text-fg-dim">
          <span>region</span>
          <span>status</span>
          <span>error_class</span>
          <span className="text-right">hits</span>
          <span className="text-right">p_avg</span>
        </div>
        {[
          ["bom1", "503", "PoolExhaustionError", "284", "1.2s"],
          ["bom1", "500", "ConnectTimeoutError", "94", "8.4s"],
          ["bom1", "502", "UpstreamTimeout", "18", "12.1s"],
          ["bom1", "504", "GatewayTimeout", "14", "30.0s"],
          ["bom1", "503", "TooManyConnectionsError", "2", "0.8s"],
        ].map((r) => (
          <div
            key={r.join("|")}
            className="grid grid-cols-[80px_70px_1fr_70px_60px] gap-2 py-1 font-mono text-[11px] text-fg-muted hover:bg-surface-2"
          >
            <span className="text-fg">{r[0]}</span>
            <span className={r[1].startsWith("5") ? "text-red" : "text-fg"}>{r[1]}</span>
            <span className="truncate">{r[2]}</span>
            <span className="mono-num text-right text-fg">{r[3]}</span>
            <span className="mono-num text-right">{r[4]}</span>
          </div>
        ))}
        <div className="mt-2 flex items-center justify-between">
          <button className="text-[10px] text-cyan hover:underline">expand 412 more rows →</button>
          <span className="font-mono text-[10px] text-fg-dim">412 rows · 412ms · cached</span>
        </div>
      </div>
    </CellShell>
  );
}

function CellSql2() {
  return (
    <CellShell index={7} type="sql" meta="ran 8m ago · 184ms · 12 rows">
      <pre className="overflow-x-auto bg-surface-2/40 px-5 py-4 font-mono text-[12px] leading-relaxed">
{`-- correlate deploys with error spike
SELECT d.id, d.deployed_at, d.service, d.author,
       COALESCE(e.errors, 0) AS errors_after_deploy
FROM deploys d
LEFT JOIN (
  SELECT deploy_id, COUNT(*) AS errors
  FROM logs
  WHERE region = 'bom1' AND status >= 500
    AND timestamp > '2026-05-01 13:55:00'
  GROUP BY deploy_id
) e ON e.deploy_id = d.id
WHERE d.region = 'bom1'
  AND d.deployed_at > now() - interval '24 hours'
ORDER BY d.deployed_at DESC;`}
      </pre>
      <div className="border-t border-line bg-surface-2/30 px-5 py-3 font-mono text-[11px]">
        <div className="rounded border border-red/30 bg-red/[0.04] px-3 py-2">
          <span className="text-red">dpl_8nR2T</span>{" "}
          <span className="text-fg-muted">deployed at 13:58:42 UTC · auth-api · chronark · </span>
          <span className="mono-num text-red">412 errors</span>
        </div>
        <div className="mt-1 px-3 py-1 text-[10px] text-fg-dim">11 more deploys with 0 correlated errors</div>
      </div>
    </CellShell>
  );
}

/* ----- Chart cells ----- */

function CellChart1() {
  return (
    <CellShell index={4} type="chart" meta="last refreshed 8m ago">
      <div className="px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[13px] font-medium text-fg">Error rate by region over time</span>
          <span className="font-mono text-[10px] text-cyan">↻ refresh · 8m ago</span>
        </div>
        <div className="rounded-lg border border-line bg-surface-2/30 p-3">
          <svg viewBox="0 0 600 180" className="w-full">
            {/* gridlines */}
            {[0, 1, 2, 3, 4].map((i) => (
              <line
                key={i}
                x1="40"
                y1={20 + i * 32}
                x2="590"
                y2={20 + i * 32}
                stroke="var(--color-line)"
                strokeWidth="1"
              />
            ))}
            {/* y axis labels */}
            {["5%", "4%", "3%", "2%", "1%", "0"].map((l, i) => (
              <text key={l} x="32" y={24 + i * 32} fontSize="9" fill="var(--color-fg-dim)" textAnchor="end" fontFamily="JetBrains Mono">
                {l}
              </text>
            ))}
            {/* x axis labels */}
            {["13:30", "13:45", "14:00", "14:15", "14:30", "14:45"].map((l, i) => (
              <text key={l} x={50 + i * 110} y="172" fontSize="9" fill="var(--color-fg-dim)" textAnchor="middle" fontFamily="JetBrains Mono">
                {l}
              </text>
            ))}
            {/* incident marker line */}
            <line x1="270" y1="20" x2="270" y2="148" stroke="var(--color-red)" strokeWidth="1" strokeDasharray="4 3" />
            <text x="274" y="32" fontSize="9" fill="var(--color-red)" fontFamily="JetBrains Mono">14:02 incident</text>
            {/* deploy marker */}
            <line x1="252" y1="20" x2="252" y2="148" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="2 2" />
            <text x="208" y="48" fontSize="9" fill="var(--color-amber)" fontFamily="JetBrains Mono">deploy 13:58</text>

            {/* bom1 - the spike (red) */}
            <path
              d="M40,144 L80,143 L120,142 L160,143 L200,144 L240,142 L252,141 L260,80 L280,32 L320,28 L360,35 L400,42 L440,40 L480,46 L520,42 L560,40 L590,38"
              stroke="var(--color-red)"
              strokeWidth="2"
              fill="none"
            />
            {/* iad1 (green) */}
            <path
              d="M40,142 L80,141 L120,142 L160,141 L200,142 L240,141 L280,142 L320,141 L360,143 L400,142 L440,141 L480,140 L520,141 L560,142 L590,140"
              stroke="var(--color-green)"
              strokeWidth="1.4"
              fill="none"
            />
            {/* fra1 (cyan) */}
            <path
              d="M40,143 L80,142 L120,143 L160,142 L200,143 L240,142 L280,143 L320,142 L360,141 L400,142 L440,143 L480,141 L520,142 L560,143 L590,142"
              stroke="var(--color-cyan)"
              strokeWidth="1.4"
              fill="none"
            />
            {/* sfo1 (purple) */}
            <path
              d="M40,143 L80,144 L120,143 L160,144 L200,142 L240,143 L280,142 L320,143 L360,144 L400,143 L440,142 L480,143 L520,144 L560,142 L590,143"
              stroke="var(--color-purple)"
              strokeWidth="1.4"
              fill="none"
            />
          </svg>
          <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-[10px]">
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-red" /> bom1 <span className="text-fg-dim">(affected)</span></span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-green" /> iad1</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-cyan" /> fra1</span>
            <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-purple" /> sfo1</span>
          </div>
        </div>
      </div>
    </CellShell>
  );
}

function CellChart2() {
  const bars = [
    { name: "Fireworks-AI", v: 412, max: 412 },
    { name: "Supabase", v: 284, max: 412 },
    { name: "Resend", v: 187, max: 412 },
    { name: "Cal.com", v: 142, max: 412 },
    { name: "Trigger.dev", v: 118, max: 412 },
    { name: "Liveblocks", v: 94, max: 412 },
    { name: "Browserbase", v: 76, max: 412 },
    { name: "Inngest", v: 64, max: 412 },
    { name: "Vapi", v: 47, max: 412 },
    { name: "Helicone", v: 32, max: 412 },
  ];
  return (
    <CellShell index={8} type="chart" meta="bar · top 10 customers affected">
      <div className="px-5 py-4">
        <div className="mb-2 text-[13px] font-medium text-fg">Top 10 customers affected by 5xx in bom1</div>
        <div className="space-y-1">
          {bars.map((b) => (
            <div key={b.name} className="flex items-center gap-2 font-mono text-[11px]">
              <span className="w-32 truncate text-fg">{b.name}</span>
              <div className="relative h-4 flex-1 overflow-hidden rounded-sm bg-surface-2">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-red to-red/60"
                  style={{ width: `${(b.v / b.max) * 100}%` }}
                />
              </div>
              <span className="mono-num w-12 text-right text-fg">{b.v}</span>
            </div>
          ))}
        </div>
      </div>
    </CellShell>
  );
}

function CellChart3() {
  return (
    <CellShell index={11} type="chart" meta="scatter · time-since-deploy vs error count">
      <div className="px-5 py-4">
        <div className="mb-2 text-[13px] font-medium text-fg">Deploy timing vs 5xx volume (bom1, last 24h)</div>
        <div className="rounded-lg border border-line bg-surface-2/30 p-3">
          <svg viewBox="0 0 600 200" className="w-full">
            {/* axes */}
            <line x1="40" y1="180" x2="590" y2="180" stroke="var(--color-line)" strokeWidth="1" />
            <line x1="40" y1="20" x2="40" y2="180" stroke="var(--color-line)" strokeWidth="1" />
            {[0, 1, 2, 3, 4].map((i) => (
              <text key={i} x="32" y={184 - i * 40} fontSize="9" fill="var(--color-fg-dim)" textAnchor="end" fontFamily="JetBrains Mono">
                {[0, 100, 200, 300, 400][i]}
              </text>
            ))}
            <text x="40" y="195" fontSize="9" fill="var(--color-fg-dim)" textAnchor="start" fontFamily="JetBrains Mono">0min</text>
            <text x="590" y="195" fontSize="9" fill="var(--color-fg-dim)" textAnchor="end" fontFamily="JetBrains Mono">24h</text>

            {/* regression line */}
            <line x1="40" y1="174" x2="590" y2="64" stroke="var(--color-cyan)" strokeWidth="1.4" strokeDasharray="4 3" />

            {/* scatter dots */}
            {[
              [60, 170], [85, 165], [105, 168], [120, 160], [148, 162], [165, 158], [180, 150],
              [205, 155], [220, 148], [248, 142], [270, 138], [285, 132], [310, 128], [325, 122],
              [350, 118], [378, 110], [400, 104], [422, 98], [445, 88], [470, 80], [495, 72],
              [520, 66], [548, 58], [574, 50],
              // outlier
              [565, 28],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 24 ? 5 : 3} fill={i === 24 ? "var(--color-red)" : "var(--color-fg-muted)"} />
            ))}
            <text x="558" y="22" fontSize="9" fill="var(--color-red)" fontFamily="JetBrains Mono" textAnchor="end">dpl_8nR2T (outlier)</text>
          </svg>
        </div>
        <p className="mt-2 font-mono text-[10px] text-fg-dim">
          regression slope <span className="mono-num text-cyan">+0.42 errors/min</span> · R² <span className="mono-num text-cyan">0.34</span> · outlier dpl_8nR2T excluded improves R² to <span className="mono-num text-cyan">0.71</span>
        </p>
      </div>
    </CellShell>
  );
}

/* ----- LogQL cell ----- */

function CellLogql() {
  return (
    <CellShell index={6} type="logql" meta="streaming · last 50 lines">
      <pre className="overflow-x-auto bg-surface-2/40 px-5 py-4 font-mono text-[12px]">
{`{service="auth-api", region="bom1"} | json | error_class != ""`}
      </pre>
      <div className="border-t border-line bg-surface-2/30 px-5 py-3 font-mono text-[10px] leading-relaxed">
        {[
          ["14:14:42.184", "ERROR", "PoolExhaustionError: max_size=20 reached, queue_depth=84"],
          ["14:14:41.918", "ERROR", "PoolExhaustionError: max_size=20 reached, queue_depth=82"],
          ["14:14:41.402", "WARN ", "connection_pool: backoff 200ms, retry 3/5"],
          ["14:14:40.881", "ERROR", "ConnectTimeoutError: 8000ms timeout to db.bom1.unkey.app:5432"],
          ["14:14:40.214", "ERROR", "PoolExhaustionError: max_size=20 reached, queue_depth=78"],
          ["14:14:39.612", "INFO ", "verify_key: identity_8421 ok (cached, 4ms)"],
          ["14:14:39.118", "ERROR", "PoolExhaustionError: max_size=20 reached, queue_depth=76"],
          ["14:14:38.402", "ERROR", "UpstreamTimeout: auth-api.upstream did not respond in 12s"],
        ].map(([ts, lvl, msg]) => {
          const lvlColor = lvl.includes("ERROR") ? "text-red" : lvl.includes("WARN") ? "text-amber" : "text-fg-dim";
          return (
            <div key={ts} className="grid grid-cols-[120px_60px_1fr] gap-2 px-1 py-px hover:bg-surface-2">
              <span className="text-fg-dim">{ts}</span>
              <span className={lvlColor}>{lvl}</span>
              <span className="truncate text-fg-muted">{msg}</span>
            </div>
          );
        })}
        <div className="mt-1 flex items-center gap-2 px-1 text-[10px]">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" />
          <span className="text-cyan">tailing live · 412 lines/min</span>
          <button className="ml-auto text-fg-dim hover:text-fg">⏸ pause</button>
        </div>
      </div>
    </CellShell>
  );
}

/* ----- Python cell ----- */

function CellPython() {
  return (
    <CellShell index={10} type="python" meta="ran 4m ago · 1.2s · pandas + scipy">
      <pre className="overflow-x-auto bg-surface-2/40 px-5 py-4 font-mono text-[12px] leading-relaxed">
{`import pandas as pd
from scipy import stats

# pull both windows
before = sql("""SELECT errors FROM logs_minute
                WHERE region='bom1' AND ts BETWEEN '13:00' AND '14:00'""")
after  = sql("""SELECT errors FROM logs_minute
                WHERE region='bom1' AND ts BETWEEN '14:00' AND '14:30'""")

# Welch's t-test for unequal variances
t, p = stats.ttest_ind(after['errors'], before['errors'], equal_var=False)
effect = (after['errors'].mean() - before['errors'].mean())

print(f"t-statistic = {t:.3f}")
print(f"p-value     = {p:.4f}")
print(f"effect size = {effect:.1f} extra errors/min")`}
      </pre>
      <div className="border-t border-line bg-surface-2/30 px-5 py-3 font-mono text-[11px]">
        <div className="text-fg-dim">stdout</div>
        <div className="mt-1 text-fg">t-statistic = 8.412</div>
        <div className="text-fg">p-value     = <span className="text-green">0.0021 (significant)</span></div>
        <div className="text-fg">effect size = 14.2 extra errors/min</div>
      </div>
    </CellShell>
  );
}

/* =========================================================================
   NOTEBOOK SIDEBAR
   ========================================================================= */

function NotebookSidebar() {
  return (
    <aside className="bg-surface px-5 py-5">
      {/* Variables */}
      <div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Variables</div>
        <div className="mt-2 space-y-1.5">
          {[
            ["region", "'bom1'", "str"],
            ["window", "'1h'", "str"],
            ["before", "DataFrame[60×3]", "df"],
            ["after", "DataFrame[30×3]", "df"],
            ["t", "8.412", "f64"],
            ["p", "0.0021", "f64"],
            ["effect", "14.2", "f64"],
          ].map(([k, v, t]) => (
            <div key={k} className="flex items-center gap-2 font-mono text-[10px]">
              <span className="rounded bg-surface-2 px-1 text-cyan">{t}</span>
              <span className="text-fg">{k}</span>
              <span className="ml-auto truncate text-fg-muted">{v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent runs */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Recent runs</div>
        <div className="mt-2 space-y-1 font-mono text-[10px]">
          {[
            ["14:18:42", "ok", "412ms"],
            ["14:14:08", "ok", "1.2s"],
            ["14:08:42", "ok", "184ms"],
            ["14:02:11", "ok", "642ms"],
            ["13:58:42", "ok", "284ms"],
            ["13:42:18", "ok", "1.4s"],
            ["13:14:08", "ok", "892ms"],
            ["12:58:11", "fail", "—"],
          ].map(([ts, st, dur]) => (
            <div key={ts} className="flex items-center gap-2 rounded px-1 py-0.5 hover:bg-surface-2">
              <span className="text-fg-dim">{ts}</span>
              <span className={`size-1 rounded-full ${st === "ok" ? "bg-green" : "bg-red"}`} />
              <span className={`${st === "ok" ? "text-fg-muted" : "text-red"}`}>{st}</span>
              <span className="ml-auto text-fg-dim">{dur}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Schedule */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Schedule</div>
        <div className="mt-2 rounded border border-line bg-surface-2/40 p-2.5">
          <div className="font-mono text-[11px] text-fg">*/15 * * * *</div>
          <div className="mt-0.5 text-[10px] text-fg-muted">every 15 minutes · while incident active</div>
          <div className="mt-1.5 text-[10px] text-fg-dim">next run in 2m 14s</div>
        </div>
        <button className="mt-2 w-full rounded border border-line-strong bg-surface px-2 py-1 text-[10px] text-fg-muted hover:bg-surface-2">
          Edit schedule
        </button>
      </div>

      {/* Permissions */}
      <div className="mt-5 border-t border-line pt-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Permissions</div>
        <div className="mt-2 space-y-1.5">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">3 viewers</div>
            <div className="mt-1 flex gap-1.5">
              {(["chronark", "perkinsjr", "ogzhan"] as const).map((u) => (
                <img key={u} src={AV[u]} alt={u} style={{ width: 18, height: 18 }} className="rounded-full border border-white/10" />
              ))}
            </div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">2 editors</div>
            <div className="mt-1 flex gap-1.5">
              {(["chronark", "flo"] as const).map((u) => (
                <img key={u} src={AV[u]} alt={u} style={{ width: 18, height: 18 }} className="rounded-full border border-white/10 ring-1 ring-cyan/40" />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI assist */}
      <div className="mt-5 rounded-lg border border-purple/30 bg-purple/[0.04] p-3 [box-shadow:0_0_22px_-12px_rgba(192,132,252,0.3)]">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-purple ring-3 ring-purple/20" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-purple">AI assist</span>
        </div>
        <div className="mt-2 text-[11px] text-fg-muted">Suggested next cells:</div>
        <div className="mt-2 space-y-1.5">
          {[
            "Compute blast radius by customer plan",
            "Compare bom1 to historical baseline (last 30d)",
            "Generate postmortem skeleton from this notebook",
          ].map((s) => (
            <button
              key={s}
              className="block w-full rounded border border-purple/20 bg-surface px-2 py-1.5 text-left text-[11px] text-fg-muted hover:border-purple/40 hover:text-fg"
            >
              + {s}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function TemplatesSection() {
  const templates = [
    { name: "Incident investigation", desc: "RCA scaffold with SQL + LogQL + chart cells", cells: 12, color: "cyan" as const },
    { name: "FinOps monthly review", desc: "Per-customer cost roll-up with anomaly flags", cells: 8, color: "green" as const },
    { name: "Customer growth analysis", desc: "Cohort retention, usage decay, forecast", cells: 14, color: "cyan" as const },
    { name: "Postmortem", desc: "Timeline, blast radius, action items, owner", cells: 9, color: "amber" as const },
    { name: "RCA timeline", desc: "Visual timeline with deploy + alert overlays", cells: 7, color: "purple" as const },
    { name: "Capacity planning", desc: "Headroom forecast for the next 30 days", cells: 11, color: "cyan" as const },
    { name: "A/B test analysis", desc: "Bayesian + frequentist with sequential checks", cells: 13, color: "purple" as const },
    { name: "Top customers report", desc: "Revenue, usage, NPS for the top 100 identities", cells: 10, color: "green" as const },
  ];
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span>Templates</span>
        <span className="num">{templates.length}</span>
        <span className="rule" />
        <span className="text-fg-dim normal-case tracking-normal">start a new notebook from a proven scaffold</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {templates.map((t) => {
          const accent =
            t.color === "cyan"
              ? "border-cyan/20"
              : t.color === "purple"
              ? "border-purple/20"
              : t.color === "green"
              ? "border-green/20"
              : "border-amber/20";
          const text =
            t.color === "cyan"
              ? "text-cyan"
              : t.color === "purple"
              ? "text-purple"
              : t.color === "green"
              ? "text-green"
              : "text-amber";
          return (
            <div key={t.name} className={`rounded-xl border bg-surface p-4 hover:border-line-strong ${accent}`}>
              <div className={`font-mono text-[9px] uppercase tracking-wider ${text}`}>{t.cells} cells · template</div>
              <h4 className="mt-1.5 text-[14px] font-medium text-fg">{t.name}</h4>
              <p className="mt-1 line-clamp-2 text-[11px] text-fg-muted">{t.desc}</p>
              <button className="mt-3 w-full rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[11px] font-medium hover:bg-line-strong">
                Use template
              </button>
            </div>
          );
        })}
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
  { ts: "32m ago", who: "perkinsjr", verb: "scheduled run completed", target: "Q1 FinOps review", detail: "ok · 4.2s · 412 cells", type: "schedule" },
  { ts: "48m ago", who: "chronark", verb: "shared", target: "Top 100 customers by ROI", detail: "with #unkey-leadership · 8 viewers", type: "share" },
  { ts: "1h ago", who: "flo", verb: "ran", target: "Why did egress spike on Apr 28? · all", detail: "ok · 12.4s · 12 cells", type: "run" },
  { ts: "2h ago", who: "ogzhan", verb: "edited", target: "Synthetic test failure analysis", detail: "fixed bom1 region filter", type: "edit" },
  { ts: "3h ago", who: "perkinsjr", verb: "commented on", target: "Pre-launch capacity readiness", detail: "\"need to add a 2x traffic projection cell\"", type: "comment" },
];

function RecentActivity() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 events across 12 notebooks</div>
        </div>
        <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">View all →</a>
      </div>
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
            <div key={i} className="flex items-start gap-3 px-5 py-2.5 hover:bg-surface-2/50">
              <img src={AV[a.who]} alt={a.who} style={{ width: 22, height: 22 }} className="rounded-full border border-white/10" />
              <div className="min-w-0 flex-1 text-[12px]">
                <div className="text-fg-muted">
                  <span className="text-fg">{a.who}</span>{" "}
                  <span className={verbColor}>{a.verb}</span>{" "}
                  <span className="text-fg">{a.target}</span>
                </div>
                {a.detail && <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{a.detail}</div>}
              </div>
              <span className="font-mono text-[10px] text-fg-dim">{a.ts}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   SCHEDULED RUNS
   ========================================================================= */

function ScheduledRuns() {
  const rows = [
    { name: "Q1 FinOps review", cron: "0 9 * * MON", next: "in 2d", last: "ok · 4.2s", lastTime: "1d ago" },
    { name: "AI gateway cost forecast", cron: "0 6 * * *", next: "in 19h", last: "ok · 12.4s", lastTime: "5h ago" },
    { name: "ELT freshness audit", cron: "*/30 * * * *", next: "in 14m", last: "ok · 412ms", lastTime: "16m ago" },
    { name: "ap-south-1 5xx investigation", cron: "*/15 * * * *", next: "in 2m", last: "ok · 1.2s", lastTime: "13m ago" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Scheduled runs</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 notebooks on a cron · all healthy</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">
          + Add schedule
        </button>
      </div>
      <div className="grid grid-cols-[1fr_120px_70px_1fr_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>notebook</span>
        <span>cron</span>
        <span>next</span>
        <span>last result</span>
        <span className="text-right">when</span>
      </div>
      {rows.map((r) => (
        <div key={r.name} className="grid grid-cols-[1fr_120px_70px_1fr_70px] items-center gap-3 border-t border-line px-4 py-2 text-[11px] hover:bg-surface-2/50">
          <span className="truncate text-fg">{r.name}</span>
          <code className="font-mono text-[10px] text-fg-muted">{r.cron}</code>
          <span className="font-mono text-[10px] text-cyan">{r.next}</span>
          <span className="font-mono text-[10px] text-green">{r.last}</span>
          <span className="text-right font-mono text-[10px] text-fg-dim">{r.lastTime}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   AI COPILOT
   ========================================================================= */

function AiCopilot() {
  const prompts = [
    "Why did egress spike yesterday? Investigate and write a notebook.",
    "Build a notebook to find which customers have the highest churn risk.",
    "Run an A/B test analysis for the new onboarding flow and pick a winner.",
  ];
  return (
    <section className="mt-6 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-br from-purple/[0.06] to-surface p-5 [box-shadow:0_0_36px_-12px_rgba(192,132,252,0.25)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="size-1.5 animate-pulse rounded-full bg-purple ring-3 ring-purple/20" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-purple">AI co-pilot</span>
          </div>
          <h3 className="mt-1 text-[18px] font-semibold tracking-tight text-fg">Ask the assistant to investigate</h3>
          <p className="mt-1.5 max-w-[600px] text-[12px] text-fg-muted">
            Describe what you want to know in plain English. The assistant builds a notebook with SQL,
            LogQL, charts, and Python — then runs it. You step in to refine.
          </p>
        </div>
        <Link
          to="/app/assistant"
          className="rounded-md border border-purple/40 bg-purple/10 px-3 py-2 text-[12px] font-medium text-purple hover:bg-purple/20"
        >
          Open assistant →
        </Link>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-3">
        {prompts.map((p) => (
          <Link
            key={p}
            to="/app/assistant"
            className="rounded-lg border border-purple/20 bg-surface px-3 py-2.5 text-[12px] text-fg-muted hover:border-purple/40 hover:text-fg"
          >
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple">prompt</span>
            <div className="mt-1">{p}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
