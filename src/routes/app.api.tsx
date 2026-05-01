import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/api")({
  component: ApiDetail,
});

function ApiDetail() {
  return (
    <>
      <Header />
      <Stats />
      <FilterBar />
      <KeysTable />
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
          <span>APIs</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">production-api</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">production-api</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">live</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">api_4xKf2pNm9bQrSw</span>
        </div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">
          prefix <code className="text-fg">unkey_live_</code> · byte length 24 · created Mar 12, 2026 by chronark
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Settings</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Create key</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Active keys", v: "2,847", delta: "+12 today", up: true, spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Verifications", v: "12.4 M", delta: "↑ 8% vs prev 24h", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Ratelimit hits", v: "28.4k", delta: "0.23% of total", color: "amber" as const, spark: "M0,16 L20,15 L40,14 L60,12 L80,10" },
    { lbl: "Errors", v: "1,247", delta: "0.01% rate", spark: "M0,18 L20,17 L40,18 L60,17 L80,18" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>{x.v}</div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["Active", "2,847", true], ["Expired", "412"], ["Revoked", "128"], ["All", "3,387"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by id, identity, metadata · regex supported
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Identity</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Last used</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Bulk</a>
    </div>
  );
}

const KEYS = [
  { id: "k_3xQv9LpZ8nFx72mV", identity: "fireworks-ai", customer: "Fireworks", meta: "machine_id=node-32 · region=us-east-1", lastUsed: "now", req: "412k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_8nR2TqWfPa9dKp3", identity: "cal.com", customer: "Cal.com", meta: "tenant=enterprise · plan=growth", lastUsed: "now", req: "284k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_4mKfJa6Bv2Lh8Yn", identity: "midday", customer: "Midday", meta: "tenant=startup · plan=starter", lastUsed: "1m", req: "84k", rl: "1k/m", expiry: "in 8 days", status: "active" as const, warn: true },
  { id: "k_2pLwSm9aQ4nMxBr", identity: "—", customer: "—", meta: "internal · machine=migrator-01", lastUsed: "26m", req: "12.4k", rl: "100/m", expiry: "—", status: "ratelimited" as const },
  { id: "k_7zJmRb1xYqWp4Ns", identity: "papermark", customer: "Papermark", meta: "—", lastUsed: "1h", req: "8.2k", rl: "2k/m", expiry: "—", status: "active" as const, leaked: true },
  { id: "k_5xVnPlKj4tBhWf2", identity: "dub", customer: "Dub", meta: "tenant=enterprise · plan=team", lastUsed: "1h", req: "12k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_9wQrKn3vMa8Tx6L", identity: "mintlify", customer: "Mintlify", meta: "—", lastUsed: "2h", req: "21k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_6kGhFs2rPx5Db1Q", identity: "midday", customer: "Midday", meta: "tenant=enterprise", lastUsed: "3h", req: "47k", rl: "5k/m", expiry: "—", status: "active" as const },
  { id: "k_1aBcDeFgHi2Jk3L", identity: "fireworks-ai", customer: "Fireworks", meta: "machine_id=node-12", lastUsed: "yesterday", req: "0", rl: "5k/m", expiry: "in 3 days", status: "active" as const, warn: true },
  { id: "k_old_test_xx_42a", identity: "—", customer: "—", meta: "test/staging", lastUsed: "2 weeks ago", req: "0", rl: "100/m", expiry: "—", status: "stale" as const },
  { id: "k_4mfJa6BvqRBeAsN", identity: "formbricks", customer: "Formbricks", meta: "—", lastUsed: "3d", req: "312", rl: "1k/m", expiry: "—", status: "active" as const },
  { id: "k_revoked_old_3xz", identity: "—", customer: "—", meta: "—", lastUsed: "30d", req: "—", rl: "—", expiry: "revoked", status: "revoked" as const },
];

function KeysTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[40px_220px_140px_1fr_100px_70px_70px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><input type="checkbox" className="size-3.5 rounded border-line-strong" /></span>
        <span>key id</span>
        <span>identity</span>
        <span>metadata</span>
        <span>last used</span>
        <span className="text-right">req/24h</span>
        <span className="text-right">ratelimit</span>
        <span className="text-right">expiry</span>
        <span className="text-right">status</span>
      </div>
      {KEYS.map((k) => <KeyRow key={k.id} k={k} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">12</strong> of 2,847 keys</span>
        <div className="flex gap-1">
          {["←", "1", "2", "3", "…", "238", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function KeyRow({ k }: { k: typeof KEYS[number] }) {
  const statusCls =
    k.status === "active" ? "text-fg-muted" :
    k.status === "ratelimited" ? "text-amber" :
    k.status === "revoked" ? "text-fg-dim line-through" :
    k.status === "stale" ? "text-fg-dim" : "text-fg-muted";
  const dotCls =
    k.status === "active" ? "bg-fg-muted" :
    k.status === "ratelimited" ? "bg-amber" :
    k.status === "revoked" ? "bg-fg-dim" :
    "bg-fg-dim";
  return (
    <Link to="/app/key" className="grid grid-cols-[40px_220px_140px_1fr_100px_70px_70px_80px_80px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2">
      <input type="checkbox" className="size-3.5 rounded border-line-strong" onClick={(e) => e.stopPropagation()} />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="truncate font-mono text-[11px] text-fg">{k.id}</span>
          {k.leaked && <span className="rounded border border-red/30 bg-red/[0.05] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">leaked</span>}
        </div>
      </div>
      <span className="truncate text-fg-muted">{k.identity}</span>
      <span className="truncate font-mono text-[10px] text-fg-dim">{k.meta}</span>
      <span className="font-mono text-[10px] text-fg-muted mono-num">{k.lastUsed}</span>
      <span className="mono-num text-right text-[11px] text-fg">{k.req}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{k.rl}</span>
      <span className={`mono-num text-right text-[11px] ${k.warn ? "text-amber" : "text-fg-muted"}`}>{k.expiry}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {k.status}
      </span>
    </Link>
  );
}
