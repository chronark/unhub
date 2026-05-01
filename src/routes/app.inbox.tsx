import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/inbox")({
  component: InboxPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function InboxPage() {
  return (
    <>
      <Header />
      <ActionBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_380px]">
        <Filters />
        <CenterColumn />
        <DetailPane />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Inbox</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="mono-num text-fg">47</span> unread</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-amber">14</span> needing your attention</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-cyan">3</span> mentions</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⌘K Search
        </button>
        <Link
          to="/app/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Open in Audit
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   ACTION BAR — tabs + bulk actions
   ========================================================================= */

function ActionBar() {
  const tabs: Array<[string, number, boolean]> = [
    ["Unread", 47, true],
    ["Mentions", 3, false],
    ["Assigned", 14, false],
    ["Following", 22, false],
    ["Archive", 412, false],
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3 py-2.5">
      <div className="flex flex-wrap items-center gap-1">
        {tabs.map(([n, c, on]) => (
          <button
            key={n}
            className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] ${
              on
                ? "bg-fg text-canvas font-semibold"
                : "text-fg-muted hover:bg-surface-2 hover:text-fg"
            }`}
          >
            <span>{n}</span>
            <span
              className={`mono-num rounded px-1 text-[10px] ${
                on ? "bg-canvas/20 text-canvas" : "bg-surface-2 text-fg-dim"
              }`}
            >
              {c}
            </span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-1.5">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          Mark all read
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          Snooze all
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          ⌥ Filter
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   FILTERS — left column facets
   ========================================================================= */

function Filters() {
  return (
    <aside className="rounded-xl border border-line bg-surface px-4 py-4">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          Filters
        </h4>
        <button className="text-[10px] text-fg-muted hover:text-fg">clear all</button>
      </div>

      <FacetGroup label="Type">
        {[
          ["alert", 14, true, "red"],
          ["mention", 3, true, "muted"],
          ["comment", 8, false, "muted"],
          ["review", 4, true, "muted"],
          ["billing", 2, false, "amber"],
          ["audit", 6, false, "muted"],
          ["system", 10, false, "muted"],
        ].map(([n, c, on, tone]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={tone as "muted" | "green" | "amber" | "red"}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Severity">
        {[
          ["P0 critical", 1, true, "red"],
          ["P1 high", 4, true, "amber"],
          ["P2 medium", 9, true, "amber"],
          ["info", 33, false, "muted"],
        ].map(([n, c, on, tone]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
            tone={tone as "muted" | "green" | "amber" | "red"}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Source">
        {[
          ["gateway", 18, true],
          ["deploys", 9, true],
          ["database", 6, false],
          ["api", 8, true],
          ["billing", 3, false],
          ["security", 4, true],
          ["incidents", 5, true],
        ].map(([n, c, on]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>

      <FacetGroup label="Time range">
        <div className="grid grid-cols-3 gap-1">
          {["1h", "4h", "24h", "7d", "30d", "All"].map((r, i) => (
            <button
              key={r}
              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                i === 1
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </FacetGroup>

      <FacetGroup label="Status">
        {[
          ["unread", 47, true],
          ["starred", 6, false],
          ["snoozed", 3, false],
          ["archived", 412, false],
        ].map(([n, c, on]) => (
          <FacetItem
            key={n as string}
            label={n as string}
            count={c as number}
            on={on as boolean}
          />
        ))}
      </FacetGroup>
    </aside>
  );
}

function FacetGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 border-t border-line pt-3 first:border-t-0 first:pt-0">
      <div className="mb-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      {children}
    </div>
  );
}

function FacetItem({
  label,
  count,
  on,
  tone = "muted",
}: {
  label: string;
  count: number;
  on: boolean;
  tone?: "muted" | "green" | "amber" | "red";
}) {
  const dot =
    tone === "green"
      ? "bg-green"
      : tone === "amber"
      ? "bg-amber"
      : tone === "red"
      ? "bg-red"
      : "bg-fg-dim";
  return (
    <label className="flex cursor-pointer items-center gap-2 py-0.5 text-[11px]">
      <input type="checkbox" defaultChecked={on} className="size-3 rounded border-line-strong" />
      <span className={`size-1 rounded-full ${dot}`} />
      <span className="flex-1 truncate text-fg">{label}</span>
      <span className="mono-num text-[10px] text-fg-dim">{count.toLocaleString()}</span>
    </label>
  );
}

/* =========================================================================
   NOTIFICATIONS DATA
   ========================================================================= */

type NotifType =
  | "alert"
  | "mention"
  | "comment"
  | "review"
  | "billing"
  | "security"
  | "ai"
  | "leaked"
  | "reminder"
  | "celebration"
  | "deploy"
  | "customer"
  | "system"
  | "experiment"
  | "bug"
  | "digest";

type Severity = "p0" | "p1" | "p2" | "info" | "muted";

type Notif = {
  type: NotifType;
  emoji: string;
  title: React.ReactNode;
  source: string;
  sourceTo?: "/app" | "/app/api" | "/app/key" | "/app/identity" | "/app/logs" | "/app/audit" | "/app/alerts" | "/app/incidents" | "/app/deploy" | "/app/billing";
  preview: string;
  ts: string;
  unread: boolean;
  starred?: boolean;
  sev: Severity;
  selected?: boolean;
  actor?: string;
  avatar?: string;
};

const NOTIFS: Notif[] = [
  {
    type: "alert",
    emoji: "🔴",
    title: <><span className="font-mono text-[10px] uppercase tracking-wider text-red">P0</span>{" "}<span>ap-south-1 5xx spike on auth-api</span></>,
    source: "gateway · firing 12m",
    sourceTo: "/app/alerts",
    preview: "perkinsjr ack'd · error rate at 4.2% on POST /v1/keys.verify in bom1",
    ts: "12m",
    unread: true,
    sev: "p0",
    selected: true,
  },
  {
    type: "mention",
    emoji: "🔵",
    title: <>chronark mentioned you in <span className="text-fg">SUP-2147</span></>,
    source: "incidents",
    sourceTo: "/app/incidents",
    preview: "@perkinsjr can you check the connection pool? Looks like it's saturated again",
    ts: "18m",
    unread: true,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "comment",
    emoji: "💬",
    title: <>ogzhanolguncu commented on <span className="font-mono text-[11px]">PR #5804</span></>,
    source: "deploys",
    sourceTo: "/app/deploy",
    preview: "LGTM, but please verify the policy diff against staging before merge",
    ts: "32m",
    unread: true,
    sev: "info",
    actor: "ogzhanolguncu",
    avatar: AV.ogzhan,
  },
  {
    type: "review",
    emoji: "👁",
    title: <>chronark requested your review on <span className="text-fg">/app/replay shadow rule</span></>,
    source: "code review",
    preview: "Shadow rule wf_03kx_shadow ready for review · diff +14 / -3 lines",
    ts: "47m",
    unread: true,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "digest",
    emoji: "📊",
    title: "Daily digest · Apr 30",
    source: "system",
    preview: "Yesterday: 14.2M verifications · 1 incident · 3 deploys · $42 spend",
    ts: "1h",
    unread: true,
    sev: "info",
    starred: true,
  },
  {
    type: "alert",
    emoji: "🟡",
    title: <><span className="font-mono text-[10px] uppercase tracking-wider text-amber">P2</span>{" "}<span>Webhook drain backlog growing</span></>,
    source: "drains · firing 22m",
    sourceTo: "/app/alerts",
    preview: "Datadog drain · 84,217 events in buffer · last successful flush 4h ago",
    ts: "1h",
    unread: true,
    sev: "p2",
  },
  {
    type: "billing",
    emoji: "💸",
    title: <>You've used <span className="text-amber">78%</span> of monthly quota</>,
    source: "billing",
    sourceTo: "/app/billing",
    preview: "Projected to exceed by $128 — consider upgrading to enterprise or raising the soft cap",
    ts: "2h",
    unread: true,
    sev: "p2",
  },
  {
    type: "security",
    emoji: "🔐",
    title: <>Member <span className="font-mono text-[11px]">Flo4604</span> disabled 2FA</>,
    source: "security · please review",
    sourceTo: "/app/audit",
    preview: "Flo has admin scope on production and billing — SOC 2 §CC6.1 requires MFA on privileged accounts",
    ts: "2h",
    unread: true,
    sev: "p2",
    actor: "Flo4604",
    avatar: AV.flo,
  },
  {
    type: "ai",
    emoji: "🤖",
    title: <>Anomaly detected on <span className="font-mono text-[11px]">POST /v1/keys.verify</span></>,
    source: "AI insight",
    preview: "p99 latency rose 40% after deploy v2.0.119 was promoted at 10:14 UTC",
    ts: "3h",
    unread: true,
    sev: "p2",
  },
  {
    type: "leaked",
    emoji: "🚨",
    title: <>Leaked key found in github gist · <span className="text-green">auto-revoked</span></>,
    source: "security",
    sourceTo: "/app/key",
    preview: "k_7zJmRb1xYqWp… · matched github/abc123/notes.md · revoked within 14s of detection",
    ts: "3h",
    unread: true,
    sev: "p1",
  },
  {
    type: "reminder",
    emoji: "📅",
    title: <>Postmortem for <span className="font-mono text-[11px]">SUP-2147</span> due in 2 days</>,
    source: "incidents",
    sourceTo: "/app/incidents",
    preview: "Owner: perkinsjr · template ready · 4 timeline events captured",
    ts: "4h",
    unread: false,
    sev: "info",
  },
  {
    type: "celebration",
    emoji: "🎉",
    title: <>Experiment <span className="font-mono text-[11px]">checkout-v2</span> reached significance</>,
    source: "experiments",
    preview: "+18.2% conversion at 99% confidence · ready to roll out to 100%",
    ts: "5h",
    unread: false,
    sev: "info",
    starred: true,
  },
  {
    type: "deploy",
    emoji: "🛠",
    title: <><span className="font-mono text-[11px]">v2.0.132</span> promoted to production</>,
    source: "deploys",
    sourceTo: "/app/deploy",
    preview: "by chronark · 14m ago · build #4218 · 4 regions · 0 errors",
    ts: "5h",
    unread: false,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "customer",
    emoji: "📥",
    title: <><span className="font-mono text-[11px]">fireworks-ai</span> upgraded to enterprise</>,
    source: "customer",
    sourceTo: "/app/identity",
    preview: "Onboarding meeting scheduled for May 3 · perkinsjr is the AM",
    ts: "6h",
    unread: false,
    sev: "info",
  },
  {
    type: "system",
    emoji: "🔄",
    title: <>Auto-rotated <span className="font-mono text-[11px]">VAULT_TOKEN</span></>,
    source: "system",
    preview: "Per 90-day rotation policy · 3 services restarted with 0 downtime",
    ts: "8h",
    unread: false,
    sev: "info",
  },
  {
    type: "experiment",
    emoji: "🧪",
    title: <>Synthetic check <span className="font-mono text-[11px]">signup-flow</span> failed</>,
    source: "synthetics · cdg1",
    preview: "Step 4 (verify email) returned 504 · 1 retry succeeded · marked flaky",
    ts: "9h",
    unread: false,
    sev: "p2",
  },
  {
    type: "bug",
    emoji: "🐛",
    title: <>perkinsjr filed support ticket SUP-2148</>,
    source: "support",
    preview: "OpenAPI viewer not rendering enum descriptions on /docs/api · screenshot attached",
    ts: "10h",
    unread: false,
    sev: "info",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
  },
  {
    type: "comment",
    emoji: "💬",
    title: <>chronark replied to your thread in <span className="text-fg">SUP-2147</span></>,
    source: "incidents",
    sourceTo: "/app/incidents",
    preview: "Thanks — looks like the fix in v1.42.4 should land before EOD",
    ts: "11h",
    unread: false,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "alert",
    emoji: "🟡",
    title: <><span className="font-mono text-[10px] uppercase tracking-wider text-amber">P2</span>{" "}<span>DB replication lag elevated</span></>,
    source: "database · staging-mysql",
    sourceTo: "/app/alerts",
    preview: "Replica 14s behind primary · CPU 92% sustained for 6h",
    ts: "12h",
    unread: false,
    sev: "p2",
  },
  {
    type: "review",
    emoji: "👁",
    title: <>Flo4604 requested your review on <span className="text-fg">policy-ai</span> diff</>,
    source: "code review",
    preview: "12 files changed · adds policy-ai schema and migration",
    ts: "14h",
    unread: false,
    sev: "info",
    actor: "Flo4604",
    avatar: AV.flo,
  },
  {
    type: "system",
    emoji: "🔄",
    title: "Auto-archived 287 stale keys",
    source: "system",
    sourceTo: "/app/audit",
    preview: "Saved $34/mo · keys not used in last 30 days · restorable for 90 days",
    ts: "1d",
    unread: false,
    sev: "info",
  },
  {
    type: "billing",
    emoji: "💸",
    title: <>Invoice <span className="font-mono text-[11px]">inv_4218</span> paid</>,
    source: "billing",
    sourceTo: "/app/billing",
    preview: "$483.21 charged to •••• 4242 · receipt sent to andreas@unkey.com",
    ts: "1d",
    unread: false,
    sev: "info",
  },
];

/* =========================================================================
   CENTER COLUMN — list + AI summary
   ========================================================================= */

function CenterColumn() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <NotifList />
      <AISummary />
    </div>
  );
}

function NotifList() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[24px_1fr_60px] items-center gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span />
        <span>notification</span>
        <span className="text-right">when</span>
      </div>
      <div className="max-h-[760px] overflow-y-auto">
        {NOTIFS.map((n, i) => (
          <NotifRow key={i} n={n} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>
          showing <span className="mono-num text-fg">22</span> of <strong className="text-fg">47</strong> · last 24h
        </span>
        <span className="font-mono text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function NotifRow({ n }: { n: Notif }) {
  const sevDot =
    n.sev === "p0"
      ? "bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]"
      : n.sev === "p1"
      ? "bg-amber"
      : n.sev === "p2"
      ? "bg-amber"
      : "bg-fg-dim";
  const rowCls = n.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  const titleCls = n.unread ? "text-fg font-semibold" : "text-fg-muted";
  return (
    <div
      className={`group grid grid-cols-[24px_1fr_60px] items-start gap-3 border-t border-line px-4 py-2.5 ${rowCls}`}
    >
      <span className="grid size-5 place-items-center text-[14px] leading-none">{n.emoji}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {n.unread && <span className={`size-1.5 shrink-0 rounded-full ${sevDot}`} />}
          {n.starred && <span className="text-[10px] leading-none text-amber">★</span>}
          <span className={`truncate text-[12.5px] ${titleCls}`}>{n.title}</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-fg-muted">
          {n.sourceTo ? (
            <Link to={n.sourceTo} className="font-mono text-[10px] text-fg-dim hover:text-cyan">
              {n.source}
            </Link>
          ) : (
            <span className="font-mono text-[10px] text-fg-dim">{n.source}</span>
          )}
          {n.actor && n.avatar && (
            <>
              <span className="text-fg-dim">·</span>
              <img src={n.avatar} alt={n.actor} />
              <span className="text-[10px] text-fg-dim">{n.actor}</span>
            </>
          )}
        </div>
        <div className="mt-1 truncate text-[11px] text-fg-muted">{n.preview}</div>
      </div>
      <div className="flex flex-col items-end gap-1.5">
        <span className="font-mono text-[10px] text-fg-dim">{n.ts}</span>
        <div className="flex gap-0.5 opacity-0 transition group-hover:opacity-100">
          <button className="grid size-5 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg" title="Snooze">
            ⏱
          </button>
          <button className="grid size-5 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg" title="Star">
            ★
          </button>
          <button className="grid size-5 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg" title="Archive">
            ⌫
          </button>
        </div>
      </div>
    </div>
  );
}

function AISummary() {
  return (
    <section className="overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.05] to-surface px-5 py-4">
      <div className="mb-2.5 flex items-center gap-2">
        <span className="grid size-6 place-items-center rounded-md border border-cyan/40 bg-cyan/10 font-mono text-[11px] text-cyan">✨</span>
        <h3 className="text-[13px] font-semibold text-fg">While you were away</h3>
        <span className="rounded-full border border-cyan/30 bg-cyan/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
          last 4 hours
        </span>
      </div>
      <p className="text-[12.5px] leading-relaxed text-fg-muted">
        <span className="mono-num text-red">1</span> P0 alert (ack'd by perkinsjr),{" "}
        <span className="mono-num text-fg">3</span> deploys (all succeeded),{" "}
        <span className="mono-num text-cyan">2</span> mentions in incident{" "}
        <Link to="/app/incidents" className="font-mono text-[11px] text-fg hover:text-cyan">SUP-2147</Link>
        , billing usage up <span className="mono-num text-amber">+4%</span>.
      </p>
      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-line bg-surface-2/60 px-3 py-2.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">most important</span>
        <span className="text-[12px] text-fg">
          The connection pool fix in <span className="font-mono text-[11px]">v1.42.4</span> should land before EOD.
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 border-t border-line pt-3 font-mono text-[10px]">
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
          Pin to top
        </button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
          Remix summary
        </button>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
          Subscribe to digest
        </button>
        <span className="ml-auto text-fg-dim">generated 2m ago</span>
      </div>
    </section>
  );
}

/* =========================================================================
   DETAIL PANE — selected notification
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_4px_rgba(248,113,113,0.6)]" />
          <span className="text-fg">alert.firing</span>
          <span className="text-fg-dim">· P0 · 12m</span>
        </div>
        <button className="text-fg-muted hover:text-fg">×</button>
      </div>

      <div className="px-4 py-4">
        {/* TITLE */}
        <h3 className="text-[14px] font-semibold leading-tight text-fg">
          ap-south-1 5xx spike on <span className="font-mono text-[12px]">auth-api</span>
        </h3>
        <div className="mt-1 flex items-center gap-2 text-[11px] text-fg-muted">
          <span className="rounded border border-red/40 bg-red/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">P0</span>
          <span>firing</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg">12m 8s</span>
          <span className="text-fg-dim">·</span>
          <Link to="/app/alerts" className="text-fg-muted hover:text-cyan">
            alert_01HSJ4kf
          </Link>
        </div>

        {/* QUICK STATUS */}
        <div className="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line">
          <div className="bg-surface-2 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">Error rate</div>
            <div className="mono-num mt-0.5 text-[14px] font-semibold text-red">4.2%</div>
            <div className="font-mono text-[9px] text-fg-dim">vs 0.1% baseline</div>
          </div>
          <div className="bg-surface-2 px-3 py-2">
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">Affected</div>
            <div className="mono-num mt-0.5 text-[14px] font-semibold text-fg">~8.4k</div>
            <div className="font-mono text-[9px] text-fg-dim">requests in bom1</div>
          </div>
        </div>

        {/* ACK STATUS */}
        <div className="mt-3 flex items-start gap-2.5 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2.5">
          <img src={AV.perkinsjr} alt="perkinsjr" className="!size-5" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] text-fg">
              <span className="font-medium">perkinsjr</span>{" "}
              <span className="text-fg-muted">acknowledged</span>{" "}
              <span className="font-mono text-[10px] text-fg-dim">· 4m ago</span>
            </div>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              "Investigating connection pool — stand by"
            </div>
          </div>
        </div>

        {/* CONTEXT */}
        <SectionTitle className="mt-4">Context</SectionTitle>
        <div className="space-y-1 text-[11px]">
          <KV k="route" v="POST /v1/keys.verify" mono />
          <KV k="region" v="bom1 (ap-south-1)" mono />
          <KV k="trigger" v="error_rate > 1% for 5m" />
          <KV k="last similar" v="14 days ago · postmortem PM-014" linkAlert />
          <KV k="runbook" v="rb_authapi_5xx" mono link />
        </div>

        {/* RELATED */}
        <SectionTitle className="mt-4">Related notifications</SectionTitle>
        <div className="space-y-px overflow-hidden rounded border border-line bg-surface-2">
          {[
            { ts: "12m", txt: "AI: latency rose 40% after v2.0.119", tone: "amber" },
            { ts: "18m", txt: "chronark mentioned you in SUP-2147", tone: "muted" },
            { ts: "4h", txt: "Webhook drain backlog growing", tone: "amber" },
            { ts: "1d", txt: "DB replication lag elevated", tone: "amber" },
          ].map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px] last:border-b-0"
            >
              <span
                className={`size-1 rounded-full ${
                  r.tone === "amber" ? "bg-amber" : "bg-fg-muted"
                }`}
              />
              <span className="mono-num text-[10px] text-fg-dim">{r.ts}</span>
              <span className="truncate text-fg-muted">{r.txt}</span>
            </div>
          ))}
        </div>

        {/* COMMENTS */}
        <SectionTitle className="mt-4">Comments · 3</SectionTitle>
        <div className="space-y-2.5">
          {[
            { who: "perkinsjr", av: AV.perkinsjr, ts: "4m", body: "Investigating — connection pool looks saturated, will deploy a hotfix shortly." },
            { who: "chronark", av: AV.chronark, ts: "8m", body: "Same signature as PM-014. Suggest paging the on-call DBA if the pool size doesn't help." },
            { who: "ogzhanolguncu", av: AV.ogzhan, ts: "10m", body: "Going to bump shared_buffers on the bom replica to 4GB." },
          ].map((c, i) => (
            <div key={i} className="flex items-start gap-2">
              <img src={c.av} alt={c.who} className="!size-5 mt-px" />
              <div className="min-w-0 flex-1 rounded-lg border border-line bg-surface-2 px-2.5 py-2">
                <div className="flex items-center gap-1.5 text-[11px]">
                  <span className="font-medium text-fg">{c.who}</span>
                  <span className="font-mono text-[10px] text-fg-dim">{c.ts}</span>
                </div>
                <div className="mt-1 text-[11.5px] leading-snug text-fg-muted">{c.body}</div>
              </div>
            </div>
          ))}
        </div>

        {/* REPLY */}
        <div className="mt-3 rounded-md border border-line-strong bg-surface-2 px-2.5 py-2">
          <textarea
            placeholder="Reply or @mention..."
            className="w-full resize-none bg-transparent text-[11.5px] text-fg placeholder:text-fg-dim focus:outline-none"
            rows={2}
          />
          <div className="mt-1 flex items-center justify-between border-t border-line pt-1.5 font-mono text-[10px] text-fg-muted">
            <span>⌘ + Enter to send</span>
            <button className="rounded border border-fg bg-fg px-2 py-0.5 text-canvas">Reply</button>
          </div>
        </div>

        {/* FOOTER */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 border-t border-line pt-3 font-mono text-[10px]">
          <Link
            to="/app/alerts"
            className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-center text-fg-muted hover:text-fg"
          >
            View alert →
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-fg-muted hover:text-fg">
            Snooze 1h
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-fg-muted hover:text-fg">
            Archive
          </button>
        </div>
      </div>
    </aside>
  );
}

function SectionTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}
    >
      {children}
    </div>
  );
}

function KV({
  k,
  v,
  mono,
  link,
  linkAlert,
}: {
  k: string;
  v: string;
  mono?: boolean;
  link?: boolean;
  linkAlert?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2 border-b border-line py-1 last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      {link ? (
        <Link to="/app/logs" className={`hover:text-cyan ${mono ? "font-mono text-fg" : "text-fg"}`}>
          {v} ↗
        </Link>
      ) : linkAlert ? (
        <Link to="/app/incidents" className="text-fg hover:text-cyan">
          {v} ↗
        </Link>
      ) : (
        <span className={mono ? "font-mono text-fg" : "text-fg"}>{v}</span>
      )}
    </div>
  );
}
