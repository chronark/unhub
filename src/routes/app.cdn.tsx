import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/cdn")({
  component: CdnPage,
});

function CdnPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <PopGrid />
        <Origins />
      </div>
      <CacheRules />
      <RecentPurges />
      <PerformanceCharts />
      <EdgeFunctions />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">CDN</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">18 PoPs</strong> · <strong className="text-fg">412 GB</strong> egress today ·
          cache hit rate <strong className="text-green">94.2%</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌫ Purge</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New rule</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "PoPs", v: "18", delta: "all healthy", color: "green" as const, spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Cache hit rate", v: "94.2", unit: "%", delta: "↑ 0.8 vs prev", up: true, spark: "M0,18 L20,16 L40,14 L60,12 L80,10", color: "green" as const },
    { lbl: "Egress · 24h", v: "412", unit: "GB", delta: "↑ 6% vs prev", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "p99 origin", v: "184", unit: "ms", delta: "—", spark: "M0,17 L20,16 L40,17 L60,16 L80,16" },
    { lbl: "Cache size", v: "84", unit: "GB", delta: "of 200 GB · 42%", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Purges · 24h", v: "47", delta: "8 global · 39 single PoP", spark: "M0,17 L20,16 L40,17 L60,16 L80,17" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "green" ? "text-green" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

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

function PopGrid() {
  // 18×9 dot grid like security.tsx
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
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Points of presence</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">18 PoPs across 6 continents · all serving</div>
        </div>
        <span className="font-mono text-[11px] text-fg-muted">aggregate <span className="text-fg">8.4 Gbps</span></span>
      </div>
      <div className="relative bg-surface-2 p-4">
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
      <div className="grid grid-cols-3 gap-px border-t border-line bg-line text-[11px]">
        {[
          { lbl: "americas", v: "7", egress: "184 GB" },
          { lbl: "europe", v: "5", egress: "138 GB" },
          { lbl: "asia / pacific", v: "6", egress: "90 GB" },
        ].map((r) => (
          <div key={r.lbl} className="bg-surface px-4 py-3 font-mono">
            <div className="text-[10px] uppercase tracking-wider text-fg-dim">{r.lbl}</div>
            <div className="mt-0.5 flex items-baseline gap-2">
              <span className="mono-num text-base font-semibold">{r.v}</span>
              <span className="text-fg-muted">PoPs</span>
              <span className="ml-auto text-fg-dim">{r.egress}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Origins() {
  const origins = [
    { name: "auth-api", url: "auth.unkey.dev", health: "healthy" as const, region: "iad1", failover: "lhr1, fra1", reqs: "4.2k/s" },
    { name: "web-app", url: "app.unkey.dev", health: "healthy" as const, region: "iad1", failover: "sfo1", reqs: "1.8k/s" },
    { name: "blog", url: "blog.unkey.dev", health: "healthy" as const, region: "lhr1", failover: "cdg1", reqs: "284/s" },
    { name: "docs-static", url: "docs.unkey.dev", health: "degraded" as const, region: "iad1", failover: "—", reqs: "84/s" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Origins</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 origin servers · failover configured</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">+ origin</button>
      </div>
      <div className="flex flex-col">
        {origins.map((o) => (
          <div key={o.name} className="border-t border-line px-5 py-3 first:border-t-0 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${o.health === "healthy" ? "bg-green" : "bg-amber"} ${o.health === "healthy" ? "ring-3 ring-green/15" : "ring-3 ring-amber/15"}`} />
              <span className="text-[12px] font-medium">{o.name}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-muted">{o.reqs}</span>
            </div>
            <div className="mt-1 grid grid-cols-3 gap-2 font-mono text-[10px]">
              <div>
                <span className="text-fg-dim">url</span>
                <div className="truncate text-fg-muted">{o.url}</div>
              </div>
              <div>
                <span className="text-fg-dim">region</span>
                <div className="text-fg-muted">{o.region}</div>
              </div>
              <div>
                <span className="text-fg-dim">failover</span>
                <div className={`truncate ${o.failover === "—" ? "text-amber" : "text-fg-muted"}`}>{o.failover}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type Rule = {
  i: number;
  pattern: string;
  action: "cache" | "no-cache" | "bypass" | "edge-auth";
  ttl: string;
  vary: string;
  hitRate: number;
  matches: string;
  status: "active" | "shadow" | "disabled";
  highlight?: "cyan" | "amber" | "green";
  note?: string;
};

const RULES: Rule[] = [
  { i: 1, pattern: "/static/*", action: "cache", ttl: "1y immutable", vary: "—", hitRate: 99.4, matches: "184M", status: "active", highlight: "green" },
  { i: 2, pattern: "/api/*", action: "bypass", ttl: "—", vary: "—", hitRate: 0, matches: "84M", status: "active" },
  { i: 3, pattern: "/v1/keys.verify", action: "edge-auth", ttl: "—", vary: "—", hitRate: 0, matches: "412M", status: "active", note: "edge-auth · no cache" },
  { i: 4, pattern: "/v1/api.list", action: "cache", ttl: "60s", vary: "Authorization", hitRate: 78.4, matches: "8.2M", status: "active", highlight: "cyan" },
  { i: 5, pattern: "/v1/analytics", action: "cache", ttl: "5m", vary: "Authorization, query", hitRate: 84.2, matches: "1.2M", status: "active", highlight: "cyan" },
  { i: 6, pattern: "/healthz", action: "cache", ttl: "1s", vary: "—", hitRate: 99.8, matches: "412k", status: "active", highlight: "green" },
  { i: 7, pattern: "*.png · *.jpg · *.webp", action: "cache", ttl: "30d", vary: "—", hitRate: 96.4, matches: "84M", status: "active", highlight: "green" },
  { i: 8, pattern: "/blog/*", action: "cache", ttl: "5m + SWR 1h", vary: "—", hitRate: 92.1, matches: "1.4M", status: "active", highlight: "green" },
  { i: 9, pattern: "/feed.xml", action: "cache", ttl: "1h", vary: "—", hitRate: 98.2, matches: "184k", status: "active", highlight: "green" },
  { i: 10, pattern: "/og-image.png", action: "cache", ttl: "1d", vary: "query", hitRate: 88.6, matches: "412k", status: "active" },
  { i: 11, pattern: "/admin/*", action: "bypass", ttl: "—", vary: "—", hitRate: 0, matches: "8.4k", status: "active" },
  { i: 12, pattern: "/canary-*", action: "no-cache", ttl: "—", vary: "—", hitRate: 0, matches: "0", status: "shadow", highlight: "amber" },
];

function CacheRules() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Cache rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 rules · matched in order · first match wins</div>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Reorder</button>
          <button className="rounded border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">+ rule</button>
        </div>
      </div>
      <div className="grid grid-cols-[24px_1fr_120px_120px_140px_70px_60px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>#</span>
        <span>pattern</span>
        <span>action</span>
        <span>ttl</span>
        <span>vary</span>
        <span className="text-right">hit %</span>
        <span className="text-right">trend</span>
        <span className="text-right">matches</span>
        <span className="text-right">status</span>
      </div>
      {RULES.map((r) => <RuleRow key={r.i} r={r} />)}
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
    <div className={`grid grid-cols-[24px_1fr_120px_120px_140px_70px_60px_70px_70px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${r.status === "shadow" ? "opacity-80" : ""}`}>
      <span className="font-mono text-[10px] text-fg-dim">{r.i}</span>
      <span className="truncate font-mono text-[11px] text-fg">{r.pattern}</span>
      <span className={`font-mono text-[11px] ${actCls}`}>{r.action}</span>
      <span className="truncate font-mono text-[10px] text-fg-muted">{r.ttl}</span>
      <span className="truncate font-mono text-[10px] text-fg-dim">{r.vary}</span>
      <span className={`mono-num text-right text-[11px] ${r.hitRate > 90 ? "text-green" : r.hitRate > 0 ? "text-fg-muted" : "text-fg-dim"}`}>
        {r.hitRate > 0 ? `${r.hitRate}%` : "—"}
      </span>
      <span className="ml-auto h-2 w-12 overflow-hidden rounded bg-surface-2">
        <span
          className={`block h-full ${r.hitRate > 90 ? "bg-green" : r.hitRate > 0 ? "bg-fg-muted" : "bg-fg-dim"}`}
          style={{ width: `${r.hitRate || 4}%` }}
        />
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{r.matches}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dot}`} />
        {r.status}
      </span>
    </div>
  );
}

function RecentPurges() {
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
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Recent purges</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 of 47 in last 24h</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="grid grid-cols-[100px_1fr_140px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>pattern</span>
        <span>who</span>
        <span className="text-right">propagation</span>
        <span className="text-right">scope</span>
      </div>
      {purges.map((p, i) => (
        <div key={i} className="grid grid-cols-[100px_1fr_140px_80px_80px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
          <span className="text-fg-dim mono-num">{p.ts}</span>
          <span className="truncate text-fg">{p.pattern}</span>
          <span className="text-fg-muted">{p.who}</span>
          <span className="mono-num text-right text-fg-muted">{p.time}</span>
          <span className={`text-right text-[10px] uppercase tracking-wider ${p.scope === "global" ? "text-cyan" : "text-fg-dim"}`}>{p.scope}</span>
        </div>
      ))}
    </section>
  );
}

function PerformanceCharts() {
  // 24h hit rate hovering near 94
  const hits = [92.4, 92.8, 93.1, 93.4, 93.6, 93.8, 94.0, 94.1, 94.0, 94.2, 94.3, 94.4, 94.6, 94.8, 94.7, 94.5, 94.3, 94.2, 94.0, 94.1, 94.2, 94.3, 94.2, 94.2];
  const w = 600, h = 120;
  const path = hits.map((v, i) => `${(i / (hits.length - 1)) * w},${h - ((v - 90) / 10) * h * 0.92 - 4}`).join(" L");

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
    <section className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Cache hit rate · 24h</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">workspace-wide · all rules</div>
          </div>
          <span className="font-mono text-[11px] text-green">94.2% current · +0.8 vs prev</span>
        </div>
        <svg className="h-[120px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
          {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
          <path d={`M${path} L${w},${h} L0,${h} Z`} fill="rgba(52,211,153,0.08)" />
          <path d={`M${path}`} fill="none" stroke="var(--color-green)" strokeWidth="1.6" />
        </svg>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>00:00</span>
          <span>12:00</span>
          <span>now</span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-[11px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">peak</div>
            <div className="mono-num text-base font-semibold text-green">94.8%</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">trough</div>
            <div className="mono-num text-base font-semibold">92.4%</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">avg</div>
            <div className="mono-num text-base font-semibold">93.8%</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <h3 className="mb-2 text-[13px] font-medium">Top URLs by traffic</h3>
          <div className="flex flex-col gap-1.5 font-mono text-[10px]">
            {topUrls.map((u) => (
              <div key={u.url} className="grid grid-cols-[1fr_60px_44px] items-center gap-2">
                <span className="truncate text-fg">{u.url}</span>
                <span className="h-1.5 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${u.traffic}%` }} />
                </span>
                <span className="text-right text-green">{u.hit}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <h3 className="mb-2 text-[13px] font-medium">Top URLs by miss</h3>
          <div className="flex flex-col gap-1.5 font-mono text-[10px]">
            {topMisses.map((u) => (
              <div key={u.url} className="grid grid-cols-[1fr_70px_60px] items-center gap-2 border-t border-line pt-1.5 first:border-t-0 first:pt-0">
                <span className="truncate text-fg">{u.url}</span>
                <span className="text-right text-fg-muted">{u.misses}</span>
                <span className="text-right text-amber">{u.reason}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EdgeFunctions() {
  const fns = [
    { name: "ab-redirect", desc: "Routes 50% of /pricing to variant B", invokes: "412k", p99: "8ms", lang: "ts", color: "cyan" as const },
    { name: "geo-block", desc: "Blocks sanctioned regions before origin", invokes: "1.2M", p99: "4ms", lang: "ts" },
    { name: "image-resize", desc: "On-the-fly resize for /img/* with q & w params", invokes: "284k", p99: "32ms", lang: "rs" },
    { name: "auth-edge", desc: "Verify session token at edge before origin", invokes: "84M", p99: "6ms", lang: "ts", color: "cyan" as const },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Edge functions</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 functions running on the CDN edge</div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">+ function</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 lg:grid-cols-4">
        {fns.map((f) => (
          <div key={f.name} className="bg-surface px-5 py-4 hover:bg-surface-2">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${f.color === "cyan" ? "bg-cyan ring-3 ring-cyan/15" : "bg-green ring-3 ring-green/15"}`} />
              <span className="font-mono text-[12px] font-medium">{f.name}</span>
              <span className="ml-auto rounded border border-line-strong bg-surface-2 px-1 py-px font-mono text-[9px] uppercase text-fg-muted">{f.lang}</span>
            </div>
            <p className="mt-2 text-[11px] text-fg-muted">{f.desc}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-2 font-mono text-[10px]">
              <div>
                <div className="text-fg-dim">invokes · 24h</div>
                <div className="text-fg">{f.invokes}</div>
              </div>
              <div>
                <div className="text-fg-dim">p99</div>
                <div className="text-fg">{f.p99}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
