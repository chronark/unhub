import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/database")({
  component: DatabaseDetail,
});

function DatabaseDetail() {
  return (
    <>
      <Header />
      <Stats />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <Main />
        <Side />
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/databases">Databases</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">prod-postgres-iad</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">prod-postgres-iad</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">healthy</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">postgres-15.6</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">iad1</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">+ lhr1</span>
        </div>
        <div className="mt-2 flex items-center gap-2 font-mono text-[11px]">
          <span className="text-fg-muted">primary</span>
          <code className="rounded border border-line bg-surface-2 px-2 py-1 text-fg">db.iad1.unkey.app:5432</code>
          <button className="rounded border border-line-strong bg-surface px-1.5 py-1 text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface-2">copy</button>
          <span className="ml-2 text-fg-dim">created Mar 12, 2026 by chronark</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Settings</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Backup now</button>
        <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">Failover</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Size on disk", v: "3.2", unit: "GB", delta: "64% of plan", color: "amber" as const, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Connections", v: "84", unit: "/200", delta: "42% util", spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
    { lbl: "qps p99", v: "84.2k", delta: "↑ 14% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Repl. lag", v: "12", unit: "ms", delta: "2 replicas synced", up: true, spark: "M0,12 L20,11 L40,12 L60,11 L80,12" },
    { lbl: "Cache hit", v: "98.4", unit: "%", delta: "shared_buffers · 256MB", up: true, spark: "M0,8 L20,7 L40,8 L60,7 L80,7" },
    { lbl: "Last backup", v: "4m", delta: "daily · retention 30d", up: true, spark: "M0,18 L20,18 L40,18 L60,18 L80,18" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function Main() {
  return (
    <div className="flex flex-col gap-4">
      <Connection />
      <Performance />
      <SlowQueries />
      <Replicas />
      <Backups />
    </div>
  );
}

function Connection() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Connection</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Use the pooler for serverless / edge clients</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["URI", "psql", "env"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        <Endpoint
          lbl="primary"
          url="postgres://chronark:••••••••@db.iad1.unkey.app:5432/prod"
          tag="direct · iad1"
        />
        <Endpoint
          lbl="pooler"
          url="postgres://chronark:••••••••@pool.iad1.unkey.app:6543/prod?sslmode=require"
          tag="pgbouncer · transaction · iad1"
        />
        <Endpoint
          lbl="read-only"
          url="postgres://chronark:••••••••@read.lhr1.unkey.app:5432/prod"
          tag="replica · lhr1"
        />
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-3 text-[11px]">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">SSL</div>
          <div className="mono-num font-medium text-green">required</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">CA</div>
          <div className="mono-num font-medium text-fg">unkey-root-ca.pem</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Allowed IPs</div>
          <div className="mono-num font-medium text-fg">0.0.0.0/0 · 12 deny</div>
        </div>
      </div>
    </div>
  );
}

function Endpoint({ lbl, url, tag }: { lbl: string; url: string; tag: string }) {
  return (
    <div className="flex items-center gap-2 rounded-md border border-line bg-surface-2 px-3 py-2 font-mono text-[11px]">
      <span className="w-[68px] shrink-0 text-[10px] uppercase tracking-wider text-fg-dim">{lbl}</span>
      <code className="truncate text-fg">{url}</code>
      <span className="ml-2 shrink-0 text-[10px] text-fg-dim">{tag}</span>
      <button className="ml-auto shrink-0 rounded border border-line-strong px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface">reveal</button>
      <button className="shrink-0 rounded border border-line-strong px-1.5 py-px text-[10px] uppercase tracking-wider text-fg-muted hover:bg-surface">copy</button>
    </div>
  );
}

function Performance() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Performance</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Queries per second · last 30 days</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["1h", "24h", "7d", "30d"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 3 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <svg className="h-[200px] w-full" viewBox="0 0 600 200" preserveAspectRatio="none">
        {[20, 60, 100, 140, 180].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
        {[[24, "100k"], [64, "75k"], [104, "50k"], [144, "25k"], [184, "0"]].map(([y, l]) => (
          <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{l}</text>
        ))}
        <path
          d="M40,160 L60,158 L80,150 L100,148 L120,142 L140,138 L160,128 L180,124 L200,118 L220,112 L240,108 L260,98 L280,92 L300,88 L320,80 L340,75 L360,68 L380,62 L400,55 L420,50 L440,42 L460,40 L480,32 L500,28 L520,22 L540,18 L560,16 L580,14 L600,12 L600,180 L40,180 Z"
          fill="rgba(250,250,250,0.06)"
        />
        <path
          d="M40,160 L60,158 L80,150 L100,148 L120,142 L140,138 L160,128 L180,124 L200,118 L220,112 L240,108 L260,98 L280,92 L300,88 L320,80 L340,75 L360,68 L380,62 L400,55 L420,50 L440,42 L460,40 L480,32 L500,28 L520,22 L540,18 L560,16 L580,14 L600,12"
          fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round"
        />
        <path
          d="M40,176 L60,175 L80,172 L100,174 L120,170 L140,168 L160,162 L180,160 L200,156 L220,154 L240,150 L260,144 L280,140 L300,138 L320,132 L340,128 L360,122 L380,118 L400,112 L420,108 L440,102 L460,98 L480,92 L500,88 L520,82 L540,78 L560,74 L580,70 L600,66"
          fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.2" strokeDasharray="3 2"
        />
        <text x="595" y="60" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-muted)">— peak qps</text>
        <text x="595" y="74" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">- - p50 qps</text>
      </svg>
      <div className="mt-3 grid grid-cols-4 gap-3 border-t border-line pt-3">
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">peak · 30d</div><div className="mono-num text-base font-semibold">142k qps</div></div>
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">p99 latency</div><div className="mono-num text-base font-semibold">8.4 ms</div></div>
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">errors</div><div className="mono-num text-base font-semibold">0.001%</div></div>
        <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">growth</div><div className="mono-num text-base font-semibold text-green">+62%</div></div>
      </div>
    </div>
  );
}

function SlowQueries() {
  const rows = [
    { q: "SELECT * FROM keys WHERE workspace_id = $1 AND deleted_at IS NULL ORDER BY created_at DESC LIMIT 50", calls: "412k", p99: "84 ms", mean: "12 ms" },
    { q: "INSERT INTO verifications (id, key_id, identity_id, region, created_at) VALUES ($1, $2, $3, $4, $5)", calls: "12.4M", p99: "6 ms", mean: "1.2 ms" },
    { q: "UPDATE ratelimits SET tokens = tokens - 1 WHERE id = $1 AND tokens > 0 RETURNING tokens", calls: "8.2M", p99: "4 ms", mean: "0.8 ms" },
    { q: "SELECT i.*, COUNT(k.id) FROM identities i LEFT JOIN keys k ON k.identity_id = i.id GROUP BY i.id", calls: "284", p99: "412 ms", mean: "118 ms", warn: true },
    { q: "DELETE FROM verifications WHERE created_at < NOW() - INTERVAL '90 days'", calls: "24", p99: "1.4 s", mean: "812 ms", warn: true },
    { q: "SELECT pg_database_size('prod')", calls: "1,440", p99: "12 ms", mean: "8 ms" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Slow queries</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Top 6 by p99 · pg_stat_statements · last 24h</div>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">Open in console →</a>
      </div>
      <div className="grid grid-cols-[1fr_70px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>query</span>
        <span className="text-right">calls</span>
        <span className="text-right">mean</span>
        <span className="text-right">p99</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[1fr_70px_70px_70px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
          <code className="truncate font-mono text-[11px] text-fg">{r.q}</code>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.calls}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.mean}</span>
          <span className={`mono-num text-right text-[11px] ${r.warn ? "text-amber" : "text-fg"}`}>{r.p99}</span>
        </div>
      ))}
    </div>
  );
}

