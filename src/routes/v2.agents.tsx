import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/agents")({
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
      <PendingApproval />
      <HeroStats />
      <Roster />
      <ActivityFeed />
      <DecisionLog />
      <TrustScoreboard />
      <BuildYourOwn />
      <Governance />
    </>
  );
}

/* =========================================================================
   HEADER  ── confident, single short sentence of context
   ========================================================================= */

function Header() {
  return (
    <section className="mb-10">
      <div className="mb-3 flex items-center gap-2 text-xs text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Agents</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Agents</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
            Autonomous workers operating inside your workspace — under policy, with full lineage and a kill switch on every action.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Agent settings
          </button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            + New agent
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   PENDING APPROVAL  ── the single most important state right now
   ========================================================================= */

function PendingApproval() {
  return (
    <section className="mb-12">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">Awaiting your decision</span>
        <span className="h-px flex-1 bg-line" />
        <span className="font-mono text-[11px] text-fg-dim">expires in 4m 13s</span>
      </div>

      <div className="rounded-2xl border border-amber/30 bg-gradient-to-b from-amber/[0.04] to-surface px-7 py-7">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
          {/* PRIMARY — what the agent wants to do */}
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              <span className="grid size-4 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
                <AgentIcon kind="rollback" />
              </span>
              <span className="text-purple">auto-rollback</span>
              <span className="text-fg-dim">·</span>
              <span>autonomous</span>
              <span className="text-fg-dim">·</span>
              <span>requested 47s ago</span>
            </div>

            <h2 className="mt-3 text-[28px] font-semibold leading-[1.15] tracking-tight text-fg">
              Roll back <code className="font-mono text-[24px] text-amber">auth-api v2.0.131</code>{" "}
              to <code className="font-mono text-[24px] text-green">v2.0.130</code>
            </h2>

            <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
              Pattern matches three prior connection-leak incidents that resolved on rollback. Estimated user impact{" "}
              <span className="text-red">~412 users</span> if no action. Reversible in 41 seconds.
            </p>

            {/* CONFIDENCE — the one number that matters */}
            <div className="mt-6 flex items-baseline gap-4">
              <span className="mono-num text-[44px] font-semibold leading-none tracking-tighter text-cyan">94%</span>
              <span className="text-[12px] text-fg-muted">agent confidence · 6 observations</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full bg-cyan" style={{ width: "94%" }} />
            </div>

            {/* ACTIONS — clear primary, secondary */}
            <div className="mt-7 flex flex-wrap gap-2">
              <button className="rounded-md border border-green/40 bg-green/[0.10] px-4 py-2 text-[13px] font-semibold text-green hover:bg-green/20">
                Approve & let it run
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
                Modify
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
                Reject
              </button>
            </div>
          </div>

          {/* SECONDARY — supporting evidence */}
          <div className="space-y-6 lg:border-l lg:border-line lg:pl-8">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Why now</div>
              <ul className="mt-3 space-y-2 text-[13px] text-fg-muted">
                <li>5xx error rate <span className="font-mono text-fg">0.02%</span> → <span className="font-mono text-red">0.8%</span> within 38s of deploy</li>
                <li>Synthetic <code className="font-mono text-[11px] text-fg">verify-flow</code> failing in 2 of 4 regions</li>
                <li>Connection pool exhaustion in <code className="font-mono text-[11px] text-fg">postgres</code></li>
                <li>PagerDuty pattern matches 3 prior connection-leak incidents</li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Considered alternatives</div>
              <ul className="mt-3 space-y-2 text-[13px]">
                <li className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-cyan" />
                  <span className="text-fg">Rollback to v2.0.130</span>
                  <span className="ml-auto mono-num text-[11px] text-cyan">94%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-fg-dim" />
                  <span className="text-fg-muted">Page on-call</span>
                  <span className="ml-auto mono-num text-[11px] text-fg-dim">31%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-fg-dim" />
                  <span className="text-fg-muted">Restart pods</span>
                  <span className="ml-auto mono-num text-[11px] text-fg-dim">23%</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="size-1 rounded-full bg-fg-dim" />
                  <span className="text-fg-muted">Wait for self-recovery</span>
                  <span className="ml-auto mono-num text-[11px] text-fg-dim">12%</span>
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[12px]">
              <span className="text-fg-dim">Service</span><span className="font-mono text-fg">auth-api</span>
              <span className="text-fg-dim">Author</span><span className="text-fg">perkinsjr</span>
              <span className="text-fg-dim">Deployed</span><span className="text-fg">3m 47s ago</span>
              <span className="text-fg-dim">Regions</span><span className="text-fg">us-east-1, us-west-2</span>
              <span className="text-fg-dim">Connections</span><span className="font-mono text-fg">2,184</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO STATS  ── 3 large stats that actually matter
   ========================================================================= */

function HeroStats() {
  return (
    <section className="mb-12 grid grid-cols-1 gap-8 border-y border-line py-8 md:grid-cols-3">
      <Stat
        label="Active agents"
        value="12"
        unit="of 12"
        accent="cyan"
        note="all healthy"
        live
      />
      <Stat
        label="Actions today"
        value="47"
        accent="fg"
        note="↑ 12% vs yesterday · 81% auto-approved"
      />
      <Stat
        label="Saved · 30d"
        value="$412"
        accent="green"
        note="auto-scale + rollbacks · 3 incidents auto-resolved"
      />
    </section>
  );
}

function Stat({
  label, value, unit, accent, note, live,
}: {
  label: string;
  value: string;
  unit?: string;
  accent: "cyan" | "green" | "amber" | "fg";
  note: string;
  live?: boolean;
}) {
  const cls = accent === "cyan" ? "text-cyan" : accent === "green" ? "text-green" : accent === "amber" ? "text-amber" : "text-fg";
  return (
    <div>
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
        {live && (
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
        )}
        {label}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className={`mono-num text-[36px] font-semibold leading-none tracking-tighter ${cls}`}>{value}</span>
        {unit && <span className="text-[13px] text-fg-muted">{unit}</span>}
      </div>
      <div className="mt-2 text-[12px] text-fg-muted">{note}</div>
    </div>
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

function Roster() {
  const autonomous = AGENTS.filter((a) => a.mode === "AUTONOMOUS");
  const supervised = AGENTS.filter((a) => a.mode === "SUPERVISED");
  return (
    <section className="mb-12">
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Roster</div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">12 agents deployed</h2>
        <p className="mt-1 text-[13px] text-fg-muted">7 act on their own. 5 propose changes for review.</p>
      </div>

      <div className="space-y-8">
        <RosterGroup
          eyebrow="Autonomous · acts on its own"
          tone="purple"
          agents={autonomous}
        />
        <RosterGroup
          eyebrow="Supervised · proposes for review"
          tone="amber"
          agents={supervised}
        />
      </div>
    </section>
  );
}

function RosterGroup({ eyebrow, tone, agents }: { eyebrow: string; tone: "purple" | "amber"; agents: ReadonlyArray<Agent> }) {
  const cls = tone === "purple" ? "text-purple" : "text-amber";
  return (
    <div>
      <div className={`mb-3 font-mono text-[11px] uppercase tracking-[0.16em] ${cls}`}>{eyebrow}</div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {agents.map((a) => <AgentCard key={a.slug} a={a} />)}
      </div>
    </div>
  );
}

function AgentCard({ a }: { a: Agent }) {
  const isLive = a.status === "ACTIVE";
  return (
    <div className="group rounded-xl border border-line bg-surface px-5 py-5 hover:border-line-strong">
      <div className="flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] text-purple">
          <AgentIcon kind={a.icon} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate font-mono text-[13px] font-medium text-fg">{a.name}</span>
            {isLive ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-cyan">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
                </span>
                active
              </span>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{a.status.toLowerCase()}</span>
            )}
          </div>
          <div className="mt-1 text-[12px] leading-snug text-fg-muted">{a.desc}</div>
        </div>
      </div>

      {/* 24h activity strip */}
      <div className="mt-4 flex items-center gap-1">
        {a.timeline.map((t, i) => {
          const cls =
            t === "g" ? "bg-green" :
            t === "r" ? "bg-red" :
            t === "a" ? "bg-amber" :
            "bg-fg-dim/30";
          return <span key={i} className={`h-1 flex-1 rounded-sm ${cls}`} />;
        })}
      </div>
      <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-dim">
        <span>24h</span>
        <span>now</span>
      </div>

      {/* compact stats — three at most */}
      <div className="mt-4 flex items-baseline gap-6 border-t border-line pt-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Actions 7d</div>
          <div className="mono-num text-[16px] font-semibold text-fg">{a.actions7d.toLocaleString()}</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Success</div>
          <div className="mono-num text-[16px] font-semibold text-green">{a.successRate}%</div>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Confidence</div>
          <div className="mono-num text-[16px] font-semibold text-cyan">{Math.round(a.avgConfidence * 100)}%</div>
        </div>
        {(a.saved || a.approvalLag) && (
          <div className="ml-auto text-right">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{a.approvalLag ? "Approval lag" : "Saved"}</div>
            <div className={`mono-num text-[13px] font-semibold ${a.approvalLag ? "text-amber" : "text-green"}`}>{a.approvalLag ?? a.saved}</div>
          </div>
        )}
      </div>

      <div className="mt-4 truncate font-mono text-[11px] text-fg-muted">{a.recent}</div>

      <div className="mt-4 flex gap-3 border-t border-line pt-3 text-[11px] text-fg-muted">
        <button className="hover:text-fg">Pause</button>
        <span className="text-fg-dim">·</span>
        <button className="hover:text-fg">Logs</button>
        <span className="text-fg-dim">·</span>
        <button className="hover:text-fg">Configure</button>
      </div>
    </div>
  );
}

function AgentIcon({ kind }: { kind: string }) {
  const common = { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" } as const;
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
   LIVE ACTIVITY FEED
   ========================================================================= */

type FeedRow = {
  ts: string;
  agent: string;
  icon: string;
  desc: string;
  conf: number;
  outcome: "success" | "failed" | "awaiting" | "cancelled";
  duration: string;
  saved?: string;
  approver?: keyof typeof AV;
  override?: keyof typeof AV;
};

const FEED: ReadonlyArray<FeedRow> = [
  { ts: "10:42:18", agent: "auto-triage", icon: "triage", desc: "Triaged alert error-rate-eu · severity=high · runbook=rb_021", conf: 0.96, outcome: "success", duration: "1.2s" },
  { ts: "10:42:09", agent: "auto-rollback", icon: "rollback", desc: "Awaiting approval to rollback auth-api v2.0.131 → v2.0.130", conf: 0.94, outcome: "awaiting", duration: "—" },
  { ts: "10:41:47", agent: "support-triage-bot", icon: "chat", desc: "Drafted reply for ticket #1182 · escalated severity:p2", conf: 0.83, outcome: "success", duration: "4.1s", approver: "perkinsjr" },
  { ts: "10:39:14", agent: "auto-scaler", icon: "scaler", desc: "Scaled worker-ingest 8 → 4 · backlog forecast normal", conf: 0.97, outcome: "success", duration: "2.8s", saved: "$1.20/h" },
  { ts: "10:37:02", agent: "cost-optimizer", icon: "money", desc: "Right-sized redis-cache-eu-west r6g.xlarge → r6g.large", conf: 0.91, outcome: "success", duration: "12s", saved: "$48/mo" },
  { ts: "10:34:11", agent: "PR-proposer", icon: "pr", desc: "Opened PR #4187 — fix null deref in parseHeader", conf: 0.78, outcome: "awaiting", duration: "—" },
  { ts: "10:31:48", agent: "customer-onboarder", icon: "wave", desc: "Sent step-3 nudge email to identity acme-corp-prod", conf: 0.81, outcome: "success", duration: "0.9s" },
  { ts: "10:28:09", agent: "leaked-key-revoker", icon: "key", desc: "Revoked k_7zJmRb1xYqWp… (gist disclosure on github.com/abc123)", conf: 0.99, outcome: "success", duration: "1.4s" },
  { ts: "10:24:31", agent: "auto-rollback", icon: "rollback", desc: "Proposed rollback of dashboard v0.41 — overridden by chronark", conf: 0.71, outcome: "cancelled", duration: "47s", override: "chronark" },
  { ts: "10:21:18", agent: "policy-suggester", icon: "shield", desc: "Proposed gateway rule: block /v1/keys.* burst from AS14061", conf: 0.74, outcome: "awaiting", duration: "—" },
  { ts: "10:18:42", agent: "flaky-test-detector", icon: "test", desc: "Quarantined gateway/integration_test#TestRetryBackoff", conf: 0.86, outcome: "success", duration: "3.2s", approver: "ogzhan" },
  { ts: "10:14:09", agent: "auto-triage", icon: "triage", desc: "Failed to triage alert al_8819 — model timeout", conf: 0.41, outcome: "failed", duration: "30s" },
  { ts: "10:11:31", agent: "chaos-runner", icon: "chaos", desc: "Ran kill-redis-primary-eu — system recovered in 14s", conf: 0.95, outcome: "success", duration: "47s" },
  { ts: "10:08:14", agent: "auto-scaler", icon: "scaler", desc: "Scaled gateway-cdg1 4 → 6 · forecast +28% in 8m", conf: 0.93, outcome: "success", duration: "3.4s" },
  { ts: "10:04:22", agent: "support-triage-bot", icon: "chat", desc: "Drafted reply for ticket #1180 · sentiment=frustrated", conf: 0.79, outcome: "success", duration: "5.2s", approver: "flo" },
  { ts: "10:01:18", agent: "postmortem-author", icon: "doc", desc: "Drafted postmortem for inc_8821 · 412 words", conf: 0.88, outcome: "awaiting", duration: "47s" },
];

function ActivityFeed() {
  return (
    <section className="mb-12">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Activity</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Live agent stream</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5 align-middle">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              tail follow on
            </span>
            <span className="text-fg-dim"> · </span>
            <span>47 actions today · 1 awaiting · 1 failed</span>
          </p>
        </div>
        <button className="text-[12px] text-fg-muted hover:text-fg">View all 412 →</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="max-h-[520px] overflow-y-auto">
          {FEED.map((r, i) => <FeedRowView key={i} r={r} />)}
        </div>
      </div>
    </section>
  );
}

function FeedRowView({ r }: { r: FeedRow }) {
  const dot =
    r.outcome === "success" ? "bg-green" :
    r.outcome === "failed" ? "bg-red" :
    r.outcome === "awaiting" ? "bg-amber" :
    "bg-fg-dim";
  const failed = r.outcome === "failed";
  return (
    <div className={`flex items-center gap-4 border-t border-line px-5 py-3.5 first:border-t-0 hover:bg-surface-2 ${failed ? "bg-red/[0.02]" : ""}`}>
      <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
      <span className="mono-num shrink-0 text-[11px] text-fg-dim w-[64px]">{r.ts}</span>
      <span className="flex shrink-0 items-center gap-1.5 w-[152px]">
        <span className="grid size-4 shrink-0 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
          <span className="scale-[0.6]"><AgentIcon kind={r.icon} /></span>
        </span>
        <span className="truncate font-mono text-[12px] text-fg">{r.agent}</span>
      </span>
      <span className="flex-1 truncate text-[13px] text-fg-muted">
        {r.desc}
        {r.override && <span className="ml-2 rounded border border-red/30 bg-red/[0.06] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-red">overridden by {r.override}</span>}
        {r.approver && <span className="ml-2 font-mono text-[10px] text-fg-dim">approved · {r.approver}</span>}
        {r.saved && <span className="ml-2 font-mono text-[10px] text-green">saved {r.saved}</span>}
      </span>
      <span className="mono-num shrink-0 text-[11px] text-cyan w-[40px] text-right">{Math.round(r.conf * 100)}%</span>
      <span className="mono-num shrink-0 text-[11px] text-fg-dim w-[44px] text-right">{r.duration}</span>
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
    <section className="mb-12">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Explainability</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Why <span className="font-mono text-purple">auto-rollback</span> made each call</h2>
          <p className="mt-1 text-[13px] text-fg-muted">Every decision records observations, alternatives considered, and the reason chosen.</p>
        </div>
        <div className="hidden lg:flex flex-wrap items-center gap-1.5">
          {AGENTS.slice(0, 5).map((a) => (
            <button
              key={a.slug}
              className={`rounded-md border px-2 py-1 font-mono text-[10px] ${a.slug === "auto-rollback" ? "border-purple/40 bg-purple/[0.08] text-purple" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}
            >
              {a.name}
            </button>
          ))}
          <span className="font-mono text-[10px] text-fg-dim">+7</span>
        </div>
      </div>

      <div className="relative">
        <div className="absolute bottom-0 left-2 top-1 w-px bg-line" />
        {DECISIONS.map((d, i) => <DecisionEntry key={i} d={d} last={i === DECISIONS.length - 1} />)}
      </div>
    </section>
  );
}

function DecisionEntry({ d, last }: { d: typeof DECISIONS[number]; last: boolean }) {
  const dotCls =
    d.outcome === "success" ? "bg-green" :
    d.outcome === "failed" ? "bg-red" :
    d.outcome === "awaiting" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <div className={`relative pl-9 ${last ? "" : "pb-8"}`}>
      <span className={`absolute left-0 top-1 size-4 rounded-full border-4 border-canvas ${dotCls}`} />
      <div className="flex flex-wrap items-baseline gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-dim">{d.ts}</span>
        <span className={`font-mono text-[10px] uppercase tracking-wider ${
          d.outcome === "success" ? "text-green" :
          d.outcome === "failed" ? "text-red" :
          d.outcome === "awaiting" ? "text-amber" :
          "text-fg-muted"
        }`}>{d.outcome}</span>
      </div>
      <h3 className="mt-1 text-[16px] font-medium leading-tight text-fg">{d.title}</h3>
      <p className="mt-2 max-w-[720px] text-[13px] leading-relaxed text-fg-muted">{d.why}</p>

      <div className="mt-4 grid grid-cols-1 gap-x-10 gap-y-4 lg:grid-cols-2">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">Observations</div>
          <ul className="mt-2 space-y-1.5 text-[12.5px] text-fg-muted">
            {d.observations.map((o, i) => (
              <li key={i} className="flex gap-2"><span className="text-fg-dim">·</span><span>{o}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">Alternatives</div>
          <ul className="mt-2 space-y-1.5 text-[12.5px]">
            {d.alternatives.map((a, i) => (
              <li key={i} className="flex items-center gap-2">
                <span className={`size-1 rounded-full ${a.chosen ? "bg-cyan" : "bg-fg-dim"}`} />
                <span className={a.chosen ? "text-fg" : "text-fg-muted"}>{a.name}</span>
                <span className={`ml-auto mono-num text-[11px] ${a.chosen ? "text-cyan" : "text-fg-dim"}`}>{Math.round(a.conf * 100)}%</span>
              </li>
            ))}
          </ul>
        </div>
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
  const sorted = [...TRUST].sort((a, b) => b.trust - a.trust);
  return (
    <section className="mb-12">
      <div className="mb-6 flex items-baseline justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Trust</div>
          <h2 className="mt-2 text-[22px] font-semibold tracking-tight">30-day track record</h2>
          <p className="mt-1 text-[13px] text-fg-muted">
            Per-agent trust score, false-positive rate, and last mistake.
          </p>
        </div>
        <div className="hidden md:flex gap-4 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span><span className="text-cyan">90+</span> trusted</span>
          <span><span className="text-amber">75–89</span> watch</span>
          <span><span className="text-red">&lt;75</span> tune</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_120px_64px_64px_84px] gap-4 border-b border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-fg-dim">
          <span>Agent</span>
          <span>30d trend</span>
          <span className="text-right">Trust</span>
          <span className="text-right">FP rate</span>
          <span className="text-right">Last miss</span>
        </div>
        {sorted.map((t) => {
          const tone = t.trust >= 90 ? "cyan" : t.trust >= 75 ? "amber" : "red";
          const max = Math.max(...t.series);
          const min = Math.min(...t.series);
          const span = max - min || 1;
          const path = t.series.map((y, i) => `${i === 0 ? "M" : "L"}${(i / (t.series.length - 1)) * 100},${20 - ((y - min) / span) * 18}`).join(" ");
          return (
            <div key={t.slug} className="grid grid-cols-[1fr_120px_64px_64px_84px] items-center gap-4 border-t border-line px-5 py-3.5 hover:bg-surface-2">
              <span className="flex items-center gap-2 truncate">
                <span className="grid size-5 shrink-0 place-items-center rounded border border-purple/30 bg-purple/[0.06] text-purple">
                  <span className="scale-[0.7]"><AgentIcon kind={AGENTS.find((a) => a.slug === t.slug)?.icon ?? ""} /></span>
                </span>
                <span className="truncate font-mono text-[12.5px] text-fg">{t.name}</span>
              </span>
              <svg className="h-5 w-full" viewBox="0 0 100 22" preserveAspectRatio="none">
                <path d={path} fill="none" stroke={`var(--color-${tone})`} strokeWidth="1.4" />
              </svg>
              <span className={`mono-num text-right text-[14px] font-semibold text-${tone}`}>{t.trust}</span>
              <span className={`mono-num text-right text-[12px] ${t.fpRate >= 10 ? "text-red" : t.fpRate >= 5 ? "text-amber" : "text-fg-muted"}`}>{t.fpRate}%</span>
              <span className="mono-num text-right text-[11px] text-fg-dim">{t.lastMistake}</span>
            </div>
          );
        })}
      </div>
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
    <section className="mb-12">
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-purple">Build your own</div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">Define a new agent in four steps</h2>
        <p className="mt-1 text-[13px] text-fg-muted">Or start from a template.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.n} className="rounded-lg border border-line bg-surface px-4 py-4">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-purple">
              <span className="grid size-5 place-items-center rounded-full border border-purple/30 bg-purple/[0.06] text-[10px] font-bold">{s.n}</span>
              {s.name}
            </div>
            <div className="mt-2 text-[12px] leading-relaxed text-fg-muted">{s.desc}</div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">Starter templates</div>
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          {templates.map((t) => (
            <button key={t.name} className="rounded-lg border border-line bg-surface p-4 text-left hover:border-purple/30 hover:bg-purple/[0.03]">
              <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] text-purple">
                <AgentIcon kind={t.icon} />
              </span>
              <div className="mt-2.5 text-[12.5px] font-medium text-fg">{t.name}</div>
              <div className="mt-1 text-[11px] leading-snug text-fg-muted">{t.desc}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   GOVERNANCE  ── kill switches + audit, neutral by default
   ========================================================================= */

function Governance() {
  return (
    <section className="mb-4">
      <div className="mb-6">
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">Governance</div>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight">You stay in control</h2>
        <p className="mt-1 text-[13px] text-fg-muted">
          Kill switch armed · all agents within policy · last incident{" "}
          <span className="text-fg">14d ago</span> ·{" "}
          <code className="font-mono text-[12px] text-purple">auto-rollback</code> saved est. <span className="text-green mono-num">47 min</span> MTTR
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Audit & lineage */}
        <div className="rounded-xl border border-line bg-surface px-5 py-5">
          <h3 className="text-[15px] font-medium">Audit & lineage</h3>
          <p className="mt-1 text-[12px] text-fg-muted">Every action recorded with prompt, observations, alternatives, decision, result.</p>
          <ul className="mt-4 space-y-2 text-[12.5px] text-fg-muted">
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              Replayable from snapshot of context at decision time
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              Tamper-evident: hash chained, signed by workspace key
            </li>
            <li className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-green" />
              Lineage: prompt → observations → alternatives → decision → result
            </li>
          </ul>
          <div className="mt-5 flex gap-2">
            <Link to="/v2/audit" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Open audit log →
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Export 30d as JSON
            </button>
          </div>
        </div>

        {/* Kill switches */}
        <div className="rounded-xl border border-line bg-surface px-5 py-5">
          <h3 className="text-[15px] font-medium">Kill switches</h3>
          <p className="mt-1 text-[12px] text-fg-muted">Pause individual agents or halt everything at once.</p>

          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {AGENTS.slice(0, 8).map((a) => (
              <div key={a.slug} className="flex items-center justify-between border-b border-line py-1.5 text-[11.5px]">
                <span className="truncate font-mono text-fg">{a.name}</span>
                <button className="font-mono text-[10px] uppercase tracking-wider text-fg-muted hover:text-red">pause</button>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-end justify-between gap-3 border-t border-red/20 pt-4">
            <div>
              <div className="text-[13px] font-semibold text-red">Global kill switch</div>
              <div className="mt-0.5 text-[11px] text-fg-muted">Halts every agent immediately. Reversible from snapshot.</div>
              <div className="mt-1 font-mono text-[10px] text-fg-dim">last kill: never · last drill: 21d ago</div>
            </div>
            <button className="shrink-0 rounded-md border border-red/40 bg-red/[0.08] px-3.5 py-2 text-[12px] font-semibold text-red hover:bg-red/15">
              Kill all
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
