import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/identity")({
  component: IdentityProfile,
});

function IdentityProfile() {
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
        <div className="mb-2.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span>Identities</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">fireworks-ai</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="size-9 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
          <div>
            <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">fireworks-ai</h1>
            <div className="mt-0.5 flex items-center gap-2 text-xs text-fg-muted">
              <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px]">id_2x8Nm9pQrSt4Vw</span>
              <span>·</span>
              <span>customer · enterprise plan · joined Jan 14, 2026</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View in CRM</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌘ Export keys</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Issue key</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Total keys", v: "142", delta: "12 active · 14 ratelimited", spark: "M0,18 L20,17 L40,16 L60,14 L80,12" },
    { lbl: "Verifications · 24h", v: "2.13", unit: "M", delta: "↑ 8.2% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Top API", v: "production", unit: "-api", delta: "98% of traffic", small: true },
    { lbl: "Quota used", v: "78", unit: "%", delta: "of 3M plan limit", color: "amber" as const, spark: "M0,16 L20,14 L40,12 L60,9 L80,6" },
    { lbl: "Spend · 30d", v: "$483", unit: ".21", delta: "↑ 12% MoM", up: true },
    { lbl: "Risk score", v: "24", unit: "/100", delta: "no anomalies", spark: "M0,16 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 ${x.small ? "text-base" : "text-[24px]"} font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className={`ml-px ${x.small ? "text-base" : "text-[12px]"} font-normal text-fg-muted tracking-tight`}>{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          {x.spark && (
            <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
          )}
        </div>
      ))}
    </section>
  );
}

function Main() {
  return (
    <div className="flex flex-col gap-4">
      <UsageChart />
      <KeysList />
      <Activity />
    </div>
  );
}

function UsageChart() {
  return (
    <div className="rounded-xl border border-line bg-surface p-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[13px] font-medium">Usage over time</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Verifications by API · 30 days</div>
        </div>
        <div className="flex gap-3 font-mono text-[11px] text-fg-muted">
          <span><span className="mr-1 inline-block size-2 rounded-sm bg-fg" />production-api</span>
          <span><span className="mr-1 inline-block size-2 rounded-sm bg-fg-muted" />sdk-issued</span>
        </div>
      </div>
      <svg className="h-[180px] w-full" viewBox="0 0 600 180" preserveAspectRatio="none">
        {[20, 60, 100, 140].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
        <text x="32" y="24" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">3M</text>
        <text x="32" y="64" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">2M</text>
        <text x="32" y="104" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">1M</text>
        {/* sdk-issued (bottom area) */}
        <path d="M40,150 L100,148 L160,148 L220,146 L280,144 L340,142 L400,140 L460,138 L520,136 L600,134 L600,160 L40,160 Z" fill="rgba(161,161,170,0.18)" />
        {/* production-api (main) */}
        <path d="M40,140 L100,128 L160,118 L220,108 L280,98 L340,82 L400,68 L460,52 L520,38 L600,22 L600,160 L40,160 Z" fill="rgba(250,250,250,0.06)" />
        <path d="M40,140 L100,128 L160,118 L220,108 L280,98 L340,82 L400,68 L460,52 L520,38 L600,22" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M40,150 L100,148 L160,148 L220,146 L280,144 L340,142 L400,140 L460,138 L520,136 L600,134" fill="none" stroke="var(--color-fg-muted)" strokeWidth="1.4" strokeLinejoin="round" />
        {/* annotation - quota line */}
        <path d="M40,28 L600,28" stroke="var(--color-amber)" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
        <text x="595" y="24" textAnchor="end" className="font-mono text-[9px]" fill="var(--color-amber)">3M plan limit</text>
      </svg>
    </div>
  );
}

const KEYS = [
  { id: "k_3xQv9Lp…", machine: "node-32 · us-east-1", req: "412k", lastUsed: "now", state: "active" },
  { id: "k_8nR2Tq…", machine: "node-12 · us-east-1", req: "284k", lastUsed: "1m", state: "active" },
  { id: "k_9wQrKn…", machine: "node-09 · eu-west-1", req: "184k", lastUsed: "2m", state: "active" },
  { id: "k_4mKfJa…", machine: "node-14 · us-east-1", req: "98k", lastUsed: "5m", state: "active" },
  { id: "k_7zJmRb…", machine: "node-22 · ap-south-1", req: "68k", lastUsed: "12m", state: "active" },
  { id: "k_5xVnPl…", machine: "node-17 · eu-west-1", req: "42k", lastUsed: "1h", state: "active" },
  { id: "k_1aBcDe…", machine: "training · us-east-1", req: "0", lastUsed: "3d", state: "stale" },
];

function KeysList() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Keys</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">142 issued · top 7 by traffic</div>
        </div>
        <Link to="/app/api" className="text-xs text-fg-muted hover:text-fg">All keys →</Link>
      </div>
      {KEYS.map((k) => (
        <Link key={k.id} to="/app/key" className="grid grid-cols-[160px_1fr_70px_90px_70px] items-center gap-3 border-t border-line px-5 py-2.5 hover:bg-surface-2">
          <span className="font-mono text-[11px] text-fg">{k.id}</span>
          <span className="truncate font-mono text-[10px] text-fg-muted">{k.machine}</span>
          <span className="mono-num text-right text-[11px] text-fg">{k.req}</span>
          <span className="font-mono text-[10px] text-fg-dim text-right">{k.lastUsed}</span>
          <span className={`inline-flex items-center justify-end gap-1 font-mono text-[10px] uppercase tracking-wider ${k.state === "stale" ? "text-fg-dim" : "text-fg-muted"}`}>
            <span className={`size-1 rounded-full ${k.state === "stale" ? "bg-fg-dim" : "bg-fg-muted"}`} />
            {k.state}
          </span>
        </Link>
      ))}
    </div>
  );
}

