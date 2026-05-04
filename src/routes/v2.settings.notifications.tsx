import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-14 pb-16">
      <Header />
      <Insight />
      <Channels />
      <Matrix />
      <QuietHours />
      <PerMember />
      <RecentFeed />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Settings · Notifications
        </span>
        <h1 className="text-[28px] font-semibold leading-[1.05] tracking-tight">
          Where Unkey pings you.
        </h1>
        <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">
          Personal preferences for chronark. Choose which events fire, on which channels, and when
          to stay quiet.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Save preferences
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Reset to defaults
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   LEAD INSIGHT
   ========================================================================= */

function Insight() {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-line bg-surface px-7 py-6">
      <div className="flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-green" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          Last 7 days
        </span>
      </div>
      <p className="max-w-3xl text-[18px] leading-snug tracking-tight">
        <span className="font-mono mono-num text-fg">1,429</span> notifications delivered across{" "}
        <span className="font-mono mono-num text-fg">3</span> channels.{" "}
        <span className="text-fg-muted">
          One Slack send was rate-limited; everything else landed.
        </span>
      </p>
      <div className="grid grid-cols-2 gap-x-10 gap-y-5 pt-2 sm:grid-cols-4">
        {[
          ["Email", "94", "94 attempted"],
          ["Slack", "47", "48 attempted"],
          ["Webhook", "1,284", "1,287 attempted"],
          ["Push", "—", "beta · not enrolled"],
        ].map(([label, value, sub]) => (
          <div key={label} className="flex flex-col gap-1.5">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              {label}
            </span>
            <span className="font-mono text-[22px] font-semibold leading-none tracking-tight mono-num">
              {value}
            </span>
            <span className="text-[12px] text-fg-muted">{sub}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   CHANNELS
   ========================================================================= */

function Channels() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Channels"
        title="Delivery destinations"
        meta="3 connected"
      />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <ChannelCard
          name="Email"
          status="on"
          primary="chronark@unkey.com"
          secondary="Personal · verified Mar 14, 2026"
          rows={[
            ["Sender", "no-reply@unkey.com"],
            ["Last sent", "12 minutes ago"],
            ["7d delivered", "94 / 94"],
          ]}
        />
        <ChannelCard
          name="Slack"
          status="on"
          primary="#unkey-alerts"
          secondary="chronark-team workspace · bot installed"
          rows={[
            ["Workspace", "chronark-team.slack.com"],
            ["Last sent", "3 minutes ago"],
            ["7d delivered", "47 / 48"],
          ]}
          warn="1 send rate-limited in last 7d"
        />
        <ChannelCard
          name="Webhook"
          status="on"
          primary="2 active endpoints"
          secondary="HMAC-signed · custom retry policy"
          linkText="Manage in webhooks"
          link="/v2/webhooks"
          rows={[
            ["Endpoints", "2 active · 1 paused"],
            ["Last sent", "now"],
            ["7d delivered", "1,284 / 1,287"],
            ["Avg latency", "184ms p95"],
          ]}
        />
      </div>
    </section>
  );
}

function ChannelCard({
  name,
  status,
  primary,
  secondary,
  rows,
  warn,
  link,
  linkText,
}: {
  name: string;
  status: "on" | "off";
  primary: string;
  secondary: string;
  rows: [string, string][];
  warn?: string;
  link?: string;
  linkText?: string;
}) {
  const on = status === "on";
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface px-6 py-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] ${
              on ? "text-green" : "text-fg-dim"
            }`}
          >
            <span className={`size-1 rounded-full ${on ? "bg-green" : "bg-fg-dim"}`} />
            {on ? "Active" : "Off"}
          </span>
          <h3 className="text-[18px] font-semibold leading-none tracking-tight">{name}</h3>
        </div>
        <Toggle on={on} />
      </div>

      <div className="flex flex-col gap-1">
        <div className="truncate font-mono text-[13px] text-fg">{primary}</div>
        <div className="truncate text-[12px] text-fg-muted">{secondary}</div>
      </div>

      <dl className="flex flex-col gap-2.5 border-t border-line pt-5 text-[13px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3">
            <dt className="text-fg-muted">{k}</dt>
            <dd className="font-mono mono-num text-fg">{v}</dd>
          </div>
        ))}
      </dl>

      {warn && (
        <div className="rounded-lg border border-amber/30 bg-amber/[0.05] px-3 py-2 text-[12px] text-amber">
          {warn}
        </div>
      )}

      <div className="flex items-center justify-between pt-1">
        <button className="text-[13px] font-medium text-fg hover:text-fg-muted">
          Send test
        </button>
        {link && linkText ? (
          <Link to={link} className="text-[13px] text-fg-muted hover:text-fg">
            {linkText} →
          </Link>
        ) : (
          <button className="text-[13px] text-fg-muted hover:text-fg">Configure →</button>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   SUBSCRIPTION MATRIX
   ========================================================================= */

type Channel = "email" | "slack" | "webhook" | "push";

type EventRow = {
  id: string;
  label: string;
  hint: string;
  defaults: Record<Channel, boolean>;
  severity?: "info" | "warn" | "alert";
};

type EventGroup = { id: string; label: string; events: EventRow[] };

const GROUPS: EventGroup[] = [
  {
    id: "security",
    label: "Security",
    events: [
      { id: "leaked_key", label: "Leaked key detected", hint: "Public scrape match (GitHub, Discord, Pastebin)", severity: "alert", defaults: { email: true, slack: true, webhook: true, push: true } },
      { id: "suspicious_login", label: "Suspicious login", hint: "Score > 0.6 from anomaly model", severity: "alert", defaults: { email: true, slack: true, webhook: false, push: true } },
      { id: "brute_force", label: "Brute-force detected", hint: "≥ 10 failed attempts within 30s on a single user", severity: "alert", defaults: { email: true, slack: true, webhook: true, push: false } },
      { id: "geo_drift", label: "Suspicious geo change", hint: "Impossible-travel velocity > 600 km/h", severity: "warn", defaults: { email: true, slack: true, webhook: false, push: false } },
      { id: "tfa_off", label: "Member 2FA disabled", hint: "Any member turns off 2FA", severity: "warn", defaults: { email: true, slack: true, webhook: false, push: false } },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    events: [
      { id: "burn_50", label: "50% quota burn", hint: "Halfway through monthly quota", severity: "info", defaults: { email: true, slack: false, webhook: false, push: false } },
      { id: "burn_80", label: "80% quota burn", hint: "Soft warning threshold", severity: "warn", defaults: { email: true, slack: false, webhook: false, push: false } },
      { id: "burn_100", label: "100% quota burn", hint: "Soft cap exceeded — overage rate kicks in", severity: "alert", defaults: { email: true, slack: false, webhook: false, push: false } },
      { id: "payment_failed", label: "Payment failed", hint: "Stripe card declined or 3DS required", severity: "alert", defaults: { email: true, slack: false, webhook: false, push: false } },
      { id: "card_expiring", label: "Card expiring soon", hint: "Within 30 days", severity: "warn", defaults: { email: true, slack: false, webhook: false, push: false } },
      { id: "invoice_issued", label: "Invoice issued", hint: "Monthly invoice posted", severity: "info", defaults: { email: true, slack: false, webhook: false, push: false } },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    events: [
      { id: "deploy_ok", label: "Deploy succeeded", hint: "Production deploy completed", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "deploy_fail", label: "Deploy failed", hint: "Build or runtime check failed", severity: "alert", defaults: { email: false, slack: true, webhook: true, push: false } },
      { id: "db_lag", label: "Database lag spike", hint: "Replica lag > 5s for 60s", severity: "warn", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "kv_failover", label: "KV namespace failover", hint: "Region failover triggered", severity: "warn", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "region_degraded", label: "Region degraded", hint: "Provider reports degraded service", severity: "warn", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "drain_backlog", label: "Drain backlog growing", hint: "Drain lag > 1 minute sustained", severity: "warn", defaults: { email: false, slack: true, webhook: false, push: false } },
    ],
  },
  {
    id: "gateway",
    label: "Gateway",
    events: [
      { id: "fw_high", label: "Firewall rule triggered (high severity)", hint: "Block / challenge action fired", severity: "warn", defaults: { email: false, slack: true, webhook: true, push: false } },
      { id: "fw_new", label: "New rule deployed", hint: "Rule added to enforcing mode", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "fw_promoted", label: "Rule in shadow promoted", hint: "Shadow → enforce graduation", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "block_spike", label: "Block spike", hint: "Block rate > 10× baseline", severity: "alert", defaults: { email: true, slack: true, webhook: true, push: false } },
    ],
  },
  {
    id: "workspace",
    label: "Workspace",
    events: [
      { id: "member_invited", label: "Member invited", hint: "Invite sent", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "member_joined", label: "Member joined", hint: "Invite accepted", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "role_changed", label: "Role changed", hint: "Member role updated", severity: "info", defaults: { email: false, slack: true, webhook: false, push: false } },
      { id: "member_removed", label: "Member removed", hint: "Member kicked or left", severity: "warn", defaults: { email: false, slack: true, webhook: false, push: false } },
    ],
  },
  {
    id: "audit",
    label: "Audit",
    events: [
      { id: "anomaly", label: "Anomaly detected", hint: "Audit anomaly model > 0.7 score", severity: "warn", defaults: { email: true, slack: true, webhook: false, push: false } },
      { id: "bulk_export", label: "Bulk export", hint: "Audit log export > 50k events", severity: "info", defaults: { email: true, slack: false, webhook: false, push: false } },
    ],
  },
];

function Matrix() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Subscriptions"
        title="What fires where"
        description="Pick which channels deliver each event. Defaults are workspace-recommended."
        meta="25 events · 4 channels"
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_64px_64px_64px_64px] gap-3 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          <span>Event</span>
          <span className="text-center">Email</span>
          <span className="text-center">Slack</span>
          <span className="text-center">Webhook</span>
          <span className="text-center">Push</span>
        </div>

        {GROUPS.map((g) => (
          <div key={g.id}>
            <div className="border-b border-line px-6 pb-2 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              {g.label}{" "}
              <span className="text-fg-dim">· {g.events.length}</span>
            </div>
            {g.events.map((e) => (
              <div
                key={e.id}
                className="grid grid-cols-[1fr_64px_64px_64px_64px] items-center gap-3 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-medium">{e.label}</span>
                    {e.severity && e.severity !== "info" && (
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider ${
                          e.severity === "alert" ? "text-red" : "text-amber"
                        }`}
                      >
                        {e.severity}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[13px] text-fg-muted">{e.hint}</div>
                </div>
                <Cell on={e.defaults.email} />
                <Cell on={e.defaults.slack} />
                <Cell on={e.defaults.webhook} />
                <Cell on={e.defaults.push} placeholder />
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-[13px] text-fg-muted">
        <span>Push delivery is in beta — install the iOS / Android app to enable.</span>
        <button className="text-fg hover:text-fg-muted">
          Subscribe to all in this view →
        </button>
      </div>
    </section>
  );
}

