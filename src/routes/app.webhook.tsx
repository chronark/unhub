import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/webhook")({
  component: WebhookDetail,
});

function WebhookDetail() {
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
      <div className="min-w-0">
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/webhooks">Webhooks</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">production-billing-sync</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">production-billing-sync</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">live</span>
          <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg-muted">wh_3xQv9LpZ8nFx72mV</span>
        </div>
        <div className="mt-2 flex max-w-[640px] items-center gap-2 rounded-md border border-line bg-surface-2 px-3 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">URL</span>
          <code className="flex-1 truncate font-mono text-[11px] text-fg">https://api.fireworks.ai/unkey/webhooks</code>
          <button className="text-fg-muted hover:text-fg" title="Copy URL">📋</button>
          <button className="text-fg-muted hover:text-fg" title="Open">↗</button>
        </div>
        <div className="mt-1.5 flex max-w-[640px] items-center gap-2 rounded-md border border-line bg-surface-2 px-3 py-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Secret</span>
          <code className="flex-1 truncate font-mono text-[11px] text-fg">whsec_3xQv9L•••••••••••••••••••••••••</code>
          <button className="text-fg-muted hover:text-fg" title="Reveal">👁</button>
          <button className="text-fg-muted hover:text-fg" title="Copy">📋</button>
          <span className="text-fg-dim">·</span>
          <button className="font-mono text-[10px] uppercase tracking-wider text-amber hover:text-fg">Rotate</button>
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-2">
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ Settings</button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">⏸ Pause</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[13px] font-medium text-red hover:bg-red/15">Delete</button>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="text-fg-muted">Status</span>
          <button className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.05] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-green">
            <span className="size-1 rounded-full bg-green" />
            active
          </button>
          <span className="text-fg-dim">/ paused</span>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Deliveries · 24h", v: "48,128", delta: "↑ 6% vs prev", up: true, spark: "M0,18 L20,16 L40,14 L60,10 L80,8" },
    { lbl: "Success rate", v: "99.94", unit: "%", delta: "29 failed of 48k", up: true, spark: "M0,4 L20,4 L40,4 L60,4 L80,4" },
    { lbl: "p99 latency", v: "412", unit: "ms", delta: "p50 84ms · p95 218ms", spark: "M0,14 L20,12 L40,15 L60,11 L80,13" },
    { lbl: "Retries pending", v: "3", delta: "next attempt in 14s", color: "amber" as const, spark: "M0,16 L20,15 L40,12 L60,10 L80,8" },
    { lbl: "Avg payload", v: "1.4", unit: "KB", delta: "max 12.8 KB", spark: "M0,15 L20,14 L40,13 L60,14 L80,12" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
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
      <Tabs />
      <Subscriptions />
      <Deliveries />
      <DeliveryDetail />
    </div>
  );
}

