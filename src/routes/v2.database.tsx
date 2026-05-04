import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/database")({
  component: DatabaseDetail,
});

function DatabaseDetail() {
  return (
    <div className="flex flex-col gap-12">
      <Header />
      <Hero />
      <Connection />
      <Performance />
      <SlowQueries />
      <Replicas />
      <Backups />
      <Operations />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">{children}</div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-fg">{title}</h2>
        {sub && <div className="mt-1 text-[14px] text-fg-muted">{sub}</div>}
      </div>
      {right}
    </div>
  );
}

function Header() {
  return (
    <section>
      <div className="flex items-center gap-2 text-[13px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/databases">Databases</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">prod-postgres-iad</span>
      </div>

      <div className="mt-6 flex items-start justify-between gap-8">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="size-2 rounded-full bg-green ring-4 ring-green/15" />
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">prod-postgres-iad</h1>
          </div>
          <p className="mt-3 max-w-2xl text-[16px] text-fg-muted">
            Primary Postgres serving production keys, identities and verifications. Healthy across iad1 and lhr1.
          </p>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2">Settings</button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2">Backup now</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3.5 py-2 text-[13px] text-amber hover:bg-amber/15">Failover</button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] text-fg-muted">
        <span><span className="text-fg-dim">engine</span> <span className="text-fg">postgres 15.6</span></span>
        <span><span className="text-fg-dim">regions</span> <span className="text-fg">iad1 · lhr1</span></span>
        <span><span className="text-fg-dim">created</span> <span className="text-fg">Mar 12, 2026</span> by chronark</span>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
        <HeroStat
          label="Throughput · 24h"
          value="84.2k"
          unit="qps"
          delta="up 14% vs prev"
          tone="green"
          primary
        />
        <HeroStat
          label="Disk usage"
          value="3.2"
          unit="GB / 5 GB"
          delta="64% of plan"
          tone="amber"
        />
        <HeroStat
          label="Replication lag"
          value="12"
          unit="ms"
          delta="2 of 3 replicas synced"
          tone="green"
        />
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  unit,
  delta,
  tone,
  primary,
}: {
  label: string;
  value: string;
  unit?: string;
  delta: string;
  tone: "green" | "amber" | "neutral";
  primary?: boolean;
}) {
  const deltaColor =
    tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <Eyebrow>{label}</Eyebrow>
      <div className="mt-4 flex items-baseline gap-2">
        <span className={`mono-num font-semibold tracking-tight ${primary ? "text-[44px]" : "text-[34px]"} text-fg`}>
          {value}
        </span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      <div className={`mono-num mt-2 text-[13px] ${deltaColor}`}>{delta}</div>
    </div>
  );
}

