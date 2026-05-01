import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/logs")({
  component: LogsExplorer,
});

function LogsExplorer() {
  return (
    <>
      <Header />
      <QueryBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_360px]">
        <Filters />
        <Results />
        <DetailPane />
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Logs</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span>tailing · 4,213 events/s · 14M today · 0.02% errors</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⏸ Pause</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Export</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">↗ Share view</button>
      </div>
    </section>
  );
}

function QueryBar() {
  return (
    <div className="mb-4 rounded-xl border border-line bg-surface px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="font-mono text-[11px] text-fg-dim">⚡</span>
        <code className="flex-1 font-mono text-[12px] text-fg">
          <span className="text-cyan">api</span><span className="text-fg-muted">:</span><span className="text-green">production-api</span>
          {" "}AND{" "}
          <span className="text-cyan">result</span><span className="text-fg-muted">!=</span><span className="text-green">valid</span>
          {" "}AND{" "}
          <span className="text-cyan">latency</span><span className="text-fg-muted">{">"}</span><span className="text-green">100ms</span>
          {" | "}
          <span className="text-fg-muted">stats count by</span> <span className="text-cyan">identity</span>
        </code>
        <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">847 matches</span>
        <button className="rounded-md border border-line-strong bg-surface-2 px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⌘S Save</button>
      </div>
      <div className="mt-2 flex items-center gap-2 border-t border-line pt-2 text-[10px] text-fg-muted">
        <span className="font-mono uppercase tracking-wider">saved</span>
        {[
          { name: "5xx errors", color: "red" },
          { name: "ratelimited keys", color: "amber" },
          { name: "geo-impossible auth", color: "amber" },
          { name: "fireworks p99 spike", color: "muted" },
          { name: "cdg1 scrape", color: "red" },
        ].map((s) => (
          <a key={s.name} href="#" className={`rounded-full border px-2 py-px font-mono text-[10px] hover:bg-surface-2 ${s.color === "red" ? "border-red/30 bg-red/[0.04] text-red" : s.color === "amber" ? "border-amber/30 bg-amber/[0.04] text-amber" : "border-line-strong bg-surface text-fg-muted"}`}>
            {s.name}
          </a>
        ))}
        <span className="ml-auto font-mono text-fg-dim">last 1h · 4,213 events/s</span>
      </div>
    </div>
  );
}

