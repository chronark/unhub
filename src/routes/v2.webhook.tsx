import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/webhook")({
  component: WebhookDetail,
});

function WebhookDetail() {
  return (
    <div className="flex flex-col gap-16 pb-24">
      <Header />
      <Insight />
      <HeadlineStats />
      <Endpoints />
      <SubscriptionsSection />
      <DeliveriesSection />
      <DeliveryDetailSection />
      <ConfigSection />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        <Link to="/v2" className="hover:text-fg">workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/webhooks" className="hover:text-fg">webhooks</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">production-billing-sync</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <div className="mb-3 flex items-center gap-3">
            <span className="size-2 rounded-full bg-green ring-4 ring-green/15" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-green">live</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[12px] text-fg-muted">wh_3xQv9LpZ8nFx72mV</span>
          </div>
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">
            production-billing-sync
          </h1>
          <p className="mt-3 max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
            Streams key, ratelimit, and identity events to Fireworks AI for billing reconciliation. Created Mar 12, 2026 by chronark.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">
            Settings
          </button>
          <button className="rounded-md border border-amber/40 bg-amber/[0.06] px-3.5 py-2 text-[13px] font-medium text-amber hover:bg-amber/15">
            Pause
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-3.5 py-2 text-[13px] font-medium text-red hover:bg-red/15">
            Delete
          </button>
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section>
      <Eyebrow>health · last 24h</Eyebrow>
      <p className="max-w-[860px] text-[28px] font-medium leading-[1.25] tracking-tight">
        <span className="text-fg">Healthy.</span>{" "}
        <span className="text-fg-muted">
          48,128 deliveries with{" "}
          <span className="mono-num text-green">99.94%</span> success — comfortably above the{" "}
          <span className="mono-num text-fg">99.5%</span> SLO. The last failure was{" "}
          <span className="text-fg">14 minutes ago</span> and recovered after 2 retries.
        </span>
      </p>
    </section>
  );
}

function HeadlineStats() {
  const stats = [
    { lbl: "Deliveries", v: "48,128", sub: "↑ 6% vs prev 24h", tone: "green" as const },
    { lbl: "Success rate", v: "99.94%", sub: "29 failed of 48,128", tone: "green" as const },
    { lbl: "p99 latency", v: "412ms", sub: "p50 84ms · p95 218ms", tone: "neutral" as const },
  ];
  return (
    <section>
      <Eyebrow>headline</Eyebrow>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.lbl}>
            <div className="text-[14px] text-fg-muted">{s.lbl}</div>
            <div className="mono-num mt-2 text-[36px] font-semibold leading-none tracking-tighter">
              {s.v}
            </div>
            <div
              className={`mono-num mt-3 text-[13px] ${s.tone === "green" ? "text-green" : "text-fg-muted"}`}
            >
              {s.sub}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-line pt-6 text-[13px]">
        <Inline label="Retries pending" value="3" tone="amber" />
        <Inline label="Next attempt" value="14s" />
        <Inline label="Avg payload" value="1.4 KB" />
        <Inline label="Max payload" value="12.8 KB" />
        <Inline label="Last failure" value="14m ago" />
        <Inline label="Last rotation" value="14d ago" />
      </div>
    </section>
  );
}

function Inline({ label, value, tone }: { label: string; value: string; tone?: "amber" }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-fg-muted">{label}</span>
      <span className={`mono-num font-medium ${tone === "amber" ? "text-amber" : "text-fg"}`}>
        {value}
      </span>
    </div>
  );
}

