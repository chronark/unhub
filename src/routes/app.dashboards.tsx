import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/dashboards")({
  component: DashboardsPage,
});

type Dashboard = {
  title: string;
  author: string;
  authorAvatar: string;
  updated: string;
  tags: string[];
  starred?: boolean;
  shared?: boolean;
  mine?: boolean;
  preview: "lines" | "bars" | "donut" | "stack" | "spark" | "mixed";
};

const DASHBOARDS: Dashboard[] = [
  { title: "API health overview", author: "chronark", authorAvatar: "https://avatars.githubusercontent.com/u/18246773?v=4", updated: "12m ago", tags: ["production", "api", "core"], starred: true, mine: true, preview: "mixed" },
  { title: "Customer growth", author: "perkinsjr", authorAvatar: "https://avatars.githubusercontent.com/u/892986?v=4", updated: "1h ago", tags: ["growth", "exec"], starred: true, shared: true, preview: "lines" },
  { title: "Cost & quota burn", author: "chronark", authorAvatar: "https://avatars.githubusercontent.com/u/18246773?v=4", updated: "today", tags: ["billing", "cost"], starred: true, mine: true, preview: "bars" },
  { title: "Gateway decisions", author: "andreas", authorAvatar: "https://avatars.githubusercontent.com/u/18246773?v=4", updated: "today", tags: ["gateway", "security"], mine: true, preview: "stack" },
  { title: "Postgres performance", author: "domeccleston", authorAvatar: "https://avatars.githubusercontent.com/u/23391410?v=4", updated: "yesterday", tags: ["infra", "database"], shared: true, preview: "lines" },
  { title: "Webhook delivery health", author: "perkinsjr", authorAvatar: "https://avatars.githubusercontent.com/u/892986?v=4", updated: "yesterday", tags: ["webhooks", "reliability"], shared: true, preview: "donut" },
  { title: "Auth flow funnel", author: "chronark", authorAvatar: "https://avatars.githubusercontent.com/u/18246773?v=4", updated: "2d", tags: ["product", "funnel"], mine: true, preview: "bars" },
  { title: "p99 by region", author: "chronark", authorAvatar: "https://avatars.githubusercontent.com/u/18246773?v=4", updated: "3d", tags: ["latency", "sre"], mine: true, preview: "lines" },
  { title: "On-call dashboard", author: "perkinsjr", authorAvatar: "https://avatars.githubusercontent.com/u/892986?v=4", updated: "3d", tags: ["on-call", "alerts"], preview: "spark" },
  { title: "Billing executive view", author: "domeccleston", authorAvatar: "https://avatars.githubusercontent.com/u/23391410?v=4", updated: "5d", tags: ["finance", "exec"], preview: "donut" },
  { title: "Customer cohort health", author: "perkinsjr", authorAvatar: "https://avatars.githubusercontent.com/u/892986?v=4", updated: "1w", tags: ["growth", "retention"], preview: "stack" },
  { title: "Sentry incidents", author: "domeccleston", authorAvatar: "https://avatars.githubusercontent.com/u/23391410?v=4", updated: "1w", tags: ["errors", "incidents"], preview: "spark" },
];

function DashboardsPage() {
  return (
    <>
      <Header />
      <FilterBar />
      <SearchRow />
      <Grid />
      <RecentlyViewed />
      <Templates />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Dashboards</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          <strong className="font-medium text-fg">12 dashboards</strong>
          <span className="mx-1.5 text-fg-dim">·</span>
          <span>4 starred</span>
          <span className="mx-1.5 text-fg-dim">·</span>
          <span>3 shared with you</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M2 2.75C2 1.784 2.784 1 3.75 1h8.5c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 12.25 15h-8.5A1.75 1.75 0 0 1 2 13.25Zm1.75-.25a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25Zm5.85 1.43a.75.75 0 0 1 .063.95l-2.7 3.32a.75.75 0 0 1-1.13.05L4.27 6.41a.75.75 0 0 1 1.06-1.06l1.04 1.04 2.18-2.68a.75.75 0 0 1 1.05-.13Z" /></svg>
          Templates
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          <span className="text-base leading-none">+</span> New dashboard
        </button>
      </div>
    </section>
  );
}

function FilterBar() {
  const tabs: Array<[string, number, boolean]> = [
    ["All", 12, true],
    ["Mine", 5, false],
    ["Shared", 3, false],
    ["Starred", 4, false],
  ];
  return (
    <nav className="mb-4 flex w-max items-center gap-1 overflow-x-auto rounded-lg border border-line-strong bg-surface p-[3px]">
      {tabs.map(([name, count, active]) => (
        <button
          key={name}
          className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium ${active ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}
        >
          {name}
          <span className="mono-num ml-1.5 text-[10px] text-fg-dim">{count}</span>
        </button>
      ))}
    </nav>
  );
}

