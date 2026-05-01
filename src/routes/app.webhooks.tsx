import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/webhooks")({
  component: WebhooksList,
});

function WebhooksList() {
  return (
    <>
      <Header />
      <Stats />
      <FilterBar />
      <EndpointsTable />
      <DeliveryFooter />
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
          <span className="text-fg">Webhooks</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Webhooks</h1>
        <div className="mt-1.5 text-xs text-fg-muted">
          <strong className="text-fg">7 endpoints</strong>{" "}
          (<span className="text-green">5 active</span>, <span className="text-amber">1 failing</span>, 1 paused)
          {" · "}delivery rate <strong className="text-fg">99.84%</strong> over 24h
          {" · "}retry queue <span className="font-mono text-amber">28 pending</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export deliveries</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">📖 Docs</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New endpoint</button>
      </div>
    </section>
  );
}

function Stats() {
  const k = [
    { lbl: "Endpoints", v: "7", delta: "5 active · 1 failing", spark: "M0,18 L20,17 L40,16 L60,15 L80,15" },
    { lbl: "Deliveries · 24h", v: "184k", delta: "↑ 12% vs prev 24h", up: true, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Failed · 24h", v: "294", delta: "0.16% failure rate", color: "red" as const, spark: "M0,18 L20,16 L40,14 L60,18 L80,22" },
    { lbl: "p99 latency", v: "412", unit: "ms", delta: "across all endpoints", spark: "M0,14 L20,12 L40,15 L60,11 L80,13" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${x.color === "red" ? "text-red" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[11px] ${x.up ? "text-green" : x.color === "red" ? "text-red" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "red" ? "var(--color-red)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

function FilterBar() {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "7", true], ["Active", "5"], ["Failing", "1"], ["Paused", "1"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by URL, name, or signing secret prefix
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <select className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted hover:bg-surface-2">
        <option>Any event</option>
        <option>key.created</option>
        <option>key.revoked</option>
        <option>key.verified</option>
        <option>ratelimit.exceeded</option>
        <option>identity.quota_warn</option>
        <option>deployment.ready</option>
        <option>gateway.rule.matched</option>
      </select>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Last delivery</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⚙ Bulk</a>
    </div>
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

function EndpointsTable() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[40px_1fr_180px_120px_110px_120px_90px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span><input type="checkbox" className="size-3.5 rounded border-line-strong" /></span>
        <span>endpoint</span>
        <span>signing secret</span>
        <span>events</span>
        <span>last delivery</span>
        <span className="text-right">success · 24h</span>
        <span className="text-right">status</span>
      </div>
      {ENDPOINTS.map((e) => <EndpointRow key={e.id} e={e} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">7</strong> of 7 endpoints</span>
        <div className="flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <span>HMAC-SHA256 · v1 signature scheme · 5min tolerance</span>
        </div>
      </div>
    </div>
  );
}

function EndpointRow({ e }: { e: Endpoint }) {
  const statusCls =
    e.status === "active" ? "text-green" :
    e.status === "failing" ? "text-red" :
    "text-fg-dim";
  const statusDot =
    e.status === "active" ? "bg-green" :
    e.status === "failing" ? "bg-red" :
    "bg-fg-dim";
  const successCls =
    e.successRate >= 99 ? "text-fg-muted" :
    e.successRate >= 95 ? "text-amber" :
    "text-red";
  const sparkCol =
    e.successRate >= 99 ? "var(--color-fg-dim)" :
    e.successRate >= 95 ? "var(--color-amber)" :
    "var(--color-red)";
  return (
    <Link to="/app/webhook" className="grid grid-cols-[40px_1fr_180px_120px_110px_120px_90px] items-center gap-3 border-t border-line px-4 py-3 text-xs hover:bg-surface-2">
      <input type="checkbox" className="size-3.5 rounded border-line-strong" onClick={(ev) => ev.stopPropagation()} />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {e.live && <span className="size-1.5 shrink-0 rounded-full bg-green ring-3 ring-green/15" />}
          <span className="truncate text-[13px] font-medium text-fg">{e.name}</span>
          <span className="font-mono text-[10px] text-fg-dim">{e.id}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="truncate font-mono text-[11px] text-fg-muted">{e.url}</span>
        </div>
        <div className="mt-0.5 truncate text-[11px] text-fg-dim">{e.desc}</div>
      </div>
      <div className="min-w-0">
        <div className="font-mono text-[11px] text-fg">whsec_{e.id.slice(3, 9)}…</div>
        <div className={`mt-0.5 font-mono text-[10px] ${e.secretAge > 90 ? "text-amber" : "text-fg-dim"}`}>
          rotated {e.secretAge}d ago
          {e.secretAge > 90 && <span className="ml-1">⚠</span>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-1">
        {e.events.slice(0, 2).map((ev) => (
          <span key={ev} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{ev}</span>
        ))}
        {e.totalEvents > 2 && (
          <span className="font-mono text-[10px] text-fg-dim">+{e.totalEvents - 2}</span>
        )}
      </div>
      <span className="mono-num text-[11px] text-fg-muted">{e.lastDelivery}</span>
      <div className="flex items-center justify-end gap-2">
        <svg className="h-5 w-12" viewBox="0 0 80 22" preserveAspectRatio="none">
          <path d={e.spark} fill="none" stroke={sparkCol} strokeWidth="1.4" />
        </svg>
        <span className={`mono-num text-right text-[11px] ${successCls}`}>{e.successRate}%</span>
      </div>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${statusDot}`} />
        {e.status}
      </span>
    </Link>
  );
}

function DeliveryFooter() {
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
    <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center gap-2.5 border-b border-line px-5 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="text-[13px] font-medium">Recent deliveries · workspace-wide</span>
        <span className="font-mono text-[11px] text-fg-muted">tail · 184k/24h</span>
        <Link to="/app/logs" className="ml-auto text-xs text-fg-muted hover:text-fg">Open logs →</Link>
      </div>
      <div className="grid grid-cols-[80px_1fr_180px_70px_70px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span><span>endpoint · event</span><span>type</span><span className="text-right">code</span><span className="text-right">lat</span><span className="text-right">result</span>
      </div>
      {recent.map((r, i) => {
        const tone = r.res === "ok" ? "text-fg-muted" : r.res === "retry" ? "text-amber" : "text-red";
        return (
          <Link key={i} to="/app/webhook" className="grid grid-cols-[80px_1fr_180px_70px_70px_70px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] hover:bg-surface-2">
            <span className="text-fg-dim">{r.ts}</span>
            <span className="truncate text-fg">{r.ep}{r.attempt && <span className="ml-2 text-fg-dim">· attempt {r.attempt}</span>}</span>
            <span className="truncate text-fg-muted">{r.evt}</span>
            <span className={`text-right ${tone}`}>{r.code}</span>
            <span className="text-right text-fg-muted">{r.lat}</span>
            <span className={`text-right ${tone}`}>{r.res}</span>
          </Link>
        );
      })}
    </div>
  );
}
