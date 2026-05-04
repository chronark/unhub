import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/logs")({
  component: LogsExplorer,
});

function LogsExplorer() {
  return (
    <div className="space-y-12">
      <Header />
      <Hero />
      <QuerySection />
      <ResultsSection />
      <DetailSection />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="text-cyan">Live tail</span>
        </div>
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Logs</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Every key verification, ratelimit decision, and audit event in real time.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Pause</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Export</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">Share view</button>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Throughput</div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">4,213</span>
          <span className="text-[14px] text-fg-muted">events/s</span>
        </div>
        <div className="mt-3 text-[13px] text-fg-muted">14M events processed today</div>
      </div>
      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Error rate</div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-green">0.02%</span>
        </div>
        <div className="mt-3 text-[13px] text-fg-muted">Healthy. 847 non-2xx in last hour.</div>
      </div>
      <div className="bg-surface px-8 py-8">
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">P99 latency</div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">87</span>
          <span className="text-[14px] text-fg-muted">ms</span>
        </div>
        <div className="mt-3 text-[13px] text-fg-muted">p50 8ms . p95 52ms</div>
      </div>
    </section>
  );
}

function QuerySection() {
  return (
    <section>
      <SectionHeader eyebrow="Query" title="Search and filter" />
      <div className="rounded-xl border border-line bg-surface px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[12px] text-fg-dim">{">"}</span>
          <code className="flex-1 font-mono text-[13px] leading-relaxed text-fg">
            <span className="text-cyan">api</span>
            <span className="text-fg-muted">:</span>
            <span className="text-green">production-api</span>
            {" AND "}
            <span className="text-cyan">result</span>
            <span className="text-fg-muted">!=</span>
            <span className="text-green">valid</span>
            {" AND "}
            <span className="text-cyan">latency</span>
            <span className="text-fg-muted">{">"}</span>
            <span className="text-green">100ms</span>
          </code>
          <span className="rounded-full border border-green/30 bg-green/[0.05] px-2.5 py-1 font-mono text-[11px] text-green">847 matches</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Saved searches</div>
          <div className="flex flex-wrap gap-2">
            {[
              { name: "5xx errors", color: "red" },
              { name: "ratelimited keys", color: "amber" },
              { name: "geo-impossible auth", color: "amber" },
              { name: "fireworks p99 spike", color: "muted" },
              { name: "cdg1 scrape", color: "red" },
            ].map((s) => (
              <a
                key={s.name}
                href="#"
                className={`rounded-full border px-3 py-1 font-mono text-[11px] hover:bg-surface-2 ${
                  s.color === "red"
                    ? "border-red/30 bg-red/[0.04] text-red"
                    : s.color === "amber"
                    ? "border-amber/30 bg-amber/[0.04] text-amber"
                    : "border-line-strong bg-surface text-fg-muted"
                }`}
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Time range</div>
          <div className="flex flex-wrap gap-2">
            {["15m", "1h", "24h", "7d", "30d", "Custom"].map((r, i) => (
              <button
                key={r}
                className={`rounded-md border px-3 py-1.5 font-mono text-[11px] ${
                  i === 1
                    ? "border-fg bg-fg text-canvas"
                    : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">Latency distribution</div>
          <div className="flex h-12 items-end gap-1">
            {[3, 8, 12, 18, 22, 18, 14, 10, 7, 4, 3, 2, 1, 1].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-fg-muted/60" style={{ height: `${h * 4}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
            <span>0ms</span>
            <span>200ms+</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function FacetGroup({ label, items }: { label: string; items: Array<[string, number, boolean]> }) {
  return (
    <div>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="space-y-1">
        {items.map(([n, c, on]) => (
          <label key={n} className="flex cursor-pointer items-center gap-2 py-1 text-[13px]">
            <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
            <span className="flex-1 truncate text-fg">{n}</span>
            <span className="mono-num text-[11px] text-fg-dim">{c.toLocaleString()}</span>
          </label>
        ))}
      </div>
    </div>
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

function ResultsSection() {
  return (
    <section>
      <SectionHeader
        eyebrow="Stream"
        title="Recent events"
        meta="847 matches . auto-tail every 1s"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="space-y-6">
          <FacetGroup
            label="Result"
            items={[
              ["valid", 41284, false],
              ["ratelimited", 412, true],
              ["expired", 87, true],
              ["disabled", 14, true],
              ["forbidden", 2, true],
            ]}
          />
          <FacetGroup
            label="API"
            items={[
              ["production-api", 38421, true],
              ["staging-api", 1284, false],
              ["sdk-issued", 612, false],
              ["billing-portal", 14, false],
            ]}
          />
          <FacetGroup
            label="Region"
            items={[
              ["iad1", 18234, true],
              ["lhr1", 9821, true],
              ["bom1", 6412, true],
              ["gru1", 1284, true],
            ]}
          />
          <FacetGroup
            label="Identity"
            items={[
              ["fireworks-ai", 21408, false],
              ["cal.com", 18244, false],
              ["midday", 8412, false],
              ["mintlify", 6128, false],
              ["dub", 3848, false],
            ]}
          />
        </aside>

        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="grid grid-cols-[140px_1fr_120px_100px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            <span>Timestamp</span>
            <span>Route . Key</span>
            <span>Identity</span>
            <span className="text-right">Result</span>
          </div>
          <div className="max-h-[640px] overflow-y-auto">
            {LOGS.map((l, i) => {
              const tone =
                l.lvl === "err"
                  ? "text-red"
                  : l.lvl === "warn"
                  ? "text-amber"
                  : "text-green";
              const dot =
                l.lvl === "err" ? "bg-red" : l.lvl === "warn" ? "bg-amber" : "bg-green";
              const rowCls = l.selected ? "bg-surface-2" : "hover:bg-surface-2";
              return (
                <div
                  key={i}
                  className={`grid grid-cols-[140px_1fr_120px_100px] items-center gap-4 border-t border-line/60 px-6 py-3 text-[13px] ${rowCls}`}
                >
                  <span className="mono-num text-[12px] text-fg-dim">{l.ts}</span>
                  <span className="flex items-center gap-3 truncate">
                    <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
                    <span className="truncate text-fg-muted">{l.route}</span>
                    <span className="truncate font-mono text-[12px] text-fg">{l.key}</span>
                  </span>
                  <span className="truncate text-[13px] text-fg-muted">{l.id}</span>
                  <span className={`mono-num text-right text-[12px] ${tone}`}>
                    {l.code} . {l.lat}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
            <span>
              Showing 16 of <span className="text-fg">847</span> matches
            </span>
            <span className="font-mono text-[11px] text-fg-dim">scroll to load more</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DetailSection() {
  return (
    <section>
      <SectionHeader eyebrow="Selected event" title="GET /v1/keys.verify" meta="10:42:17.991 . iad1" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Block label="Request">
            <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg">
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
          </Block>

          <Block label="Response">
            <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg">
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
          </Block>

          <Block label="Trace . 4ms total">
            <div className="overflow-hidden rounded-lg border border-line bg-surface p-4">
              <div className="space-y-3">
                {[
                  ["edge-accept", 0, 8, 0.4],
                  ["auth-decode", 8, 18, 0.7],
                  ["key-lookup (cache hit)", 26, 32, 1.1],
                  ["expiry-check", 58, 12, 0.5],
                  ["audit-emit", 70, 24, 1.3],
                ].map(([lbl, left, w, ms]) => (
                  <div
                    key={lbl as string}
                    className="grid grid-cols-[160px_1fr_60px] items-center gap-3 text-[12px]"
                  >
                    <span className="truncate text-fg-muted">{lbl as string}</span>
                    <span className="relative h-2 rounded-full bg-canvas">
                      <span
                        className="absolute inset-y-0 rounded-full bg-fg-muted"
                        style={{ left: `${left as number}%`, width: `${w as number}%` }}
                      />
                    </span>
                    <span className="mono-num text-right text-fg">{ms as number}ms</span>
                  </div>
                ))}
              </div>
            </div>
          </Block>
        </div>

        <div>
          <Block label="Context">
            <div className="rounded-lg border border-line bg-surface">
              <KV k="Status" v="expired" tone="amber" />
              <KV k="Key id" v="k_old_test_xx_42a" mono />
              <KV k="User agent" v="curl/8.7.1" />
              <KV k="IP" v="73.42.18.221" mono />
              <KV k="Geo" v="San Francisco, CA" />
              <KV k="TLS" v="TLSv1.3 . AES_128_GCM" mono />
              <KV k="Bot score" v="3 / 100 (low)" />
            </div>
          </Block>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, meta }: { eyebrow: string; title: string; meta?: string }) {
  return (
    <div className="mb-6 flex items-end justify-between">
      <div>
        <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{eyebrow}</div>
        <h2 className="text-[18px] font-medium leading-tight tracking-tight text-fg">{title}</h2>
      </div>
      {meta && <span className="font-mono text-[11px] text-fg-dim">{meta}</span>}
    </div>
  );
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function KV({
  k,
  v,
  mono,
  tone,
}: {
  k: string;
  v: string;
  mono?: boolean;
  tone?: "amber" | "green" | "red";
}) {
  const toneCls =
    tone === "amber"
      ? "text-amber"
      : tone === "green"
      ? "text-green"
      : tone === "red"
      ? "text-red"
      : "text-fg";
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-line/60 px-4 py-3 text-[13px] last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      <span className={`${mono ? "font-mono text-[12px]" : ""} ${toneCls}`}>{v}</span>
    </div>
  );
}