function SearchRow() {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-2">
      <div className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5">
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim"><path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" /></svg>
        <input
          placeholder="Search dashboards by title, tag, author..."
          className="min-w-0 flex-1 bg-transparent text-xs text-fg placeholder:text-fg-dim outline-none"
        />
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">⌘K</span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {["production", "billing", "growth", "infra", "alerts", "+ tag"].map((t, i) => (
          <button
            key={t}
            className={`rounded-full border px-2.5 py-1 font-mono text-[10px] ${i === 0 ? "border-cyan/30 bg-cyan/[0.06] text-cyan" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-1.5">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Sort: updated</button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">Grid</button>
      </div>
    </div>
  );
}

function PreviewSvg({ kind }: { kind: Dashboard["preview"] }) {
  if (kind === "lines") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full">
        <path d="M0,55 L25,52 L50,48 L75,42 L100,38 L125,30 L150,28 L175,22 L200,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
        <path d="M0,60 L25,58 L50,55 L75,52 L100,50 L125,48 L150,44 L175,42 L200,38" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.2" />
        <path d="M0,62 L25,62 L50,60 L75,60 L100,58 L125,56 L150,54 L175,52 L200,50" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === "bars") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full">
        {[12, 18, 28, 22, 36, 30, 42, 38, 48, 44, 52, 60, 56, 62].map((h, i) => (
          <rect key={i} x={i * 14 + 2} y={70 - h} width="10" height={h} fill={i === 13 ? "var(--color-fg)" : "var(--color-fg-muted)"} opacity={0.4 + (i / 14) * 0.6} />
        ))}
      </svg>
    );
  }
  if (kind === "donut") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full">
        <circle cx="40" cy="35" r="22" fill="none" stroke="var(--color-line)" strokeWidth="6" />
        <circle cx="40" cy="35" r="22" fill="none" stroke="var(--color-fg)" strokeWidth="6" strokeDasharray="78 138" strokeDashoffset="-15" />
        <circle cx="40" cy="35" r="22" fill="none" stroke="var(--color-fg-muted)" strokeWidth="6" strokeDasharray="32 138" strokeDashoffset="-93" />
        <text x="40" y="39" textAnchor="middle" className="font-mono" fontSize="11" fill="var(--color-fg)">62%</text>
        <path d="M85,55 L100,50 L115,46 L130,42 L145,36 L160,30 L175,28 L190,22" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
        <path d="M85,60 L100,58 L115,55 L130,52 L145,48 L160,46 L175,44 L190,40" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === "stack") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full">
        <path d="M0,70 L0,55 L25,52 L50,48 L75,42 L100,38 L125,32 L150,28 L175,22 L200,18 L200,70 Z" fill="var(--color-fg)" opacity="0.18" />
        <path d="M0,70 L0,62 L25,60 L50,57 L75,54 L100,50 L125,46 L150,42 L175,40 L200,36 L200,70 Z" fill="var(--color-fg-muted)" opacity="0.4" />
        <path d="M0,70 L0,67 L25,67 L50,65 L75,64 L100,62 L125,60 L150,58 L175,56 L200,54 L200,70 Z" fill="var(--color-fg-dim)" opacity="0.7" />
      </svg>
    );
  }
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full">
        <path d="M0,40 L20,38 L40,42 L60,30 L80,32 L100,22 L120,28 L140,18 L160,22 L180,12 L200,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
        <circle cx="100" cy="22" r="2" fill="var(--color-amber)" />
        <circle cx="140" cy="18" r="2" fill="var(--color-amber)" />
        <circle cx="180" cy="12" r="2" fill="var(--color-red)" />
      </svg>
    );
  }
  // mixed
  return (
    <svg viewBox="0 0 200 70" className="h-full w-full">
      {[16, 26, 22, 32, 38, 30, 42, 48].map((h, i) => (
        <rect key={i} x={i * 12 + 4} y={70 - h} width="8" height={h} fill="var(--color-fg-muted)" opacity={0.35 + (i / 8) * 0.5} />
      ))}
      <path d="M105,42 L120,38 L135,30 L150,32 L165,22 L180,18 L195,12" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
      <circle cx="195" cy="12" r="2" fill="var(--color-fg)" />
    </svg>
  );
}

function Card({ d }: { d: Dashboard }) {
  return (
    <div className="group flex flex-col rounded-xl border border-line bg-surface transition-colors hover:border-line-strong">
      <div className="relative h-[110px] overflow-hidden border-b border-line bg-surface-2">
        <div className="absolute inset-0 p-4">
          <PreviewSvg kind={d.preview} />
        </div>
        <div className="absolute right-2 top-2 flex gap-1">
          {d.shared && <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">Shared</span>}
        </div>
        <button className="absolute left-2 top-2 grid size-6 place-items-center rounded border border-line-strong bg-surface text-fg-muted hover:text-amber">
          <svg width="12" height="12" viewBox="0 0 16 16" fill={d.starred ? "var(--color-amber)" : "none"} stroke={d.starred ? "var(--color-amber)" : "currentColor"} strokeWidth="1.4">
            <path d="m8 1.5 1.91 4.62 4.99.4-3.8 3.27 1.16 4.86L8 12.13l-4.27 2.52L4.9 9.79l-3.8-3.27 4.99-.4Z" />
          </svg>
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-4 py-3">
        <h3 className="text-[13px] font-semibold tracking-tight text-fg">{d.title}</h3>
        <div className="flex flex-wrap items-center gap-1.5">
          {d.tags.map((t) => (
            <span key={t} className="rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{t}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-fg-muted">
            <img className="size-[16px] rounded-full border border-white/10" src={d.authorAvatar} alt="" />
            <span className="truncate font-medium text-fg">{d.author}</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[10px] text-fg-dim">{d.updated}</span>
          </div>
          <Link to="/app/dashboard" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-fg hover:bg-surface-2">
            Open
          </Link>
        </div>
      </div>
    </div>
  );
}

function Grid() {
  return (
    <section className="mb-8">
      <div className="section-eyebrow">
        <span>Starred</span>
        <span className="num">3</span>
        <span className="rule" />
      </div>
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DASHBOARDS.filter((d) => d.starred).map((d) => (
          <Card key={d.title} d={d} />
        ))}
      </div>
      <div className="section-eyebrow">
        <span>All dashboards</span>
        <span className="num">12</span>
        <span className="rule" />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DASHBOARDS.map((d) => (
          <Card key={d.title} d={d} />
        ))}
      </div>
    </section>
  );
}

function RecentlyViewed() {
  const items: Array<[string, string, string]> = [
    ["API health overview", "12m ago", "you"],
    ["p99 by region", "1h ago", "you"],
    ["Customer growth", "yesterday", "perkinsjr"],
    ["Postgres performance", "yesterday", "domeccleston"],
    ["Webhook delivery health", "2d ago", "perkinsjr"],
  ];
  return (
    <section className="mb-8">
      <div className="section-eyebrow">
        <span>Recently viewed</span>
        <span className="rule" />
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {items.map(([name, when, who], i) => (
          <Link
            key={name}
            to="/app/dashboard"
            className={`grid grid-cols-[1fr_120px_80px] items-center gap-3 px-4 py-2.5 text-xs hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="truncate text-fg">{name}</span>
            <span className="font-mono text-[11px] text-fg-muted">{who}</span>
            <span className="mono-num text-right text-[11px] text-fg-dim">{when}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Templates() {
  const tpls: Array<[string, string, Dashboard["preview"]]> = [
    ["API service starter", "4 widgets · req rate, latency, errors, status codes", "lines"],
    ["Database overview", "6 widgets · QPS, slow queries, connections, replication lag", "stack"],
    ["Cost & quota", "5 widgets · spend by service, projected, budget burn", "donut"],
    ["Cache + queue", "5 widgets · hit rate, eviction, queue depth, throughput", "bars"],
    ["Frontend RUM", "6 widgets · LCP, INP, CLS, JS errors, page views", "spark"],
    ["On-call hub", "8 widgets · alerts open, MTTR, runbooks, on-call rotation", "mixed"],
  ];
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span>Templates</span>
        <span className="num">14</span>
        <span className="rule" />
        <a href="#" className="font-sans text-[11px] normal-case tracking-normal text-fg-muted hover:text-fg">All templates →</a>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {tpls.map(([name, sub, preview]) => (
          <button key={name} className="flex h-full flex-col rounded-xl border border-dashed border-line-strong bg-surface px-4 py-3.5 text-left hover:border-fg-dim hover:bg-surface-2">
            <div className="mb-3 h-[60px] overflow-hidden rounded border border-line bg-canvas px-3 py-2">
              <PreviewSvg kind={preview} />
            </div>
            <h3 className="text-[13px] font-semibold tracking-tight">{name}</h3>
            <p className="mt-1 text-[11px] leading-snug text-fg-muted">{sub}</p>
            <span className="mt-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">use template →</span>
          </button>
        ))}
      </div>
    </section>
  );
}