function Activity() {
  const events = [
    { ts: "10:42", body: <>verified key <code className="font-mono text-[11px] text-fg">k_3xQv9Lp…</code> on <code className="font-mono text-[11px] text-fg-muted">production-api</code> from <code className="font-mono text-[11px]">iad1</code></>, repeat: "× 412 in last hour" },
    { ts: "09:14", body: <>upgraded plan <span className="text-fg">starter → enterprise</span> · quota <span className="text-fg">100k → 3M</span></>, by: "perkinsjr" },
    { ts: "yesterday", body: <>created key <Link to="/app/key" className="font-mono text-[11px] text-fg hover:underline">k_3xQv9Lp…</Link> via API · <code className="font-mono text-[11px]">node-32 us-east-1</code></> },
    { ts: "yesterday", body: <>ratelimit <span className="text-amber">spike</span> on <code className="font-mono text-[11px]">k_2pLwSm…</code> · 412 hits in 1m</> },
    { ts: "2d ago", body: <>auto-rotated stale key <code className="font-mono text-[11px]">k_old_2pLw…</code> after 30d unused</> },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h3 className="text-[13px] font-medium">Activity</h3>
        <div className="mt-0.5 text-[11px] text-fg-muted">Recent events for this identity</div>
      </div>
      {events.map((e, i) => (
        <div key={i} className="grid grid-cols-[80px_1fr] gap-3 border-t border-line px-5 py-2.5 text-xs">
          <span className="font-mono text-[10px] text-fg-dim mono-num">{e.ts}</span>
          <div>
            <div className="text-fg-muted">{e.body}</div>
            {e.repeat && <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{e.repeat}</div>}
            {e.by && <div className="mt-0.5 font-mono text-[10px] text-fg-dim">by {e.by}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <Box title="Plan & quota" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Manage</a>}>
        <div className="flex items-baseline justify-between mb-1.5">
          <span className="text-[13px] font-medium">Enterprise</span>
          <span className="font-mono text-[11px] text-fg-muted">3M / month</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-amber" style={{ width: "78%" }} /></div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>2.34M used · 22 days into period</span>
          <span className="text-amber">78%</span>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-fg-muted">
          <div className="flex justify-between"><span>Overage rate</span><span className="font-mono text-fg">$0.20 / 1k</span></div>
          <div className="flex justify-between"><span>MTD spend</span><span className="font-mono text-fg">$483.21</span></div>
          <div className="flex justify-between"><span>Estimated · period end</span><span className="font-mono text-fg">$612</span></div>
        </div>
      </Box>

      <Box title="Geographic distribution">
        {[
          ["us-east-1", "iad", 68],
          ["eu-west-1", "lhr", 22],
          ["ap-south-1", "bom", 8],
          ["sa-east-1", "gru", 2],
        ].map(([n, c, p]) => (
          <div key={n as string} className="flex items-center gap-2 py-1 text-[11px]">
            <span className="font-mono text-[11px] text-fg w-20">{n as string}</span>
            <span className="h-1 flex-1 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${p as number}%` }} /></span>
            <span className="mono-num w-10 text-right text-[10px] text-fg-muted">{p as number}%</span>
          </div>
        ))}
      </Box>

      <Box title="Top APIs used">
        {[
          ["production-api", "2.09 M", 98],
          ["sdk-issued", "42k", 2],
        ].map(([n, v, p]) => (
          <div key={n as string} className="flex items-center justify-between border-b border-line py-1.5 text-[11px] last:border-b-0">
            <span className="font-mono text-[11px] text-fg">{n as string}</span>
            <span className="font-mono text-[11px] text-fg-muted">{v as string} <span className="text-fg-dim">· {p as number}%</span></span>
          </div>
        ))}
      </Box>

      <Box title="Tags">
        <div className="flex flex-wrap gap-1.5">
          {["enterprise", "ai-inference", "production-cluster", "us-east", "eu-west", "high-volume"].map((t) => (
            <span key={t} className="pill">{t}</span>
          ))}
        </div>
      </Box>

      <Box title="Webhook events">
        <div className="space-y-1 text-[11px]">
          {[
            ["key.created", "✓ delivering", "green"],
            ["key.revoked", "✓ delivering", "green"],
            ["ratelimit.exceeded", "✓ delivering", "green"],
            ["identity.quota_warn", "✕ disabled", "dim"],
          ].map(([n, s, t]) => (
            <div key={n as string} className="flex items-center justify-between">
              <code className="font-mono text-[11px] text-fg">{n as string}</code>
              <span className={`font-mono text-[10px] ${t === "green" ? "text-green" : "text-fg-dim"}`}>{s as string}</span>
            </div>
          ))}
        </div>
      </Box>
    </aside>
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