function Cell({ on, placeholder }: { on: boolean; placeholder?: boolean }) {
  if (placeholder) {
    return (
      <div className="flex justify-center">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">soon</span>
      </div>
    );
  }
  return (
    <div className="flex justify-center">
      <Toggle on={on} />
    </div>
  );
}

/* =========================================================================
   QUIET HOURS
   ========================================================================= */

function QuietHours() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Quiet hours"
        title="When to stay silent"
        description="Suppress non-critical channels on a schedule. Severity alerts always page through."
      />

      <div className="rounded-2xl border border-line bg-surface px-7 py-6">
        <div className="flex items-center justify-between border-b border-line pb-5">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-green" />
            <span className="text-[14px] font-medium">Quiet hours enabled</span>
          </div>
          <Toggle on />
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 pt-6 lg:grid-cols-3">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              Schedule
            </span>
            <div className="flex items-center gap-3">
              <input
                defaultValue="22:00"
                className="w-24 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[14px] text-fg outline-none focus:border-fg-muted"
              />
              <span className="text-fg-dim">→</span>
              <input
                defaultValue="08:00"
                className="w-24 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[14px] text-fg outline-none focus:border-fg-muted"
              />
            </div>
            <span className="text-[13px] text-fg-muted">
              10 hours of quiet · suppresses Slack + push
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              Weekend pause
            </span>
            <div className="flex items-center gap-3">
              <Toggle on />
              <span className="text-[14px] text-fg">Sat & Sun · all day</span>
            </div>
            <span className="text-[13px] text-fg-muted">
              Critical alerts still fire. Billing emails delayed to Monday 09:00.
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              Timezone
            </span>
            <select className="w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[14px] text-fg outline-none focus:border-fg-muted">
              <option>Europe/Berlin · CEST (UTC+2)</option>
              <option>UTC</option>
              <option>America/New_York · EDT (UTC−4)</option>
              <option>America/Los_Angeles · PDT (UTC−7)</option>
            </select>
            <span className="text-[13px] text-fg-muted">
              Defaults to your workspace timezone.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PER-MEMBER OVERRIDES
   ========================================================================= */

