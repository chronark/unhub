import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/integrations")({
  component: IntegrationsPage,
});

function IntegrationsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-14">
      <Header />
      <Insight />
      <ConnectedSection />
      <AvailableSection />
      <EventsSection />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
            Settings
          </div>
          <h1 className="mt-3 text-[28px] font-semibold leading-[1.05] tracking-tighter">
            Integrations
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Connect Unkey to the rest of your stack. Route alerts, mirror audit events,
            and stream metrics to the tools your team already lives in.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Export config
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Browse marketplace
          </button>
        </div>
      </div>
    </section>
  );
}

function Insight() {
  return (
    <section className="flex flex-col gap-8">
      <div className="flex items-start gap-4 rounded-xl border border-amber/30 bg-amber/[0.04] px-6 py-5">
        <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber" />
        <div className="min-w-0 flex-1">
          <div className="text-[16px] font-medium tracking-tight text-fg">
            4 integrations are failing delivery
          </div>
          <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
            Datadog, Auth0, Stripe, and one other connector have failed deliveries in
            the last hour. Most are quota or token related and resolve on reconnect.
          </p>
          <a
            href="#"
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-amber hover:underline"
          >
            Review failing
            <span aria-hidden>{"->"}</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-10 gap-y-8 lg:grid-cols-4">
        <Stat label="Connected" value="12" delta="+2 this week" tone="green" />
        <Stat label="Events · 24h" value="8.4k" delta="+4% vs prev" tone="green" />
        <Stat label="Delivery success" value="99.2" unit="%" delta="67 of 8.4k failed" />
        <Stat label="Failing" value="4" delta="datadog · auth0 · …" tone="red" />
      </div>
    </section>
  );
}

function Stat({
  label,
  value,
  unit,
  delta,
  tone,
}: {
  label: string;
  value: string;
  unit?: string;
  delta: string;
  tone?: "green" | "red";
}) {
  const valueTone = tone === "red" ? "text-red" : "text-fg";
  const deltaTone =
    tone === "green" ? "text-green" : tone === "red" ? "text-red" : "text-fg-muted";
  return (
    <div className="flex flex-col gap-2">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        {label}
      </div>
      <div
        className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${valueTone}`}
      >
        {value}
        {unit && (
          <span className="ml-0.5 text-[14px] font-normal text-fg-muted">{unit}</span>
        )}
      </div>
      <div className={`mono-num text-[11px] ${deltaTone}`}>{delta}</div>
    </div>
  );
}

function Eyebrow({
  label,
  count,
  caption,
}: {
  label: string;
  count?: string;
  caption?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-6">
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          {label}
        </span>
        {count && (
          <span className="mono-num text-[11px] text-fg-muted">{count}</span>
        )}
      </div>
      {caption && (
        <span className="text-[13px] text-fg-muted">{caption}</span>
      )}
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

function ConnectedSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Connected"
        count={String(CONNECTED.length)}
        caption="Active connectors sending or receiving data"
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CONNECTED.map((c) => (
          <ConnectedCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}

function ConnectedCard({ c }: { c: Connected }) {
  const dot =
    c.status === "healthy" ? "bg-green" : c.status === "syncing" ? "bg-amber" : "bg-red";
  const tone =
    c.status === "healthy"
      ? "text-green"
      : c.status === "syncing"
      ? "text-amber"
      : "text-red";
  const failing = c.status === "failing";
  return (
    <div
      className={`flex flex-col gap-5 rounded-xl border bg-surface p-5 ${
        failing ? "border-red/40" : "border-line"
      }`}
    >
      <div className="flex items-start gap-3.5">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-md font-mono text-[16px] font-semibold text-white"
          style={{ background: c.bg }}
        >
          {c.initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[16px] font-medium tracking-tight text-fg">{c.name}</h3>
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${tone}`}
            >
              <span className={`size-1.5 rounded-full ${dot}`} />
              {c.statusText}
            </span>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-fg-muted">{c.desc}</p>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          Workspace
        </span>
        <span className="truncate font-mono text-[12px] text-fg-muted">{c.detail}</span>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4">
        <span className="mono-num font-mono text-[11px] text-fg-dim">{c.sync}</span>
        <div className="flex items-center gap-2">
          <button className="text-[12px] text-fg-muted hover:text-fg">Configure</button>
          <span className="text-fg-dim">·</span>
          {failing ? (
            <button className="text-[12px] text-red hover:underline">Reconnect</button>
          ) : (
            <button className="text-[12px] text-fg-muted hover:text-red">Disable</button>
          )}
        </div>
      </div>
    </div>
  );
}

