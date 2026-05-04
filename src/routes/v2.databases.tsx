import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/databases")({
  component: DatabasesList,
});

function DatabasesList() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Hero />
      <Fleet />
      <Storage />
      <Backups />
    </div>
  );
}

function Header() {
  return (
    <header className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Databases</h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Three managed databases powering your{" "}
            <Link to="/v2" className="border-b border-fg-dim pb-px text-fg">
              deploy
            </Link>{" "}
            stack. All systems healthy.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Defaults
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Import
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Create database
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Today</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">workspace · chronark</span>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <div className="flex flex-col justify-between gap-8 bg-surface p-7">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/20" />
            Live throughput
          </div>
          <div>
            <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter">
              142k <span className="text-[16px] font-normal text-fg-muted">qps peak</span>
            </div>
            <div className="mt-3 text-[14px] text-green">Up 18% week over week</div>
          </div>
          <svg className="h-12 w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
            <path
              d="M0,32 L20,28 L40,22 L60,24 L80,16 L100,18 L120,12 L140,9 L160,7 L180,5 L200,3"
              fill="none"
              stroke="var(--color-cyan)"
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="flex flex-col justify-between gap-8 bg-surface p-7">
          <div className="text-[11px] uppercase tracking-[0.14em] text-fg-dim">Storage used</div>
          <div>
            <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter">
              4.8 <span className="text-[16px] font-normal text-fg-muted">/ 50 GB</span>
            </div>
            <div className="mt-3 text-[14px] text-fg-muted">9.6% of plan capacity</div>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <span className="block h-full bg-fg" style={{ width: "9.6%" }} />
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 bg-surface p-7">
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            <span className="size-1.5 rounded-full bg-amber" />
            Replication lag
          </div>
          <div>
            <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-amber">
              82 <span className="text-[16px] font-normal text-fg-muted">ms p99</span>
            </div>
            <div className="mt-3 text-[14px] text-fg-muted">Across 4 replicas</div>
          </div>
          <div className="text-[11px] text-fg-muted">
            staging-mysql elevated · <span className="font-mono text-amber">1.4s</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Fleet</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Your databases</h2>
          <p className="mt-1 text-[14px] text-fg-muted">3 instances · 21 backups in last 24h</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[
              ["All", "3", true],
              ["postgres", "1"],
              ["mysql", "1"],
              ["clickhouse", "1"],
            ].map(([l, n, a]) => (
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
          <div className="flex w-[260px] items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-fg-dim"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            Search databases
            <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">
              /
            </kbd>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="flex flex-col">
          {DBS.map((d, i) => (
            <DatabaseRow key={d.id} d={d} divider={i > 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

const DBS = [
  {
    id: "db_4xKf2pNm9bQrSw",
    name: "prod-postgres-iad",
    engine: "postgres",
    version: "15.6",
    size: "3.2 GB",
    sizePct: 64,
    regions: ["iad1", "lhr1"],
    primary: "iad1",
    conn: "postgres://chronark:••••••••@db.iad1.unkey.app:5432/prod",
    qps: "84.2k",
    qpsLbl: "qps · 24h",
    spark: "M0,20 L8,18 L16,15 L24,17 L32,12 L40,14 L48,10 L56,8 L64,6 L72,5 L80,3",
    repl: "synced" as const,
    replLag: "12 ms",
    backup: "4m ago",
    plan: "production",
    used: ["production-api", "billing-portal"],
    live: true,
  },
  {
    id: "db_8nR2TqWfPa9dKp",
    name: "events-clickhouse",
    engine: "clickhouse",
    version: "24.3",
    size: "1.4 GB",
    sizePct: 28,
    regions: ["iad1"],
    primary: "iad1",
    conn: "clickhouse://default:••••••••@events.iad1.unkey.app:9440/events",
    qps: "42.1k",
    qpsLbl: "rows · 24h",
    spark: "M0,22 L8,20 L16,21 L24,18 L32,16 L40,14 L48,16 L56,12 L64,10 L72,11 L80,8",
    repl: "synced" as const,
    replLag: "—",
    backup: "1h ago",
    plan: "production",
    used: ["production-api", "sdk-issued"],
    live: true,
  },
  {
    id: "db_3pLm7zJa6Bv2Lh",
    name: "staging-mysql",
    engine: "mysql",
    version: "8.0",
    size: "182 MB",
    sizePct: 4,
    regions: ["lhr1"],
    primary: "lhr1",
    conn: "mysql://chronark:••••••••@staging.lhr1.unkey.app:3306/staging",
    qps: "412",
    qpsLbl: "qps · 24h",
    spark: "M0,18 L8,18 L16,17 L24,18 L32,17 L40,18 L48,17 L56,18 L64,17 L72,18 L80,17",
    repl: "lagging" as const,
    replLag: "1.4 s",
    backup: "failed · 6h ago",
    backupFailed: true,
    plan: "staging",
    used: ["staging-api"],
    live: true,
  },
];

function DatabaseRow({ d, divider }: { d: typeof DBS[number]; divider: boolean }) {
  const replTone =
    d.repl === "synced" ? "text-green" : "text-amber";
  return (
    <Link
      to="/v2/database"
      className={`group flex items-center gap-8 px-7 py-6 hover:bg-surface-2 ${
        divider ? "border-t border-line" : ""
      }`}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-center gap-2.5">
          {d.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
          <span className="text-[16px] font-medium tracking-tight">{d.name}</span>
          <span className="font-mono text-[11px] text-fg-dim">
            {d.engine} {d.version}
          </span>
        </div>
        <div className="flex items-center gap-2 truncate font-mono text-[12px] text-fg-muted">
          <span className="text-fg-dim">{d.regions.join(" · ")}</span>
          <span className="text-fg-dim">·</span>
          <span className="truncate">{d.conn}</span>
        </div>
      </div>

      <div className="hidden w-[120px] shrink-0 flex-col gap-1.5 md:flex">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Size</div>
        <div className="mono-num text-[18px] font-semibold tracking-tight">{d.size}</div>
        <div className="h-[3px] overflow-hidden rounded bg-surface-2">
          <span
            className={`block h-full ${
              d.sizePct >= 90 ? "bg-red" : d.sizePct >= 70 ? "bg-amber" : "bg-fg-muted"
            }`}
            style={{ width: `${d.sizePct}%` }}
          />
        </div>
      </div>

      <div className="hidden w-[140px] shrink-0 flex-col gap-1.5 md:flex">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{d.qpsLbl}</div>
        <div className="mono-num text-[18px] font-semibold tracking-tight">{d.qps}</div>
        <svg className="h-4 w-full" viewBox="0 0 80 24" preserveAspectRatio="none">
          <path
            d={d.spark}
            fill="none"
            stroke="var(--color-fg-dim)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="hidden w-[110px] shrink-0 flex-col gap-1.5 md:flex">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Repl. lag</div>
        <div className={`mono-num text-[18px] font-semibold tracking-tight ${d.repl === "lagging" ? "text-amber" : ""}`}>
          {d.replLag}
        </div>
        <div className={`font-mono text-[11px] uppercase tracking-wider ${replTone}`}>{d.repl}</div>
      </div>

      <div className="hidden w-[130px] shrink-0 flex-col gap-1.5 md:flex">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Last backup</div>
        <div
          className={`mono-num text-[14px] font-medium tracking-tight ${
            d.backupFailed ? "text-red" : "text-fg"
          }`}
        >
          {d.backup}
        </div>
        <div className="truncate font-mono text-[10px] text-fg-dim">{d.id}</div>
      </div>
    </Link>
  );
}

function Storage() {
  const items = [
    { c: "bg-fg", n: "prod-postgres-iad", v: "3.2 GB", pct: 64 },
    { c: "bg-fg-muted", n: "events-clickhouse", v: "1.4 GB", pct: 28 },
    { c: "bg-fg-dim", n: "staging-mysql", v: "182 MB", pct: 4 },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Storage</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">4.8 GB used</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Of 50 GB plan · 45.2 GB headroom</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          Upgrade plan
        </a>
      </div>
      <div className="rounded-2xl border border-line bg-surface p-7">
        <div className="flex h-2 overflow-hidden rounded-full bg-surface-2">
          {items.map((s) => (
            <span key={s.n} className={`block ${s.c}`} style={{ width: `${s.pct}%` }} />
          ))}
          <span className="block flex-1 bg-surface-2" />
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((s) => (
            <div key={s.n} className="flex items-center gap-3">
              <span className={`size-2 rounded-sm ${s.c}`} />
              <span className="text-[13px] text-fg-muted">{s.n}</span>
              <span className="ml-auto mono-num font-mono text-[13px] text-fg">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Backups() {
  const rows = [
    { ts: "4m ago", db: "prod-postgres-iad", size: "3.2 GB", ok: true },
    { ts: "1h ago", db: "events-clickhouse", size: "1.4 GB", ok: true },
    { ts: "6h ago", db: "staging-mysql", size: "—", ok: false },
    { ts: "12h ago", db: "prod-postgres-iad", size: "3.1 GB", ok: true },
    { ts: "18h ago", db: "events-clickhouse", size: "1.3 GB", ok: true },
  ];
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Backups</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Recent activity</h2>
          <p className="mt-1 text-[14px] text-fg-muted">Last 24 hours · 4 successful, 1 failed</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          View all
        </a>
      </div>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {rows.map((b, i) => (
          <div
            key={i}
            className={`flex items-center gap-5 px-7 py-4 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className={`size-1.5 shrink-0 rounded-full ${b.ok ? "bg-green" : "bg-red"}`} />
            <span className="w-[80px] shrink-0 font-mono text-[12px] text-fg-dim">{b.ts}</span>
            <span className="flex-1 truncate text-[14px] text-fg">{b.db}</span>
            <span
              className={`font-mono text-[11px] uppercase tracking-wider ${
                b.ok ? "text-green" : "text-red"
              }`}
            >
              {b.ok ? "ok" : "failed"}
            </span>
            <span className="mono-num w-[70px] shrink-0 text-right font-mono text-[13px] text-fg-muted">
              {b.size}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
