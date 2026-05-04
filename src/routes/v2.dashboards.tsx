import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/dashboards")({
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
    <div className="mx-auto max-w-[1180px]">
      <Header />
      <Hero />
      <Starred />
      <Browse />
      <RecentlyViewed />
      <Templates />
    </div>
  );
}

function Header() {
  return (
    <section className="mb-12 flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter text-fg">
          Dashboards
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Twelve dashboards across the team. Pin the ones you care about, build new views from
          templates, or compose your own from scratch.
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <button className="inline-flex h-9 items-center gap-2 rounded-md border border-line-strong bg-surface px-3.5 text-[13px] text-fg hover:bg-surface-2">
          Browse templates
        </button>
        <button className="inline-flex h-9 items-center gap-2 rounded-md border border-fg bg-fg px-3.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          <span className="text-base leading-none">+</span> New dashboard
        </button>
      </div>
    </section>
  );
}

function Hero() {
  const featured = DASHBOARDS[0];
  return (
    <section className="mb-16">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Most viewed this week
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <Link
        to="/v2/dashboard"
        className="group block rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
          <div className="flex flex-col justify-between gap-8 p-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.08] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan">
                <span className="size-1.5 rounded-full bg-cyan" />
                Live
              </div>
              <h2 className="text-[28px] font-semibold leading-tight tracking-tight text-fg">
                {featured.title}
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
                Request rate, p99 latency, error budget burn and gateway decisions across all
                production services.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 border-t border-line pt-6">
              <Stat label="Requests / min" value="48.2k" tone="fg" />
              <Stat label="p99 latency" value="142ms" tone="green" />
              <Stat label="Error rate" value="0.18%" tone="amber" />
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-2 text-fg-muted">
                <img className="size-5 rounded-full border border-white/10" src={featured.authorAvatar} alt="" />
                <span className="font-medium text-fg">{featured.author}</span>
                <span className="text-fg-dim">updated {featured.updated}</span>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted group-hover:text-fg">
                Open dashboard →
              </span>
            </div>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-b-2xl border-t border-line bg-surface-2 lg:rounded-bl-none lg:rounded-r-2xl lg:border-l lg:border-t-0">
            <div className="absolute inset-0 p-8">
              <PreviewSvg kind={featured.preview} />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone: "fg" | "green" | "amber" | "red" | "cyan" }) {
  const toneClass =
    tone === "green"
      ? "text-green"
      : tone === "amber"
        ? "text-amber"
        : tone === "red"
          ? "text-red"
          : tone === "cyan"
            ? "text-cyan"
            : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-2 text-[26px] font-semibold leading-none tracking-tight ${toneClass}`}>
        {value}
      </div>
    </div>
  );
}

function Starred() {
  const starred = DASHBOARDS.filter((d) => d.starred);
  return (
    <section className="mb-16">
      <SectionHead eyebrow="Starred" count={starred.length} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {starred.map((d) => (
          <Card key={d.title} d={d} />
        ))}
      </div>
    </section>
  );
}

function Browse() {
  const tabs: Array<[string, number, boolean]> = [
    ["All", 12, true],
    ["Mine", 5, false],
    ["Shared", 3, false],
    ["Starred", 4, false],
  ];
  return (
    <section className="mb-16">
      <SectionHead eyebrow="All dashboards" count={DASHBOARDS.length} />
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <nav className="flex items-center gap-5 text-[14px]">
          {tabs.map(([name, count, active]) => (
            <button
              key={name}
              className={`flex items-center gap-1.5 border-b-2 pb-2 ${active ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"}`}
            >
              <span className={active ? "font-semibold" : ""}>{name}</span>
              <span className="mono-num text-[11px] text-fg-dim">{count}</span>
            </button>
          ))}
        </nav>
        <div className="ml-auto flex h-9 min-w-[260px] flex-1 items-center gap-2 rounded-md border border-line bg-surface px-3 md:max-w-sm">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
            <path d="M11.5 7a4.499 4.499 0 1 1-8.998 0A4.499 4.499 0 0 1 11.5 7Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06Z" />
          </svg>
          <input
            placeholder="Search dashboards"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-fg placeholder:text-fg-dim outline-none"
          />
          <span className="rounded border border-line bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-dim">⌘K</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {DASHBOARDS.map((d) => (
          <Card key={d.title} d={d} />
        ))}
      </div>
    </section>
  );
}