function Tabs() {
  const tabs = [
    ["Deliveries", "48,128", true],
    ["Subscribed events", "6"],
    ["Configuration"],
    ["Logs"],
    ["Replay"],
  ] as const;
  return (
    <div className="flex items-end gap-1 border-b border-line">
      {tabs.map(([l, n, a]) => (
        <a key={l} href="#" className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] ${a ? "border-fg font-medium text-fg" : "border-transparent text-fg-muted hover:text-fg"}`}>
          {l}{n && <span className="font-mono text-[10px] text-fg-dim">{n}</span>}
        </a>
      ))}
      <div className="ml-auto flex items-center gap-2 pb-2 text-[11px] text-fg-muted">
        <span className="font-mono">last 24h</span>
        <select className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[11px]">
          <option>1h</option><option>24h</option><option>7d</option><option>30d</option>
        </select>
      </div>
    </div>
  );
}

const SUBSCRIBED = [
  { name: "key.created", desc: "A new API key was issued", on: true, count: "12,418" },
  { name: "key.revoked", desc: "A key was revoked or auto-disabled", on: true, count: "84" },
  { name: "key.verified", desc: "A key passed verification (high-volume)", on: true, count: "31,284" },
  { name: "ratelimit.exceeded", desc: "An identity hit its ratelimit", on: true, count: "412" },
  { name: "identity.quota_warn", desc: "Identity is at ≥80% of its quota", on: false, count: "—" },
  { name: "deployment.ready", desc: "A new gateway deployment is live", on: false, count: "—" },
  { name: "gateway.rule.matched", desc: "A gateway rule fired (filtered)", on: false, count: "—" },
];

function Subscriptions() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Events subscribed</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 of 7 enabled · changes apply within 30s</div>
        </div>
        <a href="#" className="text-xs text-fg-muted hover:text-fg">+ Custom event</a>
      </div>
      {SUBSCRIBED.map((s) => (
        <div key={s.name} className="grid grid-cols-[44px_1fr_120px_60px] items-center gap-3 border-t border-line px-5 py-2.5 first:border-t-0">
          <button className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${s.on ? "bg-fg" : "bg-line-strong"}`}>
            <span className={`inline-block size-3 rounded-full bg-canvas transition-transform ${s.on ? "translate-x-3.5" : "translate-x-0.5"}`} />
          </button>
          <div className="min-w-0">
            <div className="font-mono text-[12px] text-fg">{s.name}</div>
            <div className="mt-0.5 truncate text-[11px] text-fg-muted">{s.desc}</div>
          </div>
          <span className={`mono-num text-right text-[11px] ${s.on ? "text-fg" : "text-fg-dim"}`}>{s.count}<span className="ml-1 text-[10px] text-fg-dim">events/24h</span></span>
          <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${s.on ? "text-green" : "text-fg-dim"}`}>{s.on ? "on" : "off"}</span>
        </div>
      ))}
    </div>
  );
}

type Delivery = {
  id: string;
  ts: string;
  evt: string;
  attempt: number;
  code: number | null;
  lat: string;
  status: "ok" | "fail" | "retry";
  selected?: boolean;
  err?: string;
};

const DELIVERIES: Delivery[] = [
  { id: "del_3kFq8nR2", ts: "10:42:18.421", evt: "key.revoked", attempt: 1, code: 200, lat: "84ms", status: "ok" },
  { id: "del_8nR2Tq4m", ts: "10:42:17.221", evt: "key.verified", attempt: 1, code: 200, lat: "112ms", status: "ok" },
  { id: "del_4mKfJa6B", ts: "10:42:14.118", evt: "ratelimit.exceeded", attempt: 3, code: 200, lat: "388ms", status: "ok", selected: true, err: "succeeded after 2 retries" },
  { id: "del_4mKfJa6B", ts: "10:42:12.018", evt: "ratelimit.exceeded", attempt: 2, code: null, lat: "30,000ms", status: "fail", err: "timeout · receiver did not respond within 30s" },
  { id: "del_4mKfJa6B", ts: "10:42:08.421", evt: "ratelimit.exceeded", attempt: 1, code: 502, lat: "412ms", status: "fail", err: "502 Bad Gateway · cloudflare upstream unavailable" },
  { id: "del_2pLwSm9a", ts: "10:42:08.111", evt: "key.created", attempt: 1, code: 200, lat: "78ms", status: "ok" },
  { id: "del_7zJmRb1x", ts: "10:42:05.221", evt: "key.verified", attempt: 1, code: 200, lat: "92ms", status: "ok" },
  { id: "del_5xVnPlKj", ts: "10:42:02.118", evt: "key.verified", attempt: 1, code: 200, lat: "104ms", status: "ok" },
  { id: "del_9wQrKn3v", ts: "10:42:00.421", evt: "key.created", attempt: 1, code: 200, lat: "84ms", status: "ok" },
  { id: "del_6kGhFs2r", ts: "10:41:58.118", evt: "key.verified", attempt: 1, code: 200, lat: "112ms", status: "ok" },
  { id: "del_1aBcDeFg", ts: "10:41:56.221", evt: "ratelimit.exceeded", attempt: 1, code: 429, lat: "92ms", status: "retry", err: "429 Too Many Requests · receiver-side ratelimit · backoff 8s" },
  { id: "del_4xKfJa6B", ts: "10:41:54.118", evt: "key.revoked", attempt: 1, code: 200, lat: "84ms", status: "ok" },
];

function Deliveries() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent deliveries</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 of 48,128 · click a row for the full payload</div>
        </div>
        <div className="flex items-center gap-2">
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">All</a>
          <a href="#" className="rounded border border-red/30 bg-red/[0.04] px-2.5 py-1 font-mono text-[10px] text-red">Failed only</a>
          <a href="#" className="rounded border border-amber/30 bg-amber/[0.04] px-2.5 py-1 font-mono text-[10px] text-amber">Retrying</a>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[140px_60px_1fr_60px_70px_80px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>timestamp</span>
        <span>attempt</span>
        <span>event · id</span>
        <span className="text-right">code</span>
        <span className="text-right">latency</span>
        <span className="text-right">status</span>
        <span className="text-right">action</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {DELIVERIES.map((d, i) => {
          const tone =
            d.status === "ok" ? "text-fg-muted" :
            d.status === "retry" ? "text-amber" : "text-red";
          const dot =
            d.status === "ok" ? "bg-fg-muted" :
            d.status === "retry" ? "bg-amber" : "bg-red";
          const rowCls = d.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
          return (
            <div key={i} className={`grid grid-cols-[140px_60px_1fr_60px_70px_80px_120px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] ${rowCls}`}>
              <span className="mono-num text-fg-dim">{d.ts}</span>
              <span className={`mono-num ${d.attempt > 1 ? "text-amber" : "text-fg-dim"}`}>#{d.attempt}</span>
              <span className="min-w-0 truncate">
                <span className="text-fg">{d.evt}</span>
                <span className="ml-2 text-fg-dim">{d.id}</span>
              </span>
              <span className={`text-right ${tone}`}>{d.code ?? "—"}</span>
              <span className={`text-right ${d.lat.includes("30,000") ? "text-red" : "text-fg-muted"}`}>{d.lat}</span>
              <span className={`inline-flex items-center justify-end gap-1.5 text-[10px] uppercase tracking-wider ${tone}`}>
                <span className={`size-1 rounded-full ${dot}`} />
                {d.status}
              </span>
              <span className="flex items-center justify-end gap-1.5">
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:text-fg">↻ replay</button>
                <button className="rounded border border-line-strong bg-surface px-1.5 py-0.5 text-[10px] text-fg-muted hover:text-fg">⊕ inspect</button>
              </span>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 12 / <strong className="text-fg">48,128</strong></span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function DeliveryDetail() {
  const reqPayload = `{
  "event": "ratelimit.exceeded",
  "id": "evt_4mKfJa6BvqRBeAsN",
  "timestamp": "2026-04-30T10:42:08.118Z",
  "workspace_id": "ws_chronark_main",
  "data": {
    "api_id": "api_4xKf2pNm9bQrSw",
    "key_id": "k_2pLwSm9aQ4nMxBr",
    "identity_id": null,
    "namespace": "verify",
    "limit": 100,
    "window_seconds": 60,
    "remaining": 0,
    "reset_at": "2026-04-30T10:43:00.000Z",
    "ip": "73.42.18.221",
    "user_agent": "curl/8.7.1",
    "region": "iad1"
  }
}`;

  const reqHeaders = `POST /unkey/webhooks HTTP/2
host: api.fireworks.ai
content-type: application/json
content-length: 412
user-agent: Unkey-Webhooks/2.1
x-unkey-event: ratelimit.exceeded
x-unkey-delivery: del_4mKfJa6BvqRBeAsN
x-unkey-attempt: 3
x-unkey-timestamp: 1745920928
x-unkey-signature: v1,ce5fc8d4a8b9c8a4d7e2f1a6b3c2d8e9…`;

  const resHeaders = `HTTP/2 200
content-type: application/json
x-fw-req-id: req_8nRqZ2fLp7Vm
date: Wed, 30 Apr 2026 10:42:14 GMT

{"received":true,"deduped":false}`;

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="size-1.5 rounded-full bg-amber" />
          <h3 className="text-[13px] font-medium">Delivery del_4mKfJa6BvqRBeAsN</h3>
          <span className="font-mono text-[10px] text-fg-muted">ratelimit.exceeded</span>
          <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">recovered after 2 retries</span>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Replay</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">📋 Copy as cURL</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">×</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">request · headers</div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg-muted">
{reqHeaders}
          </pre>

          <div className="mb-2 mt-4 flex items-center justify-between">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">request · body</div>
            <span className="font-mono text-[10px] text-fg-dim">412 bytes · application/json</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[11px] leading-relaxed text-fg">
{reqPayload}
          </pre>
        </div>

        <div className="p-5">
          <div className="mb-2 flex items-center justify-between">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">response · attempt 3</div>
            <span className="rounded-full border border-green/30 bg-green/[0.05] px-2 py-px font-mono text-[10px] text-green">200 OK · 388ms</span>
          </div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg">
{resHeaders}
          </pre>

          <div className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">retry timeline</div>
          <div className="overflow-hidden rounded border border-line bg-surface-2">
            {[
              { n: 1, ts: "10:42:08.421", lat: "412ms", code: "502", status: "fail", err: "Bad Gateway · cloudflare upstream", tone: "red" as const },
              { n: 2, ts: "10:42:12.018", lat: "30,000ms", code: "—", status: "fail", err: "timeout · receiver did not respond", tone: "red" as const },
              { n: 3, ts: "10:42:14.118", lat: "388ms", code: "200", status: "ok", err: "succeeded — receiver returned {received:true}", tone: "green" as const },
            ].map((a) => {
              const tCls = a.tone === "red" ? "text-red border-red/30 bg-red/[0.04]" : "text-green border-green/30 bg-green/[0.05]";
              const dot = a.tone === "red" ? "bg-red" : "bg-green";
              return (
                <div key={a.n} className="grid grid-cols-[60px_120px_70px_60px_1fr] items-center gap-2 border-t border-line px-3 py-2 font-mono text-[11px] first:border-t-0">
                  <span className="text-fg-dim">attempt {a.n}</span>
                  <span className="mono-num text-fg-muted">{a.ts}</span>
                  <span className="text-right text-fg-muted">{a.lat}</span>
                  <span className={`inline-flex items-center justify-end gap-1.5 ${a.tone === "red" ? "text-red" : "text-green"}`}>
                    <span className={`size-1 rounded-full ${dot}`} />
                    {a.code}
                  </span>
                  <span className={`truncate rounded border px-1.5 py-px text-[10px] ${tCls}`}>{a.err}</span>
                </div>
              );
            })}
          </div>

          <div className="mb-2 mt-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">signature</div>
          <pre className="overflow-x-auto rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg">
{`v1,ce5fc8d4a8b9c8a4d7e2f1a6b3c2d8e9
   1d4f83a9e0b7c6d5e2f1a8b9c0d3e4f5

verify: hmac_sha256(signing_secret,
  timestamp + "." + raw_body)`}
          </pre>
          <div className="mt-2 flex items-center gap-2 font-mono text-[10px]">
            <span className="text-fg-dim">verified at receiver</span>
            <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px text-green">✓ valid</span>
            <span className="text-fg-dim">· skew 0.4s</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <Box title="Retry policy" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="flex flex-col gap-1.5 text-[11px]">
          <KV k="strategy" v="exponential backoff" mono />
          <KV k="initial delay" v="2s" mono />
          <KV k="multiplier" v="3×" mono />
          <KV k="max delay" v="6h" mono />
          <KV k="max attempts" v="8" mono />
          <KV k="give up after" v="48h" mono />
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[10px] text-fg-muted">
          schedule: <span className="font-mono text-fg-dim">2s · 6s · 18s · 54s · 2.7m · 8.1m · 24m · 72m · then 6h cap</span>
        </div>
      </Box>

      <Box title="Timeouts" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="flex flex-col gap-1.5 text-[11px]">
          <KV k="connect" v="5s" mono />
          <KV k="read" v="30s" mono />
          <KV k="total" v="35s" mono />
          <KV k="treat 4xx as" v="failure" mono />
          <KV k="treat 429 as" v="retry" mono />
        </div>
      </Box>

      <Box title="Custom headers" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <pre className="rounded border border-line bg-surface-2 p-2.5 font-mono text-[10px] leading-relaxed text-fg-muted">
{`x-fw-source: unkey
x-fw-tenant: prod-cluster
authorization: Bearer •••••••`}
        </pre>
        <div className="mt-2 text-[10px] text-fg-dim">3 headers · authorization is encrypted at rest</div>
      </Box>

      <Box title="IP allowlist" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
        <div className="flex flex-col gap-1 font-mono text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-fg">76.76.21.0/24</span>
            <span className="text-[10px] text-fg-dim">vercel</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-fg">3.5.140.0/22</span>
            <span className="text-[10px] text-fg-dim">aws-us-east-1</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-fg">35.190.247.0/22</span>
            <span className="text-[10px] text-fg-dim">gcp-iad</span>
          </div>
        </div>
        <div className="mt-2 text-[10px] text-fg-muted">3 ranges · receiver enforces · last verified 2d ago</div>
      </Box>

      <Box title="Health" right={<span className="font-mono text-[10px] text-green">healthy</span>}>
        <div className="font-mono text-[20px] font-semibold tracking-tight text-green">
          99.94<span className="ml-px text-[11px] font-normal text-fg-muted">% / 24h</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-green" style={{ width: "99.94%" }} />
        </div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>29 failed of 48,128</span>
          <span>SLO target 99.5%</span>
        </div>
        <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-fg-muted">
          <div className="flex justify-between"><span>last failure</span><span className="font-mono text-fg">14m ago</span></div>
          <div className="flex justify-between"><span>last rotation</span><span className="font-mono text-fg">14d ago</span></div>
          <div className="flex justify-between"><span>created</span><span className="font-mono text-fg">Mar 12, 2026</span></div>
          <div className="flex justify-between"><span>created by</span><span className="font-mono text-fg">chronark</span></div>
        </div>
      </Box>

      <Box title="Receiver">
        <div className="flex items-center gap-3 rounded-md border border-line bg-surface-2 px-3 py-2.5">
          <span className="size-8 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
          <div className="min-w-0">
            <div className="text-[13px] font-medium">fireworks-ai</div>
            <div className="font-mono text-[10px] text-fg-dim">api.fireworks.ai</div>
          </div>
          <Link to="/app/identity" className="ml-auto text-fg-dim hover:text-fg">→</Link>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
          <div><span className="text-fg-muted">tls</span> <span className="font-mono font-medium text-fg">1.3</span></div>
          <div><span className="text-fg-muted">cert</span> <span className="font-mono font-medium text-fg">valid 84d</span></div>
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

function KV({ k, v, mono }: { k: string; v: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-2">
      <span className="text-fg-muted">{k}</span>
      <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
    </div>
  );
}
