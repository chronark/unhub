import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/webhooks")({
  component: WebhooksList,
});

function WebhooksList() {
  return (
    <div className="space-y-14 pb-20">
      <Header />
      <Insight />
      <Stats />
      <Endpoints />
      <RecentDeliveries />
    </div>
  );
}

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span className="text-fg-muted">Webhooks</span>
      </div>
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Webhooks</h1>
          <p className="mt-3 text-[17px] leading-snug text-fg-muted">
            Outbound event delivery for your workspace — seven endpoints fan out key, identity, and gateway events to downstream systems.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md px-3 py-2 text-[13px] text-fg-muted hover:text-fg">Export deliveries</button>
          <button className="rounded-md px-3 py-2 text-[13px] text-fg-muted hover:text-fg">Docs</button>
          <button className="rounded-md bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New endpoint</button>
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Today</div>
      <div className="mt-4 flex items-baseline gap-3">
        <span className="size-2.5 shrink-0 translate-y-[-4px] rounded-full bg-amber" />
        <h2 className="text-[28px] font-semibold leading-[1.1] tracking-tight">
          One endpoint is failing.
        </h2>
      </div>
      <p className="ml-[22px] mt-2 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
        <span className="font-mono text-fg">midday-slack-alerts</span> dropped to{" "}
        <span className="text-amber">92.1%</span> success over the last 24h, driving 28 deliveries
        into the retry queue. Workspace-wide delivery rate still holds at{" "}
        <span className="text-fg">99.84%</span>.
      </p>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Deliveries · 24h", v: "184k", sub: "↑ 12% vs prev 24h", tone: "up" as const },
    { lbl: "Failure rate · 24h", v: "0.16", unit: "%", sub: "294 failed of 184k", tone: "neutral" as const },
    { lbl: "p99 latency", v: "412", unit: "ms", sub: "across all endpoints", tone: "neutral" as const },
  ];
  return (
    <section>
      <div className="mb-6 font-mono text-[11px] uppercase tracking-wider text-fg-dim">Throughput</div>
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {k.map((x) => (
          <div key={x.lbl}>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{x.lbl}</div>
            <div className="mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter">
              {x.v}
              {x.unit && <span className="ml-1 text-[18px] font-normal text-fg-muted">{x.unit}</span>}
            </div>
            <div className={`mono-num mt-3 text-[13px] ${x.tone === "up" ? "text-green" : "text-fg-muted"}`}>
              {x.sub}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type Endpoint = {
  id: string;
  name: string;
  url: string;
  desc: string;
  secretAge: number;
  events: string[];
  totalEvents: number;
  lastDelivery: string;
  successRate: number;
  spark: string;
  status: "active" | "failing" | "paused";
  live?: boolean;
};

const ENDPOINTS: Endpoint[] = [
  {
    id: "wh_3xQv9Lp",
    name: "production-billing-sync",
    url: "https://api.fireworks.ai/unkey/webhooks",
    desc: "Sync key revocation + ratelimit events to billing pipeline",
    secretAge: 14,
    events: ["key.created", "key.revoked", "ratelimit.exceeded"],
    totalEvents: 6,
    lastDelivery: "2s",
    successRate: 100,
    spark: "M0,4 L10,4 L20,4 L30,4 L40,4 L50,4 L60,4 L70,4 L80,4",
    status: "active",
    live: true,
  },
  {
    id: "wh_8nR2Tq",
    name: "cal-com-tenant-events",
    url: "https://hooks.cal.com/webhooks/unkey/v2",
    desc: "Tenant + identity quota events for enterprise customers",
    secretAge: 3,
    events: ["identity.quota_warn", "key.created", "key.revoked", "key.verified"],
    totalEvents: 4,
    lastDelivery: "11s",
    successRate: 99.8,
    spark: "M0,5 L10,4 L20,5 L30,4 L40,4 L50,4 L60,5 L70,4 L80,4",
    status: "active",
    live: true,
  },
  {
    id: "wh_4mKfJa",
    name: "midday-slack-alerts",
    url: "https://hooks.slack.com/services/T0…/B7…/aXyZ…",
    desc: "→ #unkey-alerts · ratelimit spikes + revoked keys",
    secretAge: 62,
    events: ["ratelimit.exceeded", "key.revoked"],
    totalEvents: 2,
    lastDelivery: "1m",
    successRate: 92.1,
    spark: "M0,4 L10,5 L20,12 L30,14 L40,8 L50,4 L60,5 L70,16 L80,18",
    status: "failing",
  },
  {
    id: "wh_2pLwSm",
    name: "papermark-audit-export",
    url: "https://audit.papermark.io/v3/sources/unkey",
    desc: "Append-only stream → S3 (audit retention 7y)",
    secretAge: 7,
    events: ["key.created", "key.revoked", "key.verified", "identity.quota_warn", "ratelimit.exceeded"],
    totalEvents: 5,
    lastDelivery: "now",
    successRate: 100,
    spark: "M0,4 L10,4 L20,4 L30,4 L40,4 L50,4 L60,4 L70,4 L80,4",
    status: "active",
    live: true,
  },
  {
    id: "wh_5xVnPl",
    name: "dub-deployment-tracker",
    url: "https://internal.dub.co/_unkey/deploys",
    desc: "Deployment + gateway-rule changes for changelog UI",
    secretAge: 21,
    events: ["deployment.ready", "gateway.rule.matched"],
    totalEvents: 2,
    lastDelivery: "47m",
    successRate: 100,
    spark: "M0,4 L10,4 L20,4 L30,4 L40,4 L50,4 L60,4 L70,4 L80,4",
    status: "active",
  },
  {
    id: "wh_7zJmRb",
    name: "mintlify-key-events",
    url: "https://api.mintlify.com/internal/unkey",
    desc: "Customer-side key lifecycle for the docs portal",
    secretAge: 4,
    events: ["key.created", "key.revoked"],
    totalEvents: 2,
    lastDelivery: "3m",
    successRate: 99.97,
    spark: "M0,4 L10,4 L20,4 L30,4 L40,4 L50,4 L60,5 L70,4 L80,4",
    status: "active",
    live: true,
  },
  {
    id: "wh_old_legacy",
    name: "legacy-zapier-sink",
    url: "https://hooks.zapier.com/hooks/catch/843…/abcd",
    desc: "Manually paused — Zapier task quota exceeded Apr 22",
    secretAge: 184,
    events: ["key.created"],
    totalEvents: 1,
    lastDelivery: "9d",
    successRate: 0,
    spark: "M0,18 L20,18 L40,18 L60,18 L80,18",
    status: "paused",
  },
];

function Endpoints() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">Endpoints</div>
          <h3 className="mt-2 text-[18px] font-semibold tracking-tight">
            7 endpoints
            <span className="ml-3 text-[14px] font-normal text-fg-muted">
              <span className="text-green">5 active</span>
              <span className="mx-2 text-fg-dim">·</span>
              <span className="text-amber">1 failing</span>
              <span className="mx-2 text-fg-dim">·</span>
              <span className="text-fg-muted">1 paused</span>
            </span>
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex max-w-[320px] items-center gap-2 border-b border-line py-1.5 text-[13px] text-fg-muted">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            <input placeholder="Search endpoints" className="w-full bg-transparent outline-none placeholder:text-fg-dim" />
            <kbd className="rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[1fr_140px_120px_90px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Endpoint</span>
        <span>Last delivery</span>
        <span className="text-right">Success · 24h</span>
        <span className="text-right">Status</span>
      </div>
      <div>
        {ENDPOINTS.map((e) => <EndpointRow key={e.id} e={e} />)}
      </div>
      <div className="mt-6 font-mono text-[11px] text-fg-dim">
        HMAC-SHA256 · v1 signature scheme · 5min tolerance
      </div>
    </section>
  );
}

function EndpointRow({ e }: { e: Endpoint }) {
  const statusCls =
    e.status === "active" ? "text-green" :
    e.status === "failing" ? "text-amber" :
    "text-fg-dim";
  const statusDot =
    e.status === "active" ? "bg-green" :
    e.status === "failing" ? "bg-amber" :
    "bg-fg-dim";
  const successCls =
    e.successRate >= 99 ? "text-fg" :
    e.successRate >= 95 ? "text-amber" :
    "text-red";
  return (
    <Link
      to="/v2/webhook"
      className="grid grid-cols-[1fr_140px_120px_90px] items-center gap-6 border-b border-line py-5 hover:bg-surface-2"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          {e.live && <span className="size-1.5 shrink-0 rounded-full bg-green ring-3 ring-green/15" />}
          <span className="truncate text-[15px] font-medium text-fg">{e.name}</span>
          <span className="font-mono text-[11px] text-fg-dim">{e.id}</span>
        </div>
        <div className="mt-1.5 truncate font-mono text-[12px] text-fg-muted">{e.url}</div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[12px] text-fg-muted">
          <span className="truncate text-fg-muted">{e.desc}</span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {e.events.slice(0, 2).map((ev) => (
            <span key={ev} className="font-mono text-[11px] text-fg-dim">{ev}</span>
          ))}
          {e.totalEvents > 2 && (
            <span className="font-mono text-[11px] text-fg-dim">+{e.totalEvents - 2} more</span>
          )}
          <span className="text-fg-dim">·</span>
          <span className={`font-mono text-[11px] ${e.secretAge > 90 ? "text-amber" : "text-fg-dim"}`}>
            secret rotated {e.secretAge}d ago
          </span>
        </div>
      </div>
      <span className="mono-num text-[14px] text-fg-muted">{e.lastDelivery}</span>
      <span className={`mono-num text-right text-[15px] font-medium ${successCls}`}>{e.successRate}%</span>
      <span className={`inline-flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${statusDot}`} />
        {e.status}
      </span>
    </Link>
  );
}

function RecentDeliveries() {
  const recent = [
    { ts: "10:42:18", ep: "production-billing-sync", evt: "key.revoked", code: 200, lat: "84ms", res: "ok" },
    { ts: "10:42:17", ep: "papermark-audit-export", evt: "key.verified", code: 202, lat: "112ms", res: "ok" },
    { ts: "10:42:15", ep: "midday-slack-alerts", evt: "ratelimit.exceeded", code: 502, lat: "—", res: "fail", attempt: 2 },
    { ts: "10:42:14", ep: "cal-com-tenant-events", evt: "identity.quota_warn", code: 200, lat: "92ms", res: "ok" },
    { ts: "10:42:12", ep: "midday-slack-alerts", evt: "ratelimit.exceeded", code: 502, lat: "—", res: "retry", attempt: 1 },
    { ts: "10:42:11", ep: "production-billing-sync", evt: "key.created", code: 200, lat: "78ms", res: "ok" },
    { ts: "10:42:09", ep: "mintlify-key-events", evt: "key.created", code: 200, lat: "104ms", res: "ok" },
    { ts: "10:42:08", ep: "dub-deployment-tracker", evt: "deployment.ready", code: 200, lat: "211ms", res: "ok" },
  ];
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-green" />
            </span>
            Live tail
          </div>
          <h3 className="mt-2 text-[18px] font-semibold tracking-tight">Recent deliveries</h3>
        </div>
        <Link to="/v2/logs" className="text-[13px] text-fg-muted hover:text-fg">Open logs →</Link>
      </div>

      <div className="grid grid-cols-[90px_1fr_180px_60px_70px_70px] gap-4 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
        <span>Time</span>
        <span>Endpoint</span>
        <span>Event</span>
        <span className="text-right">Code</span>
        <span className="text-right">Lat</span>
        <span className="text-right">Result</span>
      </div>
      {recent.map((r, i) => {
        const tone =
          r.res === "ok" ? "text-fg-muted" :
          r.res === "retry" ? "text-amber" :
          "text-red";
        return (
          <Link
            key={i}
            to="/v2/webhook"
            className="grid grid-cols-[90px_1fr_180px_60px_70px_70px] items-center gap-4 border-b border-line py-3 font-mono text-[12px] hover:bg-surface-2"
          >
            <span className="text-fg-dim">{r.ts}</span>
            <span className="truncate text-fg">
              {r.ep}
              {r.attempt && <span className="ml-2 text-fg-dim">attempt {r.attempt}</span>}
            </span>
            <span className="truncate text-fg-muted">{r.evt}</span>
            <span className={`text-right ${tone}`}>{r.code}</span>
            <span className="text-right text-fg-muted">{r.lat}</span>
            <span className={`text-right uppercase tracking-wider ${tone}`}>{r.res}</span>
          </Link>
        );
      })}
    </section>
  );
}
