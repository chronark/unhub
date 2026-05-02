import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/pulse")({
  component: PulsePage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
  andreas: "https://avatars.githubusercontent.com/u/4798438?v=4",
};

function PulsePage() {
  return (
    <>
      <Header />
      <StatsStrip />
      <FilterBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[240px_1fr_320px]">
        <LeftRail />
        <CenterFeed />
        <RightRail />
      </div>
      <AboutPulse />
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Pulse</h1>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Live firehose of workspace activity</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">412</span> events/hour</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-cyan">4</span> collaborators online</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.08] px-2.5 py-1">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cyan">Live</span>
        </span>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⌘K Search
        </button>
        <Link
          to="/app/inbox"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          ↗ Open Inbox
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   STATS STRIP
   ========================================================================= */

function StatsStrip() {
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      <div className="bg-surface px-4 py-3.5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Events/hour</div>
        <div className="mono-num mt-1 text-[24px] font-semibold tracking-tighter text-fg">412</div>
        <div className="mt-0.5 font-mono text-[10px] text-fg-dim">↑ 18% vs 24h avg</div>
      </div>
      <div className="bg-surface px-4 py-3.5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Online now</div>
        <div className="mt-1.5 flex items-center gap-2">
          <div className="flex -space-x-1.5">
            <img src={AV.chronark} alt="chronark" className="!size-6 border border-canvas" />
            <img src={AV.perkinsjr} alt="perkinsjr" className="!size-6 border border-canvas" />
            <img src={AV.ogzhan} alt="ogzhanolguncu" className="!size-6 border border-canvas" />
            <img src={AV.flo} alt="Flo4604" className="!size-6 border border-canvas" />
          </div>
          <span className="mono-num text-[15px] font-semibold text-fg">4</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim">collaborators active</div>
      </div>
      <div className="bg-surface px-4 py-3.5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Most active</div>
        <div className="mt-1 flex items-center gap-2">
          <img src={AV.perkinsjr} alt="perkinsjr" className="!size-5" />
          <span className="text-[13px] font-medium text-fg">perkinsjr</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim"><span className="mono-num text-fg">14</span> events today</div>
      </div>
      <div className="bg-surface px-4 py-3.5">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Quiet hours</div>
        <div className="mono-num mt-1 text-[15px] font-semibold tracking-tight text-fg">18:00 → 08:00</div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim">cron-set · UTC</div>
      </div>
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const sources: Array<[string, boolean]> = [
    ["All", true],
    ["Humans", true],
    ["Bots", true],
    ["Agents", true],
    ["Customers", false],
    ["System", false],
  ];
  const types: Array<[string, boolean]> = [
    ["Deploys", true],
    ["Alerts", true],
    ["Customer events", false],
    ["Comments", true],
    ["Code reviews", true],
    ["On-call", true],
    ["AI agents", true],
    ["Builds", false],
    ["Security", true],
    ["Audit", false],
  ];
  const services: string[] = ["auth-api", "billing-worker", "gateway", "webhook-dispatcher", "policy-ai", "dashboard"];
  const times: Array<[string, boolean]> = [
    ["Live", true],
    ["1h", false],
    ["24h", false],
    ["7d", false],
  ];
  return (
    <section className="mb-4 flex flex-col gap-2 rounded-xl border border-line bg-surface px-4 py-3">
      <FilterRow label="Source">
        {sources.map(([l, on]) => (
          <Chip key={l} label={l} active={on} />
        ))}
      </FilterRow>
      <FilterRow label="Type">
        {types.map(([l, on]) => (
          <Chip key={l} label={l} active={on} />
        ))}
      </FilterRow>
      <FilterRow label="Service">
        {services.map((s) => (
          <Chip key={s} label={s} mono active={s === "auth-api" || s === "gateway"} />
        ))}
      </FilterRow>
      <FilterRow label="Time">
        {times.map(([l, on]) => (
          <Chip key={l} label={l} active={on} cyan={l === "Live"} />
        ))}
      </FilterRow>
    </section>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        {label}
      </span>
      <div className="flex flex-wrap gap-1">{children}</div>
    </div>
  );
}

function Chip({
  label,
  active,
  mono,
  cyan,
}: {
  label: string;
  active?: boolean;
  mono?: boolean;
  cyan?: boolean;
}) {
  const base = "rounded-full px-2.5 py-1 text-[11px] transition-colors";
  const cls = active
    ? cyan
      ? "border border-cyan/40 bg-cyan/10 text-cyan"
      : "bg-fg text-canvas font-medium"
    : "border border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg";
  return (
    <button className={`${base} ${cls} ${mono ? "font-mono text-[10px]" : ""}`}>{label}</button>
  );
}

/* =========================================================================
   LEFT RAIL — facets / who's online
   ========================================================================= */

function LeftRail() {
  return (
    <aside className="flex flex-col gap-3">
      <OnlineNow />
      <TopContributors />
      <BotsActive />
      <ChannelsFollowed />
    </aside>
  );
}

function RailCard({
  title,
  badge,
  children,
}: {
  title: string;
  badge?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-surface px-3.5 py-3">
      <div className="mb-2 flex items-center justify-between">
        <h4 className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          {title}
        </h4>
        {badge}
      </div>
      {children}
    </div>
  );
}

function OnlineNow() {
  const ppl: Array<{ av: string; name: string; status: string; tone: "cyan" | "green" | "amber" }> = [
    { av: AV.chronark, name: "chronark", status: "typing in #incident", tone: "cyan" },
    { av: AV.perkinsjr, name: "perkinsjr", status: "viewing /app/build", tone: "green" },
    { av: AV.ogzhan, name: "ogzhanolguncu", status: "on call", tone: "amber" },
    { av: AV.flo, name: "Flo4604", status: "idle 2m", tone: "green" },
  ];
  return (
    <RailCard
      title="Online now"
      badge={
        <span className="inline-flex items-center gap-1 rounded-full border border-green/30 bg-green/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">
          <span className="size-1 rounded-full bg-green" />4
        </span>
      }
    >
      <ul className="space-y-1.5">
        {ppl.map((p) => (
          <li key={p.name} className="flex items-center gap-2">
            <div className="relative">
              <img src={p.av} alt={p.name} className="!size-6" />
              <span
                className={`absolute -right-px -bottom-px size-2 rounded-full border border-surface ${
                  p.tone === "cyan" ? "bg-cyan" : p.tone === "amber" ? "bg-amber" : "bg-green"
                }`}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12px] text-fg">{p.name}</div>
              <div className="truncate font-mono text-[10px] text-fg-dim">{p.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function TopContributors() {
  const rows: Array<{ av: string; name: string; n: number }> = [
    { av: AV.perkinsjr, name: "perkinsjr", n: 14 },
    { av: AV.chronark, name: "chronark", n: 11 },
    { av: AV.ogzhan, name: "ogzhanolguncu", n: 8 },
    { av: AV.flo, name: "Flo4604", n: 6 },
    { av: AV.andreas, name: "andreas", n: 4 },
    { av: AV.perkinsjr, name: "auto-rollback", n: 9 },
    { av: AV.chronark, name: "support-triage", n: 7 },
    { av: AV.flo, name: "leaked-key-revoker", n: 3 },
  ];
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <RailCard title="Top contributors today">
      <ul className="space-y-1">
        {rows.map((r, i) => (
          <li key={i} className="flex items-center gap-2 text-[11.5px]">
            <img src={r.av} alt={r.name} className="!size-4" />
            <span className="flex-1 truncate text-fg">{r.name}</span>
            <span className="h-1 w-10 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-fg-muted" style={{ width: `${(r.n / max) * 100}%` }} />
            </span>
            <span className="mono-num w-5 text-right text-[10px] text-fg-dim">{r.n}</span>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function BotsActive() {
  const bots: Array<{ name: string; status: "on" | "warm" | "off"; sub: string }> = [
    { name: "auto-rollback", status: "on", sub: "watching 12 services" },
    { name: "support-triage", status: "on", sub: "routed 4 tickets" },
    { name: "leaked-key-revoker", status: "on", sub: "47s avg detect" },
    { name: "github-bot", status: "warm", sub: "3 PRs queued" },
    { name: "slack-bot", status: "on", sub: "bridge healthy" },
    { name: "vercel-bot", status: "warm", sub: "2 builds running" },
  ];
  return (
    <RailCard title="Bots active">
      <ul className="space-y-1">
        {bots.map((b) => (
          <li key={b.name} className="flex items-start gap-2 py-px text-[11px]">
            <span
              className={`mt-1 size-1.5 shrink-0 rounded-full ${
                b.status === "on" ? "bg-green" : b.status === "warm" ? "bg-amber" : "bg-fg-dim"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="truncate font-mono text-[10.5px] text-fg">{b.name}</div>
              <div className="truncate text-[10px] text-fg-dim">{b.sub}</div>
            </div>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function ChannelsFollowed() {
  const ch: Array<{ name: string; n?: number }> = [
    { name: "#fireworks-shared", n: 3 },
    { name: "auth-api alerts", n: 1 },
    { name: "billing-worker deploys" },
    { name: "FinOps weekly" },
    { name: "ON-CALL", n: 2 },
    { name: "Linear-tickets", n: 4 },
    { name: "GitHub PRs" },
    { name: "#incidents", n: 1 },
  ];
  return (
    <RailCard title="Channels you follow">
      <ul className="space-y-px">
        {ch.map((c) => (
          <li
            key={c.name}
            className="flex items-center gap-2 rounded px-1.5 py-1 text-[11px] hover:bg-surface-2"
          >
            <span className="flex-1 truncate font-mono text-[10.5px] text-fg-muted">{c.name}</span>
            {c.n && (
              <span className="rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] text-cyan">
                {c.n}
              </span>
            )}
          </li>
        ))}
      </ul>
      <button className="mt-2 w-full rounded border border-line-strong bg-surface-2 py-1 text-center font-mono text-[10px] text-fg-muted hover:text-fg">
        + Follow more
      </button>
    </RailCard>
  );
}

/* =========================================================================
   CENTER FEED
   ========================================================================= */

type PostKind =
  | "deploy"
  | "comment"
  | "agent"
  | "customer"
  | "oncall"
  | "review"
  | "ticket"
  | "slack"
  | "synthetic"
  | "billing"
  | "reaction"
  | "boost"
  | "screenshot"
  | "security"
  | "merge"
  | "thread"
  | "thread-reply"
  | "slo"
  | "free"
  | "calendar"
  | "reminder"
  | "milestone"
  | "approval"
  | "digest"
  | "quote";

type Post = {
  id: string;
  kind: PostKind;
  who: string;
  avatar?: string;
  role?: string;
  source: string;
  ts: string;
  body: React.ReactNode;
  embed?: React.ReactNode;
  reactions?: Array<{ icon: string; n: number }>;
  replies?: number;
  boosts?: number;
  link?: { to: "/app/incidents" | "/app/deploy" | "/app/build" | "/app/contracts" | "/app/key" | "/app/cost" | "/app/customer" | "/app/audit" | "/app/errors" | "/app/oncall" | "/app/synthetics" | "/app/postmortem" | "/app/alert" | "/app/identity"; label: string };
  thread?: boolean;
};

function CenterFeed() {
  return (
    <div className="flex min-w-0 flex-col gap-3">
      <Composer />
      <div className="flex flex-col gap-3">
        {POSTS.map((p) => (
          <PostCard key={p.id} p={p} />
        ))}
      </div>
      <LoadMore />
    </div>
  );
}

function Composer() {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <div className="mb-2 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/[0.08] px-2 py-0.5">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-widest text-cyan">Live</span>
        </span>
        <span className="font-mono text-[10px] text-fg-dim">tail follow ON · pause</span>
        <span className="ml-auto font-mono text-[10px] text-fg-dim">412 events/hr</span>
      </div>
      <div className="flex items-start gap-2.5">
        <img src={AV.chronark} alt="chronark" className="!size-8" />
        <div className="flex-1 rounded-lg border border-line-strong bg-surface-2 px-3 py-2">
          <textarea
            placeholder="What did you find? Broadcast to your team — markdown ok"
            className="w-full resize-none bg-transparent text-[12.5px] text-fg placeholder:text-fg-dim focus:outline-none"
            rows={2}
          />
          <div className="mt-1 flex items-center justify-between border-t border-line pt-1.5 font-mono text-[10px] text-fg-muted">
            <div className="flex items-center gap-2">
              <button className="hover:text-fg">@mention</button>
              <button className="hover:text-fg">#tag</button>
              <button className="hover:text-fg">📎 attach</button>
              <button className="hover:text-fg">🔗 link</button>
            </div>
            <button className="rounded border border-fg bg-fg px-2.5 py-0.5 text-[10px] text-canvas">Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const POSTS: Post[] = [
  {
    id: "p01",
    kind: "deploy",
    who: "chronark",
    avatar: AV.chronark,
    role: "owner",
    source: "Vercel deploy",
    ts: "12s",
    body: (
      <>
        Promoted <code className="font-mono text-[12px] text-fg">auth-api v2.0.131</code> to canary —{" "}
        <span className="text-fg-muted">0% rollout starting, will ramp to 5% in 5 min</span>
      </>
    ),
    embed: <CanaryRolloutChart />,
    reactions: [{ icon: "🚀", n: 3 }, { icon: "👀", n: 2 }],
    replies: 1,
    boosts: 0,
    link: { to: "/app/deploy", label: "View deploy" },
  },
  {
    id: "p02",
    kind: "comment",
    who: "perkinsjr",
    avatar: AV.perkinsjr,
    role: "incident commander",
    source: "Linear",
    ts: "1m",
    body: (
      <>
        Commented on <code className="font-mono text-[12px] text-cyan">SUP-2147</code>: "Found root cause —
        connection leak in <code className="font-mono text-[11px]">v1.42.3</code>. Hotfix prep'd, will land in
        next 20m."
      </>
    ),
    reactions: [{ icon: "✅", n: 4 }, { icon: "🔥", n: 1 }],
    replies: 2,
    link: { to: "/app/incidents", label: "Open incident" },
  },
  {
    id: "p03",
    kind: "agent",
    who: "auto-rollback",
    role: "agent",
    source: "system",
    ts: "2m",
    body: (
      <>
        Rolled back <code className="font-mono text-[12px] text-fg">webhook-dispatcher v0.84 → v0.85</code> —{" "}
        <span className="text-fg-muted">5xx rate exceeded 0.5% threshold for 90s</span>
      </>
    ),
    embed: <SeveritySpike />,
    reactions: [{ icon: "🤖", n: 3 }],
    boosts: 2,
    link: { to: "/app/deploy", label: "View rollback" },
  },
  {
    id: "p04",
    kind: "customer",
    who: "fireworks-ai",
    role: "customer event",
    source: "Stripe + onboarding",
    ts: "4m",
    body: (
      <>
        🎉 Upgraded to <span className="font-medium text-green">enterprise</span> —{" "}
        <span className="mono-num text-fg">$42k</span> MRR · onboarding scheduled with perkinsjr May 3
      </>
    ),
    reactions: [{ icon: "🎉", n: 8 }, { icon: "💰", n: 3 }],
    boosts: 5,
    link: { to: "/app/customer", label: "Open customer" },
  },
  {
    id: "p05",
    kind: "oncall",
    who: "PagerDuty",
    role: "system",
    source: "page bridge",
    ts: "6m",
    body: (
      <>
        <strong className="text-fg">perkinsjr</strong> acknowledged{" "}
        <code className="font-mono text-[12px] text-amber">ALERT-4218</code>{" "}
        <span className="text-fg-muted">— auth-api 5xx spike in bom1 (0:42 from page to ack)</span>
      </>
    ),
    link: { to: "/app/alert", label: "View alert" },
  },
  {
    id: "p06",
    kind: "review",
    who: "ogzhanolguncu",
    avatar: AV.ogzhan,
    role: "engineer",
    source: "GitHub",
    ts: "8m",
    body: (
      <>
        Opened <code className="font-mono text-[12px] text-cyan">PR #5817</code>: refactor(gateway): introduce
        shadow rule fast-path —{" "}
        <span className="font-mono text-[10px] text-fg-dim">+184 / −47 lines · 6 files</span>
      </>
    ),
    embed: <DiffEmbed adds={184} dels={47} files={6} />,
    reactions: [{ icon: "👀", n: 2 }],
    replies: 0,
  },
  {
    id: "p07",
    kind: "ticket",
    who: "chronark",
    avatar: AV.chronark,
    source: "Linear",
    ts: "11m",
    body: (
      <>
        Closed <code className="font-mono text-[12px] text-fg">SUP-2147</code>{" "}
        <span className="text-fg-muted">— resolved in 2h 14m · 1 deploy · 1 hotfix</span>
      </>
    ),
    reactions: [{ icon: "✅", n: 6 }],
    link: { to: "/app/incidents", label: "View ticket" },
  },
  {
    id: "p08",
    kind: "slack",
    who: "chronark",
    avatar: AV.chronark,
    source: "Slack · #unkey-incidents",
    ts: "14m",
    body: (
      <>
        <span className="text-fg">@perkinsjr</span> can you check the connection pool? Looks saturated — I'm
        seeing the same signature as PM-014.
      </>
    ),
    reactions: [{ icon: "👀", n: 2 }],
    replies: 3,
  },
  {
    id: "p09",
    kind: "synthetic",
    who: "synthetic-checks",
    role: "system",
    source: "Synthetics · cdg1",
    ts: "16m",
    body: (
      <>
        Signup flow check failed in <code className="font-mono text-[12px] text-amber">cdg1</code>{" "}
        <span className="text-fg-muted">(1 of 4 locations) — step 4 (verify email) returned 504</span>
      </>
    ),
    embed: <RegionMapEmbed />,
    reactions: [{ icon: "👀", n: 1 }],
    link: { to: "/app/synthetics", label: "Open check" },
  },
  {
    id: "p10",
    kind: "agent",
    who: "support-triage",
    role: "agent",
    source: "system · LLM",
    ts: "18m",
    body: (
      <>
        Routed <code className="font-mono text-[12px] text-fg">TICK-2147</code> to perkinsjr —{" "}
        <span className="text-fg-muted">urgency=high · customer=fireworks-ai · subject=connection timeout</span>
      </>
    ),
    reactions: [{ icon: "🤖", n: 1 }],
    link: { to: "/app/customer", label: "View ticket" },
  },
  {
    id: "p11",
    kind: "free",
    who: "chronark",
    avatar: AV.chronark,
    role: "owner",
    source: "free post",
    ts: "22m",
    body: (
      <>
        Heads up: I'm proposing a breaking change in <code className="font-mono text-[12px] text-cyan">/app/contracts</code>{" "}
        for v2.5 — please review by Friday. Adding a required <code className="font-mono text-[11px]">x-workspace-id</code>{" "}
        header to all v1 endpoints, deprecating implicit workspace resolution.
      </>
    ),
    embed: <LinkCard title="API contracts · v2.5" desc="Diff: 4 files · 1 breaking change · review by Fri" mono="/app/contracts" />,
    reactions: [{ icon: "👀", n: 5 }, { icon: "🔥", n: 2 }],
    replies: 4,
    boosts: 1,
    link: { to: "/app/contracts", label: "Open contract" },
  },
  {
    id: "p12",
    kind: "billing",
    who: "Stripe",
    role: "system",
    source: "Stripe",
    ts: "27m",
    body: (
      <>
        Charged <span className="mono-num text-fg">$1,284.40</span> for{" "}
        <code className="font-mono text-[12px] text-fg">fireworks-ai</code> monthly invoice —{" "}
        <span className="text-fg-muted">paid · receipt sent</span>
      </>
    ),
    link: { to: "/app/cost", label: "View invoice" },
  },
  {
    id: "p13",
    kind: "reaction",
    who: "Flo4604",
    avatar: AV.flo,
    source: "reaction",
    ts: "29m",
    body: (
      <span className="text-fg-muted">
        reacted ✅ to chronark's post about the breaking change in{" "}
        <code className="font-mono text-[12px] text-cyan">/app/contracts</code>
      </span>
    ),
  },
  {
    id: "p14",
    kind: "agent",
    who: "cost-optimizer",
    role: "agent",
    source: "system · cost",
    ts: "33m",
    body: (
      <>
        Found <span className="mono-num text-green">$42/mo</span> savings opportunity: idle staging replicas in{" "}
        <code className="font-mono text-[12px] text-fg">eu-west</code> —{" "}
        <span className="text-green">auto-applied</span>{" "}
        <span className="text-fg-muted">(below $50 auto-apply threshold)</span>
      </>
    ),
    reactions: [{ icon: "💰", n: 4 }, { icon: "🤖", n: 2 }],
    link: { to: "/app/cost", label: "View change" },
  },
  {
    id: "p15",
    kind: "boost",
    who: "ogzhanolguncu",
    avatar: AV.ogzhan,
    source: "boost",
    ts: "38m",
    body: (
      <>
        boosted: <strong className="text-fg">policy-suggester</strong> proposed new gateway rule —{" "}
        <span className="text-fg-muted">block credential-stuffing pattern from APAC IPs · confidence{" "}</span>
        <span className="mono-num text-cyan">87%</span>
      </>
    ),
    embed: <RulePreview />,
    reactions: [{ icon: "🛡️", n: 3 }],
  },
  {
    id: "p16",
    kind: "quote",
    who: "Flo4604",
    avatar: AV.flo,
    role: "engineer",
    source: "quote · external link",
    ts: "44m",
    body: (
      <>
        Worth a read — <span className="text-fg-muted">on rate limiting at edge:</span>
      </>
    ),
    embed: (
      <LinkCard
        title="Why we moved rate limiting to the gateway"
        desc="engineering.unkey.com · 8 min read · published Apr 28"
        external
      />
    ),
    reactions: [{ icon: "📚", n: 2 }],
    boosts: 1,
  },
  {
    id: "p17",
    kind: "screenshot",
    who: "perkinsjr",
    avatar: AV.perkinsjr,
    role: "engineer",
    source: "screenshot",
    ts: "51m",
    body: (
      <>
        anyone else seeing this dashboard error?{" "}
        <span className="text-fg-muted">happened twice this morning, both on /app/identity</span>
      </>
    ),
    embed: <ScreenshotEmbed />,
    reactions: [{ icon: "👀", n: 4 }, { icon: "🐛", n: 1 }],
    replies: 2,
  },
  {
    id: "p18",
    kind: "security",
    who: "leaked-key-revoker",
    role: "agent",
    source: "system · security",
    ts: "1h",
    body: (
      <>
        Auto-revoked <code className="font-mono text-[12px] text-fg">k_7zJmRb…</code> found in github gist —{" "}
        <span className="text-fg-muted">(link masked) · revoked within </span>
        <span className="mono-num text-green">47s</span>{" "}
        <span className="text-fg-muted">of detection</span>
      </>
    ),
    reactions: [{ icon: "🛡️", n: 6 }, { icon: "🔥", n: 2 }],
    link: { to: "/app/key", label: "View key" },
  },
  {
    id: "p19",
    kind: "agent",
    who: "PR-proposer",
    role: "agent",
    source: "system · code",
    ts: "1h",
    body: (
      <>
        Opened <code className="font-mono text-[12px] text-cyan">PR #5821</code>: fix(billing-worker): handle
        Stripe rate limit (429) —{" "}
        <span className="text-fg-muted">based on </span>
        <span className="mono-num text-amber">47</span>{" "}
        <span className="text-fg-muted">errors over last 7d in </span>
        <code className="font-mono text-[11px] text-fg">/app/errors</code>
      </>
    ),
    embed: <DiffEmbed adds={42} dels={6} files={2} />,
    reactions: [{ icon: "🤖", n: 5 }, { icon: "✅", n: 1 }],
    boosts: 1,
    link: { to: "/app/errors", label: "View errors" },
  },
  {
    id: "p20",
    kind: "merge",
    who: "chronark",
    avatar: AV.chronark,
    role: "owner",
    source: "GitHub",
    ts: "1h",
    body: (
      <>
        Merged <code className="font-mono text-[12px] text-cyan">PR #5817</code>{" "}
        <span className="text-fg-muted">— "refactor(gateway): introduce shadow rule fast-path"</span>
      </>
    ),
    embed: <CommitEmbed />,
    reactions: [{ icon: "✅", n: 3 }],
  },
  {
    id: "p21",
    kind: "agent",
    who: "auto-triage",
    role: "agent",
    source: "system · alerts",
    ts: "1h",
    body: (
      <>
        Classified <span className="mono-num text-fg">4</span> alerts in last 5 min —{" "}
        <span className="text-fg-muted">3 deduped, 1 escalated to human (perkinsjr)</span>
      </>
    ),
    reactions: [{ icon: "🤖", n: 2 }],
    link: { to: "/app/alert", label: "View triage" },
  },
  {
    id: "p22",
    kind: "digest",
    who: "system",
    role: "daily digest",
    source: "system",
    ts: "2h",
    body: (
      <>
        <span className="font-medium text-fg">Yesterday in chronark</span> ·{" "}
        <span className="mono-num text-fg">412</span> verifications/sec p99 stable ·{" "}
        <span className="text-green">zero incidents</span> · all SLOs in budget
      </>
    ),
    reactions: [{ icon: "✅", n: 8 }],
  },
  {
    id: "p23",
    kind: "thread",
    who: "perkinsjr",
    avatar: AV.perkinsjr,
    source: "Slack · #engineering",
    ts: "2h",
    body: (
      <>
        Anyone seeing weird behavior on <code className="font-mono text-[12px] text-fg">POST /v1/keys.create</code>?{" "}
        <span className="text-fg-muted">
          getting intermittent 502s in cdg1 only, started ~30 min ago. Not paging yet but worth a look.
        </span>
      </>
    ),
    replies: 1,
    thread: true,
  },
  {
    id: "p24",
    kind: "thread-reply",
    who: "Flo4604",
    avatar: AV.flo,
    source: "thread reply",
    ts: "2h",
    body: (
      <>
        Yes — same here, looking into it. Looks like a bad health check on one pod, restarting now.
      </>
    ),
    reactions: [{ icon: "👀", n: 2 }],
  },
  {
    id: "p25",
    kind: "slo",
    who: "slo-watcher",
    role: "system",
    source: "system · SLO",
    ts: "2h",
    body: (
      <>
        ⚠ <code className="font-mono text-[12px] text-amber">auth-api</code> availability burning{" "}
        <span className="mono-num text-amber">4×</span> rate —{" "}
        <span className="text-fg-muted">within budget but trending · est. burn rate 2.1% over 7d</span>
      </>
    ),
    embed: <SLOBurnEmbed />,
    reactions: [{ icon: "👀", n: 3 }],
    link: { to: "/app/oncall", label: "View SLO" },
  },
  {
    id: "p26",
    kind: "approval",
    who: "chronark",
    avatar: AV.chronark,
    role: "owner",
    source: "GitHub",
    ts: "3h",
    body: (
      <>
        Approved <code className="font-mono text-[12px] text-cyan">PR #5821</code> from{" "}
        <span className="font-medium text-fg">PR-proposer</span> agent —{" "}
        <span className="text-fg-muted">"LGTM. Squash-merging when checks green."</span>
      </>
    ),
    reactions: [{ icon: "✅", n: 3 }, { icon: "🤖", n: 1 }],
  },
  {
    id: "p27",
    kind: "calendar",
    who: "chronark",
    avatar: AV.chronark,
    source: "calendar",
    ts: "3h",
    body: (
      <>
        booked a 30-min focus block —{" "}
        <span className="text-fg-muted">"deep work — refactor gateway shadow path" · 14:00-14:30 UTC</span>
      </>
    ),
  },
  {
    id: "p28",
    kind: "reminder",
    who: "schedule",
    role: "system",
    source: "system · reminder",
    ts: "4h",
    body: (
      <>
        Postmortem for <code className="font-mono text-[12px] text-fg">SUP-2147</code> due in 2 days —{" "}
        <span className="text-fg-muted">owner: perkinsjr · template ready · 4 timeline events captured</span>
      </>
    ),
    link: { to: "/app/postmortem", label: "Open template" },
  },
  {
    id: "p29",
    kind: "milestone",
    who: "system",
    role: "milestone",
    source: "system",
    ts: "5h",
    body: (
      <>
        🎉 <span className="font-medium text-fg">100M verifications served this month</span> across the
        chronark workspace —{" "}
        <span className="text-fg-muted">all-time high · </span>
        <span className="mono-num text-green">+18% vs Mar</span>
      </>
    ),
    reactions: [{ icon: "🎉", n: 14 }, { icon: "🚀", n: 8 }],
    boosts: 6,
  },
];

function PostCard({ p }: { p: Post }) {
  const accent = kindAccent(p.kind);
  const isReply = p.kind === "thread-reply";
  return (
    <article
      className={`group relative overflow-hidden rounded-xl border bg-surface px-4 py-3.5 transition-colors hover:border-line-strong ${
        accent.border
      } ${isReply ? "ml-8" : ""}`}
    >
      {accent.stripe && (
        <span className={`absolute left-0 top-0 h-full w-[2px] ${accent.stripe}`} />
      )}
      <div className="flex items-start gap-3">
        {p.avatar ? (
          <img src={p.avatar} alt={p.who} className="!size-9 mt-px shrink-0" />
        ) : (
          <BotAvatar tone={accent.dot} />
        )}
        <div className="min-w-0 flex-1">
          {/* meta row */}
          <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
            <span className="font-medium text-fg">{p.who}</span>
            {p.role && (
              <span className={`pill ${accent.pill}`}>{p.role}</span>
            )}
            <span className="text-fg-dim">·</span>
            <span className={`font-mono text-[10px] ${accent.dotText}`}>{p.source}</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[10px] text-fg-dim">{p.ts}</span>
            {p.thread && (
              <span className="ml-auto rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                thread
              </span>
            )}
          </div>
          {/* body */}
          <div className="mt-1.5 text-[13px] leading-relaxed text-fg">{p.body}</div>
          {/* embed */}
          {p.embed && <div className="mt-3">{p.embed}</div>}
          {/* engagement strip */}
          <Engagement p={p} />
        </div>
      </div>
    </article>
  );
}

function Engagement({ p }: { p: Post }) {
  const showReactions = p.reactions && p.reactions.length > 0;
  if (!showReactions && !p.replies && !p.boosts && !p.link) return null;
  return (
    <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-line pt-2 font-mono text-[10.5px] text-fg-muted">
      <button className="inline-flex items-center gap-1.5 hover:text-fg">
        <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
          <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v9.5C0 13.216.784 14 1.75 14H3v1.543a1.457 1.457 0 0 0 2.487 1.03L8.061 14h6.189A1.75 1.75 0 0 0 16 12.25v-9.5A1.75 1.75 0 0 0 14.25 1Z" />
        </svg>
        {p.replies ?? 0}
      </button>
      <button className="inline-flex items-center gap-1.5 hover:text-cyan">
        <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
          <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25h6.5l-1.06-1.06a.75.75 0 1 1 1.06-1.06l2.34 2.34a.75.75 0 0 1 0 1.06l-2.34 2.34a.75.75 0 1 1-1.06-1.06L11.25 6h-6.5a1 1 0 0 0 0 2H8.5a.75.75 0 0 1 0 1.5H4.75A2.5 2.5 0 0 1 3.5 7.5Zm9 4.5c0 .69-.56 1.25-1.25 1.25h-6.5l1.06 1.06a.75.75 0 1 1-1.06 1.06l-2.34-2.34a.75.75 0 0 1 0-1.06l2.34-2.34a.75.75 0 1 1 1.06 1.06L4.75 10h6.5a1 1 0 0 0 0-2H7.5a.75.75 0 0 1 0-1.5h3.75a2.5 2.5 0 0 1 1.25 4.25Z" />
        </svg>
        {p.boosts ?? 0}
      </button>
      {showReactions && (
        <div className="flex items-center gap-1">
          {p.reactions!.map((r, i) => (
            <button
              key={i}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-1.5 py-px text-[10.5px] hover:border-line-strong"
            >
              <span>{r.icon}</span>
              <span className="mono-num text-fg-muted">{r.n}</span>
            </button>
          ))}
        </div>
      )}
      {p.link && (
        <Link
          to={p.link.to}
          className="ml-auto inline-flex items-center gap-1 text-fg-muted hover:text-fg"
        >
          {p.link.label} ↗
        </Link>
      )}
    </div>
  );
}

function BotAvatar({ tone }: { tone: string }) {
  return (
    <div
      className={`grid !size-9 mt-px shrink-0 place-items-center rounded-full border ${tone}`}
    >
      <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" className="opacity-90">
        <path d="M8 0a.75.75 0 0 1 .75.75V2h3.25A2.75 2.75 0 0 1 14.75 4.75v6.5A2.75 2.75 0 0 1 12 14H4a2.75 2.75 0 0 1-2.75-2.75v-6.5A2.75 2.75 0 0 1 4 2h3.25V.75A.75.75 0 0 1 8 0ZM5.5 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm5 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
      </svg>
    </div>
  );
}

function kindAccent(k: PostKind): {
  border: string;
  stripe: string | null;
  pill: string;
  dot: string;
  dotText: string;
} {
  switch (k) {
    case "deploy":
    case "merge":
    case "approval":
    case "synthetic":
      return {
        border: "border-cyan/20",
        stripe: "bg-cyan/40",
        pill: "border-cyan/30 bg-cyan/[0.06] text-cyan",
        dot: "border-cyan/30 bg-cyan/[0.08] text-cyan",
        dotText: "text-cyan",
      };
    case "oncall":
    case "slo":
      return {
        border: "border-red/20",
        stripe: "bg-red/40",
        pill: "border-red/30 bg-red/[0.06] text-red",
        dot: "border-red/30 bg-red/[0.08] text-red",
        dotText: "text-red",
      };
    case "agent":
      return {
        border: "border-purple/25",
        stripe: "bg-purple/40",
        pill: "border-purple/30 bg-purple/[0.06] text-purple",
        dot: "border-purple/30 bg-purple/[0.08] text-purple",
        dotText: "text-purple",
      };
    case "customer":
    case "billing":
    case "milestone":
      return {
        border: "border-green/25",
        stripe: "bg-green/40",
        pill: "border-green/30 bg-green/[0.06] text-green",
        dot: "border-green/30 bg-green/[0.08] text-green",
        dotText: "text-green",
      };
    case "security":
      return {
        border: "border-amber/25",
        stripe: "bg-amber/40",
        pill: "border-amber/30 bg-amber/[0.06] text-amber",
        dot: "border-amber/30 bg-amber/[0.08] text-amber",
        dotText: "text-amber",
      };
    case "ticket":
    case "review":
    case "thread":
    case "thread-reply":
    case "slack":
    case "comment":
    case "free":
    case "screenshot":
    case "quote":
    case "boost":
    case "reaction":
    case "calendar":
    case "reminder":
    case "digest":
    default:
      return {
        border: "border-line",
        stripe: null,
        pill: "border-line-strong bg-surface text-fg-muted",
        dot: "border-line-strong bg-surface text-fg-muted",
        dotText: "text-fg-dim",
      };
  }
}

/* === embeds === */

function CanaryRolloutChart() {
  return (
    <div className="rounded-lg border border-cyan/20 bg-cyan/[0.03] p-3">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">canary rollout</span>
        <span className="font-mono text-[10px] text-fg-dim">target: 5% in 5min</span>
      </div>
      <svg viewBox="0 0 320 50" className="h-12 w-full">
        <defs>
          <linearGradient id="rcg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="var(--color-cyan)" stopOpacity="0.35" />
            <stop offset="1" stopColor="var(--color-cyan)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,46 L30,46 L60,46 L90,42 L120,38 L150,34 L180,30 L210,26 L240,22 L270,18 L300,12 L320,8 L320,50 L0,50 Z" fill="url(#rcg)" />
        <path d="M0,46 L30,46 L60,46 L90,42 L120,38 L150,34 L180,30 L210,26 L240,22 L270,18 L300,12 L320,8" fill="none" stroke="var(--color-cyan)" strokeWidth="1.5" />
        <line x1="0" y1="46" x2="320" y2="46" stroke="var(--color-line-strong)" strokeWidth="0.5" strokeDasharray="2 2" />
      </svg>
      <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>now</span>
        <span>+5min</span>
      </div>
    </div>
  );
}

function SeveritySpike() {
  return (
    <div className="rounded-lg border border-red/20 bg-red/[0.03] p-3">
      <div className="mb-1.5 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-wider text-red">5xx rate · webhook-dispatcher</span>
        <span className="mono-num text-[10px] text-red">peak 1.42% · threshold 0.5%</span>
      </div>
      <svg viewBox="0 0 320 40" className="h-10 w-full">
        <line x1="0" y1="32" x2="320" y2="32" stroke="var(--color-line-strong)" strokeWidth="0.5" strokeDasharray="3 3" />
        <path d="M0,36 L30,35 L60,36 L90,34 L120,28 L150,16 L180,8 L210,12 L240,30 L270,34 L300,35 L320,35" fill="none" stroke="var(--color-red)" strokeWidth="1.5" />
        <text x="148" y="6" fontSize="8" className="font-mono fill-red">rollback</text>
      </svg>
    </div>
  );
}

function DiffEmbed({ adds, dels, files }: { adds: number; dels: number; files: number }) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-line bg-surface-2 px-3 py-2">
      <div className="flex items-center gap-3 font-mono text-[10.5px] text-fg-muted">
        <span><span className="text-green">+{adds}</span></span>
        <span><span className="text-red">−{dels}</span></span>
        <span><span className="text-fg">{files}</span> files</span>
      </div>
      <div className="flex gap-px">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className={`h-2.5 w-1 ${
              i < 9 ? "bg-green" : i < 12 ? "bg-red" : "bg-fg-dim/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

function RegionMapEmbed() {
  return (
    <div className="rounded-lg border border-amber/20 bg-amber/[0.03] p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
        <span className="uppercase tracking-wider text-amber">synthetic · 1/4 failed</span>
        <span className="text-fg-dim">retry in 60s</span>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {["iad", "fra", "cdg", "syd"].map((r) => (
          <div
            key={r}
            className={`flex items-center justify-between rounded border px-2 py-1 text-[10px] ${
              r === "cdg"
                ? "border-amber/40 bg-amber/[0.08] text-amber"
                : "border-line bg-surface text-fg-muted"
            }`}
          >
            <span className="font-mono">{r}</span>
            <span className={`size-1.5 rounded-full ${r === "cdg" ? "bg-amber" : "bg-green"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function LinkCard({
  title,
  desc,
  mono,
  external,
}: {
  title: string;
  desc: string;
  mono?: string;
  external?: boolean;
}) {
  return (
    <div className="rounded-lg border border-line bg-surface-2 px-3 py-2.5">
      <div className="flex items-center gap-2">
        <span className="text-[12px] font-medium text-fg">{title}</span>
        {external && (
          <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">↗ external</span>
        )}
      </div>
      <div className="mt-0.5 truncate text-[11px] text-fg-muted">{desc}</div>
      {mono && <div className="mt-1 font-mono text-[10px] text-cyan">{mono}</div>}
    </div>
  );
}

function RulePreview() {
  return (
    <div className="rounded-lg border border-purple/25 bg-purple/[0.03] p-3 font-mono text-[10.5px] leading-relaxed">
      <div className="mb-1 flex items-center justify-between">
        <span className="uppercase tracking-wider text-purple">proposed · gateway rule</span>
        <span className="text-fg-dim">confidence 87%</span>
      </div>
      <pre className="text-fg-muted">
{`when geo.region = "APAC"
  and rate(/v1/keys.verify) > 800/min
  and pattern ~ "credential_stuffing"
then block + log to security`}
      </pre>
    </div>
  );
}

function ScreenshotEmbed() {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="relative aspect-[16/8] w-full bg-gradient-to-br from-zinc-800 via-zinc-900 to-black">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(248,113,113,0.18),transparent_60%)]" />
        <div className="absolute inset-0 grid place-items-center">
          <div className="rounded-md border border-red/30 bg-red/10 px-3 py-2 text-[11px] font-medium text-red">
            500 · undefined is not a function (chunk-4218.js:142)
          </div>
        </div>
        <div className="absolute bottom-2 left-2 font-mono text-[9px] text-fg-dim">
          /app/identity · 14:02:18
        </div>
      </div>
    </div>
  );
}

function CommitEmbed() {
  return (
    <div className="rounded-lg border border-line bg-surface-2 p-3 font-mono text-[10.5px]">
      <div className="flex items-center gap-2 text-fg-dim">
        <span className="text-cyan">a4f2c91</span>
        <span>chronark</span>
        <span>·</span>
        <span>main</span>
      </div>
      <div className="mt-1.5 text-[11px] leading-relaxed text-fg">
        refactor(gateway): introduce shadow rule fast-path
      </div>
      <div className="mt-1 text-fg-muted">
        Adds a fast path for shadow rules so the hot loop doesn't run full evaluation on the
        non-blocking branch. Cuts p99 by ~14% in canary.
      </div>
    </div>
  );
}

function SLOBurnEmbed() {
  return (
    <div className="rounded-lg border border-amber/25 bg-amber/[0.03] p-3">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
        <span className="uppercase tracking-wider text-amber">SLO burn · auth-api</span>
        <span className="text-fg-dim">budget 99.9% · window 30d</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="h-2 flex-1 overflow-hidden rounded-full bg-surface-2">
          <span className="block h-full bg-amber" style={{ width: "62%" }} />
        </span>
        <span className="mono-num text-[11px] text-amber">62% used</span>
      </div>
      <div className="mt-1 font-mono text-[10px] text-fg-dim">↑ 4× burn rate · projecting 78% by EOM</div>
    </div>
  );
}

function LoadMore() {
  return (
    <button className="rounded-xl border border-dashed border-line bg-surface px-4 py-3 text-center text-[12px] text-fg-muted hover:bg-surface-2 hover:text-fg">
      Load more events →
    </button>
  );
}

/* =========================================================================
   RIGHT RAIL
   ========================================================================= */

function RightRail() {
  return (
    <aside className="flex flex-col gap-3">
      <Trending />
      <ScheduleCard />
      <TopReactions />
      <AISummaryCard />
      <SavedViews />
      <NotifPrefsLink />
    </aside>
  );
}

function Trending() {
  const tags = [
    { tag: "#ap-south-1", n: 47, hot: true },
    { tag: "#v2.5", n: 22 },
    { tag: "#fireworks-ai", n: 18 },
    { tag: "#auto-rollback", n: 14 },
    { tag: "#breaking-change-review", n: 9 },
  ];
  return (
    <RailCard title="Trending now">
      <ul className="space-y-2">
        {tags.map((t, i) => (
          <li
            key={t.tag}
            className="flex items-start gap-2 rounded px-1 py-1 text-[11.5px] hover:bg-surface-2"
          >
            <span className="mono-num w-4 shrink-0 text-[10px] text-fg-dim">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <div className={`truncate font-mono text-[11px] ${t.hot ? "text-amber" : "text-fg"}`}>
                {t.tag}
              </div>
              <div className="font-mono text-[10px] text-fg-dim">
                <span className="mono-num text-fg-muted">{t.n}</span> posts · last 1h
              </div>
            </div>
            {t.hot && <span className="text-[10px] text-amber">🔥</span>}
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function ScheduleCard() {
  const events = [
    { t: "14:00", l: "Incident retro · SUP-2147", k: "incident" },
    { t: "15:30", l: "Customer call · fireworks-ai", k: "customer" },
    { t: "18:00", l: "Deploy freeze", k: "freeze" },
  ];
  return (
    <RailCard title="Schedule" badge={<span className="font-mono text-[9px] text-fg-dim">today</span>}>
      <ul className="space-y-1.5">
        {events.map((e, i) => (
          <li key={i} className="flex items-baseline gap-2 text-[11.5px]">
            <span className="mono-num w-10 shrink-0 text-[11px] font-semibold text-fg">{e.t}</span>
            <span className="flex-1 truncate text-fg-muted">{e.l}</span>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function TopReactions() {
  const top = [
    { who: "system", body: "100M verifications served this month", react: "🎉 14" },
    { who: "fireworks-ai", body: "Upgraded to enterprise — $42k MRR", react: "🎉 8" },
    { who: "leaked-key-revoker", body: "Auto-revoked k_7zJmRb… in 47s", react: "🛡️ 6" },
  ];
  return (
    <RailCard title="Top reactions · 24h">
      <ul className="space-y-2">
        {top.map((t, i) => (
          <li
            key={i}
            className="rounded border border-line bg-surface-2 px-2 py-1.5 text-[11px]"
          >
            <div className="flex items-center justify-between">
              <span className="truncate font-mono text-[10px] text-fg-dim">{t.who}</span>
              <span className="font-mono text-[10px] text-fg">{t.react}</span>
            </div>
            <div className="mt-0.5 truncate text-[11px] text-fg-muted">{t.body}</div>
          </li>
        ))}
      </ul>
    </RailCard>
  );
}

function AISummaryCard() {
  return (
    <section className="overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.06] to-surface px-4 py-3.5">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid size-5 place-items-center rounded-md border border-purple/40 bg-purple/10 font-mono text-[10px] text-purple">
          ✨
        </span>
        <h4 className="text-[12px] font-semibold text-fg">What's important right now</h4>
      </div>
      <ul className="space-y-1.5 text-[11.5px] leading-relaxed">
        <li className="flex items-start gap-2 text-fg-muted">
          <span className="text-red">·</span>
          <span><span className="mono-num text-red">1</span> active P1 incident in <code className="font-mono text-[10px] text-fg">ap-south-1</code> — perkinsjr commanding</span>
        </li>
        <li className="flex items-start gap-2 text-fg-muted">
          <span className="text-cyan">·</span>
          <span><span className="mono-num text-cyan">2</span> deploys in flight (auth-api canary, billing-worker rollback)</span>
        </li>
        <li className="flex items-start gap-2 text-fg-muted">
          <span className="text-green">·</span>
          <span>Customer <code className="font-mono text-[10px] text-fg">fireworks-ai</code> expansion confirmed — $42k MRR</span>
        </li>
      </ul>
      <div className="mt-3 flex items-center justify-between border-t border-purple/15 pt-2 font-mono text-[9.5px] text-fg-dim">
        <span>auto-summary · last 1h</span>
        <button className="text-purple hover:text-fg">remix</button>
      </div>
    </section>
  );
}

function SavedViews() {
  const views = [
    { name: "My team", on: true },
    { name: "On-call only", on: false },
    { name: "Customer events", on: false },
    { name: "AI agents", on: false },
  ];
  return (
    <RailCard title="Saved views">
      <ul className="space-y-1">
        {views.map((v) => (
          <li
            key={v.name}
            className="flex items-center justify-between rounded px-1.5 py-1 text-[11px] hover:bg-surface-2"
          >
            <span className={v.on ? "font-medium text-fg" : "text-fg-muted"}>{v.name}</span>
            {v.on && (
              <span className="font-mono text-[9px] uppercase tracking-wider text-cyan">active</span>
            )}
          </li>
        ))}
      </ul>
      <button className="mt-2 w-full rounded border border-dashed border-line-strong py-1 text-center font-mono text-[10px] text-fg-muted hover:text-fg">
        + Save current view
      </button>
    </RailCard>
  );
}

function NotifPrefsLink() {
  return (
    <Link
      to="/app/audit"
      className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5 text-[11px] text-fg-muted hover:border-line-strong hover:text-fg"
    >
      <span>Notification preferences</span>
      <span>↗</span>
    </Link>
  );
}

/* =========================================================================
   ABOUT
   ========================================================================= */

function AboutPulse() {
  return (
    <section className="mt-6 overflow-hidden rounded-xl border border-line bg-gradient-to-b from-cyan/[0.03] to-surface px-5 py-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="text-[14px] font-semibold text-fg">What is Pulse?</h3>
          <p className="mt-1.5 max-w-prose text-[12.5px] leading-relaxed text-fg-muted">
            Pulse is your workspace's firehose — Twitter for your tools. Every deploy, alert, customer event,
            comment, AI-agent action, ticket reply, and on-call page lands here in real time. Use it to
            broadcast updates to your team, ambient-sense what's happening, or scroll back through the day.
          </p>
          <ul className="mt-3 grid grid-cols-1 gap-1.5 text-[11.5px] text-fg-muted sm:grid-cols-2">
            <li>· Bridges from Slack, Linear, GitHub, PagerDuty, Stripe, Vercel</li>
            <li>· AI agents post their own actions inline</li>
            <li>· Reply, boost, react — workflows that feel social</li>
            <li>· Distinct from <Link to="/app/inbox" className="text-cyan hover:underline">Inbox</Link> (curated for you)</li>
          </ul>
        </div>
        <div className="rounded-lg border border-line bg-surface-2 p-3">
          <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">Examples of broadcasts</div>
          <ul className="space-y-1.5 text-[11.5px] text-fg-muted">
            <li>"Heads up — ap-south-1 looking shaky, watching it"</li>
            <li>"Shipped <code className="font-mono text-[10px] text-fg">v2.0.131</code>, watch the canary"</li>
            <li>"Found a leak in the gateway hot path, opening a PR"</li>
            <li>"Customer demo at 15:30, please don't deploy to prod"</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
