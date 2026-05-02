import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/agents")({
  component: AgentsPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function AgentsPage() {
  return (
    <>
      <Header />
      <KillSwitchBanner />
      <KpiStrip />
      <AgentRoster />
      <PendingApprovals />
      <LiveActivityFeed />
      <DecisionLog />
      <TrustScoreboard />
      <BuildYourOwn />
      <AuditAndKill />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-4 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Agents</span>
        </div>
        <h1 className="flex items-center gap-2.5 text-[28px] font-semibold leading-[1.1] tracking-tighter">
          <span className="relative inline-flex size-7 items-center justify-center rounded-md border border-purple/40 bg-purple/[0.08] [box-shadow:0_0_18px_rgba(192,132,252,0.18)]">
            <svg width="14" height="14" viewBox="0 0 16 16" className="fill-purple">
              <path d="M8 0a2 2 0 0 1 2 2v1.07A6.002 6.002 0 0 1 14 9v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a6.002 6.002 0 0 1 4-5.93V2a2 2 0 0 1 2-2Zm-2 9a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm4 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />
            </svg>
          </span>
          Agents
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Autonomous AI agents working in your workspace</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-cyan">12</span> active</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">47</span> actions today</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-amber">1</span> awaiting approval</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Agent settings
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          + New agent
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KILL SWITCH BANNER
   ========================================================================= */

function KillSwitchBanner() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-b from-cyan/[0.05] to-surface px-5 py-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(34,211,238,0.08),transparent_50%)]" />
      <div className="relative flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2.5 rounded-md border border-cyan/30 bg-cyan/[0.08] px-3 py-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan">Armed</span>
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-medium text-fg">
            Kill switch is <span className="text-cyan">armed</span> · all agents operating within policy
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            Last incident: <span className="text-fg">14d ago</span>, agent <code className="font-mono text-[11px] text-purple">auto-rollback</code> triggered correctly during ap-south-1 5xx spike — saved est. <span className="text-green mono-num">47 min</span> of MTTR
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Audit policy
          </button>
          <button className="rounded-md border border-red/40 bg-red/[0.08] px-3 py-1.5 text-xs font-semibold text-red hover:bg-red/15">
            Pause all agents
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Active agents", v: "12", color: "cyan" as const, delta: "all healthy", spark: "M0,16 L20,15 L40,15 L60,14 L80,13" },
    { lbl: "Actions · today", v: "47", delta: "↑ 12% vs yesterday", spark: "M0,18 L10,17 L20,15 L30,16 L40,12 L50,11 L60,9 L70,8 L80,7" },
    { lbl: "Auto-approved", v: "38", color: "green" as const, delta: "81% of actions", spark: "M0,18 L20,16 L40,15 L60,12 L80,9" },
    { lbl: "Pending review", v: "1", color: "amber" as const, delta: "47 sec waiting", spark: "M0,17 L20,17 L40,17 L60,17 L80,15" },
    { lbl: "Saved · 30d", v: "$412", color: "green" as const, delta: "auto-scale + rollbacks", spark: "M0,18 L20,15 L40,13 L60,10 L80,7" },
    { lbl: "Auto-resolved", v: "3", delta: "incidents · 30d", spark: "M0,17 L20,17 L40,16 L60,15 L80,14" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
              x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg"
            }`}
          >
            {x.v}
          </span>
          <span className={`mono-num text-[11px] ${x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "cyan" ? "var(--color-cyan)"
                : x.color === "green" ? "var(--color-green)"
                : x.color === "amber" ? "var(--color-amber)"
                : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   AGENT ROSTER
   ========================================================================= */

type AgentMode = "AUTONOMOUS" | "SUPERVISED" | "OBSERVE-ONLY";
type AgentStatus = "ACTIVE" | "IDLE" | "PAUSED" | "KILLED";

type Agent = {
  slug: string;
  name: string;
  icon: string;
  desc: string;
  mode: AgentMode;
  status: AgentStatus;
  actions7d: number;
  successRate: number;
  avgConfidence: number;
  saved?: string;
  approvalLag?: string;
  recent: string;
  // 12 dot outcomes: g=green, r=red, a=amber, m=muted
  timeline: ReadonlyArray<"g" | "r" | "a" | "m">;
};

const AGENTS: ReadonlyArray<Agent> = [
  {
    slug: "auto-rollback",
    name: "auto-rollback",
    icon: "rollback",
    desc: "Autonomously rolls back deploys when error rate spikes",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 4,
    successRate: 100,
    avgConfidence: 0.94,
    saved: "2h MTTR",
    recent: "Rolled back webhook-dispatcher v0.84 → v0.85 · 2m ago · auto-resolved",
    timeline: ["m", "m", "g", "m", "m", "m", "m", "g", "m", "m", "m", "g"],
  },
  {
    slug: "auto-triage",
    name: "auto-triage",
    icon: "triage",
    desc: "Classifies incoming alerts, assigns severity, picks runbook",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 412,
    successRate: 96.4,
    avgConfidence: 0.89,
    saved: "12h ops time",
    recent: "Triaged alert `error-rate-prod` · severity=high · runbook=rb_021 · 14s ago",
    timeline: ["g", "g", "g", "a", "g", "g", "g", "g", "g", "a", "g", "g"],
  },
  {
    slug: "auto-scaler",
    name: "auto-scaler",
    icon: "scaler",
    desc: "Adjusts worker pool size based on backlog forecast",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 47,
    successRate: 100,
    avgConfidence: 0.97,
    saved: "$312",
    recent: "Scaled `worker-ingest` 8 → 4 (low backlog) · 14m ago",
    timeline: ["g", "m", "g", "g", "m", "g", "g", "m", "g", "g", "g", "m"],
  },
  {
    slug: "leaked-key-revoker",
    name: "leaked-key-revoker",
    icon: "key",
    desc: "Scans GitHub/Pastebin/Gist for exposed Unkey keys, revokes within 60s",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 3,
    successRate: 100,
    avgConfidence: 0.99,
    saved: "3 keys revoked",
    recent: "Revoked `k_7zJmRb1xYqWp…` (gist disclosure) · 4h ago",
    timeline: ["m", "m", "m", "m", "g", "m", "m", "m", "m", "m", "g", "m"],
  },
  {
    slug: "PR-proposer",
    name: "PR-proposer",
    icon: "pr",
    desc: "Opens fix PRs based on errors in /app/errors",
    mode: "SUPERVISED",
    status: "IDLE",
    actions7d: 12,
    successRate: 66.7,
    avgConfidence: 0.78,
    approvalLag: "8m median",
    saved: "8 PRs merged",
    recent: "Opened PR #4187 — fix null deref in `parseHeader` · awaiting chronark review",
    timeline: ["g", "a", "g", "g", "a", "g", "m", "g", "a", "g", "g", "m"],
  },
  {
    slug: "flaky-test-detector",
    name: "flaky-test-detector",
    icon: "test",
    desc: "Quarantines flaky tests, files tickets",
    mode: "SUPERVISED",
    status: "IDLE",
    actions7d: 7,
    successRate: 100,
    avgConfidence: 0.86,
    approvalLag: "23m median",
    recent: "Quarantined `gateway/integration_test#TestRetryBackoff` · ticket OPS-2287",
    timeline: ["m", "g", "m", "g", "m", "m", "g", "m", "g", "m", "g", "m"],
  },
  {
    slug: "customer-onboarder",
    name: "customer-onboarder",
    icon: "wave",
    desc: "Walks new identities through onboarding via email + dashboard nudges",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 412,
    successRate: 92.0,
    avgConfidence: 0.81,
    saved: "84h SE time",
    recent: "Sent step-3 nudge to identity `acme-corp-prod` · 47s ago",
    timeline: ["g", "g", "g", "g", "g", "g", "a", "g", "g", "g", "g", "g"],
  },
  {
    slug: "support-triage-bot",
    name: "support-triage-bot",
    icon: "chat",
    desc: "Drafts replies for /app/tickets, escalates urgent",
    mode: "SUPERVISED",
    status: "ACTIVE",
    actions7d: 84,
    successRate: 92,
    avgConfidence: 0.83,
    approvalLag: "4m median",
    recent: "Drafted reply for ticket #1182 · 92% accepted to date",
    timeline: ["g", "g", "g", "g", "a", "g", "g", "g", "a", "g", "g", "g"],
  },
  {
    slug: "cost-optimizer",
    name: "cost-optimizer",
    icon: "money",
    desc: "Finds underutilized resources, right-sizes trivial cases automatically",
    mode: "AUTONOMOUS",
    status: "ACTIVE",
    actions7d: 23,
    successRate: 100,
    avgConfidence: 0.91,
    saved: "$412",
    recent: "Right-sized `redis-cache-eu-west` r6g.xlarge → r6g.large · saved $48/mo",
    timeline: ["g", "m", "g", "g", "m", "g", "m", "g", "m", "g", "g", "g"],
  },
  {
    slug: "policy-suggester",
    name: "policy-suggester",
    icon: "shield",
    desc: "Observes traffic patterns, proposes new gateway rules",
    mode: "SUPERVISED",
    status: "IDLE",
    actions7d: 12,
    successRate: 66.7,
    avgConfidence: 0.74,
    approvalLag: "1h median",
    recent: "Proposed rule `block /v1/keys.* burst from AS14061` · 8 of 12 enabled",
    timeline: ["a", "g", "a", "g", "m", "a", "g", "m", "a", "g", "g", "m"],
  },
  {
    slug: "chaos-runner",
    name: "chaos-runner",
    icon: "chaos",
    desc: "Schedules and runs chaos experiments during weekday work hours",
    mode: "AUTONOMOUS",
    status: "IDLE",
    actions7d: 9,
    successRate: 100,
    avgConfidence: 0.95,
    recent: "Ran experiment `kill-redis-primary-eu` · 4h ago · system recovered in 14s",
    timeline: ["m", "m", "g", "m", "m", "g", "m", "m", "g", "m", "m", "m"],
  },
  {
    slug: "postmortem-author",
    name: "postmortem-author",
    icon: "doc",
    desc: "Drafts the first version of postmortems within 30min of incident resolution",
    mode: "SUPERVISED",
    status: "IDLE",
    actions7d: 12,
    successRate: 100,
    avgConfidence: 0.88,
    approvalLag: "2h median",
    recent: "Drafted postmortem for inc_8821 · awaiting perkinsjr review",
    timeline: ["m", "g", "m", "m", "g", "m", "m", "g", "m", "m", "m", "g"],
  },
];

function AgentRoster() {
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">01</span>
        <span>Agent roster</span>
        <span className="rule" />
        <span className="text-fg-dim">12 deployed</span>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {AGENTS.map((a) => <AgentCard key={a.slug} a={a} />)}
      </div>
    </section>
  );
}

