import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/notifications")({
  component: NotificationsPage,
});

function NotificationsPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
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
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Notifications</h2>
        <div className="mt-1.5 text-xs text-fg-muted">
          Configure how and where you get pinged. Personal preferences for chronark.
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Reset to defaults
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Save preferences
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   CHANNELS
   ========================================================================= */

function Channels() {
  return (
    <section>
      <div className="section-eyebrow">
        <span>Channels</span>
        <span className="rule" />
        <span className="num">3</span>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <ChannelCard
          name="Email"
          status="on"
          icon="@"
          primary="chronark@unkey.com"
          secondary="Personal · verified Mar 2026"
          rows={[
            ["Verified", "Mar 14, 2026"],
            ["Sender", "no-reply@unkey.com"],
            ["Last sent", "12 minutes ago"],
            ["7d delivered", "94 / 94"],
          ]}
        />
        <ChannelCard
          name="Slack"
          status="on"
          icon="#"
          primary="#unkey-alerts"
          secondary="chronark-team workspace · bot installed"
          rows={[
            ["Bot scope", "chat:write, channels:read"],
            ["Workspace", "chronark-team.slack.com"],
            ["Last sent", "3 minutes ago"],
            ["7d delivered", "47 / 48"],
          ]}
          warn="1 send rate-limited in last 7d"
        />
        <ChannelCard
          name="Webhook"
          status="on"
          icon="↗"
          primary="2 active endpoints"
          secondary="HMAC-signed · custom retry policy"
          linkText="Manage in webhooks →"
          link="/app/webhooks"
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
  icon,
  primary,
  secondary,
  rows,
  warn,
  link,
  linkText,
}: {
  name: string;
  status: "on" | "off";
  icon: string;
  primary: string;
  secondary: string;
  rows: [string, string][];
  warn?: string;
  link?: string;
  linkText?: string;
}) {
  const on = status === "on";
  return (
    <div className="flex flex-col rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-line-strong bg-surface-2 font-mono text-[13px] text-fg-muted">
            {icon}
          </span>
          <div className="min-w-0">
            <div className="text-[14px] font-semibold">{name}</div>
            <div
              className={`mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${
                on ? "text-green" : "text-fg-dim"
              }`}
            >
              <span className={`size-1 rounded-full ${on ? "bg-green" : "bg-fg-dim"}`} />
              {on ? "active" : "off"}
            </div>
          </div>
        </div>
        <Toggle on={on} />
      </div>
      <div className="mt-3 border-t border-line pt-3">
        <div className="truncate font-mono text-[12px] text-fg">{primary}</div>
        <div className="mt-0.5 truncate text-[11px] text-fg-muted">{secondary}</div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-y-1.5 text-[11px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-center justify-between gap-3">
            <span className="text-fg-muted">{k}</span>
            <span className="font-mono text-fg">{v}</span>
          </div>
        ))}
      </div>
      {warn && (
        <div className="mt-3 rounded-md border border-amber/30 bg-amber/[0.05] px-2.5 py-1.5 text-[11px] text-amber">
          ⚠ {warn}
        </div>
      )}
      <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] font-medium hover:bg-surface-2">
          Send test
        </button>
        {link && linkText ? (
          <Link to={link} className="text-[11px] text-fg-muted hover:text-fg">
            {linkText}
          </Link>
        ) : (
          <button className="text-[11px] text-fg-muted hover:text-fg">Configure</button>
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
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-end justify-between border-b border-line px-5 py-4">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight">Per-event subscriptions</h3>
          <div className="mt-0.5 text-[12px] text-fg-muted">
            Pick which channels fire for each event. Defaults shown are workspace-recommended for chronark.
          </div>
        </div>
        <div className="text-[11px] text-fg-muted">
          <span className="mono-num text-fg">25</span> events ·{" "}
          <span className="mono-num text-fg">4</span> channels
        </div>
      </div>

      <div className="grid grid-cols-[1fr_60px_60px_60px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>event</span>
        <span className="text-center">email</span>
        <span className="text-center">slack</span>
        <span className="text-center">webhook</span>
        <span className="text-center">push</span>
      </div>

      {GROUPS.map((g) => (
        <div key={g.id}>
          <div className="border-b border-line bg-canvas/40 px-5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">
            {g.label}{" "}
            <span className="text-fg-dim">
              · {g.events.length} event{g.events.length === 1 ? "" : "s"}
            </span>
          </div>
          {g.events.map((e) => (
            <div
              key={e.id}
              className="grid grid-cols-[1fr_60px_60px_60px_60px] items-center gap-3 border-b border-line bg-surface px-5 py-2.5 last:border-b-0 hover:bg-surface-2"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[12px]">
                  <span className="font-medium">{e.label}</span>
                  {e.severity && (
                    <span
                      className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                        e.severity === "alert"
                          ? "border-red/30 bg-red/[0.05] text-red"
                          : e.severity === "warn"
                            ? "border-amber/30 bg-amber/[0.05] text-amber"
                            : "border-line-strong bg-surface-2 text-fg-muted"
                      }`}
                    >
                      {e.severity}
                    </span>
                  )}
                </div>
                <div className="mt-0.5 text-[11px] text-fg-muted">{e.hint}</div>
              </div>
              <Cell on={e.defaults.email} />
              <Cell on={e.defaults.slack} />
              <Cell on={e.defaults.webhook} />
              <Cell on={e.defaults.push} placeholder />
            </div>
          ))}
        </div>
      ))}

      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-2 text-[11px] text-fg-muted">
        <span>Push delivery is in beta — install the iOS / Android app to enable.</span>
        <button className="rounded border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-canvas">
          Subscribe to all in this view
        </button>
      </div>
    </section>
  );
}

function Cell({ on, placeholder }: { on: boolean; placeholder?: boolean }) {
  if (placeholder) {
    return (
      <div className="flex justify-center">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">soon</span>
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
    <section className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight">Quiet hours</h3>
          <div className="mt-0.5 text-[12px] text-fg-muted">
            Suppress non-critical channels during quiet hours. Alerts (severity{" "}
            <span className="font-mono text-amber">alert</span>) always page through.
          </div>
        </div>
        <Toggle on />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div>
          <div className="text-[12px] font-medium">Schedule</div>
          <div className="mt-2 flex items-center gap-2">
            <input
              defaultValue="22:00"
              className="w-24 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[12px] text-fg outline-none focus:border-fg-muted"
            />
            <span className="text-fg-dim">→</span>
            <input
              defaultValue="08:00"
              className="w-24 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[12px] text-fg outline-none focus:border-fg-muted"
            />
          </div>
          <div className="mt-2 text-[11px] text-fg-muted">10 hours of quiet · suppresses Slack + push</div>
        </div>

        <div>
          <div className="text-[12px] font-medium">Weekend pause</div>
          <div className="mt-2 flex items-center gap-2">
            <Toggle on />
            <span className="text-[12px] text-fg-muted">Sat & Sun · all day</span>
          </div>
          <div className="mt-2 text-[11px] text-fg-muted">
            Critical alerts still fire. Billing emails delayed to Monday 09:00.
          </div>
        </div>

        <div>
          <div className="text-[12px] font-medium">Timezone</div>
          <select className="mt-2 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted">
            <option>Europe/Berlin · CEST (UTC+2)</option>
            <option>UTC</option>
            <option>America/New_York · EDT (UTC−4)</option>
            <option>America/Los_Angeles · PDT (UTC−7)</option>
          </select>
          <div className="mt-2 text-[11px] text-fg-muted">Defaults to your workspace timezone.</div>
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
    <section className="flex items-center justify-between rounded-xl border border-line bg-surface px-5 py-4">
      <div>
        <div className="text-[13px] font-semibold">Per-member notification overrides</div>
        <div className="mt-0.5 text-[12px] text-fg-muted">
          Members can tune their own preferences. As an admin, you can audit who has custom settings and
          push defaults.
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span className="mono-num text-fg">3</span> / 5 customised
        </span>
        <Link
          to="/app/settings/members"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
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
    <section className="rounded-xl border border-line bg-surface">
      <div className="flex items-end justify-between border-b border-line px-5 py-4">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight">Recent notifications</h3>
          <div className="mt-0.5 text-[12px] text-fg-muted">Last 12 deliveries across all channels.</div>
        </div>
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
        >
          ↗ Full history
        </Link>
      </div>
      <div className="grid grid-cols-[100px_1fr_180px_140px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>time</span>
        <span>event</span>
        <span>channels</span>
        <span>detail</span>
        <span className="text-right">status</span>
      </div>
      {FEED.map((f, i) => (
        <div
          key={i}
          className="grid grid-cols-[100px_1fr_180px_140px_120px] items-center gap-3 border-b border-line px-5 py-2 text-[12px] last:border-b-0 hover:bg-surface-2"
        >
          <span className="font-mono text-[10px] text-fg-muted mono-num">{f.ts}</span>
          <span className="truncate font-medium">{f.event}</span>
          <div className="flex flex-wrap gap-1">
            {f.channels.map((c) => (
              <span
                key={c}
                className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted"
              >
                {c}
              </span>
            ))}
          </div>
          <span className="truncate text-[11px] text-fg-muted">{f.detail}</span>
          <div className="flex justify-end">
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider ${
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
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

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