function PerMember() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead eyebrow="Team" title="Per-member overrides" />

      <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-line bg-surface px-7 py-6">
        <div className="flex max-w-xl flex-col gap-2">
          <p className="text-[16px] leading-snug">
            <span className="font-mono mono-num text-fg">3 of 5</span> members have customised their
            preferences.
          </p>
          <p className="text-[13px] text-fg-muted">
            Members can tune their own settings. As an admin, audit who has overrides and push new
            defaults.
          </p>
        </div>
        <Link
          to="/v2/settings/members"
          className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Open team settings →
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   RECENT FEED
   ========================================================================= */

const FEED: {
  ts: string;
  event: string;
  channels: string[];
  status: "delivered" | "failed" | "throttled";
  detail: string;
}[] = [
  { ts: "2 min ago", event: "Block spike", channels: ["email", "slack", "webhook"], status: "delivered", detail: "production-api · 12.4× baseline" },
  { ts: "14 min ago", event: "Deploy succeeded", channels: ["slack"], status: "delivered", detail: "production-api · v412 by chronark" },
  { ts: "32 min ago", event: "Suspicious login", channels: ["email", "slack"], status: "delivered", detail: "Flo4604 from Singapore — blocked" },
  { ts: "1 h ago", event: "Drain backlog growing", channels: ["slack"], status: "failed", detail: "Slack rate-limited (429) · retry in 5m" },
  { ts: "2 h ago", event: "Database lag spike", channels: ["slack"], status: "delivered", detail: "db_main · 7.2s lag for 84s" },
  { ts: "3 h ago", event: "Member invited", channels: ["slack"], status: "delivered", detail: "perkinsjr → ops@chronark.com" },
  { ts: "4 h ago", event: "Card expiring soon", channels: ["email"], status: "delivered", detail: "•••• 4242 expires Jul 2026" },
  { ts: "yesterday", event: "Firewall rule triggered", channels: ["slack", "webhook"], status: "delivered", detail: "rule fw_block_tor · 412 hits" },
  { ts: "yesterday", event: "Anomaly detected", channels: ["email", "slack"], status: "throttled", detail: "Slack threaded · paged once per hour" },
  { ts: "yesterday", event: "Deploy failed", channels: ["slack", "webhook"], status: "delivered", detail: "production-api build #8141 · ETIMEDOUT" },
  { ts: "2 days ago", event: "Quota burn 80%", channels: ["email"], status: "delivered", detail: "Verifications · 80% of monthly cap" },
  { ts: "2 days ago", event: "Member 2FA disabled", channels: ["email", "slack"], status: "delivered", detail: "Flo4604 · re-enrolled within 4h" },
];