function Filters() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">Filters</h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear all</button>
      </div>

      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1">
          {["15m", "1h", "24h", "7d", "30d", "Custom"].map((r, i) => (
            <button key={r} className={`rounded border px-2 py-1 font-mono text-[10px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"}`}>{r}</button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Result">
        {[
          ["valid", 41284, false],
          ["ratelimited", 412, true],
          ["expired", 87, true],
          ["disabled", 14, true],
          ["forbidden", 2, true],
          ["not found", 0, false],
        ].map(([n, c, on]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="API">
        {[
          ["production-api", 38421, true],
          ["staging-api", 1284, false],
          ["sdk-issued", 612, false],
          ["billing-portal", 14, false],
        ].map(([n, c, on]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="Region">
        {[["iad1", 18234, true], ["lhr1", 9821, true], ["bom1", 6412, true], ["gru1", 1284, true]].map(([n, c, on]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} />
        ))}
      </FacetGroup>

      <FacetGroup label="Identity">
        {[
          ["fireworks-ai", 21408, false],
          ["cal.com", 18244, false],
          ["midday", 8412, false],
          ["mintlify", 6128, false],
          ["dub", 3848, false],
        ].map(([n, c, on]) => (
          <FacetItem key={n as string} label={n as string} count={c as number} on={on as boolean} />
        ))}
        <a href="#" className="mt-1 block text-[10px] text-fg-muted hover:text-fg">+ 14 more</a>
      </FacetGroup>

      <FacetGroup label="Latency">
        <div className="font-mono text-[10px] text-fg-muted">p50 8ms · p95 52ms · p99 87ms</div>
        <div className="mt-2 flex h-2 items-end gap-px">
          {[3, 8, 12, 18, 22, 18, 14, 10, 7, 4, 3, 2, 1, 1].map((h, i) => (
            <span key={i} className="flex-1 bg-fg-muted" style={{ height: `${h * 4}%` }} />
          ))}
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim"><span>0</span><span>200ms+</span></div>
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-3 first:border-t-0 first:pt-0">
      <div className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function FacetItem({ label, count, on }: { label: string; count: number; on: boolean }) {
  return (
    <label className="flex items-center gap-2 py-0.5 text-[11px] cursor-pointer">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className="flex-1 truncate text-fg">{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

const LOGS = [
  { ts: "10:42:18.421", lvl: "warn", api: "production-api", route: "POST /v1/keys.verify", key: "k_2pLwSm…", id: "—", region: "iad1", lat: "112ms", res: "ratelimited", code: 429 },
  { ts: "10:42:18.388", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "8ms", res: "valid", code: 200 },
  { ts: "10:42:18.341", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_8nR2Tq…", id: "cal.com", region: "lhr1", lat: "11ms", res: "valid", code: 200 },
  { ts: "10:42:18.221", lvl: "err", api: "production-api", route: "POST /v1/keys.verify", key: "k_1aBcDe…", id: "—", region: "sa-east-1", lat: "312ms", res: "5xx", code: 503 },
  { ts: "10:42:18.118", lvl: "warn", api: "production-api", route: "POST /v1/keys.verify", key: "k_2pLwSm…", id: "—", region: "iad1", lat: "9ms", res: "ratelimited", code: 429 },
  { ts: "10:42:18.014", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "9ms", res: "valid", code: 200 },
  { ts: "10:42:17.991", lvl: "warn", api: "production-api", route: "GET /v1/keys.verify", key: "k_old_test…", id: "—", region: "iad1", lat: "4ms", res: "expired", code: 401, selected: true },
  { ts: "10:42:17.872", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_4mKfJa…", id: "midday", region: "iad1", lat: "7ms", res: "valid", code: 200 },
  { ts: "10:42:17.812", lvl: "ok", api: "production-api", route: "POST /v1/ratelimit/limit", key: "k_6kGhFs…", id: "midday", region: "lhr1", lat: "14ms", res: "valid", code: 200 },
  { ts: "10:42:17.711", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_5xVnPl…", id: "dub", region: "lhr1", lat: "11ms", res: "valid", code: 200 },
  { ts: "10:42:17.612", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_7zJmRb…", id: "papermark", region: "lhr1", lat: "9ms", res: "valid", code: 200 },
  { ts: "10:42:17.521", lvl: "warn", api: "production-api", route: "POST /v1/keys.verify", key: "k_2pLwSm…", id: "—", region: "iad1", lat: "11ms", res: "ratelimited", code: 429 },
  { ts: "10:42:17.421", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "8ms", res: "valid", code: 200 },
  { ts: "10:42:17.318", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_9wQrKn…", id: "mintlify", region: "iad1", lat: "12ms", res: "valid", code: 200 },
  { ts: "10:42:17.211", lvl: "warn", api: "production-api", route: "POST /v1/keys.verify", key: "k_2pLwSm…", id: "—", region: "iad1", lat: "10ms", res: "ratelimited", code: 429 },
  { ts: "10:42:17.118", lvl: "ok", api: "production-api", route: "POST /v1/keys.verify", key: "k_3xQv9Lp…", id: "fireworks-ai", region: "iad1", lat: "8ms", res: "valid", code: 200 },
];

function Results() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[160px_60px_1fr_140px_80px_80px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>lvl</span>
        <span>route · key</span>
        <span>identity</span>
        <span className="text-right">latency</span>
        <span className="text-right">result</span>
      </div>
      <div className="max-h-[680px] overflow-y-auto">
        {LOGS.map((l, i) => {
          const lvlCls = l.lvl === "err" ? "text-red" : l.lvl === "warn" ? "text-amber" : "text-fg-muted";
          const lvlDot = l.lvl === "err" ? "bg-red" : l.lvl === "warn" ? "bg-amber" : "bg-fg-muted";
          const rowCls = l.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
          return (
            <div key={i} className={`grid grid-cols-[160px_60px_1fr_140px_80px_80px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] ${rowCls}`}>
              <span className="text-fg-dim mono-num">{l.ts}</span>
              <span className={`inline-flex items-center gap-1 text-[10px] ${lvlCls}`}>
                <span className={`size-1 rounded-full ${lvlDot}`} />
                {l.lvl}
              </span>
              <span className="truncate">
                <span className="text-fg-muted">{l.route}</span>
                <span className="ml-2 text-fg">{l.key}</span>
              </span>
              <span className="truncate text-fg-muted">{l.id}</span>
              <span className="text-right text-fg-muted">{l.lat}</span>
              <span className={`text-right ${lvlCls}`}>{l.code} · {l.res}</span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>showing 16 / <strong className="text-fg">847</strong> matches · auto-tail every 1s</span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-amber" />
          <span className="text-fg">expired</span>
          <span className="text-fg-dim">· 10:42:17.991</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>
      <div className="px-4 py-4">
        <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">request</div>
        <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[11px] leading-relaxed text-fg">
{`POST /v1/keys.verify HTTP/2
host: api.unkey.com
x-trace-id: 1-abc-def
content-type: application/json
authorization: Bearer unkey_old_test_xx_42a

{
  "key": "unkey_xxxx_42a",
  "api_id": "api_4xKf2"
}`}
        </pre>

        <div className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">response</div>
        <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[11px] leading-relaxed text-fg">
{`HTTP/2 401
content-type: application/json
x-unkey-region: iad1
x-unkey-version: v2.0.132

{
  "error": "expired",
  "expired_at": "2026-04-12T19:21:41Z",
  "key_id": "k_old_test_xx_42a"
}`}
        </pre>

        <div className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">trace · 4ms total</div>
        <div className="overflow-hidden rounded border border-line bg-surface-2 p-2 font-mono text-[10px]">
          {[
            ["edge-accept", 0, 8, 0.4],
            ["auth-decode", 8, 18, 0.7],
            ["key-lookup (cache hit)", 26, 32, 1.1],
            ["expiry-check", 58, 12, 0.5],
            ["audit-emit", 70, 24, 1.3],
          ].map(([lbl, left, w, ms]) => (
            <div key={lbl as string} className="grid grid-cols-[120px_1fr_50px] items-center gap-2 py-0.5">
              <span className="truncate text-fg-muted">{lbl as string}</span>
              <span className="relative h-2.5 rounded bg-canvas">
                <span className="absolute inset-y-0 rounded bg-fg-muted" style={{ left: `${left as number}%`, width: `${w as number}%` }} />
              </span>
              <span className="text-right text-fg">{ms as number}ms</span>
            </div>
          ))}
        </div>

        <div className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">context</div>
        <div className="space-y-1.5 text-[11px]">
          <KV k="key id" v="k_old_test_xx_42a" mono />
          <KV k="user agent" v="curl/8.7.1" />
          <KV k="ip" v="73.42.18.221" mono />
          <KV k="geo" v="🇺🇸 San Francisco, CA" />
          <KV k="tls" v="TLSv1.3 · cipher AES_128_GCM" mono />
          <KV k="bot score" v="3 / 100 (low)" />
        </div>
      </div>
    </aside>
  );
}

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}
