import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/kv")({
  component: KvDashboard,
});

function KvDashboard() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <NamespaceGrid />
      <Footnote />
    </>
  );
}

function Header() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-6">
      <div>
        <h1 className="text-3xl font-semibold leading-[1.1] tracking-tighter">KV</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-fg">4 namespaces</strong> · <strong className="text-fg">12.4M</strong> keys ·{" "}
          <strong className="text-fg">84k ops/s</strong> peak · replicated across <strong className="text-fg">3 regions</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Defaults</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Create namespace</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Namespaces", v: "4", delta: "across 3 regions", spark: "M0,18 L20,18 L40,18 L60,16 L80,16" },
    { lbl: "Keys total", v: "12.4", unit: "M", delta: "↑ 218k today", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Ops/sec · peak", v: "84k", delta: "↑ 14% vs prev wk", up: true, spark: "M0,20 L20,17 L40,14 L60,9 L80,4" },
    { lbl: "p99 read", v: "1.4", unit: "ms", delta: "iad1 · regional", up: true, spark: "M0,12 L20,11 L40,12 L60,11 L80,10" },
    { lbl: "Storage", v: "842", unit: "MB", delta: "of 5 GB plan · 16%", spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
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
        {[["All", "4", true], ["production", "3"], ["staging", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[360px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search namespace · key prefix · region
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Region</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Eviction</a>
      <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-fg-dim">workspace · chronark</span>
    </div>
  );
}

const NS = [
  {
    id: "kv_4xKf2pNm",
    name: "session-cache",
    plan: "production",
    regions: ["iad1", "lhr1", "bom1"],
    keys: "8.2M",
    keysRaw: 8_200_000,
    ops: "62k",
    opsLbl: "ops/s · peak",
    spark: "M0,20 L8,18 L16,15 L24,17 L32,12 L40,14 L48,10 L56,8 L64,9 L72,5 L80,3",
    ttl: "24 h",
    eviction: "lru · 2 GB cap",
    breakdown: { GET: 78, SET: 18, DEL: 4 },
    storage: "612 MB",
    expanded: true,
    live: true,
  },
  {
    id: "kv_8nR2TqWf",
    name: "feature-flags",
    plan: "production",
    regions: ["iad1", "lhr1", "bom1"],
    keys: "412",
    keysRaw: 412,
    ops: "8.4k",
    opsLbl: "ops/s · peak",
    spark: "M0,18 L8,17 L16,16 L24,17 L32,15 L40,16 L48,14 L56,13 L64,12 L72,11 L80,10",
    ttl: "—",
    eviction: "manual · pinned",
    breakdown: { GET: 96, SET: 4, DEL: 0 },
    storage: "84 KB",
    live: true,
  },
  {
    id: "kv_3pLm7zJa",
    name: "idempotency",
    plan: "production",
    regions: ["iad1", "lhr1"],
    keys: "3.8M",
    keysRaw: 3_800_000,
    ops: "12k",
    opsLbl: "ops/s · peak",
    spark: "M0,22 L8,20 L16,21 L24,18 L32,16 L40,14 L48,16 L56,12 L64,11 L72,10 L80,8",
    ttl: "1 h",
    eviction: "ttl",
    breakdown: { GET: 12, SET: 86, DEL: 2 },
    storage: "188 MB",
    live: true,
  },
  {
    id: "kv_9wQv2pLm",
    name: "ratelimit-state",
    plan: "staging",
    regions: ["iad1"],
    keys: "184k",
    keysRaw: 184_000,
    ops: "1.8k",
    opsLbl: "ops/s · peak",
    spark: "M0,18 L8,17 L16,18 L24,17 L32,16 L40,17 L48,16 L56,15 L64,14 L72,13 L80,14",
    ttl: "60 s",
    eviction: "ttl + lru",
    breakdown: { GET: 48, SET: 50, DEL: 2 },
    storage: "42 MB",
    live: false,
  },
];

function NamespaceGrid() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Namespaces</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 namespaces · click any to browse keys</div>
        </div>
        <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[2px]">
          {["Cards", "Table"].map((r, i) => (
            <a key={r} href="#" className={`rounded px-2 py-0.5 font-mono text-[10px] ${i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted"}`}>{r}</a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
        {NS.filter((n) => !n.expanded).map((n) => <NamespaceCard key={n.id} n={n} />)}
      </div>
      {NS.filter((n) => n.expanded).map((n) => <ExpandedNamespace key={n.id} n={n} />)}
    </div>
  );
}

function NamespaceCard({ n }: { n: typeof NS[number] }) {
  return (
    <div className="group flex flex-col gap-3 bg-surface px-5 py-4 hover:bg-surface-2">
      <div className="flex items-center gap-2">
        {n.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
        <span className="text-[13px] font-medium">{n.name}</span>
        <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{n.plan}</span>
        <span className="ml-auto flex gap-1">
          {n.regions.map((r) => (
            <span key={r} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{r}</span>
          ))}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 font-mono text-[11px] text-fg-muted">
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">keys</div>
          <div className="mono-num text-sm font-semibold text-fg">{n.keys}</div>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">{n.opsLbl}</div>
          <div className="mono-num text-sm font-semibold text-fg">{n.ops}</div>
          <svg className="mt-0.5 h-4 w-full" viewBox="0 0 80 24" preserveAspectRatio="none">
            <path d={n.spark} fill="none" stroke="var(--color-fg-dim)" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-wider text-fg-dim">storage</div>
          <div className="mono-num text-sm font-semibold text-fg">{n.storage}</div>
        </div>
      </div>

      <OpsBar b={n.breakdown} />

      <div className="flex items-center justify-between border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <span>ttl <span className="text-fg">{n.ttl}</span> · <span className="text-fg">{n.eviction}</span></span>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-[10px] uppercase tracking-wider hover:bg-surface-2">browse →</button>
      </div>
    </div>
  );
}

function OpsBar({ b }: { b: { GET: number; SET: number; DEL: number } }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>recent ops</span>
        <span>
          <span className="mr-2"><span className="text-fg">GET</span> {b.GET}%</span>
          <span className="mr-2"><span className="text-fg">SET</span> {b.SET}%</span>
          <span><span className="text-fg">DEL</span> {b.DEL}%</span>
        </span>
      </div>
      <div className="flex h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="block bg-fg" style={{ width: `${b.GET}%` }} />
        <span className="block bg-fg-muted" style={{ width: `${b.SET}%` }} />
        {b.DEL > 0 && <span className="block bg-fg-dim" style={{ width: `${b.DEL}%` }} />}
      </div>
    </div>
  );
}

function ExpandedNamespace({ n }: { n: typeof NS[number] }) {
  return (
    <div className="border-t border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          {n.live && <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />}
          <span className="text-[13px] font-medium">{n.name}</span>
          <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{n.plan}</span>
          <span className="font-mono text-[10px] text-fg-dim">expanded · live tail</span>
          <span className="ml-3 flex gap-1">
            {n.regions.map((r) => (
              <span key={r} className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[10px] text-fg-muted">{r}</span>
            ))}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-fg-muted">{n.keys} keys · ttl {n.ttl} · {n.eviction}</span>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">collapse</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-[1fr_280px]">
        <KeysBrowser />
        <NamespaceSide n={n} />
      </div>
    </div>
  );
}

const KEYS = [
  { ts: "now", key: "sess:fireworks-ai:k_3xQv9Lp", value: '{"user_id":"u_4mKfJa","scopes":["api.read","api.write"],"exp":1762304012,"region":"iad1"}', ttl: "23h 58m", region: "iad1" },
  { ts: "1s", key: "sess:cal.com:k_8nR2Tq", value: '{"user_id":"u_2pLwSm","scopes":["api.read"],"exp":1762304011}', ttl: "23h 58m", region: "lhr1" },
  { ts: "1s", key: "sess:midday:k_4mKfJa", value: '{"user_id":"u_5xVnPl","scopes":["api.read","webhooks.write"],"exp":1762304010}', ttl: "12h 04m", region: "iad1" },
  { ts: "2s", key: "sess:fireworks-ai:k_3xQv9Lp", value: "<cached>", ttl: "23h 58m", region: "iad1", hit: true },
  { ts: "2s", key: "sess:dub:k_5xVnPl", value: '{"user_id":"u_8tBxKn","scopes":["api.read"],"exp":1762304009,"plan":"team"}', ttl: "1h 12m", region: "lhr1" },
  { ts: "3s", key: "sess:papermark:k_7zJmRb", value: '{"user_id":"u_6qZf3t","scopes":["api.read"],"exp":1762304008}', ttl: "11h 48m", region: "lhr1" },
  { ts: "3s", key: "sess:mintlify:k_9wQrKn", value: '{"user_id":"u_9pLrKn","scopes":["api.read","api.write","docs.publish"],"exp":1762304007}', ttl: "23h 56m", region: "iad1" },
  { ts: "4s", key: "sess:formbricks:k_1aBcDe", value: '{"user_id":"u_1jHsKn","scopes":["api.read"],"exp":1762304006}', ttl: "47m", region: "bom1" },
  { ts: "4s", key: "sess:midday:k_6kGhFs", value: '{"user_id":"u_5wVnPl","scopes":["api.read","webhooks.write"],"exp":1762304005}', ttl: "8h 22m", region: "lhr1" },
  { ts: "5s", key: "sess:fireworks-ai:k_3xQv9Lp", value: "<cached>", ttl: "23h 58m", region: "iad1", hit: true },
  { ts: "5s", key: "sess:cal.com:k_2pLwSm", value: '{"user_id":"u_3kFqKn","scopes":["api.read"],"exp":1762304004,"plan":"growth"}', ttl: "23h 55m", region: "iad1" },
  { ts: "6s", key: "sess:dub:k_8tBxKn", value: "<expired>", ttl: "—", region: "lhr1", expired: true },
];

function KeysBrowser() {
  return (
    <div className="bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Recent keys</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · 12 of 8.2M</span>
        <div className="ml-auto flex max-w-[260px] items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <span className="truncate">prefix · sess:</span>
        </div>
      </div>
      <div className="grid grid-cols-[40px_220px_1fr_80px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>ago</span>
        <span>key</span>
        <span>value</span>
        <span className="text-right">ttl</span>
        <span className="text-right">region</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {KEYS.map((r, i) => {
          const ttlTone = r.expired ? "text-fg-dim" : r.ttl.includes("m") && !r.ttl.includes("h") ? "text-amber" : "text-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[40px_220px_1fr_80px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
              <span className="text-fg-dim">{r.ts}</span>
              <span className="flex items-center gap-1.5 truncate">
                <span className={`size-1 shrink-0 rounded-full ${r.expired ? "bg-fg-dim" : r.hit ? "bg-green" : "bg-fg-muted"}`} />
                <span className={`truncate ${r.expired ? "text-fg-dim line-through" : "text-fg"}`}>{r.key}</span>
              </span>
              <span className={`truncate text-[10px] ${r.hit ? "text-fg-dim" : r.expired ? "text-fg-dim italic" : "text-fg-muted"}`}>{r.value}</span>
              <span className={`mono-num text-right ${ttlTone}`}>{r.ttl}</span>
              <span className="text-right text-fg-dim">{r.region}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">12</strong> of 8,200,000 keys · tailing</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-0.5 font-mono text-[10px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function NamespaceSide({ n }: { n: typeof NS[number] }) {
  return (
    <aside className="flex flex-col gap-px bg-line">
      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Configuration</h4>
        <div className="flex flex-col gap-2 text-[11px]">
          <Setting k="ID" v={n.id} mono />
          <Setting k="Default TTL" v={n.ttl} />
          <Setting k="Eviction" v={n.eviction} />
          <Setting k="Max value size" v="256 KB" />
          <Setting k="Replication" v="multi-region · async" />
          <Setting k="Consistency" v="eventual · ~50 ms" />
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Region distribution</h4>
        <div className="flex flex-col gap-2">
          {[
            { r: "iad1", share: 64, ops: "39.7k" },
            { r: "lhr1", share: 28, ops: "17.4k" },
            { r: "bom1", share: 8, ops: "4.9k" },
          ].map((x) => (
            <div key={x.r} className="grid grid-cols-[60px_1fr_50px] items-center gap-2 font-mono text-[11px]">
              <span className="text-fg">{x.r}</span>
              <span className="h-1.5 overflow-hidden rounded bg-surface-2"><span className="block h-full bg-fg-muted" style={{ width: `${x.share}%` }} /></span>
              <span className="mono-num text-right text-fg-muted">{x.ops}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Used by</h4>
        <div className="flex flex-col gap-1.5">
          {[
            { name: "production-api", env: "production" },
            { name: "sdk-issued", env: "production" },
          ].map((a) => (
            <Link key={a.name} to="/app/api" className="flex items-center gap-2 rounded-md border border-line bg-surface-2 px-2.5 py-2 hover:bg-line">
              <span className="size-1.5 rounded-full bg-green" />
              <div className="min-w-0 flex-1">
                <div className="text-[12px] font-medium">{a.name}</div>
                <div className="font-mono text-[10px] text-fg-dim">{a.env}</div>
              </div>
              <span className="text-fg-dim">→</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-surface px-5 py-4">
        <h4 className="mb-3 text-[12px] font-semibold">Quick actions</h4>
        <div className="flex flex-col gap-1.5 text-[11px]">
          <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>Bulk import</span>
            <span className="font-mono text-[10px] text-fg-dim">CSV · JSON</span>
          </a>
          <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>Snapshot</span>
            <span className="font-mono text-[10px] text-fg-dim">last 4h ago</span>
          </a>
          <a href="#" className="flex items-center justify-between rounded border border-line-strong bg-surface-2 px-2.5 py-1.5 hover:bg-line">
            <span>Flush prefix</span>
            <span className="font-mono text-[10px] text-amber">caution</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

function Setting({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-fg-muted">{k}</span>
      <span className={`text-fg ${mono ? "font-mono text-[10px]" : "font-mono"}`}>{v}</span>
    </div>
  );
}

function Footnote() {
  return (
    <section className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-[13px] font-medium">Ops/sec breakdown</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">All namespaces · last hour</div>
          </div>
          <a href="#" className="text-xs text-fg-muted hover:text-fg">Details →</a>
        </div>
        <svg className="h-[140px] w-full" viewBox="0 0 600 140" preserveAspectRatio="none">
          {[20, 60, 100].map((y) => <line key={y} x1="40" y1={y} x2="600" y2={y} stroke="var(--color-line)" />)}
          {[[24, "100k"], [64, "50k"], [104, "0"]].map(([y, l]) => (
            <text key={String(y)} x="32" y={y as number} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">{l}</text>
          ))}
          <path d="M40,120 L80,118 L120,114 L160,108 L200,102 L240,94 L280,88 L320,72 L360,60 L400,52 L440,40 L480,32 L520,24 L560,18 L600,14 L600,120 L40,120 Z" fill="rgba(250,250,250,0.06)" />
          <path d="M40,120 L80,118 L120,114 L160,108 L200,102 L240,94 L280,88 L320,72 L360,60 L400,52 L440,40 L480,32 L520,24 L560,18 L600,14" fill="none" stroke="var(--color-fg)" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <div className="mt-3 grid grid-cols-4 gap-3 border-t border-line pt-3 text-[11px]">
          <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">total · 1h</div><div className="mono-num text-base font-semibold">182M</div></div>
          <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">peak</div><div className="mono-num text-base font-semibold">84k/s</div></div>
          <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">hit rate</div><div className="mono-num text-base font-semibold text-green">94.2%</div></div>
          <div><div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">errors</div><div className="mono-num text-base font-semibold">0.001%</div></div>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="mb-3">
          <h3 className="text-[13px] font-medium">Hot keys · last hour</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Across all namespaces</div>
        </div>
        <div className="flex flex-col gap-1.5 font-mono text-[11px]">
          {[
            { k: "sess:fireworks-ai:k_3xQv9Lp", n: "session-cache", ops: "412k" },
            { k: "flag:billing.v2", n: "feature-flags", ops: "284k" },
            { k: "sess:cal.com:k_8nR2Tq", n: "session-cache", ops: "184k" },
            { k: "rl:fireworks-ai:60s", n: "ratelimit-state", ops: "142k" },
            { k: "idem:8a2b…fde2", n: "idempotency", ops: "98k" },
          ].map((r, i) => (
            <div key={i} className="flex items-center gap-3 border-t border-line pt-1.5 first:border-t-0 first:pt-0">
              <span className="truncate text-fg">{r.k}</span>
              <span className="ml-auto shrink-0 text-fg-dim">{r.n}</span>
              <span className="mono-num shrink-0 text-fg">{r.ops}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