function AgentCard({ a }: { a: Agent }) {
  const statusCls =
    a.status === "ACTIVE" ? "border-cyan/30 bg-cyan/[0.06] text-cyan" :
    a.status === "PAUSED" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    a.status === "KILLED" ? "border-red/30 bg-red/[0.06] text-red" :
    "border-line-strong bg-surface-2 text-fg-muted";
  const modeCls =
    a.mode === "AUTONOMOUS" ? "border-purple/30 bg-purple/[0.06] text-purple" :
    a.mode === "SUPERVISED" ? "border-amber/30 bg-amber/[0.06] text-amber" :
    "border-line-strong bg-surface-2 text-fg-muted";
  const isLive = a.status === "ACTIVE";
  return (
    <div className="group relative overflow-hidden rounded-xl border border-line bg-surface hover:border-line-strong">
      <div className="flex items-start gap-3 px-4 pt-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] text-purple [box-shadow:0_0_18px_rgba(192,132,252,0.10)]">
          <AgentIcon kind={a.icon} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] font-medium text-fg">{a.name}</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
            <span className={`inline-flex items-center gap-1 rounded-full border px-1.5 py-px font-mono text-[9px] font-medium uppercase tracking-wider ${statusCls}`}>
              {isLive && (
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                </span>
              )}
              {a.status}
            </span>
            <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] font-medium uppercase tracking-wider ${modeCls}`}>
              {a.mode}
            </span>
          </div>
        </div>
      </div>
      <div className="px-4 pt-2.5 text-[11.5px] leading-snug text-fg-muted">{a.desc}</div>

      {/* 24h activity strip */}
      <div className="px-4 pt-3">
        <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">24h activity</div>
        <div className="mt-1.5 flex items-center gap-1">
          {a.timeline.map((t, i) => {
            const cls =
              t === "g" ? "bg-green" :
              t === "r" ? "bg-red" :
              t === "a" ? "bg-amber" :
              "bg-fg-dim/40";
            return <span key={i} className={`size-1.5 flex-1 rounded-sm ${cls}`} />;
          })}
        </div>
      </div>

      {/* stats */}
      <div className="mt-3 grid grid-cols-2 gap-px border-t border-line bg-line">
        <Cell lbl="Actions · 7d" val={a.actions7d.toString()} />
        <Cell lbl="Success" val={`${a.successRate}%`} tone="green" />
        <Cell lbl="Avg conf." val={`${Math.round(a.avgConfidence * 100)}%`} tone="cyan" />
        <Cell lbl={a.approvalLag ? "Approval lag" : "Saved"} val={a.approvalLag ?? a.saved ?? "—"} tone={a.saved ? "green" : "amber"} />
      </div>

      {/* recent action */}
      <div className="border-t border-line bg-surface-2 px-4 py-2.5">
        <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">Recent action</div>
        <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-muted">{a.recent}</div>
      </div>

      {/* actions */}
      <div className="grid grid-cols-3 gap-px border-t border-line bg-line">
        <button className="bg-surface px-3 py-2 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">Pause</button>
        <button className="bg-surface px-3 py-2 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">Logs →</button>
        <button className="bg-surface px-3 py-2 text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">Configure</button>
      </div>
    </div>
  );
}

function Cell({ lbl, val, tone }: { lbl: string; val: string; tone?: "green" | "cyan" | "amber" | "red" }) {
  const cls =
    tone === "green" ? "text-green" :
    tone === "cyan" ? "text-cyan" :
    tone === "amber" ? "text-amber" :
    tone === "red" ? "text-red" :
    "text-fg";
  return (
    <div className="bg-surface px-4 py-2.5">
      <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">{lbl}</div>
      <div className={`mono-num text-[13px] font-semibold ${cls}`}>{val}</div>
    </div>
  );
}

function AgentIcon({ kind }: { kind: string }) {
  const common = { width: "16", height: "16", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "rollback":
      return <svg {...common}><path d="M2.75 1a.75.75 0 0 1 .75.75V4.5h2.75a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 5.25V1.75A.75.75 0 0 1 2.75 1Zm5.25 0a7 7 0 1 1-6.85 8.508.75.75 0 1 1 1.466-.316A5.5 5.5 0 1 0 8 2.5a5.45 5.45 0 0 0-3.83 1.563L3.42 4.81a.75.75 0 1 1-1.06-1.06l.75-.75A6.97 6.97 0 0 1 8 1Z" /></svg>;
    case "triage":
      return <svg {...common}><path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm3.5 1.5a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5h-5Zm0 3a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5h-5Zm0 3a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" /></svg>;
    case "scaler":
      return <svg {...common}><path d="M3.5 2A1.5 1.5 0 0 0 2 3.5v9A1.5 1.5 0 0 0 3.5 14h2A1.5 1.5 0 0 0 7 12.5v-9A1.5 1.5 0 0 0 5.5 2h-2Zm7 4A1.5 1.5 0 0 0 9 7.5v5A1.5 1.5 0 0 0 10.5 14h2a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 12.5 6h-2Z" /></svg>;
    case "key":
      return <svg {...common}><path d="M10.5 0a5.5 5.5 0 0 0-5.39 6.598l-4.844 4.844A1.75 1.75 0 0 0 0 12.336V14.5C0 14.776.224 15 .5 15H4a.75.75 0 0 0 .75-.75V13h1.25a.75.75 0 0 0 .75-.75V11h1.25c.483 0 .926-.196 1.245-.515l1.44-1.44A5.5 5.5 0 1 0 10.5 0Z" /></svg>;
    case "pr":
      return <svg {...common}><path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354Z" /></svg>;
    case "test":
      return <svg {...common}><path d="M5 2.75A.75.75 0 0 1 5.75 2h4.5a.75.75 0 0 1 0 1.5H10v4.81l3.97 4.97A1 1 0 0 1 13.19 15H2.81a1 1 0 0 1-.78-1.72L6 8.31V3.5h-.25A.75.75 0 0 1 5 2.75Z" /></svg>;
    case "wave":
      return <svg {...common}><path d="M8 .25a.75.75 0 0 1 .67.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.72 4.192a.75.75 0 0 1-1.088.791L8 12.347l-3.764 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.821 6.374A.75.75 0 0 1 1.238 5.1l4.21-.612L7.33.668A.75.75 0 0 1 8 .25Z" /></svg>;
    case "chat":
      return <svg {...common}><path d="M1 2.75A1.75 1.75 0 0 1 2.75 1h10.5A1.75 1.75 0 0 1 15 2.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25v-7.5Z" /></svg>;
    case "money":
      return <svg {...common}><path d="M8 1a7 7 0 1 1 0 14A7 7 0 0 1 8 1Zm.75 3.5a.75.75 0 0 0-1.5 0v.5h-.5a2 2 0 1 0 0 4h2a.5.5 0 0 1 0 1h-3a.75.75 0 0 0 0 1.5h1.5v.5a.75.75 0 0 0 1.5 0V11h.5a2 2 0 1 0 0-4h-2a.5.5 0 0 1 0-1h3a.75.75 0 0 0 0-1.5h-1.5v-.5Z" /></svg>;
    case "shield":
      return <svg {...common}><path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" /></svg>;
    case "chaos":
      return <svg {...common}><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-1 4v3.59L4.7 9.88a1 1 0 1 0 1.42 1.42L8.7 8.7A1 1 0 0 0 9 8V4a1 1 0 1 0-2 0Z" /></svg>;
    case "doc":
      return <svg {...common}><path d="M2 1.75C2 .784 2.784 0 3.75 0h5.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 12.25 16h-8.5A1.75 1.75 0 0 1 2 14.25Z" /></svg>;
    default:
      return <svg {...common}><circle cx="8" cy="8" r="3.5" /></svg>;
  }
}

/* =========================================================================
   PENDING APPROVALS
   ========================================================================= */

function PendingApprovals() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-amber/20 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-amber" />
          </span>
          <h3 className="text-[13px] font-medium">Pending approvals</h3>
          <span className="font-mono text-[11px] text-amber">1 awaiting · 47s oldest</span>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Approval policy →</a>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
        {/* main pending card */}
        <div className="bg-surface px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] text-purple">
              <AgentIcon kind="rollback" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[12px] font-semibold text-fg">auto-rollback</span>
                <span className="rounded-full border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">autonomous</span>
                <span className="ml-auto font-mono text-[10px] text-fg-dim">requested 47s ago</span>
              </div>
              <div className="mt-1.5 text-[14px] font-medium leading-snug text-fg">
                wants to roll back <code className="font-mono text-[12px] text-amber">auth-api v2.0.131 → v2.0.130</code>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-purple/20 bg-purple/[0.04] px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-purple">Reasoning · 6 observations</div>
            <ul className="mt-2 space-y-1.5 text-[12px] text-fg-muted">
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>5xx error rate jumped from <span className="font-mono text-fg">0.02%</span> → <span className="font-mono text-red">0.8%</span> within <span className="font-mono text-fg">38s</span> of v2.0.131 deploy</span>
              </li>
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>Synthetic check <code className="font-mono text-[11px] text-fg">verify-flow</code> failing in 2 of 4 regions</span>
              </li>
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>Connection pool exhaustion observed in <code className="font-mono text-[11px] text-fg">postgres</code> metrics</span>
              </li>
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>PagerDuty escalation pattern matches <span className="text-fg">3 prior</span> connection-leak incidents</span>
              </li>
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>AI confidence: <span className="font-mono font-semibold text-cyan">94%</span></span>
              </li>
              <li className="flex gap-2">
                <span className="select-none text-purple">·</span>
                <span>Suggested action: rollback to <code className="font-mono text-[11px] text-green">v2.0.130</code> (last known good)</span>
              </li>
            </ul>
          </div>

          {/* mini chart of error rate */}
          <div className="mt-3 rounded-lg border border-line bg-surface-2 px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Error rate · last 5 min</span>
              <span className="font-mono text-[10px] text-red">spike at +38s</span>
            </div>
            <svg viewBox="0 0 320 60" className="mt-2 w-full">
              <defs>
                <linearGradient id="errorgrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-red)" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="var(--color-red)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="50" x2="320" y2="50" stroke="var(--color-line)" strokeDasharray="2 3" />
              <line x1="180" y1="0" x2="180" y2="60" stroke="var(--color-amber)" strokeOpacity="0.4" strokeDasharray="2 3" />
              <text x="184" y="10" className="font-mono fill-amber" fontSize="8">deploy v2.0.131</text>
              <path d="M0,52 L20,51 L40,52 L60,51 L80,50 L100,52 L120,51 L140,50 L160,51 L180,50 L185,46 L195,38 L210,28 L235,18 L260,12 L290,8 L320,6 L320,60 L0,60 Z" fill="url(#errorgrad)" />
              <path d="M0,52 L20,51 L40,52 L60,51 L80,50 L100,52 L120,51 L140,50 L160,51 L180,50 L185,46 L195,38 L210,28 L235,18 L260,12 L290,8 L320,6" fill="none" stroke="var(--color-red)" strokeWidth="1.5" />
            </svg>
          </div>

          {/* confidence bar */}
          <div className="mt-3">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              <span>Agent confidence</span>
              <span className="text-cyan">94%</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full bg-cyan" style={{ width: "94%" }} />
            </div>
          </div>

          {/* actions */}
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="rounded-md border border-green/40 bg-green/[0.10] px-3.5 py-1.5 text-[12px] font-semibold text-green hover:bg-green/20">
              Approve & let it run
            </button>
            <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3.5 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">
              Modify and apply
            </button>
            <button className="rounded-md border border-red/40 bg-red/[0.06] px-3.5 py-1.5 text-[12px] font-semibold text-red hover:bg-red/15">
              Reject
            </button>
            <span className="ml-auto self-center font-mono text-[10px] text-fg-dim">approval expires in 4m 13s</span>
          </div>
        </div>

        {/* side stats */}
        <div className="bg-surface px-5 py-4">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Context</div>
          <div className="mt-2 space-y-2 text-[11.5px]">
            <Kv k="Service" v="auth-api" mono />
            <Kv k="Current version" v="v2.0.131" mono tone="amber" />
            <Kv k="Proposed" v="v2.0.130" mono tone="green" />
            <Kv k="Author" v="perkinsjr" />
            <Kv k="Deployed" v="3m 47s ago" />
            <Kv k="Affected regions" v="us-east-1, us-west-2" />
            <Kv k="Active connections" v="2,184" mono />
            <Kv k="Est. user impact" v="~412 users" mono tone="red" />
            <Kv k="Prior similar" v="3 incidents · all resolved" />
          </div>

          <div className="mt-4 border-t border-line pt-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Alternatives considered</div>
            <ul className="mt-2 space-y-1 text-[11px]">
              <li className="flex items-center gap-1.5"><span className="size-1 rounded-full bg-fg-dim" /><span className="text-fg-muted">Wait for self-recovery</span><span className="ml-auto font-mono text-[10px] text-fg-dim">12% conf.</span></li>
              <li className="flex items-center gap-1.5"><span className="size-1 rounded-full bg-fg-dim" /><span className="text-fg-muted">Page on-call</span><span className="ml-auto font-mono text-[10px] text-fg-dim">31% conf.</span></li>
              <li className="flex items-center gap-1.5"><span className="size-1 rounded-full bg-cyan" /><span className="text-fg">Rollback to v2.0.130</span><span className="ml-auto font-mono text-[10px] text-cyan">94% conf.</span></li>
              <li className="flex items-center gap-1.5"><span className="size-1 rounded-full bg-fg-dim" /><span className="text-fg-muted">Restart pods</span><span className="ml-auto font-mono text-[10px] text-fg-dim">23% conf.</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Kv({ k, v, mono, tone }: { k: string; v: string; mono?: boolean; tone?: "amber" | "red" | "green" }) {
  const cls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : tone === "green" ? "text-green" : "text-fg";
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-fg-dim">{k}</span>
      <span className={`${mono ? "font-mono text-[11px]" : ""} ${cls}`}>{v}</span>
    </div>
  );
}

/* =========================================================================
   LIVE ACTIVITY FEED
   ========================================================================= */

type FeedRow = {
  ts: string;
  agent: string;
  icon: string;
  desc: string;
  conf: number;
  target: string;
  outcome: "success" | "failed" | "awaiting" | "cancelled";
  duration: string;
  saved?: string;
  approver?: keyof typeof AV;
  override?: keyof typeof AV;
};

const FEED: ReadonlyArray<FeedRow> = [
  { ts: "10:42:18", agent: "auto-triage", icon: "triage", desc: "Triaged alert error-rate-eu · severity=high · runbook=rb_021", conf: 0.96, target: "/app/alert/al_8821", outcome: "success", duration: "1.2s" },
  { ts: "10:42:09", agent: "auto-rollback", icon: "rollback", desc: "Awaiting approval to rollback auth-api v2.0.131 → v2.0.130", conf: 0.94, target: "auth-api", outcome: "awaiting", duration: "—" },
  { ts: "10:41:47", agent: "support-triage-bot", icon: "chat", desc: "Drafted reply for ticket #1182 · escalated severity:p2", conf: 0.83, target: "ticket_1182", outcome: "success", duration: "4.1s", approver: "perkinsjr" },
  { ts: "10:39:14", agent: "auto-scaler", icon: "scaler", desc: "Scaled worker-ingest 8 → 4 · backlog forecast normal", conf: 0.97, target: "worker-ingest", outcome: "success", duration: "2.8s", saved: "$1.20/h" },
  { ts: "10:37:02", agent: "cost-optimizer", icon: "money", desc: "Right-sized redis-cache-eu-west r6g.xlarge → r6g.large", conf: 0.91, target: "redis-cache-eu-west", outcome: "success", duration: "12s", saved: "$48/mo" },
  { ts: "10:34:11", agent: "PR-proposer", icon: "pr", desc: "Opened PR #4187 — fix null deref in parseHeader", conf: 0.78, target: "pr_4187", outcome: "awaiting", duration: "—" },
  { ts: "10:31:48", agent: "customer-onboarder", icon: "wave", desc: "Sent step-3 nudge email to identity acme-corp-prod", conf: 0.81, target: "id_acme", outcome: "success", duration: "0.9s" },
  { ts: "10:28:09", agent: "leaked-key-revoker", icon: "key", desc: "Revoked k_7zJmRb1xYqWp… (gist disclosure on github.com/abc123)", conf: 0.99, target: "k_7zJmRb1xYqWp…", outcome: "success", duration: "1.4s" },
  { ts: "10:24:31", agent: "auto-rollback", icon: "rollback", desc: "Proposed rollback of dashboard v0.41 — overridden by chronark", conf: 0.71, target: "dashboard", outcome: "cancelled", duration: "47s", override: "chronark" },
  { ts: "10:21:18", agent: "policy-suggester", icon: "shield", desc: "Proposed gateway rule: block /v1/keys.* burst from AS14061", conf: 0.74, target: "wf_proposal_087", outcome: "awaiting", duration: "—" },
  { ts: "10:18:42", agent: "flaky-test-detector", icon: "test", desc: "Quarantined gateway/integration_test#TestRetryBackoff", conf: 0.86, target: "OPS-2287", outcome: "success", duration: "3.2s", approver: "ogzhanolguncu" },
  { ts: "10:14:09", agent: "auto-triage", icon: "triage", desc: "Failed to triage alert al_8819 — model timeout", conf: 0.41, target: "al_8819", outcome: "failed", duration: "30s" },
  { ts: "10:11:31", agent: "chaos-runner", icon: "chaos", desc: "Ran kill-redis-primary-eu — system recovered in 14s", conf: 0.95, target: "exp_044", outcome: "success", duration: "47s" },
  { ts: "10:08:14", agent: "auto-scaler", icon: "scaler", desc: "Scaled gateway-cdg1 4 → 6 · forecast +28% in 8m", conf: 0.93, target: "gateway-cdg1", outcome: "success", duration: "3.4s" },
  { ts: "10:04:22", agent: "support-triage-bot", icon: "chat", desc: "Drafted reply for ticket #1180 · sentiment=frustrated", conf: 0.79, target: "ticket_1180", outcome: "success", duration: "5.2s", approver: "Flo4604" },
  { ts: "10:01:18", agent: "postmortem-author", icon: "doc", desc: "Drafted postmortem for inc_8821 · 412 words", conf: 0.88, target: "inc_8821", outcome: "awaiting", duration: "47s" },
];

function LiveActivityFeed() {
  return (
    <section className="mb-4">
      <div className="section-eyebrow">
        <span className="num">02</span>
        <span>Live activity</span>
        <span className="rule" />
        <span className="text-fg-dim">tail follow ON</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-2.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          <span className="font-mono text-xs"><strong className="font-medium text-fg">live agent stream</strong> · 47 actions today · 1 awaiting · 1 failed</span>
          <span className="ml-auto font-mono text-[11px] text-fg-dim">filter: all</span>
        </div>
        <div className="grid grid-cols-[68px_140px_1fr_56px_140px_84px_72px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>time</span>
          <span>agent</span>
          <span>action</span>
          <span className="text-right">conf.</span>
          <span>target</span>
          <span>outcome</span>
          <span className="text-right">dur.</span>
        </div>
        <div className="max-h-[460px] overflow-y-auto">
          {FEED.map((r, i) => <FeedRowView key={i} r={r} />)}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
          <span>showing 16 of <strong className="text-fg">412</strong> events · last 24h</span>
          <a href="#" className="text-fg-muted hover:text-fg">tail follow ON · pause</a>
        </div>
      </div>
    </section>
  );
}

function FeedRowView({ r }: { r: FeedRow }) {
  const outCls =
    r.outcome === "success" ? "text-green" :
    r.outcome === "failed" ? "text-red" :
    r.outcome === "awaiting" ? "text-amber" :
    "text-fg-muted";
  const outDot =
    r.outcome === "success" ? "bg-green" :
    r.outcome === "failed" ? "bg-red" :
    r.outcome === "awaiting" ? "bg-amber" :
    "bg-fg-muted";
  return (
    <div className={`grid grid-cols-[68px_140px_1fr_56px_140px_84px_72px] items-center gap-3 border-t border-line px-4 py-2 font-mono text-[11px] hover:bg-surface-2 ${r.outcome === "failed" ? "ring-1 ring-inset ring-red/15 bg-red/[0.02]" : ""}`}>
      <span className="text-fg-dim mono-num">{r.ts}</span>
      <span className="flex items-center gap-1.5 truncate">
        <span className="grid size-4 shrink-0 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
          <span className="scale-[0.6]"><AgentIcon kind={r.icon} /></span>
        </span>
        <span className="truncate text-fg">{r.agent}</span>
      </span>
      <span className="truncate text-fg-muted">
        {r.desc}
        {r.override && (
          <span className="ml-2 rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">overridden by {r.override}</span>
        )}
        {r.approver && (
          <span className="ml-2 rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">approved · {r.approver}</span>
        )}
        {r.saved && (
          <span className="ml-2 rounded border border-green/30 bg-green/[0.04] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">saved {r.saved}</span>
        )}
      </span>
      <span className="text-right text-cyan mono-num">{Math.round(r.conf * 100)}%</span>
      <span className="truncate text-fg-dim">{r.target}</span>
      <span className={`flex items-center gap-1 ${outCls}`}>
        <span className={`size-1 rounded-full ${outDot}`} />
        {r.outcome}
      </span>
      <span className="text-right text-fg-dim mono-num">{r.duration}</span>
    </div>
  );
}

/* =========================================================================
   DECISION LOG TIMELINE
   ========================================================================= */

const DECISIONS: Array<{
  ts: string;
  title: string;
  observations: string[];
  alternatives: Array<{ name: string; conf: number; chosen?: boolean }>;
  why: string;
  outcome: "success" | "failed" | "awaiting" | "cancelled";
}> = [
  {
    ts: "10:42:09 · 47s ago",
    title: "Roll back auth-api v2.0.131 → v2.0.130",
    observations: [
      "5xx error rate 0.02% → 0.8% in 38s after deploy",
      "verify-flow failing in 2 of 4 regions",
      "postgres pool exhaustion · matches 3 prior incidents",
    ],
    alternatives: [
      { name: "Rollback to v2.0.130", conf: 0.94, chosen: true },
      { name: "Page on-call", conf: 0.31 },
      { name: "Restart pods", conf: 0.23 },
      { name: "Wait", conf: 0.12 },
    ],
    why: "Pattern matches 3 prior connection-leak incidents that resolved on rollback. No-op risks user impact.",
    outcome: "awaiting",
  },
  {
    ts: "08:14:21 · 2h ago",
    title: "Roll back webhook-dispatcher v0.84 → v0.85",
    observations: [
      "delivery success rate 99.1% → 87.3% post-deploy",
      "sentry surfaced 47 new TypeError spikes",
      "no synthetic check in place — observed via metrics only",
    ],
    alternatives: [
      { name: "Rollback to v0.85", conf: 0.91, chosen: true },
      { name: "Hotfix forward", conf: 0.42 },
      { name: "Wait for self-heal", conf: 0.08 },
    ],
    why: "Last known good was 18m old. Cheap and reversible. Forward-fix would have taken estimated 30+ min.",
    outcome: "success",
  },
  {
    ts: "yesterday · 14:08",
    title: "Skip rollback of dashboard v0.41 (proposed by self)",
    observations: [
      "Initially flagged 4xx spike on /api/dashboard",
      "Spike isolated to single test workspace",
      "Confidence dropped from 71% to 44% within 12s of further evidence",
    ],
    alternatives: [
      { name: "Rollback v0.41", conf: 0.44 },
      { name: "Watch and re-evaluate", conf: 0.78, chosen: true },
      { name: "Page on-call", conf: 0.18 },
    ],
    why: "Re-evaluated after 12s; signal localized to known test workspace. Avoided unnecessary rollback.",
    outcome: "success",
  },
  {
    ts: "yesterday · 09:41",
    title: "Roll back gateway v1.7.4 — overridden by chronark",
    observations: [
      "p99 latency 280ms → 410ms post-deploy",
      "no error budget breach yet",
      "chronark intervened: 'expected — measuring new metric'",
    ],
    alternatives: [
      { name: "Rollback v1.7.4", conf: 0.71 },
      { name: "Watch", conf: 0.55, chosen: true },
    ],
    why: "Operator override carries higher weight than agent confidence below 80%. Logged for retro.",
    outcome: "cancelled",
  },
  {
    ts: "2d ago · 22:14",
    title: "Roll back ingest-worker v3.0.8 → v3.0.7",
    observations: [
      "ingest backlog jumped 12k → 84k in 4 minutes",
      "queue worker memory 220MB → 1.4GB",
      "no SLO burn yet but trajectory hits page in 12m",
    ],
    alternatives: [
      { name: "Rollback v3.0.8", conf: 0.87, chosen: true },
      { name: "Auto-scale up + watch", conf: 0.62 },
      { name: "Flush DLQ", conf: 0.21 },
    ],
    why: "Memory leak signature. Scaling up would mask the bug. Rollback is cheap.",
    outcome: "success",
  },
  {
    ts: "3d ago · 14:32",
    title: "No-op on minor 5xx blip",
    observations: [
      "5xx 0.02% → 0.07% for 38s, then back to baseline",
      "no synthetic check failed",
      "transient AZ issue suspected",
    ],
    alternatives: [
      { name: "Rollback", conf: 0.18 },
      { name: "Watch", conf: 0.82, chosen: true },
    ],
    why: "Self-recovered before threshold. Confidence in rollback was below trigger threshold.",
    outcome: "success",
  },
  {
    ts: "5d ago · 03:17",
    title: "Roll back ratelimit-svc v0.9.2 → v0.9.1",
    observations: [
      "false-positive rate-limits up 14×",
      "downstream tickets surfaced in 3 customer workspaces",
      "caused by off-by-one in token-bucket refill",
    ],
    alternatives: [
      { name: "Rollback", conf: 0.96, chosen: true },
      { name: "Disable feature flag", conf: 0.74 },
    ],
    why: "Highest-confidence path. Feature flag would have left bug live. Rollback scoped, reversible.",
    outcome: "success",
  },
  {
    ts: "14d ago",
    title: "Roll back gateway-cdg1 v2.5.0 — saved est. 47 min MTTR",
    observations: [
      "ap-south-1 5xx spike 0.04% → 1.2% in 22s",
      "matches v2.5.0 release manifest exactly",
      "operator was offline (3:17am UTC)",
    ],
    alternatives: [
      { name: "Rollback", conf: 0.97, chosen: true },
      { name: "Page on-call", conf: 0.84 },
    ],
    why: "On-call wake-up + diagnose + manual rollback estimated 47 min. Agent rollback completed in 41s.",
    outcome: "success",
  },
];

function DecisionLog() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            <span className="grid size-5 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
              <AgentIcon kind="rollback" />
            </span>
            Decision log · auto-rollback
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Last 8 decisions · explainability surface · select another agent →</div>
        </div>
        <div className="flex gap-1.5">
          {AGENTS.slice(0, 6).map((a) => (
            <button
              key={a.slug}
              className={`rounded-md border px-2 py-1 font-mono text-[10px] ${a.slug === "auto-rollback" ? "border-purple/40 bg-purple/[0.08] text-purple" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}
            >
              {a.name}
            </button>
          ))}
          <span className="self-center font-mono text-[10px] text-fg-dim">+6 more</span>
        </div>
      </div>

      <div className="px-5 py-4">
        <div className="relative">
          <div className="absolute bottom-0 left-2.5 top-0 w-px bg-line" />
          {DECISIONS.map((d, i) => <DecisionEntry key={i} d={d} last={i === DECISIONS.length - 1} />)}
        </div>
      </div>
    </section>
  );
}

