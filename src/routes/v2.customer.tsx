import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/customer")({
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
    <div className="flex flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <RevenueSection />
      <HealthSection />
      <JourneySection />
      <ConversationsSection />
      <NotesSection />
      <AccountSection />
    </div>
  );
}

/* =========================================================================
   Eyebrow + Section title helpers
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  right,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div className="min-w-0">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">{title}</h2>
        {sub && <p className="mt-1 text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section>
      <div className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <span>Customers</span>
        <span>/</span>
        <span className="text-fg-muted">Fireworks AI</span>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex items-center gap-5">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-amber via-red to-purple">
            <span className="absolute inset-0 grid place-items-center font-mono text-[22px] font-semibold text-canvas">
              FA
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tight">
              Fireworks AI
            </h1>
            <p className="mt-2 max-w-xl text-[16px] text-fg-muted">
              Enterprise customer since January. Annual contract, healthy account, one stalled expansion conversation.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Email rep
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium text-fg hover:bg-surface-2">
            Open in HubSpot
          </button>
          <button className="rounded-md bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Schedule call
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 text-[13px] text-fg-muted">
        <Link
          to="/v2/identity"
          className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted hover:text-cyan"
        >
          id_2x8Nm9pQrSt4Vw
        </Link>
        <span>fireworks.ai</span>
        <span>San Francisco, CA</span>
        <span>3 contacts</span>
        <span className="rounded-full border border-amber/30 bg-amber/[0.08] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-amber">
          Enterprise
        </span>
        <span className="rounded-full border border-green/30 bg-green/[0.06] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-green">
          Champion
        </span>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-surface px-8 py-10">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <Eyebrow>Account health</Eyebrow>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[72px] font-semibold leading-none tracking-tight text-green">
              87
            </span>
            <span className="text-[18px] text-fg-muted">/ 100</span>
            <span className="ml-2 rounded-full border border-green/30 bg-green/[0.06] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-green">
              Healthy
            </span>
          </div>
          <p className="mt-5 max-w-md text-[16px] leading-relaxed text-fg-muted">
            Engagement and renewal-readiness are strong. Watch expansion potential — the
            seat-expansion conversation has been quiet for 6 days.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-6 lg:border-l lg:border-line lg:pl-10">
          <div>
            <Eyebrow>Lifetime revenue</Eyebrow>
            <div className="mono-num mt-2 text-[30px] font-semibold tracking-tight text-fg">
              $42,184
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">across 4 months</div>
          </div>
          <div>
            <Eyebrow>MRR</Eyebrow>
            <div className="mono-num mt-2 text-[30px] font-semibold tracking-tight text-green">
              $3,200
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">up 24% MoM</div>
          </div>
          <div>
            <Eyebrow>Renewal</Eyebrow>
            <div className="mono-num mt-2 text-[30px] font-semibold tracking-tight text-fg">
              Dec 14
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">8 months out</div>
          </div>
          <div>
            <Eyebrow>NPS</Eyebrow>
            <div className="mono-num mt-2 text-[30px] font-semibold tracking-tight text-green">
              9
            </div>
            <div className="mt-1 text-[13px] text-fg-muted">promoter, 2w ago</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REVENUE SECTION — chart + supporting stats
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

function RevenueSection() {
  const W = 760;
  const H = 240;
  const PADX = 48;
  const PADTOP = 24;
  const PADBOT = 36;
  const innerW = W - PADX - 16;
  const innerH = H - PADTOP - PADBOT;
  const max = 4500;
  const barW = innerW / SPEND.length - 16;

  return (
    <section>
      <SectionHead
        eyebrow="Revenue"
        title="Spend over time"
        sub="5 months of actuals, 3 months projected from contract."
        right={
          <div className="flex items-center gap-4 font-mono text-[11px] text-fg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-sm bg-fg" />actual
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2 rounded-sm bg-fg-dim" />projected
            </span>
          </div>
        }
      />

      <div className="rounded-2xl border border-line bg-surface px-8 py-8">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-[240px] w-full">
          {[0, 0.25, 0.5, 0.75, 1].map((p) => {
            const yy = PADTOP + innerH * (1 - p);
            return (
              <g key={p}>
                <line x1={PADX} y1={yy} x2={W - 16} y2={yy} stroke="var(--color-line)" />
                <text
                  x={PADX - 8}
                  y={yy + 3}
                  textAnchor="end"
                  className="font-mono text-[10px]"
                  fill="var(--color-fg-dim)"
                >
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
                    rx="2"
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
                    rx="2"
                  />
                )}
                <text
                  x={x + barW / 2}
                  y={H - 14}
                  textAnchor="middle"
                  className="font-mono text-[10px]"
                  fill="var(--color-fg-dim)"
                >
                  {s.month}
                </text>
                {s.actual > 0 && (
                  <text
                    x={x + barW / 2}
                    y={PADTOP + innerH - actualH - 8}
                    textAnchor="middle"
                    className="font-mono text-[10px]"
                    fill="var(--color-fg-muted)"
                  >
                    ${s.actual}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        <div className="mt-6 grid grid-cols-2 gap-8 border-t border-line pt-6 sm:grid-cols-4">
          <BigStat label="ARR forecast" value="$42,000" hint="from contract" />
          <BigStat label="Margin" value="92%" hint="cost-to-serve $256" />
          <BigStat label="Quota burn" value="78%" hint="of 3M plan" tone="amber" />
          <BigStat label="Spend MTD" value="$483" hint="up 12% MoM" tone="green" />
        </div>
      </div>
    </section>
  );
}

function BigStat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint?: string;
  tone?: "green" | "amber" | "red";
}) {
  const color =
    tone === "green"
      ? "text-green"
      : tone === "amber"
      ? "text-amber"
      : tone === "red"
      ? "text-red"
      : "text-fg";
  return (
    <div>
      <Eyebrow>{label}</Eyebrow>
      <div className={`mono-num mt-2 text-[28px] font-semibold tracking-tight ${color}`}>
        {value}
      </div>
      {hint && <div className="mt-1 text-[13px] text-fg-muted">{hint}</div>}
    </div>
  );
}

/* =========================================================================
   HEALTH SECTION — breakdown + risk callout
   ========================================================================= */

