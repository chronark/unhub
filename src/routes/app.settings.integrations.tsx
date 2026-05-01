import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/integrations")({
  component: IntegrationsPage,
});

function IntegrationsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <Toolbar />
      <ConnectedGrid />
      <AvailableGrid />
      <RecentEvents />
    </div>
  );
}

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Integrations</h2>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">12</span> connected</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num">38</span> available</span>
          <span className="text-fg-dim">·</span>
          <span className="text-red"><span className="mono-num">4</span> with delivery issues</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export config</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Browse marketplace</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Connected", v: "12", delta: "+2 this week", up: true, spark: "M0,15 L20,14 L40,12 L60,11 L80,9" },
    { lbl: "Events sent · 24h", v: "8.4k", delta: "↑ 4% vs prev", up: true, spark: "M0,17 L20,15 L40,13 L60,11 L80,8" },
    { lbl: "Delivery success", v: "99.2", unit: "%", delta: "67 failures of 8.4k", spark: "M0,5 L20,5 L40,4 L60,5 L80,4" },
    { lbl: "Failing", v: "4", delta: "datadog · auth0 · …", color: "red" as const, spark: "M0,12 L20,13 L40,15 L60,16 L80,18" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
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

function Toolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {[["All", "50", true], ["Connected", "12"], ["Available", "38"], ["Failing", "4"]].map(([l, n, a]) => (
          <a key={l as string} href="#" className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
            {l}<span className="font-mono text-[10px] text-fg-dim">{n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
        Search by name or category · regex supported
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Category</a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">Sort</a>
    </div>
  );
}

type Connected = {
  id: string;
  name: string;
  initial: string;
  bg: string;
  desc: string;
  detail: string;
  sync: string;
  status: "healthy" | "syncing" | "failing";
  statusText: string;
};

const CONNECTED: Connected[] = [
  { id: "slack", name: "Slack", initial: "S", bg: "#4A154B", desc: "Send key/audit alerts to channels", detail: "chronark-team · #unkey-alerts", sync: "synced 38s ago", status: "healthy", statusText: "healthy" },
  { id: "github", name: "GitHub", initial: "G", bg: "#0D1117", desc: "Sync issues, PR comments, deploys", detail: "unkeyed/unkey · 4 repos", sync: "synced 2m ago", status: "healthy", statusText: "healthy" },
  { id: "linear", name: "Linear", initial: "L", bg: "#5E6AD2", desc: "Auto-file incidents and follow-ups", detail: "unkey-eng team · UNK project", sync: "synced 1m ago", status: "healthy", statusText: "healthy" },
  { id: "datadog", name: "Datadog", initial: "D", bg: "#632CA6", desc: "Stream logs and metrics for the gateway", detail: "production env · APM + logs", sync: "last sync 41m ago", status: "failing", statusText: "API quota exceeded" },
  { id: "pagerduty", name: "PagerDuty", initial: "P", bg: "#06AC38", desc: "Page on-call for ratelimit anomalies", detail: "P1 service · on-call rotation", sync: "synced 6m ago", status: "healthy", statusText: "healthy" },
  { id: "vercel", name: "Vercel", initial: "▲", bg: "#000000", desc: "Sync env vars and trigger redeploys", detail: "chronark team · 4 projects", sync: "synced 12m ago", status: "healthy", statusText: "healthy" },
  { id: "cal", name: "Cal.com", initial: "C", bg: "#111827", desc: "Schedule customer onboarding calls", detail: "customer-onboarding event type", sync: "synced 22m ago", status: "healthy", statusText: "healthy" },
  { id: "sentry", name: "Sentry", initial: "S", bg: "#362D59", desc: "Capture exceptions from the gateway", detail: "ingesting · 412 events/24h", sync: "synced 4s ago", status: "healthy", statusText: "ingesting" },
  { id: "auth0", name: "Auth0", initial: "A", bg: "#EB5424", desc: "Identity sync for workspace members", detail: "tenant chronark.eu.auth0.com", sync: "synced 18m ago", status: "healthy", statusText: "identity sync ok" },
  { id: "stripe", name: "Stripe", initial: "S", bg: "#635BFF", desc: "Billing events for plan changes", detail: "live mode · acct_1Q…", sync: "synced 1h ago", status: "syncing", statusText: "rate limited · backoff" },
];

function ConnectedGrid() {
  return (
    <section>
      <div className="section-eyebrow">
        <span>Connected</span>
        <span className="num">{CONNECTED.length}</span>
        <span className="rule" />
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {CONNECTED.map((c) => <ConnectedCard key={c.id} c={c} />)}
      </div>
    </section>
  );
}

function ConnectedCard({ c }: { c: Connected }) {
  const dot = c.status === "healthy" ? "bg-green" : c.status === "syncing" ? "bg-amber" : "bg-red";
  const pillCls =
    c.status === "healthy" ? "border-green/30 bg-green/[0.05] text-green" :
    c.status === "syncing" ? "border-amber/30 bg-amber/[0.05] text-amber" :
    "border-red/30 bg-red/[0.05] text-red";
  const failing = c.status === "failing";
  return (
    <div className={`relative rounded-xl border bg-surface p-4 ${failing ? "border-red/30" : "border-line"}`}>
      <div className="flex items-start gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-md font-mono text-[16px] font-semibold text-white"
          style={{ background: c.bg }}
        >
          {c.initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h4 className="text-[14px] font-medium text-fg">{c.name}</h4>
            <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${pillCls}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {c.statusText}
            </span>
          </div>
          <div className="mt-0.5 truncate text-[11px] text-fg-muted">{c.desc}</div>
          <div className="mt-1 truncate font-mono text-[10px] text-fg-dim">{c.detail}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5 text-[11px]">
        <span className="font-mono text-[10px] text-fg-dim">{c.sync}</span>
        <div className="flex items-center gap-1.5">
          <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] hover:bg-surface-2">Configure</button>
          {failing ? (
            <button className="rounded border border-red/40 bg-red/[0.06] px-2 py-0.5 text-[11px] text-red hover:bg-red/15">Reconnect</button>
          ) : (
            <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] text-fg-muted hover:text-red">Disable</button>
          )}
        </div>
      </div>
    </div>
  );
}

type Available = { id: string; name: string; initial: string; bg: string; desc: string; cat: string };

const AVAILABLE: Available[] = [
  { id: "discord", name: "Discord", initial: "D", bg: "#5865F2", desc: "Post events to community channels", cat: "chat" },
  { id: "teams", name: "MS Teams", initial: "T", bg: "#5059C9", desc: "Post events to Teams channels", cat: "chat" },
  { id: "notion", name: "Notion", initial: "N", bg: "#000000", desc: "Mirror runbooks and incident docs", cat: "docs" },
  { id: "jira", name: "Jira", initial: "J", bg: "#0052CC", desc: "Auto-create incidents in Jira", cat: "tracker" },
  { id: "asana", name: "Asana", initial: "A", bg: "#F06A6A", desc: "Sync follow-ups to project tasks", cat: "tracker" },
  { id: "pivotal", name: "Pivotal Tracker", initial: "P", bg: "#37AECA", desc: "Story sync from incidents", cat: "tracker" },
  { id: "opsgenie", name: "OpsGenie", initial: "O", bg: "#172B4D", desc: "Alternate paging provider", cat: "paging" },
  { id: "victor", name: "VictorOps", initial: "V", bg: "#FA8C16", desc: "On-call rotations and alerts", cat: "paging" },
  { id: "stripe-bil", name: "Stripe Billing", initial: "$", bg: "#635BFF", desc: "Usage-based billing exports", cat: "billing" },
  { id: "qb", name: "Quickbooks", initial: "Q", bg: "#2CA01C", desc: "Push invoices to bookkeeping", cat: "billing" },
  { id: "salesforce", name: "Salesforce", initial: "S", bg: "#00A1E0", desc: "Sync customers to opportunities", cat: "crm" },
  { id: "hubspot", name: "Hubspot", initial: "H", bg: "#FF7A59", desc: "Push customer events", cat: "crm" },
  { id: "zapier", name: "Zapier", initial: "Z", bg: "#FF4A00", desc: "Connect to 6,000+ apps", cat: "automation" },
  { id: "make", name: "Make", initial: "M", bg: "#6D00CC", desc: "Visual automation builder", cat: "automation" },
  { id: "n8n", name: "n8n", initial: "n", bg: "#EA4B71", desc: "Self-hosted automation", cat: "automation" },
  { id: "tines", name: "Tines", initial: "T", bg: "#19191C", desc: "Security automation runbooks", cat: "automation" },
];

function AvailableGrid() {
  return (
    <section>
      <div className="section-eyebrow">
        <span>Available</span>
        <span className="num">{AVAILABLE.length}+</span>
        <span className="rule" />
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {AVAILABLE.map((a) => (
          <div key={a.id} className="rounded-xl border border-line bg-surface p-3.5 hover:border-line-strong">
            <div className="flex items-start gap-2.5">
              <span
                className="grid size-8 shrink-0 place-items-center rounded-md font-mono text-[13px] font-semibold text-white"
                style={{ background: a.bg }}
              >
                {a.initial}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="truncate text-[13px] font-medium text-fg">{a.name}</h4>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{a.cat}</span>
                </div>
                <div className="mt-0.5 line-clamp-2 text-[11px] text-fg-muted">{a.desc}</div>
              </div>
            </div>
            <button className="mt-3 w-full rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[11px] font-medium hover:bg-line-strong">+ Connect</button>
          </div>
        ))}
      </div>
    </section>
  );
}

type Event = { ts: string; integration: string; bg: string; initial: string; type: string; status: "ok" | "fail" | "info"; detail: string };

const EVENTS: Event[] = [
  { ts: "10:42:18", integration: "Slack", bg: "#4A154B", initial: "S", type: "message.posted", status: "ok", detail: "#unkey-alerts · key.revoked notice" },
  { ts: "10:41:54", integration: "Datadog", bg: "#632CA6", initial: "D", type: "metric.push", status: "fail", detail: "API quota exceeded · 429 from datadoghq.com" },
  { ts: "10:40:21", integration: "GitHub", bg: "#0D1117", initial: "G", type: "issue.commented", status: "ok", detail: "unkeyed/unkey#2418 · auto-comment from audit" },
  { ts: "10:38:08", integration: "Linear", bg: "#5E6AD2", initial: "L", type: "issue.created", status: "ok", detail: "UNK-928 · ratelimit anomaly on identity_84" },
  { ts: "10:36:42", integration: "Sentry", bg: "#362D59", initial: "S", type: "event.captured", status: "ok", detail: "ingest · 14 events / batch" },
  { ts: "10:34:11", integration: "Stripe", bg: "#635BFF", initial: "S", type: "webhook.delivered", status: "info", detail: "rate-limited · backoff 12s" },
  { ts: "10:32:48", integration: "PagerDuty", bg: "#06AC38", initial: "P", type: "incident.acknowledged", status: "ok", detail: "P-2842 · ack by chronark on rotation A" },
  { ts: "10:30:18", integration: "Datadog", bg: "#632CA6", initial: "D", type: "metric.push", status: "fail", detail: "API quota exceeded · 429" },
];

function RecentEvents() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Recent integration events</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 8 events · sync, deliveries, failures</div>
        </div>
        <div className="flex gap-2">
          <a href="#" className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:text-fg">All</a>
          <a href="#" className="rounded border border-red/30 bg-red/[0.04] px-2.5 py-1 font-mono text-[10px] text-red">Failed only</a>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⤓ Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[110px_180px_180px_1fr_90px] gap-3 border-b border-line bg-surface-2 px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>integration</span>
        <span>type</span>
        <span>detail</span>
        <span className="text-right">status</span>
      </div>
      {EVENTS.map((e, i) => {
        const tone = e.status === "ok" ? "text-fg-muted" : e.status === "fail" ? "text-red" : "text-amber";
        const dot = e.status === "ok" ? "bg-fg-muted" : e.status === "fail" ? "bg-red" : "bg-amber";
        return (
          <div key={i} className="grid grid-cols-[110px_180px_180px_1fr_90px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
            <span className="mono-num font-mono text-[10px] text-fg-dim">{e.ts}</span>
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="grid size-4 shrink-0 place-items-center rounded-sm font-mono text-[9px] text-white" style={{ background: e.bg }}>{e.initial}</span>
              <span className="truncate text-fg">{e.integration}</span>
            </span>
            <span className="truncate font-mono text-[11px] text-fg-muted">{e.type}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{e.detail}</span>
            <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${tone}`}>
              <span className={`size-1 rounded-full ${dot}`} />
              {e.status}
            </span>
          </div>
        );
      })}
    </section>
  );
}
