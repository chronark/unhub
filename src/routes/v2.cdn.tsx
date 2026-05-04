import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/cdn")({
  component: CdnPage,
});

function CdnPage() {
  return (
    <div className="flex flex-col gap-12">
      <Header />
      <Hero />
      <Network />
      <Rules />
      <Performance />
      <Activity />
      <Functions />
    </div>
  );
}

/* ─────────────────── Header ─────────────────── */

function Header() {
  return (
    <section className="flex items-end justify-between gap-8 border-b border-line pb-8">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Edge network</div>
        <h1 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-tighter">CDN</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-fg-muted">
          18 points of presence across 6 continents serving 412 GB of egress today.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
          Purge cache
        </button>
        <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          New rule
        </button>
      </div>
    </section>
  );
}

/* ─────────────────── Hero stat + supporting trio ─────────────────── */

function Hero() {
  const hits = [92.4, 92.8, 93.1, 93.4, 93.6, 93.8, 94.0, 94.1, 94.0, 94.2, 94.3, 94.4, 94.6, 94.8, 94.7, 94.5, 94.3, 94.2, 94.0, 94.1, 94.2, 94.3, 94.2, 94.2];
  const w = 800, h = 80;
  const path = hits.map((v, i) => `${(i / (hits.length - 1)) * w},${h - ((v - 90) / 10) * h * 0.85 - 4}`).join(" L");

  return (
    <section className="grid grid-cols-1 gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Cache hit rate · 24h</div>
        <div className="mt-4 flex items-baseline gap-3">
          <span className="mono-num text-[60px] font-semibold leading-none tracking-tighter text-green">94.2</span>
          <span className="text-[20px] font-medium text-fg-muted">%</span>
          <span className="ml-3 mono-num text-[13px] text-green">+0.8 vs prev</span>
        </div>
        <p className="mt-3 max-w-md text-[14px] text-fg-muted">
          Workspace-wide across all rules. Peak 94.8%, trough 92.4%, average 93.8%.
        </p>
        <svg className="mt-6 h-[80px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => (
            <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />
          ))}
          <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(52,211,153,0.08)" />
          <path d={`M${path}`} fill="none" stroke="var(--color-green)" strokeWidth="1.6" />
        </svg>
        <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
          <span>00:00</span>
          <span>12:00</span>
          <span>now</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:border-l lg:border-line lg:pl-10">
        <Stat label="Egress · 24h" value="412" unit="GB" delta="+6% vs prev" tone="up" />
        <Stat label="p99 origin" value="184" unit="ms" delta="stable" />
        <Stat label="Cache size" value="84" unit="GB" delta="42% of 200 GB" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  delta,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  tone?: "up" | "down" | "warn";
}) {
  const deltaCls =
    tone === "up" ? "text-green" : tone === "warn" ? "text-amber" : tone === "down" ? "text-red" : "text-fg-muted";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter">{value}</span>
        {unit && <span className="text-[14px] text-fg-muted">{unit}</span>}
      </div>
      {delta && <div className={`mono-num mt-2 text-[12px] ${deltaCls}`}>{delta}</div>}
    </div>
  );
}

/* ─────────────────── Network: PoPs + Origins ─────────────────── */

const POPS = [
  { x: 4, y: 2, label: "yul" },
  { x: 5, y: 2, label: "iad" },
  { x: 4, y: 2, label: "ord" },
  { x: 3, y: 3, label: "sfo" },
  { x: 4, y: 3, label: "atl" },
  { x: 5, y: 5, label: "gru" },
  { x: 4, y: 5, label: "scl" },
  { x: 9, y: 2, label: "lhr" },
  { x: 9, y: 2, label: "cdg" },
  { x: 10, y: 2, label: "fra" },
  { x: 9, y: 2, label: "ams" },
  { x: 10, y: 1, label: "arn" },
  { x: 11, y: 3, label: "bom" },
  { x: 13, y: 3, label: "sin" },
  { x: 16, y: 6, label: "syd" },
  { x: 14, y: 2, label: "nrt" },
  { x: 14, y: 2, label: "icn" },
  { x: 13, y: 3, label: "hkg" },
];