function Replicas() {
  const rows = [
    { name: "primary", region: "iad1", role: "primary", lag: "—", status: "healthy", conns: 84, size: "3.2 GB" },
    { name: "replica-1", region: "iad1", role: "read", lag: "8 ms", status: "synced", conns: 24, size: "3.2 GB" },
    { name: "replica-2", region: "lhr1", role: "read", lag: "82 ms", status: "synced", conns: 12, size: "3.2 GB" },
    { name: "replica-3", region: "bom1", role: "read", lag: "1.4 s", status: "lagging", conns: 4, size: "3.1 GB" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Replicas</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">1 primary · 3 read replicas · streaming logical replication</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs hover:bg-surface-2">+ Add replica</button>
      </div>
      <div className="grid grid-cols-[1fr_80px_70px_80px_70px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>name</span>
        <span>region</span>
        <span>role</span>
        <span className="text-right">lag</span>
        <span className="text-right">conns</span>
        <span className="text-right">status</span>
      </div>
      {rows.map((r) => {
        const tone =
          r.status === "healthy" ? "text-green" :
          r.status === "synced" ? "text-fg-muted" :
          r.status === "lagging" ? "text-amber" : "text-fg-muted";
        const lagTone =
          r.lag === "—" ? "text-fg-dim" :
          r.status === "lagging" ? "text-amber" : "text-fg-muted";
        return (
          <div key={r.name} className="grid grid-cols-[1fr_80px_70px_80px_70px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs">
            <span className="truncate font-mono text-[11px] text-fg">{r.name}</span>
            <span className="font-mono text-[11px] text-fg-muted">{r.region}</span>
            <span className={`font-mono text-[10px] uppercase tracking-wider ${r.role === "primary" ? "text-fg" : "text-fg-muted"}`}>{r.role}</span>
            <span className={`mono-num text-right text-[11px] ${lagTone}`}>{r.lag}</span>
            <span className="mono-num text-right text-[11px] text-fg-muted">{r.conns}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${r.status === "lagging" ? "bg-amber" : "bg-green"}`} />
              {r.status}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function Backups() {
  const rows = [
    { ts: "2026-05-01 04:00 UTC", age: "4m ago", kind: "daily", size: "3.2 GB", retention: "30 days", ok: true },
    { ts: "2026-04-30 04:00 UTC", age: "1d ago", kind: "daily", size: "3.1 GB", retention: "30 days", ok: true },
    { ts: "2026-04-28 04:00 UTC", age: "3d ago", kind: "weekly", size: "3.0 GB", retention: "1 year", ok: true, weekly: true },
    { ts: "2026-04-29 04:00 UTC", age: "2d ago", kind: "daily", size: "—", retention: "—", ok: false },
    { ts: "2026-04-22 04:00 UTC", age: "9d ago", kind: "weekly", size: "2.8 GB", retention: "1 year", ok: true, weekly: true },
    { ts: "2026-04-15 04:00 UTC", age: "16d ago", kind: "weekly", size: "2.6 GB", retention: "1 year", ok: true, weekly: true },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Backups</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Daily · 30d retention · weekly · 1y retention · point-in-time restore</div>
        </div>
        <div className="flex gap-1.5">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs hover:bg-surface-2">Configure</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-xs font-semibold text-canvas hover:bg-fg/90">Backup now</button>
        </div>
      </div>
      <div className="grid grid-cols-[1fr_70px_80px_80px_90px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>kind</span>
        <span className="text-right">size</span>
        <span className="text-right">age</span>
        <span className="text-right">retention</span>
        <span className="text-right">action</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className={`grid grid-cols-[1fr_70px_80px_80px_90px_80px] items-center gap-3 border-t border-line px-4 py-2 text-xs ${!r.ok ? "bg-red/[0.03]" : ""}`}>
          <span className="flex items-center gap-2 font-mono text-[11px]">
            <span className={`size-1.5 rounded-full ${r.ok ? "bg-green" : "bg-red"}`} />
            <span className={r.ok ? "text-fg" : "text-red"}>{r.ts}</span>
            {!r.ok && <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px text-[9px] uppercase tracking-wider text-red">failed</span>}
          </span>
          <span className={`font-mono text-[10px] uppercase tracking-wider ${r.weekly ? "text-fg" : "text-fg-muted"}`}>{r.kind}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.size}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.age}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{r.retention}</span>
          <span className="text-right">
            {r.ok ? (
              <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-fg">restore</a>
            ) : (
              <a href="#" className="font-mono text-[10px] uppercase tracking-wider text-red hover:text-fg">retry</a>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <Box title="Settings" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="flex flex-col gap-2 text-[11px]">
          <Setting k="Plan" v="production" />
          <Setting k="Auto-vacuum" v="enabled" />
          <Setting k="Statement timeout" v="30s" />
          <Setting k="Max connections" v="200" />
          <Setting k="shared_buffers" v="256 MB" />
          <Setting k="work_mem" v="16 MB" />
          <Setting k="WAL retention" v="7 days" />
        </div>
      </Box>

      <Box title="Extensions" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">+ Add</a>}>
        <div className="flex flex-col gap-1">
          {[
            ["pgvector", "0.7.0", true],
            ["pgcrypto", "1.3", true],
            ["uuid-ossp", "1.1", true],
            ["pg_stat_statements", "1.10", true],
            ["pg_trgm", "1.6", true],
            ["postgis", "3.4", false],
          ].map(([n, v, on]) => (
            <div key={n as string} className="flex items-center justify-between font-mono text-[11px]">
              <span className={on ? "text-fg" : "text-fg-dim"}>{n}</span>
              <span className="flex items-center gap-2">
                <span className="text-fg-dim">{v}</span>
                <span className={`text-[9px] uppercase tracking-wider ${on ? "text-green" : "text-fg-dim"}`}>{on ? "on" : "off"}</span>
              </span>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Used by" right={<span className="font-mono text-[10px] font-normal text-fg-dim">2 apis</span>}>
        <div className="flex flex-col gap-1.5">
          {[
            { name: "production-api", id: "api_4xKf2…", env: "production" },
            { name: "billing-portal", id: "api_9wQv…", env: "production" },
          ].map((a) => (
            <Link key={a.id} to="/app/api" className="flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-2 hover:bg-line">
              <span className="size-1.5 rounded-full bg-green" />
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-medium">{a.name}</div>
                <div className="font-mono text-[10px] text-fg-dim">{a.id} · {a.env}</div>
              </div>
              <span className="text-fg-dim">→</span>
            </Link>
          ))}
        </div>
        <div className="mt-2 font-mono text-[10px] text-fg-dim">Read replicas also serve internal /app/logs ingestion.</div>
      </Box>

      <Box title="Audit">
        <div className="flex flex-col gap-2 font-mono text-[11px]">
          {[
            { who: "chronark", what: "rotated password", when: "2d ago" },
            { who: "chronark", what: "added replica · bom1", when: "1w ago" },
            { who: "system", what: "minor upgrade · 15.5 → 15.6", when: "3w ago" },
            { who: "chronark", what: "enabled pgvector", when: "2mo ago" },
            { who: "chronark", what: "created database", when: "2026-03-12" },
          ].map((e, i) => (
            <div key={i} className="flex items-center justify-between border-t border-line pt-1.5 first:border-t-0 first:pt-0">
              <span>
                <span className="text-fg">{e.who}</span>
                <span className="text-fg-muted"> · {e.what}</span>
              </span>
              <span className="text-fg-dim">{e.when}</span>
            </div>
          ))}
        </div>
      </Box>

      <Box title="Danger zone">
        <div className="flex flex-col gap-2 text-[11px]">
          <a href="#" className="flex items-center justify-between rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-2 text-amber hover:bg-amber/10">
            <span>Force failover</span>
            <span className="font-mono text-[10px]">→</span>
          </a>
          <a href="#" className="flex items-center justify-between rounded border border-red/30 bg-red/[0.04] px-2.5 py-2 text-red hover:bg-red/10">
            <span>Delete database</span>
            <span className="font-mono text-[10px]">→</span>
          </a>
        </div>
      </Box>
    </aside>
  );
}

function Setting({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-fg-muted">{k}</span>
      <span className="font-mono text-fg">{v}</span>
    </div>
  );
}

function Box({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">{title}{right}</h4>
      {children}
    </div>
  );
}