function Endpoints() {
  return (
    <section>
      <Eyebrow>endpoint</Eyebrow>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-4 border-b border-line pb-4">
          <span className="w-16 font-mono text-[11px] uppercase tracking-wider text-fg-dim">URL</span>
          <code className="flex-1 truncate font-mono text-[14px] text-fg">
            https://api.fireworks.ai/unkey/webhooks
          </code>
          <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            Copy
          </button>
          <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            Open
          </button>
        </div>
        <div className="flex items-center gap-4 pb-1">
          <span className="w-16 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Secret</span>
          <code className="flex-1 truncate font-mono text-[14px] text-fg">
            whsec_3xQv9L•••••••••••••••••••••••••
          </code>
          <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            Reveal
          </button>
          <button className="font-mono text-[11px] uppercase tracking-wider text-fg-muted hover:text-fg">
            Copy
          </button>
          <button className="font-mono text-[11px] uppercase tracking-wider text-amber hover:text-fg">
            Rotate
          </button>
        </div>
      </div>
    </section>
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

function SubscriptionsSection() {
  return (
    <section>
      <div className="mb-5 flex items-baseline justify-between">
        <Eyebrow>events subscribed</Eyebrow>
        <span className="text-[13px] text-fg-muted">
          4 of 7 enabled · changes apply within 30s
        </span>
      </div>
      <div>
        {SUBSCRIBED.map((s) => (
          <div
            key={s.name}
            className="grid grid-cols-[44px_1fr_140px_60px] items-center gap-4 border-t border-line py-4 first:border-t-0"
          >
            <button
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${s.on ? "bg-fg" : "bg-line-strong"}`}
            >
              <span
                className={`inline-block size-3 rounded-full bg-canvas transition-transform ${s.on ? "translate-x-3.5" : "translate-x-0.5"}`}
              />
            </button>
            <div className="min-w-0">
              <div className="font-mono text-[14px] text-fg">{s.name}</div>
              <div className="mt-1 truncate text-[13px] text-fg-muted">{s.desc}</div>
            </div>
            <span
              className={`mono-num text-right text-[13px] ${s.on ? "text-fg" : "text-fg-dim"}`}
            >
              {s.count}
              <span className="ml-1.5 text-[11px] text-fg-dim">/24h</span>
            </span>
            <span
              className={`text-right font-mono text-[11px] uppercase tracking-wider ${s.on ? "text-green" : "text-fg-dim"}`}
            >
              {s.on ? "on" : "off"}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-5">
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
          + Add custom event
        </a>
      </div>
    </section>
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
  { id: "del_3kFq8nR2", ts: "10:42:18", evt: "key.revoked", attempt: 1, code: 200, lat: "84ms", status: "ok" },
  { id: "del_8nR2Tq4m", ts: "10:42:17", evt: "key.verified", attempt: 1, code: 200, lat: "112ms", status: "ok" },
  { id: "del_4mKfJa6B", ts: "10:42:14", evt: "ratelimit.exceeded", attempt: 3, code: 200, lat: "388ms", status: "ok", selected: true, err: "succeeded after 2 retries" },
  { id: "del_4mKfJa6B", ts: "10:42:12", evt: "ratelimit.exceeded", attempt: 2, code: null, lat: "30,000ms", status: "fail", err: "timeout · receiver did not respond within 30s" },
  { id: "del_4mKfJa6B", ts: "10:42:08", evt: "ratelimit.exceeded", attempt: 1, code: 502, lat: "412ms", status: "fail", err: "502 Bad Gateway · cloudflare upstream unavailable" },
  { id: "del_2pLwSm9a", ts: "10:42:08", evt: "key.created", attempt: 1, code: 200, lat: "78ms", status: "ok" },
  { id: "del_7zJmRb1x", ts: "10:42:05", evt: "key.verified", attempt: 1, code: 200, lat: "92ms", status: "ok" },
  { id: "del_5xVnPlKj", ts: "10:42:02", evt: "key.verified", attempt: 1, code: 200, lat: "104ms", status: "ok" },
  { id: "del_9wQrKn3v", ts: "10:42:00", evt: "key.created", attempt: 1, code: 200, lat: "84ms", status: "ok" },
  { id: "del_6kGhFs2r", ts: "10:41:58", evt: "key.verified", attempt: 1, code: 200, lat: "112ms", status: "ok" },
  { id: "del_1aBcDeFg", ts: "10:41:56", evt: "ratelimit.exceeded", attempt: 1, code: 429, lat: "92ms", status: "retry", err: "429 Too Many Requests · receiver-side ratelimit · backoff 8s" },
  { id: "del_4xKfJa6B", ts: "10:41:54", evt: "key.revoked", attempt: 1, code: 200, lat: "84ms", status: "ok" },
];

function DeliveriesSection() {
  return (
    <section>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <Eyebrow>recent deliveries</Eyebrow>
        <div className="flex items-center gap-3 text-[13px]">
          <a href="#" className="text-fg hover:text-fg">All</a>
          <a href="#" className="text-red hover:text-fg">Failed</a>
          <a href="#" className="text-amber hover:text-fg">Retrying</a>
          <span className="text-fg-dim">·</span>
          <select className="rounded-md border border-line-strong bg-surface px-2 py-1 text-[12px]">
            <option>1h</option>
            <option>24h</option>
            <option>7d</option>
            <option>30d</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-[80px_1fr_80px_90px_90px] gap-4 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>event</span>
        <span className="text-right">code</span>
        <span className="text-right">latency</span>
        <span className="text-right">status</span>
      </div>

      <div>
        {DELIVERIES.map((d, i) => {
          const tone =
            d.status === "ok" ? "text-fg-muted" :
            d.status === "retry" ? "text-amber" : "text-red";
          const dot =
            d.status === "ok" ? "bg-fg-muted" :
            d.status === "retry" ? "bg-amber" : "bg-red";
          const rowCls = d.selected ? "bg-surface-2" : "hover:bg-surface-2";
          return (
            <div
              key={i}
              className={`grid grid-cols-[80px_1fr_80px_90px_90px] items-center gap-4 border-b border-line px-2 py-3.5 -mx-2 rounded ${rowCls}`}
            >
              <span className="mono-num text-[12px] text-fg-dim">{d.ts}</span>
              <span className="min-w-0 truncate">
                <span className="font-mono text-[13px] text-fg">{d.evt}</span>
                {d.attempt > 1 && (
                  <span className="ml-2 mono-num text-[11px] text-amber">
                    attempt {d.attempt}
                  </span>
                )}
                <span className="ml-2 font-mono text-[11px] text-fg-dim">{d.id}</span>
              </span>
              <span className={`mono-num text-right text-[13px] ${tone}`}>
                {d.code ?? "—"}
              </span>
              <span
                className={`mono-num text-right text-[13px] ${d.lat.includes("30,000") ? "text-red" : "text-fg-muted"}`}
              >
                {d.lat}
              </span>
              <span
                className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${tone}`}
              >
                <span className={`size-1.5 rounded-full ${dot}`} />
                {d.status}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-between text-[13px] text-fg-muted">
        <span>
          Showing <span className="text-fg">12</span> of <span className="text-fg">48,128</span>
        </span>
        <a href="#" className="hover:text-fg">Load more →</a>
      </div>
    </section>
  );
}

function DeliveryDetailSection() {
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

  const attempts = [
    { n: 1, ts: "10:42:08.421", lat: "412ms", code: "502", err: "Bad Gateway · cloudflare upstream", tone: "red" as const },
    { n: 2, ts: "10:42:12.018", lat: "30,000ms", code: "—", err: "timeout · receiver did not respond", tone: "red" as const },
    { n: 3, ts: "10:42:14.118", lat: "388ms", code: "200", err: "succeeded — receiver returned {received:true}", tone: "green" as const },
  ];

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <Eyebrow>selected delivery</Eyebrow>
        <div className="flex items-center gap-3 text-[13px] text-fg-muted">
          <button className="hover:text-fg">Replay</button>
          <span className="text-fg-dim">·</span>
          <button className="hover:text-fg">Copy as cURL</button>
        </div>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap items-baseline gap-3">
          <span className="font-mono text-[14px] text-fg">del_4mKfJa6BvqRBeAsN</span>
          <span className="font-mono text-[12px] text-fg-muted">ratelimit.exceeded</span>
        </div>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          <span className="text-green">Recovered</span> after 2 failed attempts. Final response{" "}
          <span className="mono-num text-fg">200 OK in 388ms</span> on attempt 3.
        </p>
      </div>

      <div className="mb-10">
        <div className="mb-4 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          retry timeline
        </div>
        <div>
          {attempts.map((a) => (
            <div
              key={a.n}
              className="grid grid-cols-[80px_120px_80px_60px_1fr] items-center gap-4 border-b border-line py-3.5 font-mono text-[12px]"
            >
              <span className="text-fg-dim">attempt {a.n}</span>
              <span className="mono-num text-fg-muted">{a.ts}</span>
              <span className="mono-num text-right text-fg-muted">{a.lat}</span>
              <span
                className={`inline-flex items-center justify-end gap-2 ${a.tone === "red" ? "text-red" : "text-green"}`}
              >
                <span
                  className={`size-1.5 rounded-full ${a.tone === "red" ? "bg-red" : "bg-green"}`}
                />
                {a.code}
              </span>
              <span
                className={`truncate ${a.tone === "red" ? "text-red" : "text-green"}`}
              >
                {a.err}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              request · headers
            </div>
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg-muted">
{reqHeaders}
          </pre>

          <div className="mt-6 mb-3 flex items-baseline justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              request · body
            </div>
            <span className="font-mono text-[11px] text-fg-dim">412 bytes · application/json</span>
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-surface-2 p-4 font-mono text-[13px] leading-relaxed text-fg">
{reqPayload}
          </pre>
        </div>

        <div>
          <div className="mb-3 flex items-baseline justify-between">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              response · attempt 3
            </div>
            <span className="font-mono text-[11px] text-green">200 OK · 388ms</span>
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg">
{resHeaders}
          </pre>

          <div className="mt-6 mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            signature
          </div>
          <pre className="overflow-x-auto rounded-md border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg">
{`v1,ce5fc8d4a8b9c8a4d7e2f1a6b3c2d8e9
   1d4f83a9e0b7c6d5e2f1a8b9c0d3e4f5

verify: hmac_sha256(signing_secret,
  timestamp + "." + raw_body)`}
          </pre>
          <div className="mt-3 flex items-center gap-2 font-mono text-[11px]">
            <span className="text-green">valid</span>
            <span className="text-fg-dim">· verified at receiver · skew 0.4s</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConfigSection() {
  return (
    <section>
      <Eyebrow>configuration</Eyebrow>

      <div className="grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        <ConfigBlock title="Retry policy" action="Edit">
          <KVList
            rows={[
              ["strategy", "exponential backoff"],
              ["initial delay", "2s"],
              ["multiplier", "3×"],
              ["max delay", "6h"],
              ["max attempts", "8"],
              ["give up after", "48h"],
            ]}
          />
          <p className="mt-5 text-[13px] leading-relaxed text-fg-muted">
            Schedule:{" "}
            <span className="font-mono text-fg-dim">
              2s · 6s · 18s · 54s · 2.7m · 8.1m · 24m · 72m
            </span>
            , then 6h cap.
          </p>
        </ConfigBlock>

        <ConfigBlock title="Timeouts" action="Edit">
          <KVList
            rows={[
              ["connect", "5s"],
              ["read", "30s"],
              ["total", "35s"],
              ["treat 4xx as", "failure"],
              ["treat 429 as", "retry"],
            ]}
          />
        </ConfigBlock>

        <ConfigBlock title="Receiver">
          <div className="flex items-center gap-3">
            <span className="size-10 shrink-0 rounded-md bg-gradient-to-br from-amber to-red" />
            <div className="min-w-0">
              <div className="text-[15px] font-medium">fireworks-ai</div>
              <div className="font-mono text-[12px] text-fg-dim">api.fireworks.ai</div>
            </div>
            <Link to="/v2/identity" className="ml-auto text-fg-dim hover:text-fg">
              →
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-4 text-[13px]">
            <div>
              <div className="text-fg-muted">tls</div>
              <div className="mono-num mt-1 text-fg">1.3</div>
            </div>
            <div>
              <div className="text-fg-muted">cert</div>
              <div className="mono-num mt-1 text-fg">valid 84d</div>
            </div>
          </div>
        </ConfigBlock>

        <ConfigBlock title="Custom headers" action="Edit">
          <pre className="rounded-md border border-line bg-surface-2 p-4 font-mono text-[12px] leading-relaxed text-fg-muted">
{`x-fw-source: unkey
x-fw-tenant: prod-cluster
authorization: Bearer •••••••`}
          </pre>
          <p className="mt-3 text-[12px] text-fg-dim">
            3 headers · authorization is encrypted at rest
          </p>
        </ConfigBlock>

        <ConfigBlock title="IP allowlist" action="Edit">
          <div className="flex flex-col gap-3 font-mono text-[13px]">
            <div className="flex items-baseline justify-between">
              <span className="text-fg">76.76.21.0/24</span>
              <span className="text-[11px] text-fg-dim">vercel</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-fg">3.5.140.0/22</span>
              <span className="text-[11px] text-fg-dim">aws-us-east-1</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-fg">35.190.247.0/22</span>
              <span className="text-[11px] text-fg-dim">gcp-iad</span>
            </div>
          </div>
          <p className="mt-4 text-[12px] text-fg-muted">
            3 ranges · receiver enforces · last verified 2d ago
          </p>
        </ConfigBlock>

        <ConfigBlock title="Provenance">
          <KVList
            rows={[
              ["created", "Mar 12, 2026"],
              ["created by", "chronark"],
              ["last rotation", "14d ago"],
              ["last failure", "14m ago"],
            ]}
          />
        </ConfigBlock>
      </div>
    </section>
  );
}

function ConfigBlock({
  title,
  action,
  children,
}: {
  title: string;
  action?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between border-b border-line pb-3">
        <h3 className="text-[15px] font-medium tracking-tight">{title}</h3>
        {action && (
          <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
            {action}
          </a>
        )}
      </div>
      {children}
    </div>
  );
}

function KVList({ rows }: { rows: [string, string][] }) {
  return (
    <div className="flex flex-col gap-3 text-[13px]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-baseline justify-between gap-2">
          <span className="text-fg-muted">{k}</span>
          <span className="mono-num font-medium text-fg">{v}</span>
        </div>
      ))}
    </div>
  );
}
