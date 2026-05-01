import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/customer")({
  component: CustomerPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function CustomerPage() {
  return (
    <>
      <Header />
      <HeroStats />
      <KpiStrip />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_320px]">
        <Main />
        <Side />
      </div>
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div className="min-w-0">
        <div className="mb-2.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span>Customers</span>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Fireworks AI</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-amber via-red to-purple">
            <span className="absolute inset-0 grid place-items-center font-mono text-[18px] font-semibold text-canvas">FA</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="text-[26px] font-semibold leading-[1.05] tracking-tighter">Fireworks AI</h1>
              <span className="rounded-full border border-amber/30 bg-amber/[0.08] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-amber">
                Enterprise
              </span>
              <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
                Champion
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs text-fg-muted">
              <Link to="/app/identity" className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] hover:text-cyan">
                id_2x8Nm9pQrSt4Vw
              </Link>
              <span>·</span>
              <span>fireworks.ai</span>
              <span>·</span>
              <span>San Francisco, CA</span>
              <span>·</span>
              <span>3 contacts</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Email rep
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Open in CRM (HubSpot) ↗
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Schedule call
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO STATS
   ========================================================================= */

function HeroStats() {
  const stats = [
    { lbl: "Total revenue", v: "$42,184", sub: "lifetime", tone: "fg" as const },
    { lbl: "MRR", v: "$3,200", sub: "↑ 24% MoM", tone: "green" as const },
    { lbl: "Customer since", v: "Jan 14", sub: "2026 · 4 months", tone: "fg" as const },
    { lbl: "Health score", v: "87", sub: "/100 · healthy", tone: "green" as const, suffix: "/100" },
    { lbl: "NPS", v: "9", sub: "promoter · last survey 2w", tone: "green" as const },
    { lbl: "Renewal", v: "Dec 14", sub: "2026 · 8 months", tone: "fg" as const },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {stats.map((s) => (
        <div key={s.lbl} className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {s.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 text-[22px] font-semibold leading-none tracking-tighter ${
              s.tone === "green" ? "text-green" : "text-fg"
            }`}
          >
            {s.v}
            {s.suffix && (
              <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">
                {s.suffix}
              </span>
            )}
          </div>
          <div className="mt-1 font-mono text-[10px] text-fg-muted">{s.sub}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; up?: boolean; color?: "amber" | "red" }> = [
    { lbl: "API requests · MTD", v: "2.13", unit: "M", delta: "↑ 8% vs prev", up: true },
    { lbl: "Active keys", v: "142", delta: "12 active · 14 ratelimited" },
    { lbl: "Quota burn", v: "78", unit: "%", delta: "of 3M plan limit", color: "amber" },
    { lbl: "Spend MTD", v: "$483", unit: ".21", delta: "↑ 12% MoM", up: true },
    { lbl: "Recent tickets", v: "3", delta: "1 open · 2 resolved" },
    { lbl: "Last login", v: "3d", delta: "ago · 12 sessions/mo", color: "amber" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 text-[20px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && (
              <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">
                {x.unit}
              </span>
            )}
          </div>
          <div
            className={`mono-num mt-1 text-[10px] ${
              x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   MAIN COLUMN
   ========================================================================= */

function Main() {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <JourneyTimeline />
      <ActiveConversations />
      <SpendOverTime />
      <HealthBreakdown />
      <RiskSignals />
      <NotesActivity />
    </div>
  );
}

/* =========================================================================
   JOURNEY TIMELINE
   ========================================================================= */

type JourneyEvent = {
  date: string;
  category: "onboarding" | "billing" | "product" | "support" | "milestone" | "expansion" | "engagement";
  title: React.ReactNode;
  detail?: React.ReactNode;
  by?: string;
  avatar?: string;
  amount?: string;
  tone?: "green" | "amber" | "red" | "muted";
  to?: "/app" | "/app/api" | "/app/key" | "/app/identity" | "/app/logs" | "/app/audit";
};

const JOURNEY: JourneyEvent[] = [
  { date: "Jan 14", category: "onboarding", title: "Signed up via Vercel marketplace", detail: "vercel/marketplace · plan: free", tone: "muted" },
  { date: "Jan 14", category: "onboarding", title: "Completed onboarding", detail: "4 / 4 steps · used the policy template", tone: "green" },
  { date: "Jan 15", category: "product", title: "First key issued", detail: <>k_3xQv9LpZ8nFx… · via dashboard</>, to: "/app/key", tone: "muted" },
  { date: "Jan 22", category: "milestone", title: "First 1k req/min sustained", detail: "for 10m on production-api · across 3 regions", tone: "green" },
  { date: "Feb 4", category: "billing", title: "Upgraded to Pro plan", detail: "starter ($0) → pro ($25/mo)", amount: "+$25 MRR", by: "chronark", avatar: AV.chronark, tone: "green" },
  { date: "Feb 18", category: "support", title: "First support ticket", detail: "Q: response time SLA on enterprise tier · resolved in 4h 12m", by: "perkinsjr", avatar: AV.perkinsjr, tone: "muted" },
  { date: "Feb 22", category: "engagement", title: "Invited 4 teammates", detail: "all from @fireworks.ai · 3 owners + 1 admin", tone: "muted" },
  { date: "Mar 1", category: "milestone", title: "Hit Pro plan quota limit", detail: "1M verifications used · 2 days remaining in period", tone: "amber" },
  { date: "Mar 2", category: "billing", title: "Upgraded to Enterprise plan", detail: "pro ($25) → enterprise ($1,000 base + $0.20/1k overage)", amount: "+$975 MRR", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Mar 7", category: "product", title: "Issued production root token", detail: "uk_root_xxx · scoped to production-api · used by SDK pipeline", to: "/app/api", tone: "muted" },
  { date: "Mar 14", category: "milestone", title: "Integrated SSO", detail: "Okta · enforced on workspace · 7 members migrated", tone: "green" },
  { date: "Mar 21", category: "support", title: "Filed feature request: AI policy editor", detail: "linked to changelog · prioritized for Q2", to: "/app", tone: "muted" },
  { date: "Mar 28", category: "milestone", title: "SOC 2 questionnaire completed", detail: "all 14 sections answered · DPA signed", tone: "green" },
  { date: "Apr 5", category: "expansion", title: "Signed annual contract", detail: "12-month commitment · $38k ARR · 5% prepay discount", amount: "$38k ARR", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Apr 8", category: "billing", title: "Invoice paid · $3,200", detail: "auto-charged to •••• 4242 · receipt sent", to: "/app", tone: "muted" },
  { date: "Apr 12", category: "expansion", title: "Introduced Cal.com via referral", detail: "referral attributed · cal.com signed up Apr 14", tone: "green" },
  { date: "Apr 14", category: "engagement", title: "Rotated 3 production keys", detail: "auto-rotation policy enabled · 90-day cycle", to: "/app/audit", tone: "muted" },
  { date: "Apr 18", category: "product", title: "Started using AI gateway", detail: "first 14k AI requests routed · OpenAI + Anthropic providers", tone: "muted" },
  { date: "Apr 22", category: "support", title: "Feature request: AI policy editor", detail: "marked as champion request · scheduled for v2.1", to: "/app", tone: "muted" },
  { date: "Apr 28", category: "milestone", title: "Marked as champion customer", detail: "by perkinsjr (account manager) · added to advocacy program", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Apr 30", category: "engagement", title: "Joined private beta: policy-ai", detail: "feature flag enabled · usage telemetry on", tone: "muted" },
  { date: "May 1", category: "engagement", title: "Now using policy-ai feature", detail: "1,247 policy decisions made · 0 false positives reported", tone: "green" },
];

function JourneyTimeline() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Customer journey</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            22 events spanning <span className="text-fg">4 months</span> · most recent first reversed for chronology
          </div>
        </div>
        <div className="flex gap-2 font-mono text-[10px] text-fg-muted">
          <span>
            <span className="mr-1 inline-block size-1.5 rounded-full bg-green" />
            milestone
          </span>
          <span>
            <span className="mr-1 inline-block size-1.5 rounded-full bg-amber" />
            risk
          </span>
          <span>
            <span className="mr-1 inline-block size-1.5 rounded-full bg-fg-muted" />
            event
          </span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="relative pl-6">
          <span className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
          {JOURNEY.map((e, i) => (
            <JourneyRow key={i} e={e} />
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyRow({ e }: { e: JourneyEvent }) {
  const dotCls =
    e.tone === "green"
      ? "bg-green border-green/40"
      : e.tone === "amber"
      ? "bg-amber border-amber/40"
      : e.tone === "red"
      ? "bg-red border-red/40"
      : "bg-fg-dim border-line-strong";
  return (
    <div className="relative grid grid-cols-[80px_1fr] gap-4 py-2.5 first:pt-0 last:pb-0">
      <span
        className={`absolute -left-[24px] top-3 size-3 rounded-full border-2 bg-canvas ring-2 ring-canvas ${dotCls}`}
      />
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim pt-0.5">{e.date}</span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[12.5px] font-medium text-fg">{e.title}</span>
          {e.amount && (
            <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-px font-mono text-[10px] text-green">
              {e.amount}
            </span>
          )}
          <span className="rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
            {e.category}
          </span>
        </div>
        {e.detail && (
          <div className="mt-1 text-[11.5px] text-fg-muted leading-relaxed">{e.detail}</div>
        )}
        {(e.by || e.to) && (
          <div className="mt-1 flex items-center gap-2 text-[10px] text-fg-dim">
            {e.by && e.avatar && (
              <span className="inline-flex items-center gap-1">
                <img src={e.avatar} alt={e.by} />
                <span>by {e.by}</span>
              </span>
            )}
            {e.to && (
              <Link to={e.to} className="font-mono hover:text-cyan">
                view ↗
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   ACTIVE CONVERSATIONS
   ========================================================================= */

function ActiveConversations() {
  const convos = [
    {
      kind: "support",
      title: "AI gateway · request budgets",
      ticket: "SUP-2147",
      status: "open",
      tone: "amber" as const,
      lastReply: "2h",
      replyBy: "chronark",
      avatar: AV.chronark,
      preview: "I bumped the budget to $200/day per provider — let me know if that doesn't unblock you.",
    },
    {
      kind: "sales",
      title: "Annual renewal · expansion talk",
      ticket: "DEAL-014",
      status: "in progress",
      tone: "muted" as const,
      lastReply: "1d",
      replyBy: "perkinsjr",
      avatar: AV.perkinsjr,
      preview: "Sent the proposal for 2x seat expansion + add-on AI gateway. They want to commit by EOQ.",
    },
    {
      kind: "support",
      title: "OpenAPI viewer · enum descriptions",
      ticket: "SUP-2148",
      status: "triaged",
      tone: "muted" as const,
      lastReply: "10h",
      replyBy: "ogzhanolguncu",
      avatar: AV.ogzhan,
      preview: "Reproduced — looks like the schema generator drops the description field for enum values. PR up tomorrow.",
    },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Active conversations</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 ongoing · 1 expansion talk · 2 support threads</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">All conversations →</a>
      </div>
      {convos.map((c) => (
        <div key={c.ticket} className="grid grid-cols-[1fr_auto] items-start gap-3 border-t border-line px-5 py-3.5 hover:bg-surface-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                {c.kind}
              </span>
              <span className="font-mono text-[10px] text-fg-dim">{c.ticket}</span>
              <span className="text-[12.5px] font-medium text-fg">{c.title}</span>
              <span
                className={`rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                  c.tone === "amber"
                    ? "border-amber/30 bg-amber/[0.06] text-amber"
                    : "border-line-strong bg-surface-2 text-fg-muted"
                }`}
              >
                {c.status}
              </span>
            </div>
            <div className="mt-1.5 flex items-start gap-2">
              <img src={c.avatar} alt={c.replyBy} className="!size-4 mt-px" />
              <div className="min-w-0 flex-1 text-[11.5px] text-fg-muted">
                <span className="text-fg">{c.replyBy}:</span> {c.preview}
              </div>
            </div>
          </div>
          <span className="font-mono text-[10px] text-fg-dim">{c.lastReply}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SPEND OVER TIME
   ========================================================================= */

const SPEND = [
  { month: "Dec '25", actual: 0 },
  { month: "Jan", actual: 0 },
  { month: "Feb", actual: 25 },
  { month: "Mar", actual: 1200 },
  { month: "Apr", actual: 3200 },
  { month: "May", actual: 0, projected: 3450 },
  { month: "Jun", actual: 0, projected: 3700 },
  { month: "Jul", actual: 0, projected: 3900 },
];

function SpendOverTime() {
  const W = 760;
  const H = 220;
  const PADX = 44;
  const PADTOP = 24;
  const PADBOT = 32;
  const innerW = W - PADX - 12;
  const innerH = H - PADTOP - PADBOT;
  const max = 4500;
  const barW = innerW / SPEND.length - 12;

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface px-5 py-5">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Spend over time</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            5 months actual · 3 months projected · ARR projection from contract
          </div>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-fg-muted">
          <span><span className="mr-1 inline-block size-2 rounded-sm bg-fg" />actual</span>
          <span><span className="mr-1 inline-block size-2 rounded-sm bg-fg-dim" />projected</span>
          <span className="ml-2 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px uppercase tracking-wider text-green">ARR $42k</span>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-[220px] w-full">
        {[0, 0.25, 0.5, 0.75, 1].map((p) => {
          const yy = PADTOP + innerH * (1 - p);
          return (
            <g key={p}>
              <line x1={PADX} y1={yy} x2={W - 12} y2={yy} stroke="var(--color-line)" />
              <text x={PADX - 6} y={yy + 3} textAnchor="end" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
                ${Math.round(max * p)}
              </text>
            </g>
          );
        })}
        {SPEND.map((s, i) => {
          const x = PADX + (i + 0.1) * (innerW / SPEND.length);
          const actualH = (s.actual / max) * innerH;
          const projH = ((s.projected ?? 0) / max) * innerH;
          return (
            <g key={s.month}>
              {s.actual > 0 && (
                <rect
                  x={x}
                  y={PADTOP + innerH - actualH}
                  width={barW}
                  height={actualH}
                  fill="var(--color-fg)"
                  rx="1.5"
                />
              )}
              {s.projected && (
                <rect
                  x={x}
                  y={PADTOP + innerH - projH}
                  width={barW}
                  height={projH}
                  fill="var(--color-fg-dim)"
                  fillOpacity="0.5"
                  stroke="var(--color-fg-dim)"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                  rx="1.5"
                />
              )}
              <text x={x + barW / 2} y={H - 14} textAnchor="middle" className="font-mono text-[9px]" fill="var(--color-fg-dim)">
                {s.month}
              </text>
              {s.actual > 0 && (
                <text
                  x={x + barW / 2}
                  y={PADTOP + innerH - actualH - 6}
                  textAnchor="middle"
                  className="font-mono text-[9px]"
                  fill="var(--color-fg-muted)"
                >
                  ${s.actual}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div className="mt-3 grid grid-cols-4 gap-3 border-t border-line pt-3 text-[11px]">
        <Stat label="Lifetime" v="$42,184" />
        <Stat label="MRR" v="$3,200" tone="up" />
        <Stat label="ARR · forecast" v="$42,000" />
        <Stat label="Margin" v="92%" sub="cost-to-serve $256" />
      </div>
    </section>
  );
}

function Stat({ label, v, sub, tone }: { label: string; v: string; sub?: string; tone?: "up" | "down" }) {
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className="mono-num mt-0.5 flex items-baseline gap-1.5 text-[14px] font-semibold">
        <span className={tone === "up" ? "text-green" : tone === "down" ? "text-red" : "text-fg"}>{v}</span>
        {sub && <span className="text-[10px] font-normal text-fg-dim">{sub}</span>}
      </div>
    </div>
  );
}

/* =========================================================================
   HEALTH SCORE BREAKDOWN
   ========================================================================= */

function HealthBreakdown() {
  const dims: Array<[string, number, string, "green" | "amber" | "red"]> = [
    ["Engagement", 92, "12 sessions/mo · all 4 members active", "green"],
    ["NPS", 90, "score 9 · last survey 2w ago · promoter", "green"],
    ["Renewal-readiness", 85, "annual contract signed · 8mo until renewal", "green"],
    ["Expansion-potential", 78, "AI gateway adoption rising · seat expansion talk in flight", "amber"],
  ];
  const overall = Math.round(dims.reduce((a, [, n]) => a + n, 0) / dims.length);
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Health score breakdown</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 dimensions · overall {overall}/100 (healthy)</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Methodology →</a>
      </div>
      <div className="px-5 py-4">
        {dims.map(([name, score, sub, tone]) => (
          <div key={name} className="grid grid-cols-[140px_1fr_60px] items-center gap-3 border-t border-line py-2.5 text-[12px] first:border-t-0 first:pt-0">
            <span className="text-fg">{name}</span>
            <div className="min-w-0">
              <span className="block h-1.5 overflow-hidden rounded bg-surface-2">
                <span
                  className={`block h-full ${
                    tone === "green" ? "bg-green" : tone === "amber" ? "bg-amber" : "bg-red"
                  }`}
                  style={{ width: `${score}%` }}
                />
              </span>
              <span className="mt-1 block truncate text-[10.5px] text-fg-muted">{sub}</span>
            </div>
            <span
              className={`mono-num text-right text-[14px] font-semibold ${
                tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-red"
              }`}
            >
              {score}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   RISK SIGNALS
   ========================================================================= */

function RiskSignals() {
  return (
    <section className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.025] px-5 py-3.5">
      <div className="flex items-start gap-3">
        <span className="grid size-7 shrink-0 place-items-center rounded-md border border-amber/40 bg-amber/10 font-mono text-[12px] text-amber">⚠</span>
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-fg">Risk signals</div>
          <div className="mt-0.5 text-[11.5px] text-amber">
            No usage spike in last 14 days · last login 3 days ago · expansion conversation has been stalled for 6 days
          </div>
          <div className="mt-1.5 text-[11px] text-fg-muted">
            Recommended: schedule a check-in with the technical contact at fireworks-ai. Their average login frequency is 12 sessions/month — current pace is below baseline.
          </div>
        </div>
        <button className="rounded-md border border-amber/40 bg-amber/[0.08] px-2.5 py-1.5 text-[11px] font-semibold text-amber hover:bg-amber/15">
          Schedule check-in
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   NOTES & ACTIVITY
   ========================================================================= */

function NotesActivity() {
  const notes = [
    {
      who: "perkinsjr",
      av: AV.perkinsjr,
      ts: "2d",
      body: "Met with their CTO Daniel. They want a 6-month roadmap commitment for the AI gateway feature. Proposed Q3 GA.",
      pinned: true,
    },
    {
      who: "chronark",
      av: AV.chronark,
      ts: "1w",
      body: "DM thread in #fireworks-shared confirms they're evaluating us against Auth0 + Vault for the auth-as-a-service combo.",
    },
    {
      who: "ogzhanolguncu",
      av: AV.ogzhan,
      ts: "2w",
      body: "Confirmed their main pain is policy versioning. The new policy-ai feature directly addresses this. Loop them into the beta.",
    },
    {
      who: "perkinsjr",
      av: AV.perkinsjr,
      ts: "3w",
      body: "Annual contract signed. 5% prepay discount applied. They want a quarterly roadmap review meeting.",
    },
    {
      who: "chronark",
      av: AV.chronark,
      ts: "1mo",
      body: "Their team is small but technically excellent. Daniel made some great suggestions for the rate-limit API — added to backlog.",
    },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Notes & internal activity</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5 notes · pinned, then most recent first</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          + New note
        </button>
      </div>
      {notes.map((n, i) => (
        <div key={i} className="grid grid-cols-[20px_1fr] gap-3 border-t border-line px-5 py-3">
          <img src={n.av} alt={n.who} className="!size-5 mt-0.5" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[12px] font-medium text-fg">{n.who}</span>
              <span className="font-mono text-[10px] text-fg-dim">{n.ts}</span>
              {n.pinned && (
                <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-amber">
                  pinned
                </span>
              )}
            </div>
            <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{n.body}</div>
          </div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SIDEBAR
   ========================================================================= */

function Side() {
  return (
    <aside className="flex flex-col gap-4">
      <PlanBox />
      <AccountTeam />
      <LinkedResources />
      <Subprocessors />
      <Tags />
    </aside>
  );
}

function Box({ title, right, children }: { title: string; right?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">
        {title}
        {right}
      </h4>
      {children}
    </div>
  );
}

function PlanBox() {
  return (
    <Box title="Plan & contract" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">Edit</a>}>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-[13px] font-medium">Enterprise · annual</span>
        <span className="font-mono text-[11px] text-fg-muted">$3,200/mo</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-green" style={{ width: "33%" }} />
      </div>
      <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
        <span>4 of 12 months elapsed</span>
        <span className="text-fg">8 mo until renewal</span>
      </div>
      <div className="mt-3 border-t border-line pt-2.5 text-[11px] text-fg-muted">
        <div className="flex justify-between"><span>Contract value</span><span className="font-mono text-fg">$38,400 ARR</span></div>
        <div className="flex justify-between"><span>Prepay discount</span><span className="font-mono text-green">5%</span></div>
        <div className="flex justify-between"><span>Renewal date</span><span className="font-mono text-fg">Dec 14, 2026</span></div>
        <div className="flex justify-between"><span>Auto-renew</span><span className="font-mono text-green">enabled</span></div>
      </div>
    </Box>
  );
}

function AccountTeam() {
  const team = [
    { who: "perkinsjr", av: AV.perkinsjr, role: "Account manager", email: "perkins@unkey.com" },
    { who: "chronark", av: AV.chronark, role: "Sales rep", email: "chronark@unkey.com" },
    { who: "ogzhanolguncu", av: AV.ogzhan, role: "Technical contact", email: "ogzhan@unkey.com" },
  ];
  return (
    <Box title="Account team" right={<a href="#" className="text-xs font-normal text-fg-muted hover:text-fg">+ Add</a>}>
      {team.map((t) => (
        <div key={t.who} className="flex items-center gap-2.5 border-b border-line py-2 last:border-b-0 first:pt-0">
          <img src={t.av} alt={t.who} className="!size-7" />
          <div className="min-w-0 flex-1">
            <div className="text-[12px] font-medium text-fg">{t.who}</div>
            <div className="font-mono text-[10px] text-fg-dim">{t.role}</div>
          </div>
        </div>
      ))}
    </Box>
  );
}

function LinkedResources() {
  return (
    <Box title="Linked resources">
      <div className="space-y-1.5 text-[11.5px]">
        <Link to="/app/identity" className="flex items-center justify-between border-b border-line py-1.5 hover:text-cyan">
          <span className="text-fg-muted">Identity record</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </Link>
        <Link to="/app/api" className="flex items-center justify-between border-b border-line py-1.5 hover:text-cyan">
          <span className="text-fg-muted">API keys (142)</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </Link>
        <Link to="/app/logs" className="flex items-center justify-between border-b border-line py-1.5 hover:text-cyan">
          <span className="text-fg-muted">Recent logs</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </Link>
        <Link to="/app/audit" className="flex items-center justify-between border-b border-line py-1.5 hover:text-cyan">
          <span className="text-fg-muted">Audit events</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </Link>
        <a href="#" className="flex items-center justify-between border-b border-line py-1.5 text-fg-muted hover:text-cyan">
          <span>Linear · 14 tickets</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </a>
        <a href="#" className="flex items-center justify-between py-1.5 text-fg-muted hover:text-cyan">
          <span>Slack · #fireworks-shared</span>
          <span className="font-mono text-[10px] text-fg-dim">↗</span>
        </a>
      </div>
    </Box>
  );
}

function Subprocessors() {
  return (
    <Box title="Subprocessors notified">
      <div className="space-y-1 text-[11px]">
        {[
          ["AWS", "compute · us-east-1", "ok"],
          ["Stripe", "billing", "ok"],
          ["Resend", "transactional email", "ok"],
        ].map(([n, sub, _]) => (
          <div key={n as string} className="flex items-center justify-between border-b border-line py-1.5 last:border-b-0">
            <div className="min-w-0">
              <div className="text-fg">{n}</div>
              <div className="font-mono text-[10px] text-fg-dim">{sub}</div>
            </div>
            <span className="font-mono text-[10px] text-green">notified</span>
          </div>
        ))}
      </div>
    </Box>
  );
}

function Tags() {
  return (
    <Box title="Tags">
      <div className="flex flex-wrap gap-1.5">
        {["enterprise", "ai-inference", "champion", "annual-contract", "us-west", "high-volume", "policy-ai-beta"].map((t) => (
          <span key={t} className="pill">{t}</span>
        ))}
      </div>
    </Box>
  );
}