function RecentFeed() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Activity"
        title="Recent deliveries"
        description="Last 12 notifications across all channels."
        action={
          <Link to="/v2/audit" className="text-[13px] text-fg-muted hover:text-fg">
            Full history →
          </Link>
        }
      />

      <div className="rounded-2xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_180px_120px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          <span>Time</span>
          <span>Event</span>
          <span>Channels</span>
          <span className="text-right">Status</span>
        </div>
        {FEED.map((f, i) => (
          <div
            key={i}
            className="grid grid-cols-[110px_1fr_180px_120px] items-start gap-4 border-b border-line px-6 py-4 last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono mono-num text-[13px] text-fg-muted">{f.ts}</span>
            <div className="min-w-0">
              <div className="truncate text-[14px] font-medium">{f.event}</div>
              <div className="mt-1 truncate text-[13px] text-fg-muted">{f.detail}</div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {f.channels.map((c) => (
                <span
                  key={c}
                  className="font-mono text-[12px] text-fg-muted"
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="flex justify-end">
              <span
                className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                  f.status === "delivered"
                    ? "text-green"
                    : f.status === "failed"
                      ? "text-red"
                      : "text-amber"
                }`}
              >
                <span
                  className={`size-1 rounded-full ${
                    f.status === "delivered"
                      ? "bg-green"
                      : f.status === "failed"
                        ? "bg-red"
                        : "bg-amber"
                  }`}
                />
                {f.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function SectionHead({
  eyebrow,
  title,
  description,
  meta,
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="flex flex-col gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
          {eyebrow}
        </span>
        <h2 className="text-[24px] font-semibold leading-[1.1] tracking-tight">{title}</h2>
        {description && (
          <p className="max-w-2xl text-[14px] leading-relaxed text-fg-muted">{description}</p>
        )}
      </div>
      {(meta || action) && (
        <div className="flex items-center gap-4">
          {meta && (
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">
              {meta}
            </span>
          )}
          {action}
        </div>
      )}
    </div>
  );
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className={`relative inline-flex h-[18px] w-[32px] shrink-0 items-center rounded-full border transition-colors ${
        on ? "border-green/40 bg-green/20" : "border-line-strong bg-surface-2"
      }`}
    >
      <span
        className={`block size-3 rounded-full transition-transform ${
          on ? "translate-x-[15px] bg-green" : "translate-x-[2px] bg-fg-dim"
        }`}
      />
    </span>
  );
}