function Network() {
  const cells: Array<{ x: number; y: number; level: number }> = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) ||
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) ||
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) ||
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) ||
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) ||
        (y === 6 && x >= 14 && x <= 15);
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }

  const origins = [
    { name: "auth-api", url: "auth.unkey.dev", health: "healthy" as const, region: "iad1", failover: "lhr1, fra1", reqs: "4.2k/s" },
    { name: "web-app", url: "app.unkey.dev", health: "healthy" as const, region: "iad1", failover: "sfo1", reqs: "1.8k/s" },
    { name: "blog", url: "blog.unkey.dev", health: "healthy" as const, region: "lhr1", failover: "cdg1", reqs: "284/s" },
    { name: "docs-static", url: "docs.unkey.dev", health: "degraded" as const, region: "iad1", failover: "—", reqs: "84/s" },
  ];

  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Network</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Points of presence and origins</h2>
        </div>
        <span className="font-mono text-[12px] text-fg-muted">aggregate <span className="text-fg">8.4 Gbps</span></span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="rounded-xl border border-line bg-surface-2 p-6">
            <svg viewBox="0 0 360 180" className="w-full">
              {cells.map((c, i) => {
                const cls = c.level >= 4 ? "fill-fg-muted" : c.level === 3 ? "fill-fg-dim" : "fill-fg-dim/60";
                return <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />;
              })}
              {POPS.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x * 20 + 8 + (i % 3) * 4} cy={p.y * 20 + 8 + (i % 2) * 3} r="3.5" fill="var(--color-green)" opacity="0.18" />
                  <circle cx={p.x * 20 + 8 + (i % 3) * 4} cy={p.y * 20 + 8 + (i % 2) * 3} r="1.4" fill="var(--color-green)" />
                </g>
              ))}
            </svg>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-6">
            {[
              { lbl: "Americas", v: "7", egress: "184 GB" },
              { lbl: "Europe", v: "5", egress: "138 GB" },
              { lbl: "Asia / Pacific", v: "6", egress: "90 GB" },
            ].map((r) => (
              <div key={r.lbl}>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{r.lbl}</div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="mono-num text-[22px] font-semibold tracking-tight">{r.v}</span>
                  <span className="text-[13px] text-fg-muted">PoPs</span>
                </div>
                <div className="mt-1 mono-num text-[12px] text-fg-muted">{r.egress}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Origins</div>
            <button className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">
              + origin
            </button>
          </div>
          <div className="overflow-hidden rounded-xl border border-line bg-surface">
            {origins.map((o, idx) => (
              <div key={o.name} className={`px-5 py-5 ${idx > 0 ? "border-t border-line" : ""} hover:bg-surface-2`}>
                <div className="flex items-center gap-2.5">
                  <span className={`size-1.5 rounded-full ${o.health === "healthy" ? "bg-green ring-3 ring-green/15" : "bg-amber ring-3 ring-amber/15"}`} />
                  <span className="text-[14px] font-medium">{o.name}</span>
                  <span className="ml-auto mono-num font-mono text-[12px] text-fg-muted">{o.reqs}</span>
                </div>
                <div className="mt-3 font-mono text-[12px] text-fg-muted">{o.url}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">
                  {o.region} · failover{" "}
                  <span className={o.failover === "—" ? "text-amber" : "text-fg-muted"}>{o.failover}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Cache rules ─────────────────── */

type Rule = {
  i: number;
  pattern: string;
  action: "cache" | "no-cache" | "bypass" | "edge-auth";
  ttl: string;
  hitRate: number;
  matches: string;
  status: "active" | "shadow" | "disabled";
};

const RULES: Rule[] = [
  { i: 1, pattern: "/static/*", action: "cache", ttl: "1y immutable", hitRate: 99.4, matches: "184M", status: "active" },
  { i: 2, pattern: "/api/*", action: "bypass", ttl: "—", hitRate: 0, matches: "84M", status: "active" },
  { i: 3, pattern: "/v1/keys.verify", action: "edge-auth", ttl: "—", hitRate: 0, matches: "412M", status: "active" },
  { i: 4, pattern: "/v1/api.list", action: "cache", ttl: "60s", hitRate: 78.4, matches: "8.2M", status: "active" },
  { i: 5, pattern: "/v1/analytics", action: "cache", ttl: "5m", hitRate: 84.2, matches: "1.2M", status: "active" },
  { i: 6, pattern: "/healthz", action: "cache", ttl: "1s", hitRate: 99.8, matches: "412k", status: "active" },
  { i: 7, pattern: "*.png · *.jpg · *.webp", action: "cache", ttl: "30d", hitRate: 96.4, matches: "84M", status: "active" },
  { i: 8, pattern: "/blog/*", action: "cache", ttl: "5m + SWR 1h", hitRate: 92.1, matches: "1.4M", status: "active" },
  { i: 9, pattern: "/feed.xml", action: "cache", ttl: "1h", hitRate: 98.2, matches: "184k", status: "active" },
  { i: 10, pattern: "/og-image.png", action: "cache", ttl: "1d", hitRate: 88.6, matches: "412k", status: "active" },
  { i: 11, pattern: "/admin/*", action: "bypass", ttl: "—", hitRate: 0, matches: "8.4k", status: "active" },
  { i: 12, pattern: "/canary-*", action: "no-cache", ttl: "—", hitRate: 0, matches: "0", status: "shadow" },
];

function Rules() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Cache rules</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">12 rules · matched in order</h2>
          <p className="mt-2 max-w-md text-[14px] text-fg-muted">First match wins. Rule order is preserved across deploys.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Reorder</button>
          <button className="rounded border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">+ rule</button>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[40px_1fr_120px_120px_90px_90px_90px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>#</span>
          <span>Pattern</span>
          <span>Action</span>
          <span>TTL</span>
          <span className="text-right">Hit %</span>
          <span className="text-right">Matches</span>
          <span className="text-right">Status</span>
        </div>
        {RULES.map((r) => <RuleRow key={r.i} r={r} />)}
      </div>
    </section>
  );
}

function RuleRow({ r }: { r: Rule }) {
  const actCls =
    r.action === "cache" ? "text-green" :
    r.action === "bypass" ? "text-fg-muted" :
    r.action === "no-cache" ? "text-amber" :
    r.action === "edge-auth" ? "text-cyan" : "text-fg-muted";
  const statusCls =
    r.status === "active" ? "text-fg-muted" :
    r.status === "shadow" ? "text-amber" : "text-fg-dim";
  const dot =
    r.status === "active" ? "bg-fg-muted" :
    r.status === "shadow" ? "bg-amber" : "bg-fg-dim";
  return (
    <div className={`grid grid-cols-[40px_1fr_120px_120px_90px_90px_90px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${r.status === "shadow" ? "opacity-80" : ""}`}>
      <span className="font-mono text-[12px] text-fg-dim">{r.i}</span>
      <span className="truncate font-mono text-[13px] text-fg">{r.pattern}</span>
      <span className={`font-mono text-[12px] ${actCls}`}>{r.action}</span>
      <span className="truncate font-mono text-[12px] text-fg-muted">{r.ttl}</span>
      <span className={`mono-num text-right text-[13px] ${r.hitRate > 90 ? "text-green" : r.hitRate > 0 ? "text-fg" : "text-fg-dim"}`}>
        {r.hitRate > 0 ? `${r.hitRate}%` : "—"}
      </span>
      <span className="mono-num text-right text-[12px] text-fg-muted">{r.matches}</span>
      <span className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${dot}`} />
        {r.status}
      </span>
    </div>
  );
}

/* ─────────────────── Performance: top URLs ─────────────────── */

function Performance() {
  const topUrls = [
    { url: "/static/css/app.css", traffic: 100, hit: "99.8%" },
    { url: "/static/js/main.js", traffic: 92, hit: "99.4%" },
    { url: "/og-image.png", traffic: 68, hit: "88.6%" },
    { url: "/blog/state-of-the-api-2026", traffic: 54, hit: "94.2%" },
    { url: "/feed.xml", traffic: 38, hit: "98.2%" },
    { url: "/", traffic: 32, hit: "92.1%" },
    { url: "/v1/api.list", traffic: 26, hit: "78.4%" },
  ];
  const topMisses = [
    { url: "/v1/keys.verify", misses: "412M", reason: "bypass" },
    { url: "/api/health", misses: "84M", reason: "no rule" },
    { url: "/admin/dashboard", misses: "8.4k", reason: "bypass" },
    { url: "/api/identity", misses: "4.2k", reason: "no rule" },
    { url: "/v1/audit", misses: "1.8k", reason: "bypass" },
  ];

  return (
    <section>
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Traffic</div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">What the edge is serving</h2>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Top URLs by traffic</div>
          <div className="mt-4 flex flex-col">
            {topUrls.map((u, idx) => (
              <div key={u.url} className={`grid grid-cols-[1fr_80px_60px] items-center gap-4 py-3 ${idx > 0 ? "border-t border-line" : ""}`}>
                <span className="truncate font-mono text-[13px] text-fg">{u.url}</span>
                <span className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${u.traffic}%` }} />
                </span>
                <span className="mono-num text-right text-[12px] text-green">{u.hit}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Top URLs by miss</div>
          <div className="mt-4 flex flex-col">
            {topMisses.map((u, idx) => (
              <div key={u.url} className={`grid grid-cols-[1fr_80px_80px] items-center gap-4 py-3 ${idx > 0 ? "border-t border-line" : ""}`}>
                <span className="truncate font-mono text-[13px] text-fg">{u.url}</span>
                <span className="mono-num text-right text-[12px] text-fg-muted">{u.misses}</span>
                <span className="text-right font-mono text-[11px] uppercase tracking-wider text-amber">{u.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Activity: recent purges ─────────────────── */

function Activity() {
  const purges = [
    { ts: "10:42:18", pattern: "/static/css/app.*.css", who: "deploy-bot", time: "184ms", scope: "global" },
    { ts: "10:38:04", pattern: "/blog/*", who: "chronark", time: "412ms", scope: "global" },
    { ts: "10:14:22", pattern: "/og-image.png", who: "chronark", time: "84ms", scope: "single" },
    { ts: "09:48:10", pattern: "/v1/api.list/*", who: "deploy-bot", time: "318ms", scope: "global" },
    { ts: "09:22:46", pattern: "/static/js/main.*.js", who: "deploy-bot", time: "212ms", scope: "global" },
    { ts: "08:12:30", pattern: "/feed.xml", who: "chronark", time: "62ms", scope: "single" },
    { ts: "07:48:18", pattern: "/blog/state-of-the-api-2026", who: "chronark", time: "184ms", scope: "global" },
    { ts: "06:14:02", pattern: "*", who: "chronark", time: "1.2s", scope: "global" },
  ];
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Activity</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Recent purges</h2>
          <p className="mt-2 text-[14px] text-fg-muted">8 of 47 in the last 24 hours.</p>
        </div>
        <Link to="/v2/audit" className="font-mono text-[12px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[100px_1fr_140px_90px_80px] gap-4 border-b border-line bg-surface-2 px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Time</span>
          <span>Pattern</span>
          <span>Who</span>
          <span className="text-right">Propagation</span>
          <span className="text-right">Scope</span>
        </div>
        {purges.map((p, i) => (
          <div key={i} className="grid grid-cols-[100px_1fr_140px_90px_80px] items-center gap-4 border-t border-line px-6 py-3.5 font-mono text-[12px] hover:bg-surface-2">
            <span className="mono-num text-fg-dim">{p.ts}</span>
            <span className="truncate text-fg">{p.pattern}</span>
            <span className="text-fg-muted">{p.who}</span>
            <span className="mono-num text-right text-fg-muted">{p.time}</span>
            <span className={`text-right text-[11px] uppercase tracking-wider ${p.scope === "global" ? "text-cyan" : "text-fg-dim"}`}>{p.scope}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────────────── Edge functions ─────────────────── */

function Functions() {
  const fns = [
    { name: "ab-redirect", desc: "Routes 50% of /pricing to variant B", invokes: "412k", p99: "8ms", lang: "ts", color: "cyan" as const },
    { name: "geo-block", desc: "Blocks sanctioned regions before origin", invokes: "1.2M", p99: "4ms", lang: "ts" },
    { name: "image-resize", desc: "On-the-fly resize for /img/* with q & w params", invokes: "284k", p99: "32ms", lang: "rs" },
    { name: "auth-edge", desc: "Verify session token at edge before origin", invokes: "84M", p99: "6ms", lang: "ts", color: "cyan" as const },
  ];
  return (
    <section>
      <div className="mb-6 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Compute</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Edge functions</h2>
          <p className="mt-2 text-[14px] text-fg-muted">4 functions running on the CDN edge.</p>
        </div>
        <button className="rounded border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">+ function</button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {fns.map((f) => (
          <div key={f.name} className="rounded-xl border border-line bg-surface p-6 hover:bg-surface-2">
            <div className="flex items-center gap-2.5">
              <span className={`size-1.5 rounded-full ${f.color === "cyan" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green ring-3 ring-green/15"}`} />
              <span className="font-mono text-[14px] font-medium">{f.name}</span>
              <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase text-fg-muted">{f.lang}</span>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">{f.desc}</p>
            <div className="mt-5 grid grid-cols-2 gap-6 border-t border-line pt-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Invokes · 24h</div>
                <div className="mono-num mt-1.5 text-[18px] font-semibold tracking-tight">{f.invokes}</div>
              </div>
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">p99</div>
                <div className="mono-num mt-1.5 text-[18px] font-semibold tracking-tight">{f.p99}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