function PreviewSvg({ kind }: { kind: Dashboard["preview"] }) {
  if (kind === "lines") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
        <path d="M0,55 L25,52 L50,48 L75,42 L100,38 L125,30 L150,28 L175,22 L200,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
        <path d="M0,60 L25,58 L50,55 L75,52 L100,50 L125,48 L150,44 L175,42 L200,38" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.2" />
        <path d="M0,62 L25,62 L50,60 L75,60 L100,58 L125,56 L150,54 L175,52 L200,50" fill="none" stroke="var(--color-fg-dim)" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === "bars") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
        {[12, 18, 28, 22, 36, 30, 42, 38, 48, 44, 52, 60, 56, 62].map((h, i) => (
          <rect key={i} x={i * 14 + 2} y={70 - h} width="10" height={h} fill={i === 13 ? "var(--color-fg)" : "var(--color-fg-muted)"} opacity={0.4 + (i / 14) * 0.6} />
        ))}
      </svg>
    );
  }
  if (kind === "donut") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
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
      <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
        <path d="M0,70 L0,55 L25,52 L50,48 L75,42 L100,38 L125,32 L150,28 L175,22 L200,18 L200,70 Z" fill="var(--color-fg)" opacity="0.18" />
        <path d="M0,70 L0,62 L25,60 L50,57 L75,54 L100,50 L125,46 L150,42 L175,40 L200,36 L200,70 Z" fill="var(--color-fg-muted)" opacity="0.4" />
        <path d="M0,70 L0,67 L25,67 L50,65 L75,64 L100,62 L125,60 L150,58 L175,56 L200,54 L200,70 Z" fill="var(--color-fg-dim)" opacity="0.7" />
      </svg>
    );
  }
  if (kind === "spark") {
    return (
      <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
        <path d="M0,40 L20,38 L40,42 L60,30 L80,32 L100,22 L120,28 L140,18 L160,22 L180,12 L200,18" fill="none" stroke="var(--color-fg)" strokeWidth="1.4" />
        <circle cx="100" cy="22" r="2" fill="var(--color-amber)" />
        <circle cx="140" cy="18" r="2" fill="var(--color-amber)" />
        <circle cx="180" cy="12" r="2" fill="var(--color-red)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 70" className="h-full w-full" preserveAspectRatio="none">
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
    <Link
      to="/v2/dashboard"
      className="group flex flex-col rounded-xl border border-line bg-surface transition-colors hover:border-line-strong"
    >
      <div className="relative h-[120px] overflow-hidden rounded-t-xl border-b border-line bg-surface-2">
        <div className="absolute inset-0 px-5 py-4">
          <PreviewSvg kind={d.preview} />
        </div>
        {d.starred && (
          <div className="absolute left-3 top-3">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="var(--color-amber)" stroke="var(--color-amber)" strokeWidth="1.4">
              <path d="m8 1.5 1.91 4.62 4.99.4-3.8 3.27 1.16 4.86L8 12.13l-4.27 2.52L4.9 9.79l-3.8-3.27 4.99-.4Z" />
            </svg>
          </div>
        )}
        {d.shared && (
          <span className="absolute right-3 top-3 rounded border border-line-strong bg-surface px-2 py-px font-mono text-[10px] uppercase tracking-wider text-fg-muted">
            Shared
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-4 px-5 py-4">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight text-fg">{d.title}</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {d.tags.map((t) => (
              <span key={t} className="font-mono text-[11px] text-fg-dim">
                #{t}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 border-t border-line pt-3 text-[12px] text-fg-muted">
          <img className="size-5 rounded-full border border-white/10" src={d.authorAvatar} alt="" />
          <span className="truncate font-medium text-fg">{d.author}</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">{d.updated}</span>
        </div>
      </div>
    </Link>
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
    <section className="mb-16">
      <SectionHead eyebrow="Recently viewed" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {items.map(([name, when, who], i) => (
          <Link
            key={name}
            to="/v2/dashboard"
            className={`grid grid-cols-[1fr_140px_100px] items-center gap-4 px-5 py-4 text-[13px] hover:bg-surface-2 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <span className="truncate font-medium text-fg">{name}</span>
            <span className="text-fg-muted">{who}</span>
            <span className="mono-num text-right text-[12px] text-fg-dim">{when}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Templates() {
  const tpls: Array<[string, string, Dashboard["preview"]]> = [
    ["API service starter", "Request rate, latency, errors and status codes.", "lines"],
    ["Database overview", "QPS, slow queries, connections and replication lag.", "stack"],
    ["Cost & quota", "Spend by service, projected totals and budget burn.", "donut"],
    ["Cache + queue", "Hit rate, eviction, queue depth and throughput.", "bars"],
    ["Frontend RUM", "LCP, INP, CLS, JS errors and page views.", "spark"],
    ["On-call hub", "Open alerts, MTTR, runbooks and on-call rotation.", "mixed"],
  ];
  return (
    <section className="mb-12">
      <SectionHead eyebrow="Templates" count={14} action={<a href="#" className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">All →</a>} />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tpls.map(([name, sub, preview]) => (
          <button
            key={name}
            className="flex h-full flex-col gap-5 rounded-xl border border-dashed border-line bg-surface p-5 text-left hover:border-line-strong hover:bg-surface-2"
          >
            <div className="h-[64px] overflow-hidden rounded-md border border-line bg-canvas px-4 py-3">
              <PreviewSvg kind={preview} />
            </div>
            <div>
              <h3 className="text-[15px] font-semibold tracking-tight text-fg">{name}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{sub}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  count,
  action,
}: {
  eyebrow: string;
  count?: number;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-baseline gap-3">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {eyebrow}
      </h2>
      {count !== undefined && (
        <span className="mono-num text-[11px] text-fg-dim">{count}</span>
      )}
      <span className="h-px flex-1 bg-line" />
      {action}
    </div>
  );
}