function Connection() {
  return (
    <section>
      <SectionHead
        eyebrow="Connect"
        title="Connection strings"
        sub="Use the pooler for serverless and edge clients."
        right={
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
            {["URI", "psql", "env"].map((r, i) => (
              <a key={r} href="#" className={`rounded px-2.5 py-1 font-mono text-[11px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
            ))}
          </div>
        }
      />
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

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <Fact k="SSL" v="required" tone="green" />
        <Fact k="Certificate" v="unkey-root-ca.pem" />
        <Fact k="Allowed IPs" v="0.0.0.0/0 · 12 deny" />
      </div>
    </section>
  );
}

function Fact({ k, v, tone }: { k: string; v: string; tone?: "green" }) {
  return (
    <div>
      <Eyebrow>{k}</Eyebrow>
      <div className={`mono-num mt-1.5 text-[14px] ${tone === "green" ? "text-green" : "text-fg"}`}>{v}</div>
    </div>
  );
}

function Endpoint({ lbl, url, tag }: { lbl: string; url: string; tag: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3 font-mono text-[12px]">
      <span className="w-[80px] shrink-0 text-[10px] uppercase tracking-[0.12em] text-fg-dim">{lbl}</span>
      <code className="truncate text-fg">{url}</code>
      <span className="ml-2 hidden shrink-0 text-[11px] text-fg-dim md:inline">{tag}</span>
      <button className="ml-auto shrink-0 rounded border border-line-strong px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-fg-muted hover:bg-surface-2">reveal</button>
      <button className="shrink-0 rounded border border-line-strong px-2 py-0.5 text-[10px] uppercase tracking-[0.12em] text-fg-muted hover:bg-surface-2">copy</button>
    </div>
  );
}

function Performance() {
  return (
    <section>
      <SectionHead
        eyebrow="Performance"
        title="Queries per second"
        sub="Last 30 days, peak and median."
        right={
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
            {["1h", "24h", "7d", "30d"].map((r, i) => (
              <a key={r} href="#" className={`rounded px-2.5 py-1 font-mono text-[11px] ${i === 3 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
            ))}
          </div>
        }
      />

      <div className="rounded-xl border border-line bg-surface p-6">
        <svg className="h-[220px] w-full" viewBox="0 0 600 200" preserveAspectRatio="none">
          {[20, 60, 100, 140, 180].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          {[[24, "100k"], [64, "75k"], [104, "50k"], [144, "25k"], [184, "0"]].map(([y, l]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">{l}</text>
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
          <text x="595" y="60" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-muted)">— peak qps</text>
          <text x="595" y="74" textAnchor="end" className="font-mono text-[10px]" fill="var(--color-fg-dim)">- - p50 qps</text>
        </svg>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
        <Fact k="Peak · 30d" v="142k qps" />
        <Fact k="p99 latency" v="8.4 ms" />
        <Fact k="Errors" v="0.001%" />
        <Fact k="Growth" v="+62%" tone="green" />
      </div>
    </section>
  );
}

function SlowQueries() {
  const rows = [
    { q: "SELECT * FROM keys WHERE workspace_id = $1 AND deleted_at IS NULL ORDER BY created_at DESC LIMIT 50", calls: "412k", p99: "84 ms" },
    { q: "INSERT INTO verifications (id, key_id, identity_id, region, created_at) VALUES ($1, $2, $3, $4, $5)", calls: "12.4M", p99: "6 ms" },
    { q: "UPDATE ratelimits SET tokens = tokens - 1 WHERE id = $1 AND tokens > 0 RETURNING tokens", calls: "8.2M", p99: "4 ms" },
    { q: "SELECT i.*, COUNT(k.id) FROM identities i LEFT JOIN keys k ON k.identity_id = i.id GROUP BY i.id", calls: "284", p99: "412 ms", warn: true },
    { q: "DELETE FROM verifications WHERE created_at < NOW() - INTERVAL '90 days'", calls: "24", p99: "1.4 s", warn: true },
    { q: "SELECT pg_database_size('prod')", calls: "1,440", p99: "12 ms" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Diagnostics"
        title="Slowest queries"
        sub="Top 6 by p99 latency over the last 24 hours."
        right={<a href="#" className="text-[13px] text-fg-muted hover:text-fg">Open in console →</a>}
      />

      <div className="rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_90px_90px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>query</span>
          <span className="text-right">calls</span>
          <span className="text-right">p99</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_90px_90px] items-center gap-6 px-6 py-4 text-[13px] hover:bg-surface-2 ${i !== 0 ? "border-t border-line" : ""}`}
          >
            <code className="truncate font-mono text-[12px] text-fg">{r.q}</code>
            <span className="mono-num text-right text-[13px] text-fg-muted">{r.calls}</span>
            <span className={`mono-num text-right text-[13px] ${r.warn ? "text-amber" : "text-fg"}`}>{r.p99}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Replicas() {
  const rows = [
    { name: "primary", region: "iad1", role: "primary", lag: "—", status: "healthy", conns: 84 },
    { name: "replica-1", region: "iad1", role: "read", lag: "8 ms", status: "synced", conns: 24 },
    { name: "replica-2", region: "lhr1", role: "read", lag: "82 ms", status: "synced", conns: 12 },
    { name: "replica-3", region: "bom1", role: "read", lag: "1.4 s", status: "lagging", conns: 4 },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Topology"
        title="Replicas"
        sub="One primary and three read replicas via streaming logical replication."
        right={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">+ Add replica</button>
        }
      />

      <div className="rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_90px_90px_100px_90px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>name</span>
          <span>region</span>
          <span>role</span>
          <span className="text-right">lag</span>
          <span className="text-right">status</span>
        </div>
        {rows.map((r, i) => {
          const tone =
            r.status === "healthy" ? "text-green" :
            r.status === "synced" ? "text-fg-muted" :
            r.status === "lagging" ? "text-amber" : "text-fg-muted";
          const lagTone =
            r.lag === "—" ? "text-fg-dim" :
            r.status === "lagging" ? "text-amber" : "text-fg";
          return (
            <div
              key={r.name}
              className={`grid grid-cols-[1.4fr_90px_90px_100px_90px] items-center gap-6 px-6 py-4 text-[13px] ${i !== 0 ? "border-t border-line" : ""}`}
            >
              <span className="truncate font-mono text-[13px] text-fg">{r.name}</span>
              <span className="font-mono text-[13px] text-fg-muted">{r.region}</span>
              <span className={`font-mono text-[11px] uppercase tracking-[0.12em] ${r.role === "primary" ? "text-fg" : "text-fg-muted"}`}>{r.role}</span>
              <span className={`mono-num text-right ${lagTone}`}>{r.lag}</span>
              <span className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.12em] ${tone}`}>
                <span className={`size-1.5 rounded-full ${r.status === "lagging" ? "bg-amber" : "bg-green"}`} />
                {r.status}
                <span className="ml-3 text-fg-dim normal-case tracking-normal">{r.conns} conns</span>
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Backups() {
  const rows = [
    { ts: "2026-05-01 04:00 UTC", age: "4m ago", kind: "daily", size: "3.2 GB", retention: "30 days", ok: true },
    { ts: "2026-04-30 04:00 UTC", age: "1d ago", kind: "daily", size: "3.1 GB", retention: "30 days", ok: true },
    { ts: "2026-04-29 04:00 UTC", age: "2d ago", kind: "daily", size: "—", retention: "—", ok: false },
    { ts: "2026-04-28 04:00 UTC", age: "3d ago", kind: "weekly", size: "3.0 GB", retention: "1 year", ok: true },
    { ts: "2026-04-22 04:00 UTC", age: "9d ago", kind: "weekly", size: "2.8 GB", retention: "1 year", ok: true },
    { ts: "2026-04-15 04:00 UTC", age: "16d ago", kind: "weekly", size: "2.6 GB", retention: "1 year", ok: true },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Recovery"
        title="Backups"
        sub="Daily snapshots for 30 days, weekly snapshots for 1 year, with point-in-time restore."
        right={
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] hover:bg-surface-2">Configure</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[13px] font-medium text-canvas hover:bg-fg/90">Backup now</button>
          </div>
        }
      />

      <div className="rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_80px_90px_90px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>timestamp</span>
          <span>kind</span>
          <span className="text-right">size</span>
          <span className="text-right">action</span>
        </div>
        {rows.map((r, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1.4fr_80px_90px_90px] items-center gap-6 px-6 py-4 text-[13px] ${i !== 0 ? "border-t border-line" : ""} ${!r.ok ? "bg-red/[0.03]" : ""}`}
          >
            <span className="flex items-center gap-3 font-mono text-[12px]">
              <span className={`size-1.5 rounded-full ${r.ok ? "bg-green" : "bg-red"}`} />
              <span className={r.ok ? "text-fg" : "text-red"}>{r.ts}</span>
              <span className="text-fg-dim">· {r.age}</span>
              {!r.ok && <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px text-[10px] uppercase tracking-[0.12em] text-red">failed</span>}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">{r.kind}</span>
            <span className="mono-num text-right text-[13px] text-fg-muted">{r.size}</span>
            <span className="text-right">
              {r.ok ? (
                <a href="#" className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted hover:text-fg">restore</a>
              ) : (
                <a href="#" className="font-mono text-[11px] uppercase tracking-[0.12em] text-red hover:text-fg">retry</a>
              )}
            </span>
          </div>
        ))}
        <div className="border-t border-line px-6 py-3 font-mono text-[11px] text-fg-dim">
          retention: daily 30d · weekly 1y
        </div>
      </div>
    </section>
  );
}

function Operations() {
  return (
    <section>
      <SectionHead eyebrow="Operations" title="Configuration, history and limits" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <Settings />
        <UsedBy />
        <Extensions />
        <Audit />
      </div>

      <div className="mt-12 border-t border-line pt-8">
        <Eyebrow>Danger zone</Eyebrow>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <a href="#" className="flex items-center justify-between rounded-lg border border-amber/30 bg-amber/[0.04] px-4 py-3.5 text-[14px] text-amber hover:bg-amber/10">
            <span>Force failover</span>
            <span className="font-mono text-[12px]">→</span>
          </a>
          <a href="#" className="flex items-center justify-between rounded-lg border border-red/30 bg-red/[0.04] px-4 py-3.5 text-[14px] text-red hover:bg-red/10">
            <span>Delete database</span>
            <span className="font-mono text-[12px]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function Settings() {
  const items: Array<[string, string]> = [
    ["Plan", "production"],
    ["Auto-vacuum", "enabled"],
    ["Statement timeout", "30s"],
    ["Max connections", "200"],
    ["shared_buffers", "256 MB"],
    ["work_mem", "16 MB"],
    ["WAL retention", "7 days"],
  ];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-medium text-fg">Settings</h3>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Edit</a>
      </div>
      <div className="flex flex-col">
        {items.map(([k, v], i) => (
          <div key={k} className={`flex items-center justify-between py-3 text-[13px] ${i !== 0 ? "border-t border-line" : ""}`}>
            <span className="text-fg-muted">{k}</span>
            <span className="font-mono text-fg">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Extensions() {
  const items: Array<[string, string, boolean]> = [
    ["pgvector", "0.7.0", true],
    ["pgcrypto", "1.3", true],
    ["uuid-ossp", "1.1", true],
    ["pg_stat_statements", "1.10", true],
    ["pg_trgm", "1.6", true],
    ["postgis", "3.4", false],
  ];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-medium text-fg">Extensions</h3>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">+ Add</a>
      </div>
      <div className="flex flex-col">
        {items.map(([n, v, on], i) => (
          <div key={n} className={`flex items-center justify-between py-3 font-mono text-[13px] ${i !== 0 ? "border-t border-line" : ""}`}>
            <span className={on ? "text-fg" : "text-fg-dim"}>{n}</span>
            <span className="flex items-center gap-3">
              <span className="text-fg-dim">{v}</span>
              <span className={`text-[10px] uppercase tracking-[0.12em] ${on ? "text-green" : "text-fg-dim"}`}>{on ? "on" : "off"}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsedBy() {
  const apis = [
    { name: "production-api", id: "api_4xKf2…", env: "production" },
    { name: "billing-portal", id: "api_9wQv…", env: "production" },
  ];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-medium text-fg">Used by</h3>
        <span className="font-mono text-[11px] text-fg-dim">2 apis</span>
      </div>
      <div className="flex flex-col gap-2">
        {apis.map((a) => (
          <Link key={a.id} to="/v2/api" className="flex items-center gap-3 rounded-lg border border-line bg-surface px-4 py-3 hover:bg-surface-2">
            <span className="size-1.5 rounded-full bg-green" />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium text-fg">{a.name}</div>
              <div className="font-mono text-[11px] text-fg-dim">{a.id} · {a.env}</div>
            </div>
            <span className="text-fg-dim">→</span>
          </Link>
        ))}
      </div>
      <div className="mt-3 text-[12px] text-fg-dim">Read replicas also serve internal /app/logs ingestion.</div>
    </div>
  );
}

function Audit() {
  const events = [
    { who: "chronark", what: "rotated password", when: "2d ago" },
    { who: "chronark", what: "added replica · bom1", when: "1w ago" },
    { who: "system", what: "minor upgrade · 15.5 → 15.6", when: "3w ago" },
    { who: "chronark", what: "enabled pgvector", when: "2mo ago" },
    { who: "chronark", what: "created database", when: "2026-03-12" },
  ];
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-[15px] font-medium text-fg">Audit</h3>
      </div>
      <div className="flex flex-col">
        {events.map((e, i) => (
          <div key={i} className={`flex items-center justify-between py-3 font-mono text-[12px] ${i !== 0 ? "border-t border-line" : ""}`}>
            <span>
              <span className="text-fg">{e.who}</span>
              <span className="text-fg-muted"> · {e.what}</span>
            </span>
            <span className="text-fg-dim">{e.when}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
