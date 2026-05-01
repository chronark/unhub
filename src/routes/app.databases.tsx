import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/databases")({
  component: DatabasesList,
});

function DatabasesList() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <DatabaseGrid />
      <Footnote />
    </>
  );
}

function Header() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-6">
      <div>
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-tighter">Databases</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">3 databases</strong> · <strong className="text-fg">4.8 GB</strong> total ·{" "}
          <strong className="text-fg">142k qps</strong> peak · part of your <Link to="/app" className="border-b border-fg-dim pb-px text-fg">deploy</Link> stack
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Import</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Create database</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Databases", v: "3", delta: "2 prod · 1 staging", spark: "M0,18 L20,18 L40,16 L60,16 L80,14" },
    { lbl: "Storage", v: "4.8", unit: "GB", delta: "of 50 GB plan · 9.6%", spark: "M0,22 L20,20 L40,17 L60,15 L80,12" },
    { lbl: "Queries · peak", v: "142k", unit: "qps", delta: "↑ 18% vs prev wk", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "Repl. lag p99", v: "82", unit: "ms", delta: "across 4 replicas", color: "amber" as const, spark: "M0,14 L20,15 L40,13 L60,16 L80,12" },
    { lbl: "Backups", v: "21", delta: "last 4m ago · daily + weekly", up: true, spark: "M0,18 L20,18 L40,18 L60,18 L80,18" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "3", true], ["postgres", "1"], ["mysql", "1"], ["clickhouse", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name, region, engine
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Status</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Plan</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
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
    qpsLbl: "rows ingested · 24h",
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

function DatabaseGrid() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Your databases</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 databases · 4.8 GB total · last activity now</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Cards", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {DBS.map((d) => <DatabaseCard key={d.id} d={d} />)}
      </div>
    </div>
  );
}

function DatabaseCard({ d }: { d: typeof DBS[number] }) {
  const replTone = d.repl === "synced" ? "text-green border-green/30 bg-green/[0.05]" : "text-amber border-amber/30 bg-amber/[0.06]";
  const sizeTone = d.sizePct >= 90 ? "bg-red" : d.sizePct >= 70 ? "bg-amber" : "bg-fg-muted";
  return (
    <Link to="/app/database" className="group flex flex-col gap-3 bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        {d.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
        <span className="text-[13px] font-medium">{d.name}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">
          {d.engine}-{d.version}
        </span>
        <span className="ml-auto flex gap-1">
          {d.regions.map((r) => (
            <span key={r} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{r}</span>
          ))}
        </span>
      </div>

      <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[10px] text-fg-muted">
        <span className="text-fg-dim">$</span>
        <span className="truncate">{d.conn}</span>
        <button onClick={(e) => e.preventDefault()} className="ml-auto shrink-0 rounded border border-line-strong px-1.5 py-px text-[9px] uppercase tracking-wider text-fg-dim hover:text-fg">copy</button>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">size</div>
          <div className="mono-num text-sm font-semibold text-fg">{d.size}</div>
          <div className="mt-1 h-1 overflow-hidden rounded bg-surface-2"><span className={`block h-full ${sizeTone}`} style={{ width: `${d.sizePct}%` }} /></div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">{d.qpsLbl}</div>
          <div className="mono-num text-sm font-semibold text-fg">{d.qps}</div>
          <svg className="mt-0.5 h-4 w-full" viewBox="0 0 80 24" preserveAspectRatio="none">
            <path d={d.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">repl. lag</div>
          <div className="mono-num text-sm font-semibold text-fg">{d.replLag}</div>
          <span className={`mt-1 inline-block rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${replTone}`}>{d.repl}</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-2.5 text-[11px] text-fg-muted">
        <span>
          last backup ·{" "}
          <span className={`font-mono ${d.backupFailed ? "text-red" : "text-fg"}`}>{d.backup}</span>
        </span>
        <span className="font-mono text-[10px] text-fg-dim">{d.id}</span>
      </div>
    </Link>
  );
}

function Footnote() {
  return (
    <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Storage breakdown</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">By database · 4.8 GB / 50 GB plan</div>
          </div>
          <a href="#" className="text-xs text-fg-muted hover:text-fg">Upgrade →</a>
        </div>
        <div className="mb-3 flex h-2 overflow-hidden rounded bg-surface-2">
          <span className="block bg-fg" style={{ width: "64%" }} />
          <span className="block bg-fg-muted" style={{ width: "28%" }} />
          <span className="block bg-fg-dim" style={{ width: "4%" }} />
        </div>
        <div className="grid grid-cols-3 gap-3 text-[11px]">
          {[
            { c: "bg-fg", n: "prod-postgres-iad", v: "3.2 GB" },
            { c: "bg-fg-muted", n: "events-clickhouse", v: "1.4 GB" },
            { c: "bg-fg-dim", n: "staging-mysql", v: "182 MB" },
          ].map((s) => (
            <div key={s.n} className="flex items-center gap-2">
              <span className={`size-2 rounded-sm ${s.c}`} />
              <span className="truncate text-fg-muted">{s.n}</span>
              <span className="ml-auto mono-num font-mono text-fg">{s.v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3">
          <h3 className="text-[13px] font-medium">Recent backups</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">All databases · last 24 hours</div>
        </div>
        <div className="flex flex-col gap-1.5 font-mono text-[11px]">
          {[
            { ts: "4m ago", db: "prod-postgres-iad", size: "3.2 GB", ok: true },
            { ts: "1h ago", db: "events-clickhouse", size: "1.4 GB", ok: true },
            { ts: "6h ago", db: "staging-mysql", size: "—", ok: false },
            { ts: "12h ago", db: "prod-postgres-iad", size: "3.1 GB", ok: true },
            { ts: "18h ago", db: "events-clickhouse", size: "1.3 GB", ok: true },
          ].map((b, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className={`size-1.5 rounded-full ${b.ok ? "bg-green" : "bg-red"}`} />
              <span className="text-fg-dim">{b.ts}</span>
              <span className="text-fg-muted">{b.db}</span>
              <span className="ml-auto text-fg">{b.size}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
