import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/inbox")({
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
    <div className="flex flex-col gap-10 pb-16">
      <Header />
      <Hero />
      <Workspace />
    </div>
  );
}

/* =========================================================================
   HEADER — confident page title, single context line
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Workspace · Inbox
        </div>
        <h1 className="mt-2 text-[34px] font-semibold leading-[1.05] tracking-tight text-fg">
          Inbox
        </h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Everything that needs your attention across alerts, mentions, deploys and billing.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Search
          <span className="ml-2 font-mono text-[11px] text-fg-dim">⌘K</span>
        </button>
        <Link
          to="/v2/audit"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
        >
          Open in Audit
        </Link>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
      {/* Primary callout: the P0 alert */}
      <article className="flex flex-col gap-5 rounded-2xl border border-red/30 bg-red/[0.04] px-7 py-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-red">
          <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_6px_rgba(248,113,113,0.7)]" />
          Top priority · firing 12m
        </div>
        <div>
          <h2 className="text-[28px] font-semibold leading-[1.1] tracking-tight text-fg">
            5xx spike on{" "}
            <span className="font-mono text-[24px]">auth-api</span>{" "}
            in ap-south-1
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Error rate is at <span className="mono-num text-red">4.2%</span> on{" "}
            <span className="font-mono text-[14px] text-fg">POST /v1/keys.verify</span>.
            perkinsjr acknowledged 4 minutes ago and is investigating the connection pool.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 border-t border-line pt-5">
          <HeroStat label="Error rate" value="4.2%" tone="red" sub="vs 0.1% baseline" />
          <HeroStat label="Affected" value="~8.4k" sub="requests in bom1" />
          <HeroStat label="Duration" value="12m 8s" tone="amber" sub="P0 · alert_01HSJ4kf" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/v2/alerts"
            className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-medium text-canvas hover:bg-fg/90"
          >
            View alert
          </Link>
          <Link
            to="/v2/incidents"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Open SUP-2147
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Snooze 1h
          </button>
        </div>
      </article>

      {/* Supporting stats — three large numbers */}
      <aside className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line">
        <BigStat
          label="Unread"
          value="47"
          sub="across all sources"
          tone="fg"
        />
        <BigStat
          label="Needs your attention"
          value="14"
          sub="assigned or P0/P1"
          tone="amber"
        />
        <BigStat
          label="Mentions"
          value="3"
          sub="last 4 hours"
          tone="cyan"
        />
      </aside>
    </section>
  );
}

function HeroStat({
  label,
  value,
  sub,
  tone = "fg",
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "fg" | "red" | "amber" | "cyan" | "green";
}) {
  const v =
    tone === "red"
      ? "text-red"
      : tone === "amber"
      ? "text-amber"
      : tone === "cyan"
      ? "text-cyan"
      : tone === "green"
      ? "text-green"
      : "text-fg";
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </div>
      <div className={`mono-num mt-2 text-[28px] font-semibold leading-none ${v}`}>
        {value}
      </div>
      <div className="mt-2 text-[13px] text-fg-dim">{sub}</div>
    </div>
  );
}

function BigStat({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: "fg" | "amber" | "cyan";
}) {
  const v = tone === "amber" ? "text-amber" : tone === "cyan" ? "text-cyan" : "text-fg";
  return (
    <div className="flex flex-col justify-between bg-surface px-6 py-5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </div>
      <div className={`mono-num mt-3 text-[34px] font-semibold leading-none tracking-tight ${v}`}>
        {value}
      </div>
      <div className="mt-2 text-[13px] text-fg-dim">{sub}</div>
    </div>
  );
}

/* =========================================================================
   WORKSPACE — list + AI summary + detail pane
   ========================================================================= */

function Workspace() {
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
      <div className="flex min-w-0 flex-col gap-10">
        <AISummary />
        <NotifSection />
      </div>
      <DetailPane />
    </div>
  );
}

/* =========================================================================
   AI SUMMARY
   ========================================================================= */