function HealthSection() {
  const dims: Array<[string, number, string, "green" | "amber" | "red"]> = [
    ["Engagement", 92, "12 sessions/mo · all 4 members active", "green"],
    ["NPS", 90, "score 9 · last survey 2w ago · promoter", "green"],
    ["Renewal-readiness", 85, "annual signed · 8mo until renewal", "green"],
    ["Expansion-potential", 78, "AI gateway adoption rising · seat talk stalled", "amber"],
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Health"
        title="What's driving the score"
        sub="Four dimensions, weighted equally."
        right={
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
            Methodology
          </a>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="rounded-2xl border border-line bg-surface px-8 py-6">
          {dims.map(([name, score, sub, tone], i) => (
            <div
              key={name}
              className={`grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-5 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="text-[15px] font-medium text-fg">{name}</span>
              <span
                className={`mono-num text-[22px] font-semibold tracking-tight ${
                  tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-red"
                }`}
              >
                {score}
              </span>
              <div className="col-span-2">
                <span className="block h-1 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${
                      tone === "green" ? "bg-green" : tone === "amber" ? "bg-amber" : "bg-red"
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </span>
                <span className="mt-2 block text-[13px] text-fg-muted">{sub}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-amber/30 bg-amber/[0.04] px-8 py-6">
          <Eyebrow>
            <span className="text-amber">Risk signal</span>
          </Eyebrow>
          <h3 className="mt-3 text-[18px] font-semibold tracking-tight text-fg">
            Engagement is cooling
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            No usage spike in 14 days. Last login 3 days ago. The expansion conversation has
            been stalled for 6 days. Their average is 12 sessions/month — current pace is
            below baseline.
          </p>
          <button className="mt-6 rounded-md border border-amber/40 bg-amber/[0.1] px-3.5 py-2 text-[13px] font-semibold text-amber hover:bg-amber/15">
            Schedule check-in
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   JOURNEY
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
  to?: "/v2" | "/v2/api" | "/v2/key" | "/v2/identity" | "/v2/logs" | "/v2/audit";
};

const JOURNEY: JourneyEvent[] = [
  { date: "Jan 14", category: "onboarding", title: "Signed up via Vercel marketplace", detail: "vercel/marketplace · plan: free", tone: "muted" },
  { date: "Jan 14", category: "onboarding", title: "Completed onboarding", detail: "4 / 4 steps · used the policy template", tone: "green" },
  { date: "Jan 15", category: "product", title: "First key issued", detail: <>k_3xQv9LpZ8nFx… · via dashboard</>, to: "/v2/key", tone: "muted" },
  { date: "Jan 22", category: "milestone", title: "First 1k req/min sustained", detail: "for 10m on production-api · across 3 regions", tone: "green" },
  { date: "Feb 4", category: "billing", title: "Upgraded to Pro plan", detail: "starter ($0) → pro ($25/mo)", amount: "+$25 MRR", by: "chronark", avatar: AV.chronark, tone: "green" },
  { date: "Feb 18", category: "support", title: "First support ticket", detail: "Q: response time SLA on enterprise tier · resolved in 4h 12m", by: "perkinsjr", avatar: AV.perkinsjr, tone: "muted" },
  { date: "Feb 22", category: "engagement", title: "Invited 4 teammates", detail: "all from @fireworks.ai · 3 owners + 1 admin", tone: "muted" },
  { date: "Mar 1", category: "milestone", title: "Hit Pro plan quota limit", detail: "1M verifications used · 2 days remaining in period", tone: "amber" },
  { date: "Mar 2", category: "billing", title: "Upgraded to Enterprise plan", detail: "pro ($25) → enterprise ($1,000 base + $0.20/1k overage)", amount: "+$975 MRR", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Mar 7", category: "product", title: "Issued production root token", detail: "uk_root_xxx · scoped to production-api · used by SDK pipeline", to: "/v2/api", tone: "muted" },
  { date: "Mar 14", category: "milestone", title: "Integrated SSO", detail: "Okta · enforced on workspace · 7 members migrated", tone: "green" },
  { date: "Mar 21", category: "support", title: "Filed feature request: AI policy editor", detail: "linked to changelog · prioritized for Q2", to: "/v2", tone: "muted" },
  { date: "Mar 28", category: "milestone", title: "SOC 2 questionnaire completed", detail: "all 14 sections answered · DPA signed", tone: "green" },
  { date: "Apr 5", category: "expansion", title: "Signed annual contract", detail: "12-month commitment · $38k ARR · 5% prepay discount", amount: "$38k ARR", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Apr 8", category: "billing", title: "Invoice paid · $3,200", detail: "auto-charged to •••• 4242 · receipt sent", to: "/v2", tone: "muted" },
  { date: "Apr 12", category: "expansion", title: "Introduced Cal.com via referral", detail: "referral attributed · cal.com signed up Apr 14", tone: "green" },
  { date: "Apr 14", category: "engagement", title: "Rotated 3 production keys", detail: "auto-rotation policy enabled · 90-day cycle", to: "/v2/audit", tone: "muted" },
  { date: "Apr 18", category: "product", title: "Started using AI gateway", detail: "first 14k AI requests routed · OpenAI + Anthropic providers", tone: "muted" },
  { date: "Apr 22", category: "support", title: "Feature request: AI policy editor", detail: "marked as champion request · scheduled for v2.1", to: "/v2", tone: "muted" },
  { date: "Apr 28", category: "milestone", title: "Marked as champion customer", detail: "by perkinsjr (account manager) · added to advocacy program", by: "perkinsjr", avatar: AV.perkinsjr, tone: "green" },
  { date: "Apr 30", category: "engagement", title: "Joined private beta: policy-ai", detail: "feature flag enabled · usage telemetry on", tone: "muted" },
  { date: "May 1", category: "engagement", title: "Now using policy-ai feature", detail: "1,247 policy decisions made · 0 false positives reported", tone: "green" },
];

function JourneySection() {
  return (
    <section>
      <SectionHead
        eyebrow="Journey"
        title="22 events across 4 months"
        sub="Earliest first. Milestones in green, risks in amber."
      />

      <div className="rounded-2xl border border-line bg-surface px-8 py-8">
        <div className="relative pl-8">
          <span className="absolute left-[7px] top-3 bottom-3 w-px bg-line" />
          {JOURNEY.map((e, i) => (
            <JourneyRow key={i} e={e} last={i === JOURNEY.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyRow({ e, last }: { e: JourneyEvent; last: boolean }) {
  const dotCls =
    e.tone === "green"
      ? "bg-green"
      : e.tone === "amber"
      ? "bg-amber"
      : e.tone === "red"
      ? "bg-red"
      : "bg-fg-dim";
  return (
    <div className={`relative grid grid-cols-[88px_1fr] gap-6 py-4 ${last ? "" : ""}`}>
      <span
        className={`absolute -left-[28px] top-5 size-2.5 rounded-full ring-4 ring-surface ${dotCls}`}
      />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim pt-1">
        {e.date}
      </span>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-medium text-fg">{e.title}</span>
          {e.amount && (
            <span className="rounded border border-green/30 bg-green/[0.05] px-1.5 py-0.5 font-mono text-[11px] text-green">
              {e.amount}
            </span>
          )}
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">
            {e.category}
          </span>
        </div>
        {e.detail && (
          <div className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{e.detail}</div>
        )}
        {(e.by || e.to) && (
          <div className="mt-2 flex items-center gap-3 text-[11px] text-fg-dim">
            {e.by && e.avatar && (
              <span className="inline-flex items-center gap-1.5">
                <img src={e.avatar} alt={e.by} />
                <span>by {e.by}</span>
              </span>
            )}
            {e.to && (
              <Link to={e.to} className="font-mono hover:text-cyan">
                view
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

function ConversationsSection() {
  const convos = [
    {
      kind: "support",
      title: "AI gateway · request budgets",
      ticket: "SUP-2147",
      status: "open",
      tone: "amber" as const,
      lastReply: "2h ago",
      replyBy: "chronark",
      avatar: AV.chronark,
      preview:
        "I bumped the budget to $200/day per provider — let me know if that doesn't unblock you.",
    },
    {
      kind: "sales",
      title: "Annual renewal · expansion talk",
      ticket: "DEAL-014",
      status: "in progress",
      tone: "muted" as const,
      lastReply: "1d ago",
      replyBy: "perkinsjr",
      avatar: AV.perkinsjr,
      preview:
        "Sent the proposal for 2x seat expansion + add-on AI gateway. They want to commit by EOQ.",
    },
    {
      kind: "support",
      title: "OpenAPI viewer · enum descriptions",
      ticket: "SUP-2148",
      status: "triaged",
      tone: "muted" as const,
      lastReply: "10h ago",
      replyBy: "ogzhanolguncu",
      avatar: AV.ogzhan,
      preview:
        "Reproduced — the schema generator drops the description field for enum values. PR up tomorrow.",
    },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Conversations"
        title="Active threads"
        sub="One expansion deal, two open support threads."
        right={
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
            All conversations
          </a>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {convos.map((c, i) => (
          <div
            key={c.ticket}
            className={`grid grid-cols-[1fr_auto] items-start gap-6 px-8 py-6 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[15px] font-medium text-fg">{c.title}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider ${
                    c.tone === "amber"
                      ? "border border-amber/30 bg-amber/[0.06] text-amber"
                      : "text-fg-dim"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3 font-mono text-[11px] text-fg-dim">
                <span>{c.ticket}</span>
                <span>·</span>
                <span>{c.kind}</span>
              </div>
              <div className="mt-4 flex items-start gap-2.5">
                <img src={c.avatar} alt={c.replyBy} className="!size-5 mt-px" />
                <div className="min-w-0 flex-1 text-[14px] leading-relaxed text-fg-muted">
                  <span className="text-fg">{c.replyBy}:</span> {c.preview}
                </div>
              </div>
            </div>
            <span className="font-mono text-[11px] text-fg-dim">{c.lastReply}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   NOTES
   ========================================================================= */

function NotesSection() {
  const notes = [
    {
      who: "perkinsjr",
      av: AV.perkinsjr,
      ts: "2d ago",
      body: "Met with their CTO Daniel. They want a 6-month roadmap commitment for the AI gateway feature. Proposed Q3 GA.",
      pinned: true,
    },
    {
      who: "chronark",
      av: AV.chronark,
      ts: "1w ago",
      body: "DM thread in #fireworks-shared confirms they're evaluating us against Auth0 + Vault for the auth-as-a-service combo.",
    },
    {
      who: "ogzhanolguncu",
      av: AV.ogzhan,
      ts: "2w ago",
      body: "Confirmed their main pain is policy versioning. The new policy-ai feature directly addresses this. Loop them into the beta.",
    },
    {
      who: "perkinsjr",
      av: AV.perkinsjr,
      ts: "3w ago",
      body: "Annual contract signed. 5% prepay discount applied. They want a quarterly roadmap review meeting.",
    },
    {
      who: "chronark",
      av: AV.chronark,
      ts: "1mo ago",
      body: "Their team is small but technically excellent. Daniel made some great suggestions for the rate-limit API — added to backlog.",
    },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Internal"
        title="Notes from the team"
        sub="Pinned first, then most recent."
        right={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">
            New note
          </button>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        {notes.map((n, i) => (
          <div
            key={i}
            className={`grid grid-cols-[28px_1fr] gap-4 px-8 py-6 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <img src={n.av} alt={n.who} className="!size-7 mt-1" />
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-[14px] font-medium text-fg">{n.who}</span>
                <span className="font-mono text-[11px] text-fg-dim">{n.ts}</span>
                {n.pinned && (
                  <span className="rounded border border-amber/30 bg-amber/[0.06] px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-amber">
                    pinned
                  </span>
                )}
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{n.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ACCOUNT — plan, team, resources, subprocessors, tags
   ========================================================================= */

function AccountSection() {
  return (
    <section>
      <SectionHead
        eyebrow="Account"
        title="Plan, team, and linked resources"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <PlanBox />
        <AccountTeam />
        <LinkedResources />
        <Subprocessors />
        <TagsBox />
        <UsageSummary />
      </div>
    </section>
  );
}

function Panel({
  title,
  right,
  children,
}: {
  title: string;
  right?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-line bg-surface px-7 py-6">
      <div className="mb-5 flex items-center justify-between">
        <Eyebrow>{title}</Eyebrow>
        {right && <div className="text-[13px] text-fg-muted">{right}</div>}
      </div>
      {children}
    </div>
  );
}

function PlanBox() {
  return (
    <Panel
      title="Plan & contract"
      right={
        <a href="#" className="hover:text-fg">
          Edit
        </a>
      }
    >
      <div className="flex items-baseline justify-between">
        <span className="text-[18px] font-semibold tracking-tight text-fg">
          Enterprise · annual
        </span>
        <span className="mono-num text-[14px] text-fg-muted">$3,200/mo</span>
      </div>

      <div className="mt-5 h-1 overflow-hidden rounded bg-surface-2">
        <span className="block h-full bg-green" style={{ width: "33%" }} />
      </div>
      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-fg-muted">
        <span>4 of 12 months</span>
        <span className="text-fg">8mo until renewal</span>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-5 text-[13px]">
        <div>
          <dt className="text-fg-muted">Contract value</dt>
          <dd className="mono-num mt-0.5 text-fg">$38,400 ARR</dd>
        </div>
        <div>
          <dt className="text-fg-muted">Prepay discount</dt>
          <dd className="mono-num mt-0.5 text-green">5%</dd>
        </div>
        <div>
          <dt className="text-fg-muted">Renewal date</dt>
          <dd className="mono-num mt-0.5 text-fg">Dec 14, 2026</dd>
        </div>
        <div>
          <dt className="text-fg-muted">Auto-renew</dt>
          <dd className="mono-num mt-0.5 text-green">enabled</dd>
        </div>
      </dl>
    </Panel>
  );
}

function AccountTeam() {
  const team = [
    { who: "perkinsjr", av: AV.perkinsjr, role: "Account manager" },
    { who: "chronark", av: AV.chronark, role: "Sales rep" },
    { who: "ogzhanolguncu", av: AV.ogzhan, role: "Technical contact" },
  ];
  return (
    <Panel
      title="Account team"
      right={
        <a href="#" className="hover:text-fg">
          Add
        </a>
      }
    >
      <div className="flex flex-col">
        {team.map((t, i) => (
          <div
            key={t.who}
            className={`flex items-center gap-4 py-4 ${i > 0 ? "border-t border-line" : ""}`}
          >
            <img src={t.av} alt={t.who} className="!size-9" />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-medium text-fg">{t.who}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function LinkedResources() {
  const items: Array<
    | { kind: "link"; to: "/v2/identity" | "/v2/api" | "/v2/logs" | "/v2/audit"; label: string }
    | { kind: "ext"; label: string }
  > = [
    { kind: "link", to: "/v2/identity", label: "Identity record" },
    { kind: "link", to: "/v2/api", label: "API keys (142)" },
    { kind: "link", to: "/v2/logs", label: "Recent logs" },
    { kind: "link", to: "/v2/audit", label: "Audit events" },
    { kind: "ext", label: "Linear · 14 tickets" },
    { kind: "ext", label: "Slack · #fireworks-shared" },
  ];
  return (
    <Panel title="Linked resources">
      <div className="flex flex-col">
        {items.map((it, i) =>
          it.kind === "link" ? (
            <Link
              key={i}
              to={it.to}
              className={`flex items-center justify-between py-3.5 text-[14px] text-fg-muted hover:text-cyan ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span>{it.label}</span>
              <span className="font-mono text-[11px] text-fg-dim">view</span>
            </Link>
          ) : (
            <a
              key={i}
              href="#"
              className={`flex items-center justify-between py-3.5 text-[14px] text-fg-muted hover:text-cyan ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span>{it.label}</span>
              <span className="font-mono text-[11px] text-fg-dim">open</span>
            </a>
          ),
        )}
      </div>
    </Panel>
  );
}

function Subprocessors() {
  const rows: Array<[string, string]> = [
    ["AWS", "compute · us-east-1"],
    ["Stripe", "billing"],
    ["Resend", "transactional email"],
  ];
  return (
    <Panel title="Subprocessors notified">
      <div className="flex flex-col">
        {rows.map(([n, sub], i) => (
          <div
            key={n}
            className={`flex items-center justify-between py-3.5 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div>
              <div className="text-[14px] text-fg">{n}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-dim">{sub}</div>
            </div>
            <span className="font-mono text-[11px] text-green">notified</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function TagsBox() {
  const tags = [
    "enterprise",
    "ai-inference",
    "champion",
    "annual-contract",
    "us-west",
    "high-volume",
    "policy-ai-beta",
  ];
  return (
    <Panel title="Tags">
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="pill">
            {t}
          </span>
        ))}
      </div>
    </Panel>
  );
}

function UsageSummary() {
  const rows: Array<[string, string, string, "fg" | "green" | "amber"]> = [
    ["API requests · MTD", "2.13M", "up 8% vs prev period", "green"],
    ["Active keys", "142", "12 active · 14 ratelimited", "fg"],
    ["Recent tickets", "3", "1 open · 2 resolved", "fg"],
    ["Last login", "3d ago", "12 sessions/mo baseline", "amber"],
  ];
  return (
    <Panel title="Usage snapshot">
      <div className="flex flex-col">
        {rows.map(([label, value, sub, tone], i) => (
          <div
            key={label}
            className={`grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-3.5 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="text-[14px] text-fg-muted">{label}</span>
            <span
              className={`mono-num text-[16px] font-semibold ${
                tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-fg"
              }`}
            >
              {value}
            </span>
            <span className="col-span-2 font-mono text-[11px] text-fg-dim">{sub}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}