function DecisionEntry({ d, last }: { d: typeof DECISIONS[number]; last: boolean }) {
  const outDot =
    d.outcome === "success" ? "bg-green border-green/40" :
    d.outcome === "failed" ? "bg-red border-red/40" :
    d.outcome === "awaiting" ? "bg-amber border-amber/40" :
    "bg-fg-muted border-line-strong";
  return (
    <div className={`relative pl-9 ${last ? "pb-0" : "pb-5"}`}>
      <span className={`absolute left-0 top-0.5 size-5 rounded-full border-2 ${outDot} [box-shadow:0_0_8px_rgba(0,0,0,0.4)]`} />
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{d.ts}</span>
        <span className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
          d.outcome === "success" ? "border-green/30 bg-green/[0.06] text-green" :
          d.outcome === "failed" ? "border-red/30 bg-red/[0.06] text-red" :
          d.outcome === "awaiting" ? "border-amber/30 bg-amber/[0.06] text-amber" :
          "border-line-strong bg-surface-2 text-fg-muted"
        }`}>{d.outcome}</span>
      </div>
      <div className="mt-0.5 text-[13px] font-medium text-fg">{d.title}</div>

      <div className="mt-2 grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-md border border-line bg-surface-2 px-3 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">Observations</div>
          <ul className="mt-1.5 space-y-0.5 text-[11px] text-fg-muted">
            {d.observations.map((o, i) => (
              <li key={i} className="flex gap-1.5"><span className="text-fg-dim">·</span><span>{o}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-line bg-surface-2 px-3 py-2.5">
          <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">Alternatives</div>
          <ul className="mt-1.5 space-y-0.5 text-[11px]">
            {d.alternatives.map((a, i) => (
              <li key={i} className="flex items-center gap-1.5">
                <span className={`size-1 rounded-full ${a.chosen ? "bg-cyan" : "bg-fg-dim"}`} />
                <span className={a.chosen ? "text-fg" : "text-fg-muted"}>{a.name}</span>
                <span className={`ml-auto font-mono text-[10px] ${a.chosen ? "text-cyan" : "text-fg-dim"}`}>{Math.round(a.conf * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-2 text-[11.5px] text-fg-muted">
        <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">why · </span>
        {d.why}
      </div>
    </div>
  );
}

/* =========================================================================
   TRUST SCOREBOARD
   ========================================================================= */

const TRUST = AGENTS.map((a, i) => ({
  slug: a.slug,
  name: a.name,
  trust: [97, 92, 96, 99, 71, 88, 84, 87, 93, 78, 95, 89][i],
  fpRate: [0.4, 1.8, 0.0, 0.0, 12.0, 4.2, 7.8, 6.1, 2.4, 18.3, 0.8, 4.0][i],
  lastMistake: ["14d ago", "3d ago", "47d ago", "never", "yesterday", "8d ago", "4d ago", "5d ago", "12d ago", "yesterday", "21d ago", "9d ago"][i],
  series: [
    [82, 84, 88, 89, 91, 92, 93, 94, 96, 97],
    [76, 78, 81, 84, 86, 88, 89, 90, 91, 92],
    [88, 89, 90, 91, 93, 94, 95, 95, 96, 96],
    [94, 95, 96, 97, 97, 98, 98, 99, 99, 99],
    [62, 64, 65, 67, 68, 69, 69, 70, 71, 71],
    [78, 80, 81, 83, 84, 85, 86, 86, 87, 88],
    [70, 72, 74, 76, 78, 80, 82, 82, 83, 84],
    [72, 74, 76, 78, 80, 82, 84, 85, 86, 87],
    [80, 82, 85, 87, 89, 90, 91, 92, 92, 93],
    [60, 62, 64, 66, 68, 70, 72, 74, 76, 78],
    [86, 88, 89, 90, 91, 92, 93, 94, 94, 95],
    [70, 73, 76, 79, 81, 83, 85, 86, 87, 89],
  ][i],
}));

function TrustScoreboard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Trust scoreboard</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Per-agent trust score · 30-day accuracy · false positive rate · last mistake</div>
        </div>
        <div className="flex gap-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><span className="text-cyan">90+</span> trusted</span>
          <span><span className="text-amber">75–89</span> watch</span>
          <span><span className="text-red">&lt;75</span> tune</span>
        </div>
      </div>

      {/* trust column chart */}
      <div className="border-b border-line px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Trust ring · 0–100%</div>
        <div className="mt-3 grid grid-cols-12 items-end gap-1.5 h-28">
          {TRUST.map((t) => {
            const tone = t.trust >= 90 ? "bg-cyan" : t.trust >= 75 ? "bg-amber" : "bg-red";
            return (
              <div key={t.slug} className="flex flex-col items-center gap-1.5">
                <div className="flex h-24 w-full items-end justify-center">
                  <div className={`w-full rounded-t-sm ${tone} [box-shadow:0_0_12px_rgba(34,211,238,0.15)]`} style={{ height: `${t.trust}%` }} />
                </div>
                <div className={`mono-num text-[10px] ${t.trust >= 90 ? "text-cyan" : t.trust >= 75 ? "text-amber" : "text-red"}`}>{t.trust}</div>
              </div>
            );
          })}
        </div>
        <div className="mt-1 grid grid-cols-12 items-start gap-1.5">
          {TRUST.map((t) => (
            <div key={t.slug} className="truncate text-center font-mono text-[9px] text-fg-dim">{t.name.replace("auto-", "").replace("-bot", "").slice(0, 8)}</div>
          ))}
        </div>
      </div>

      {/* per-agent table */}
      <div className="grid grid-cols-[1fr_120px_80px_80px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>agent</span>
        <span>30d trust trend</span>
        <span className="text-right">trust</span>
        <span className="text-right">fp rate</span>
        <span className="text-right">last mistake</span>
      </div>
      {TRUST.map((t) => {
        const tone = t.trust >= 90 ? "cyan" : t.trust >= 75 ? "amber" : "red";
        const max = Math.max(...t.series);
        const min = Math.min(...t.series);
        const span = max - min || 1;
        const path = t.series.map((y, i) => `${i === 0 ? "M" : "L"}${(i / (t.series.length - 1)) * 100},${20 - ((y - min) / span) * 18}`).join(" ");
        return (
          <div key={t.slug} className="grid grid-cols-[1fr_120px_80px_80px_120px] items-center gap-3 border-t border-line px-5 py-2 text-xs first:border-t-0 hover:bg-surface-2">
            <span className="flex items-center gap-2 truncate font-mono text-[11.5px]">
              <span className="grid size-4 shrink-0 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
                <span className="scale-[0.6]"><AgentIcon kind={AGENTS.find((a) => a.slug === t.slug)?.icon ?? ""} /></span>
              </span>
              <span className="truncate text-fg">{t.name}</span>
            </span>
            <svg className="h-5 w-full" viewBox="0 0 100 22" preserveAspectRatio="none">
              <path d={path} fill="none" stroke={`var(--color-${tone})`} strokeWidth="1.4" />
            </svg>
            <span className={`mono-num text-right text-[12px] font-semibold text-${tone}`}>{t.trust}%</span>
            <span className={`mono-num text-right text-[11px] ${t.fpRate >= 10 ? "text-red" : t.fpRate >= 5 ? "text-amber" : "text-fg-muted"}`}>{t.fpRate}%</span>
            <span className="text-right font-mono text-[10px] text-fg-dim">{t.lastMistake}</span>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   BUILD YOUR OWN
   ========================================================================= */

function BuildYourOwn() {
  const steps = [
    { n: 1, name: "Trigger", desc: "Cron, webhook, alert, file change" },
    { n: 2, name: "Reasoning prompt", desc: "What you want the agent to think about" },
    { n: 3, name: "Allowed actions", desc: "Tool list, scope, write permissions" },
    { n: 4, name: "Approval policy", desc: "Autonomous, supervised, or observe-only" },
  ];
  const templates = [
    { name: "Cost-cutter", desc: "Find and right-size underused resources", icon: "money" },
    { name: "Doc-writer", desc: "Author docs from changelog and code diffs", icon: "doc" },
    { name: "Spec-validator", desc: "Cross-check OpenAPI spec against runtime", icon: "shield" },
    { name: "Customer-replier", desc: "Draft replies to support tickets", icon: "chat" },
    { name: "Security-auditor", desc: "Scan for IAM drift and least-privilege gaps", icon: "shield" },
    { name: "Migration-helper", desc: "Plan and stage breaking-change migrations", icon: "rollback" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.05] to-surface">
      <div className="border-b border-purple/20 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="grid size-5 place-items-center rounded border border-purple/40 bg-purple/[0.08] text-purple">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor"><path d="M7.75 2a.75.75 0 0 1 .75.75V7h4.25a.75.75 0 0 1 0 1.5H8.5v4.25a.75.75 0 0 1-1.5 0V8.5H2.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z" /></svg>
          </span>
          <h3 className="text-[13px] font-medium">Build your own agent</h3>
        </div>
        <div className="mt-0.5 text-[11px] text-fg-muted">Define a new agent in 4 steps · or start from a template below</div>
      </div>

      {/* wizard preview */}
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="relative bg-surface px-4 py-4">
            <div className="flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded-full border border-purple/30 bg-purple/[0.06] font-mono text-[11px] font-bold text-purple">{s.n}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-purple">{s.name}</span>
            </div>
            <div className="mt-2 text-[11.5px] text-fg-muted">{s.desc}</div>
            <div className="mt-3 h-12 rounded-md border border-dashed border-purple/20 bg-purple/[0.02]" />
          </div>
        ))}
      </div>

      {/* templates */}
      <div className="border-t border-purple/20 px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Starter templates</div>
        <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-6">
          {templates.map((t) => (
            <button key={t.name} className="group/tpl rounded-md border border-line bg-surface p-3 text-left hover:border-purple/30 hover:bg-purple/[0.03]">
              <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] text-purple">
                <AgentIcon kind={t.icon} />
              </span>
              <div className="mt-2 text-[12px] font-medium text-fg">{t.name}</div>
              <div className="mt-0.5 text-[10.5px] leading-snug text-fg-muted">{t.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AUDIT & KILL SWITCH
   ========================================================================= */

function AuditAndKill() {
  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3.5">
          <h3 className="text-[13px] font-medium">Audit & lineage</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Every agent action is recorded in the workspace audit log</div>
        </div>
        <div className="px-5 py-4">
          <div className="space-y-2 text-[12px] text-fg-muted">
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span>Lineage: each action records prompt, observations, alternatives, decision, and result</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span>Replayable: re-run any decision with the snapshot of context at that time</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              <span>Tamper-evident: hash chained, signed by workspace key</span>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Link to="/app/audit" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Open audit log · filter agent →
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Export 30d as JSON
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-red/20 bg-gradient-to-b from-red/[0.03] to-surface">
        <div className="border-b border-red/20 px-5 py-3.5">
          <h3 className="flex items-center gap-2 text-[13px] font-medium">
            <span className="grid size-5 place-items-center rounded border border-red/40 bg-red/[0.06] text-red">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-1 4v5a1 1 0 1 0 2 0V4a1 1 0 1 0-2 0Zm1 8.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" /></svg>
            </span>
            Kill switches
          </h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Pause individual agents or all agents at once</div>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line">
          {AGENTS.slice(0, 8).map((a) => (
            <div key={a.slug} className="flex items-center justify-between bg-surface px-3 py-2">
              <span className="truncate font-mono text-[11px] text-fg">{a.name}</span>
              <button className="rounded-md border border-line-strong bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-fg-muted hover:border-red/40 hover:bg-red/[0.06] hover:text-red">
                pause
              </button>
            </div>
          ))}
        </div>
        <div className="border-t border-red/20 bg-red/[0.02] px-5 py-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[12px] font-semibold text-red">Global kill switch</div>
              <div className="text-[10.5px] text-fg-muted">Halts every agent immediately. Reversible from snapshot.</div>
            </div>
            <button className="rounded-md border border-red/40 bg-red/[0.08] px-3 py-1.5 text-[12px] font-semibold text-red hover:bg-red/15">
              Kill all
            </button>
          </div>
          <div className="mt-2 flex items-center justify-between text-[10.5px] text-fg-muted">
            <span>Last kill: never · last drill: 21d ago</span>
            <a href="#" className="text-fg-muted hover:text-fg">Restore from snapshot →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