function AISummary() {
  return (
    <section className="flex flex-col gap-4">
      <Eyebrow tone="purple">While you were away</Eyebrow>
      <div className="rounded-2xl border border-line bg-surface px-7 py-6">
        <p className="text-[18px] leading-relaxed text-fg">
          One <span className="text-red">P0 alert</span> (acknowledged),{" "}
          <span className="text-fg">3 deploys</span> (all succeeded),{" "}
          <span className="text-cyan">2 mentions</span> in incident{" "}
          <Link to="/v2/incidents" className="font-mono text-[16px] text-fg underline decoration-line-strong underline-offset-4 hover:decoration-cyan">
            SUP-2147
          </Link>
          , and billing usage rose <span className="text-amber">+4%</span>.
        </p>
        <div className="mt-5 border-t border-line pt-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-purple">
            Most important
          </div>
          <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
            The connection pool fix in{" "}
            <span className="font-mono text-[13px] text-fg">v1.42.4</span> should land before EOD.
          </p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Pin to top
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Remix summary
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Subscribe to digest
          </button>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">generated 2m ago</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   NOTIFICATIONS LIST + tabs + filters
   ========================================================================= */

function NotifSection() {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <Eyebrow>Notifications</Eyebrow>
        <span className="font-mono text-[11px] text-fg-dim">
          showing 22 of 47 · last 24h
        </span>
      </div>

      <Tabs />
      <FacetBar />
      <NotifList />
    </section>
  );
}

function Tabs() {
  const tabs: Array<[string, number, boolean]> = [
    ["Unread", 47, true],
    ["Mentions", 3, false],
    ["Assigned", 14, false],
    ["Following", 22, false],
    ["Archive", 412, false],
  ];
  return (
    <div className="flex flex-wrap items-center gap-1 border-b border-line">
      {tabs.map(([n, c, on]) => (
        <button
          key={n}
          className={`flex items-center gap-2 border-b-2 px-3 py-2.5 text-[14px] transition ${
            on
              ? "border-fg text-fg"
              : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          <span className={on ? "font-medium" : ""}>{n}</span>
          <span
            className={`mono-num rounded px-1.5 py-px text-[11px] ${
              on ? "bg-fg text-canvas" : "bg-surface-2 text-fg-dim"
            }`}
          >
            {c}
          </span>
        </button>
      ))}
      <div className="ml-auto flex items-center gap-1 pb-1">
        <button className="rounded-md px-2.5 py-1 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Mark all read
        </button>
        <button className="rounded-md px-2.5 py-1 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Snooze all
        </button>
      </div>
    </div>
  );
}

function FacetBar() {
  // condensed horizontal facet chips, replacing the dense left sidebar
  const sources: Array<[string, number, boolean]> = [
    ["gateway", 18, true],
    ["deploys", 9, true],
    ["api", 8, true],
    ["security", 4, true],
    ["incidents", 5, true],
    ["database", 6, false],
    ["billing", 3, false],
  ];
  const ranges = ["1h", "4h", "24h", "7d", "30d", "All"];
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface px-5 py-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Source
        </span>
        {sources.map(([n, c, on]) => (
          <button
            key={n}
            className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] ${
              on
                ? "border-line-strong bg-surface-2 text-fg"
                : "border-line bg-surface text-fg-muted hover:text-fg"
            }`}
          >
            <span>{n}</span>
            <span className="mono-num text-[11px] text-fg-dim">{c}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Severity
        </span>
        <Chip label="P0" count={1} tone="red" on />
        <Chip label="P1" count={4} tone="amber" on />
        <Chip label="P2" count={9} tone="amber" on />
        <Chip label="info" count={33} />
        <span className="ml-4 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
          Range
        </span>
        {ranges.map((r, i) => (
          <button
            key={r}
            className={`rounded-md border px-2.5 py-1 font-mono text-[11px] ${
              i === 1
                ? "border-fg bg-fg text-canvas"
                : "border-line bg-surface text-fg-muted hover:text-fg"
            }`}
          >
            {r}
          </button>
        ))}
        <button className="ml-auto text-[12px] text-fg-muted hover:text-fg">clear all</button>
      </div>
    </div>
  );
}

function Chip({
  label,
  count,
  tone,
  on,
}: {
  label: string;
  count: number;
  tone?: "red" | "amber" | "green";
  on?: boolean;
}) {
  const dot =
    tone === "red"
      ? "bg-red"
      : tone === "amber"
      ? "bg-amber"
      : tone === "green"
      ? "bg-green"
      : "bg-fg-dim";
  return (
    <button
      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] ${
        on
          ? "border-line-strong bg-surface-2 text-fg"
          : "border-line bg-surface text-fg-muted hover:text-fg"
      }`}
    >
      <span className={`size-1.5 rounded-full ${dot}`} />
      <span>{label}</span>
      <span className="mono-num text-[11px] text-fg-dim">{count}</span>
    </button>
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
  title: React.ReactNode;
  source: string;
  sourceTo?:
    | "/v2"
    | "/v2/api"
    | "/v2/key"
    | "/v2/identity"
    | "/v2/logs"
    | "/v2/audit"
    | "/v2/alerts"
    | "/v2/incidents"
    | "/v2/deploy"
    | "/v2/billing";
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
    title: (
      <>
        <span className="font-mono text-[11px] uppercase tracking-wider text-red">P0</span>{" "}
        <span>ap-south-1 5xx spike on auth-api</span>
      </>
    ),
    source: "gateway · firing 12m",
    sourceTo: "/v2/alerts",
    preview:
      "perkinsjr ack'd · error rate at 4.2% on POST /v1/keys.verify in bom1",
    ts: "12m",
    unread: true,
    sev: "p0",
    selected: true,
  },
  {
    type: "mention",
    title: (
      <>
        chronark mentioned you in <span className="text-fg">SUP-2147</span>
      </>
    ),
    source: "incidents",
    sourceTo: "/v2/incidents",
    preview:
      "@perkinsjr can you check the connection pool? Looks like it's saturated again",
    ts: "18m",
    unread: true,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "comment",
    title: (
      <>
        ogzhanolguncu commented on <span className="font-mono text-[13px]">PR #5804</span>
      </>
    ),
    source: "deploys",
    sourceTo: "/v2/deploy",
    preview: "LGTM, but please verify the policy diff against staging before merge",
    ts: "32m",
    unread: true,
    sev: "info",
    actor: "ogzhanolguncu",
    avatar: AV.ogzhan,
  },
  {
    type: "review",
    title: (
      <>
        chronark requested your review on{" "}
        <span className="text-fg">/app/replay shadow rule</span>
      </>
    ),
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
    title: (
      <>
        <span className="font-mono text-[11px] uppercase tracking-wider text-amber">P2</span>{" "}
        <span>Webhook drain backlog growing</span>
      </>
    ),
    source: "drains · firing 22m",
    sourceTo: "/v2/alerts",
    preview:
      "Datadog drain · 84,217 events in buffer · last successful flush 4h ago",
    ts: "1h",
    unread: true,
    sev: "p2",
  },
  {
    type: "billing",
    title: (
      <>
        You've used <span className="text-amber">78%</span> of monthly quota
      </>
    ),
    source: "billing",
    sourceTo: "/v2/billing",
    preview:
      "Projected to exceed by $128 — consider upgrading to enterprise or raising the soft cap",
    ts: "2h",
    unread: true,
    sev: "p2",
  },
  {
    type: "security",
    title: (
      <>
        Member <span className="font-mono text-[13px]">Flo4604</span> disabled 2FA
      </>
    ),
    source: "security · please review",
    sourceTo: "/v2/audit",
    preview:
      "Flo has admin scope on production and billing — SOC 2 §CC6.1 requires MFA on privileged accounts",
    ts: "2h",
    unread: true,
    sev: "p2",
    actor: "Flo4604",
    avatar: AV.flo,
  },
  {
    type: "ai",
    title: (
      <>
        Anomaly detected on{" "}
        <span className="font-mono text-[13px]">POST /v1/keys.verify</span>
      </>
    ),
    source: "AI insight",
    preview: "p99 latency rose 40% after deploy v2.0.119 was promoted at 10:14 UTC",
    ts: "3h",
    unread: true,
    sev: "p2",
  },
  {
    type: "leaked",
    title: (
      <>
        Leaked key found in github gist ·{" "}
        <span className="text-green">auto-revoked</span>
      </>
    ),
    source: "security",
    sourceTo: "/v2/key",
    preview:
      "k_7zJmRb1xYqWp… · matched github/abc123/notes.md · revoked within 14s of detection",
    ts: "3h",
    unread: true,
    sev: "p1",
  },
  {
    type: "reminder",
    title: (
      <>
        Postmortem for <span className="font-mono text-[13px]">SUP-2147</span> due in 2 days
      </>
    ),
    source: "incidents",
    sourceTo: "/v2/incidents",
    preview: "Owner: perkinsjr · template ready · 4 timeline events captured",
    ts: "4h",
    unread: false,
    sev: "info",
  },
  {
    type: "celebration",
    title: (
      <>
        Experiment <span className="font-mono text-[13px]">checkout-v2</span> reached significance
      </>
    ),
    source: "experiments",
    preview: "+18.2% conversion at 99% confidence · ready to roll out to 100%",
    ts: "5h",
    unread: false,
    sev: "info",
    starred: true,
  },
  {
    type: "deploy",
    title: (
      <>
        <span className="font-mono text-[13px]">v2.0.132</span> promoted to production
      </>
    ),
    source: "deploys",
    sourceTo: "/v2/deploy",
    preview: "by chronark · 14m ago · build #4218 · 4 regions · 0 errors",
    ts: "5h",
    unread: false,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "customer",
    title: (
      <>
        <span className="font-mono text-[13px]">fireworks-ai</span> upgraded to enterprise
      </>
    ),
    source: "customer",
    sourceTo: "/v2/identity",
    preview: "Onboarding meeting scheduled for May 3 · perkinsjr is the AM",
    ts: "6h",
    unread: false,
    sev: "info",
  },
  {
    type: "system",
    title: (
      <>
        Auto-rotated <span className="font-mono text-[13px]">VAULT_TOKEN</span>
      </>
    ),
    source: "system",
    preview: "Per 90-day rotation policy · 3 services restarted with 0 downtime",
    ts: "8h",
    unread: false,
    sev: "info",
  },
  {
    type: "experiment",
    title: (
      <>
        Synthetic check <span className="font-mono text-[13px]">signup-flow</span> failed
      </>
    ),
    source: "synthetics · cdg1",
    preview: "Step 4 (verify email) returned 504 · 1 retry succeeded · marked flaky",
    ts: "9h",
    unread: false,
    sev: "p2",
  },
  {
    type: "bug",
    title: <>perkinsjr filed support ticket SUP-2148</>,
    source: "support",
    preview:
      "OpenAPI viewer not rendering enum descriptions on /docs/api · screenshot attached",
    ts: "10h",
    unread: false,
    sev: "info",
    actor: "perkinsjr",
    avatar: AV.perkinsjr,
  },
  {
    type: "comment",
    title: (
      <>
        chronark replied to your thread in <span className="text-fg">SUP-2147</span>
      </>
    ),
    source: "incidents",
    sourceTo: "/v2/incidents",
    preview: "Thanks — looks like the fix in v1.42.4 should land before EOD",
    ts: "11h",
    unread: false,
    sev: "info",
    actor: "chronark",
    avatar: AV.chronark,
  },
  {
    type: "alert",
    title: (
      <>
        <span className="font-mono text-[11px] uppercase tracking-wider text-amber">P2</span>{" "}
        <span>DB replication lag elevated</span>
      </>
    ),
    source: "database · staging-mysql",
    sourceTo: "/v2/alerts",
    preview: "Replica 14s behind primary · CPU 92% sustained for 6h",
    ts: "12h",
    unread: false,
    sev: "p2",
  },
  {
    type: "review",
    title: (
      <>
        Flo4604 requested your review on <span className="text-fg">policy-ai</span> diff
      </>
    ),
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
    title: "Auto-archived 287 stale keys",
    source: "system",
    sourceTo: "/v2/audit",
    preview: "Saved $34/mo · keys not used in last 30 days · restorable for 90 days",
    ts: "1d",
    unread: false,
    sev: "info",
  },
  {
    type: "billing",
    title: (
      <>
        Invoice <span className="font-mono text-[13px]">inv_4218</span> paid
      </>
    ),
    source: "billing",
    sourceTo: "/v2/billing",
    preview: "$483.21 charged to •••• 4242 · receipt sent to andreas@unkey.com",
    ts: "1d",
    unread: false,
    sev: "info",
  },
];

function NotifList() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      {NOTIFS.map((n, i) => (
        <NotifRow key={i} n={n} />
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-6 py-3 text-[13px] text-fg-muted">
        <span>
          showing <span className="mono-num text-fg">22</span> of{" "}
          <span className="mono-num text-fg">47</span>
        </span>
        <span className="font-mono text-[11px] text-fg-dim">scroll to load more</span>
      </div>
    </div>
  );
}

function NotifRow({ n }: { n: Notif }) {
  const sevDot =
    n.sev === "p0"
      ? "bg-red [box-shadow:0_0_5px_rgba(248,113,113,0.7)]"
      : n.sev === "p1"
      ? "bg-amber"
      : n.sev === "p2"
      ? "bg-amber"
      : "bg-fg-dim";
  const rowCls = n.selected
    ? "bg-surface-2"
    : "hover:bg-surface-2";
  const titleCls = n.unread ? "text-fg" : "text-fg-muted";
  const titleWeight = n.unread ? "font-medium" : "";
  return (
    <div
      className={`group grid grid-cols-[12px_1fr_72px] items-start gap-5 border-t border-line px-6 py-4 first:border-t-0 ${rowCls}`}
    >
      <span className="mt-2 flex justify-center">
        {n.unread ? (
          <span className={`size-1.5 rounded-full ${sevDot}`} />
        ) : (
          <span className="size-1.5 rounded-full bg-transparent" />
        )}
      </span>

      <div className="min-w-0">
        <div className="flex items-center gap-2">
          {n.starred && <span className="text-[12px] leading-none text-amber">★</span>}
          <span className={`truncate text-[14px] ${titleCls} ${titleWeight}`}>
            {n.title}
          </span>
        </div>
        <div className="mt-1.5 text-[13px] leading-snug text-fg-muted">
          {n.preview}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[12px] text-fg-dim">
          {n.sourceTo ? (
            <Link
              to={n.sourceTo}
              className="font-mono text-[11px] text-fg-dim hover:text-cyan"
            >
              {n.source}
            </Link>
          ) : (
            <span className="font-mono text-[11px] text-fg-dim">{n.source}</span>
          )}
          {n.actor && n.avatar && (
            <>
              <span className="text-fg-dim">·</span>
              <img src={n.avatar} alt={n.actor} className="!size-4 rounded-full" />
              <span className="text-[11px] text-fg-dim">{n.actor}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="mono-num text-[12px] text-fg-dim">{n.ts}</span>
        <div className="flex gap-0.5 opacity-0 transition group-hover:opacity-100">
          <button
            className="grid size-6 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg"
            title="Snooze"
          >
            ⌛
          </button>
          <button
            className="grid size-6 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg"
            title="Star"
          >
            ★
          </button>
          <button
            className="grid size-6 place-items-center rounded text-fg-dim hover:bg-surface hover:text-fg"
            title="Archive"
          >
            ⌫
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   DETAIL PANE — selected notification
   ========================================================================= */

function DetailPane() {
  return (
    <aside className="flex flex-col gap-6">
      <Eyebrow>Selected</Eyebrow>

      <div className="rounded-2xl border border-line bg-surface px-6 py-6">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-red">
          <span className="size-1.5 rounded-full bg-red [box-shadow:0_0_5px_rgba(248,113,113,0.7)]" />
          alert.firing · P0
        </div>
        <h3 className="mt-3 text-[20px] font-semibold leading-snug text-fg">
          ap-south-1 5xx spike on{" "}
          <span className="font-mono text-[18px]">auth-api</span>
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
          <span className="mono-num text-fg">12m 8s</span>
          <span className="text-fg-dim">·</span>
          <Link to="/v2/alerts" className="font-mono text-[12px] text-fg-muted hover:text-cyan">
            alert_01HSJ4kf
          </Link>
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber/30 bg-amber/[0.04] px-4 py-3">
          <img src={AV.perkinsjr} alt="perkinsjr" className="!size-7 rounded-full" />
          <div className="min-w-0 flex-1">
            <div className="text-[13px] text-fg">
              <span className="font-medium">perkinsjr</span>{" "}
              <span className="text-fg-muted">acknowledged</span>{" "}
              <span className="mono-num text-[11px] text-fg-dim">· 4m ago</span>
            </div>
            <p className="mt-1 text-[13px] text-fg-muted">
              "Investigating connection pool — stand by"
            </p>
          </div>
        </div>
      </div>

      {/* CONTEXT */}
      <div className="flex flex-col gap-3">
        <Eyebrow>Context</Eyebrow>
        <div className="rounded-xl border border-line bg-surface px-5 py-2">
          <KV k="route" v="POST /v1/keys.verify" mono />
          <KV k="region" v="bom1 (ap-south-1)" mono />
          <KV k="trigger" v="error_rate > 1% for 5m" />
          <KV k="last similar" v="14d ago · PM-014" linkAlert />
          <KV k="runbook" v="rb_authapi_5xx" mono link />
        </div>
      </div>

      {/* RELATED */}
      <div className="flex flex-col gap-3">
        <Eyebrow>Related notifications</Eyebrow>
        <div className="flex flex-col rounded-xl border border-line bg-surface">
          {[
            { ts: "12m", txt: "AI: latency rose 40% after v2.0.119", tone: "amber" },
            { ts: "18m", txt: "chronark mentioned you in SUP-2147", tone: "muted" },
            { ts: "4h", txt: "Webhook drain backlog growing", tone: "amber" },
            { ts: "1d", txt: "DB replication lag elevated", tone: "amber" },
          ].map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-3 border-t border-line px-5 py-3 text-[13px] first:border-t-0"
            >
              <span
                className={`size-1.5 rounded-full ${
                  r.tone === "amber" ? "bg-amber" : "bg-fg-dim"
                }`}
              />
              <span className="mono-num text-[11px] text-fg-dim">{r.ts}</span>
              <span className="truncate text-fg-muted">{r.txt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* COMMENTS */}
      <div className="flex flex-col gap-3">
        <Eyebrow>Comments · 3</Eyebrow>
        <div className="flex flex-col gap-3">
          {[
            {
              who: "perkinsjr",
              av: AV.perkinsjr,
              ts: "4m",
              body:
                "Investigating — connection pool looks saturated, will deploy a hotfix shortly.",
            },
            {
              who: "chronark",
              av: AV.chronark,
              ts: "8m",
              body:
                "Same signature as PM-014. Suggest paging the on-call DBA if the pool size doesn't help.",
            },
            {
              who: "ogzhanolguncu",
              av: AV.ogzhan,
              ts: "10m",
              body: "Going to bump shared_buffers on the bom replica to 4GB.",
            },
          ].map((c, i) => (
            <div key={i} className="flex items-start gap-3">
              <img src={c.av} alt={c.who} className="!size-7 rounded-full" />
              <div className="min-w-0 flex-1 rounded-xl border border-line bg-surface px-4 py-3">
                <div className="flex items-center gap-2 text-[13px]">
                  <span className="font-medium text-fg">{c.who}</span>
                  <span className="mono-num text-[11px] text-fg-dim">{c.ts}</span>
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-fg-muted">
                  {c.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* REPLY */}
        <div className="rounded-xl border border-line bg-surface px-4 py-3">
          <textarea
            placeholder="Reply or @mention..."
            className="w-full resize-none bg-transparent text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
            rows={3}
          />
          <div className="flex items-center justify-between border-t border-line pt-2 font-mono text-[11px] text-fg-muted">
            <span>⌘ + Enter to send</span>
            <button className="rounded-md border border-fg bg-fg px-3 py-1 text-[12px] text-canvas">
              Reply
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER ACTIONS */}
      <div className="grid grid-cols-3 gap-2">
        <Link
          to="/v2/alerts"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-center text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg"
        >
          View alert
        </Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Snooze 1h
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          Archive
        </button>
      </div>
    </aside>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({
  children,
  tone = "muted",
}: {
  children: React.ReactNode;
  tone?: "muted" | "purple" | "cyan";
}) {
  const c =
    tone === "purple"
      ? "text-purple"
      : tone === "cyan"
      ? "text-cyan"
      : "text-fg-dim";
  return (
    <div className={`font-mono text-[11px] uppercase tracking-[0.14em] ${c}`}>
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
    <div className="flex items-baseline justify-between gap-3 border-b border-line py-3 text-[13px] last:border-b-0">
      <span className="text-fg-muted">{k}</span>
      {link ? (
        <Link
          to="/v2/logs"
          className={`hover:text-cyan ${mono ? "font-mono text-[12px] text-fg" : "text-fg"}`}
        >
          {v}
        </Link>
      ) : linkAlert ? (
        <Link to="/v2/incidents" className="text-fg hover:text-cyan">
          {v}
        </Link>
      ) : (
        <span className={mono ? "font-mono text-[12px] text-fg" : "text-fg"}>{v}</span>
      )}
    </div>
  );
}