type Available = {
  id: string;
  name: string;
  initial: string;
  bg: string;
  desc: string;
  cat: string;
};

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

function AvailableSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Available"
        count={`${AVAILABLE.length}+`}
        caption="38 connectors across chat, tracking, paging, billing, CRM, automation"
      />
      <div className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-3 xl:grid-cols-4">
        {AVAILABLE.map((a) => (
          <a
            key={a.id}
            href="#"
            className="group flex items-start gap-3 border-b border-line pb-5 hover:border-line-strong"
          >
            <span
              className="grid size-9 shrink-0 place-items-center rounded-md font-mono text-[14px] font-semibold text-white"
              style={{ background: a.bg }}
            >
              {a.initial}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="truncate text-[14px] font-medium text-fg">{a.name}</h4>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
                  {a.cat}
                </span>
              </div>
              <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-fg-muted">
                {a.desc}
              </p>
              <span className="mt-2.5 inline-block text-[12px] text-fg-muted group-hover:text-fg">
                Connect
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

type Event = {
  ts: string;
  integration: string;
  bg: string;
  initial: string;
  type: string;
  status: "ok" | "fail" | "info";
  detail: string;
};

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

function EventsSection() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow
        label="Recent activity"
        count="8"
        caption="Sync, deliveries, and failures from the last hour"
      />

      <div className="flex items-center gap-2">
        <a
          href="#"
          className="rounded-full border border-line-strong bg-surface px-3 py-1 text-[12px] font-medium text-fg hover:bg-surface-2"
        >
          All
        </a>
        <a
          href="#"
          className="rounded-full border border-line bg-transparent px-3 py-1 text-[12px] text-red hover:border-red/40"
        >
          Failed only
        </a>
        <button className="ml-auto text-[12px] text-fg-muted hover:text-fg">
          Export
        </button>
      </div>

      <div className="grid grid-cols-[88px_140px_1fr_72px] gap-4 border-b border-line pb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">
        <span>Time</span>
        <span>Integration</span>
        <span>Detail</span>
        <span className="text-right">Status</span>
      </div>

      <div className="flex flex-col">
        {EVENTS.map((e, i) => {
          const tone =
            e.status === "ok"
              ? "text-fg-muted"
              : e.status === "fail"
              ? "text-red"
              : "text-amber";
          const dot =
            e.status === "ok"
              ? "bg-fg-muted"
              : e.status === "fail"
              ? "bg-red"
              : "bg-amber";
          return (
            <div
              key={i}
              className="grid grid-cols-[88px_140px_1fr_72px] items-baseline gap-4 border-b border-line py-4"
            >
              <span className="mono-num font-mono text-[12px] text-fg-dim">
                {e.ts}
              </span>
              <span className="flex min-w-0 items-center gap-2">
                <span
                  className="grid size-4 shrink-0 place-items-center rounded-sm font-mono text-[9px] text-white"
                  style={{ background: e.bg }}
                >
                  {e.initial}
                </span>
                <span className="truncate text-[13px] text-fg">{e.integration}</span>
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <span className="truncate font-mono text-[12px] text-fg">{e.type}</span>
                <span className="truncate font-mono text-[11px] text-fg-dim">
                  {e.detail}
                </span>
              </div>
              <span
                className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] ${tone}`}
              >
                <span className={`size-1.5 rounded-full ${dot}`} />
                {e.status}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
