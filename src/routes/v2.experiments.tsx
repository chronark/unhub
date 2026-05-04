import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/experiments")({
  component: ExperimentsPage,
});

function ExperimentsPage() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-2 py-2">
      <Header />
      <Hero />
      <Overview />
      <ExperimentsTable />
      <ExpandedExperiment />
    </div>
  );
}

/* ---------------- Header ---------------- */

function Header() {
  return (
    <header className="flex items-end justify-between gap-8">
      <div className="max-w-2xl">
        <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Experiments</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          Test product hypotheses against real traffic, then ship what wins.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] font-medium hover:bg-surface-2">Export</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">New experiment</button>
      </div>
    </header>
  );
}

/* ---------------- Hero: single most important insight ---------------- */

function Hero() {
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">Top insight</div>
      <div className="rounded-2xl border border-cyan/30 bg-surface px-8 py-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">Ready to ship</span>
              <span className="font-mono text-[11px] text-fg-dim">·</span>
              <Link to="/v2/flags" className="font-mono text-[12px] text-fg hover:underline">checkout-v2</Link>
            </div>
            <div className="mt-4 mono-num text-[64px] font-semibold leading-none tracking-tighter text-cyan">
              +18.2<span className="text-[28px] text-cyan/70">%</span>
            </div>
            <p className="mt-4 text-[16px] leading-snug text-fg">
              A simplified single-page checkout lifts conversion across every plan tier with high confidence.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12px] text-fg-muted">
              <span>p&lt;0.01</span>
              <span>95% CI [+16.1%, +20.3%]</span>
              <span>11,431 subjects</span>
              <span>day 18 of 14</span>
            </div>
          </div>
          <div className="flex shrink-0 gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2">View details</button>
            <button className="rounded-md border border-cyan bg-cyan/10 px-4 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/15">Promote winner</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Overview: 3 large stats ---------------- */

function Overview() {
  const stats = [
    { lbl: "Active", v: "8", sub: "running or ramping", tone: "cyan" as const, foot: "1.2M subjects in last 7 days" },
    { lbl: "Significant lifts", v: "3", sub: "p<0.05 this quarter", tone: "green" as const, foot: "Average lift +12.4%" },
    { lbl: "Avg time to decision", v: "14", unit: "d", sub: "from launch to call", tone: "neutral" as const, foot: "12 completed this quarter" },
  ];
  return (
    <section>
      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">Program health</div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {stats.map((s) => (
          <div key={s.lbl} className="flex flex-col gap-3 rounded-xl border border-line bg-surface px-6 py-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{s.lbl}</div>
            <div
              className={`mono-num text-[44px] font-semibold leading-none tracking-tighter ${
                s.tone === "cyan" ? "text-cyan" : s.tone === "green" ? "text-green" : "text-fg"
              }`}
            >
              {s.v}
              {s.unit && <span className="ml-1 text-[20px] font-normal text-fg-muted">{s.unit}</span>}
            </div>
            <div className="text-[14px] text-fg">{s.sub}</div>
            <div className="mt-1 border-t border-line pt-3 font-mono text-[11px] text-fg-dim">{s.foot}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Experiments table ---------------- */

type Exp = {
  id: string;
  name: string;
  hypothesis: string;
  traffic: number;
  variants: number;
  metric: string;
  lift: number | null;
  liftCi?: string;
  p: string;
  status: "running" | "ramping" | "winner" | "inconclusive" | "stopped" | "scheduled" | "completed";
  started: string;
  owner: string;
  expanded?: boolean;
  highlight?: "cyan" | "amber" | "green" | "dim";
};

const EXPS: Exp[] = [
  { id: "exp_4xKf", name: "checkout-v2", hypothesis: "New checkout reduces cart abandonment", traffic: 50, variants: 2, metric: "conversion", lift: 18.2, liftCi: "±2.1%", p: "<0.01", status: "winner", started: "Apr 12", owner: "chronark", expanded: true, highlight: "cyan" },
  { id: "exp_8nR2", name: "policy-ai-suggest", hypothesis: "AI suggestions increase rule adoption", traffic: 50, variants: 2, metric: "rule_creation", lift: 4.2, liftCi: "±1.8%", p: "0.07", status: "running", started: "Apr 24", owner: "chronark", highlight: "cyan" },
  { id: "exp_3pLm", name: "onboarding-v2", hypothesis: "Multi-step wizard increases activation", traffic: 100, variants: 3, metric: "activation_rate", lift: 3.4, liftCi: "±1.2%", p: "0.04", status: "ramping", started: "Apr 12", owner: "chronark", highlight: "cyan" },
  { id: "exp_9wQv", name: "pricing-page-redesign", hypothesis: "Cleaner pricing layout improves trial signups", traffic: 50, variants: 2, metric: "trial_signup", lift: -0.4, liftCi: "±2.4%", p: "0.6", status: "running", started: "Apr 18", owner: "chronark" },
  { id: "exp_5xVn", name: "key-rotation-prompt", hypothesis: "Prompt drives key rotation hygiene", traffic: 100, variants: 2, metric: "rotation_rate", lift: 0.2, liftCi: "±1.0%", p: "0.8", status: "completed", started: "Mar 14", owner: "chronark" },
  { id: "exp_7zJm", name: "verbose-error-messages", hypothesis: "Detailed errors reduce support tickets", traffic: 50, variants: 2, metric: "support_ticket_rate", lift: 2.1, liftCi: "±0.9%", p: "0.04", status: "winner", started: "Mar 20", owner: "chronark", highlight: "green" },
  { id: "exp_1aBc", name: "dashboard-default-view", hypothesis: "Showing topology by default increases stickiness", traffic: 50, variants: 2, metric: "d7_retention", lift: 1.4, liftCi: "±1.6%", p: "0.18", status: "running", started: "Apr 22", owner: "chronark" },
  { id: "exp_6kGh", name: "free-tier-quota-bump", hypothesis: "Higher free quota lifts activation", traffic: 100, variants: 2, metric: "activation_rate", lift: 12, liftCi: "±2.2%", p: "<0.01", status: "completed", started: "Mar 8", owner: "chronark", highlight: "green" },
  { id: "exp_2pLw", name: "billing-warning-banner", hypothesis: "Banner reduces involuntary churn", traffic: 50, variants: 2, metric: "involuntary_churn", lift: -3.2, liftCi: "±1.4%", p: "0.02", status: "winner", started: "Apr 1", owner: "chronark", highlight: "green" },
  { id: "exp_4mKf", name: "docs-search-v2", hypothesis: "Vector search reduces time-to-answer", traffic: 50, variants: 2, metric: "search_success", lift: null, p: "—", status: "stopped", started: "Apr 4", owner: "chronark", highlight: "amber" },
  { id: "exp_xkc1", name: "team-invite-flow", hypothesis: "One-click invite increases team setup", traffic: 25, variants: 2, metric: "team_setup", lift: 0, p: "—", status: "scheduled", started: "May 8", owner: "chronark" },
  { id: "exp_xkc2", name: "advisor-empty-state", hypothesis: "Better empty state encourages first run", traffic: 100, variants: 2, metric: "advisor_runs", lift: 0.8, liftCi: "±1.1%", p: "0.4", status: "running", started: "Apr 26", owner: "chronark" },
];

function ExperimentsTable() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">All experiments</div>
          <h2 className="mt-1 text-[20px] font-semibold tracking-tight">12 of 20 shown</h2>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_110px_90px_110px_120px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>Name</span>
          <span className="text-right">Lift</span>
          <span className="text-right">p-value</span>
          <span>Status</span>
          <span className="text-right">Started</span>
        </div>
        {EXPS.map((e) => (
          <ExpRow key={e.id} e={e} />
        ))}
        <div className="flex items-center justify-between border-t border-line px-6 py-4 text-[13px] text-fg-muted">
          <span>
            Showing <span className="text-fg">12</span> of 20
          </span>
          <div className="flex gap-1">
            {["←", "1", "2", "→"].map((p, i) => (
              <a
                key={p + i}
                href="#"
                className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                  i === 1
                    ? "border-fg bg-fg text-canvas"
                    : "border-line-strong bg-surface text-fg-muted hover:text-fg"
                }`}
              >
                {p}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExpRow({ e }: { e: Exp }) {
  const liftCls =
    e.lift === null
      ? "text-fg-dim"
      : e.lift > 1 && (e.p.startsWith("<") || parseFloat(e.p) < 0.05)
      ? e.highlight === "cyan"
        ? "text-cyan"
        : "text-green"
      : e.lift < -1 && (e.p.startsWith("<") || parseFloat(e.p) < 0.05)
      ? "text-red"
      : "text-fg-muted";
  const statusCls =
    e.status === "running"
      ? "text-fg-muted"
      : e.status === "ramping"
      ? "text-cyan"
      : e.status === "winner"
      ? e.highlight === "cyan"
        ? "text-cyan"
        : "text-green"
      : e.status === "stopped"
      ? "text-amber"
      : e.status === "scheduled"
      ? "text-fg-dim"
      : "text-fg-muted";
  const dotCls =
    e.status === "running"
      ? "bg-fg-muted"
      : e.status === "ramping"
      ? "bg-cyan"
      : e.status === "winner"
      ? e.highlight === "cyan"
        ? "bg-cyan"
        : "bg-green"
      : e.status === "stopped"
      ? "bg-amber"
      : e.status === "scheduled"
      ? "bg-fg-dim"
      : "bg-fg-muted";
  return (
    <div
      className={`grid grid-cols-[1fr_110px_90px_110px_120px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2 ${
        e.expanded ? "bg-cyan/[0.03]" : ""
      }`}
    >
      <div className="min-w-0">
        <div className="font-mono text-[14px] text-fg">{e.name}</div>
        <div className="mt-1 truncate text-[13px] text-fg-muted">{e.hypothesis}</div>
        <div className="mt-1 flex gap-3 font-mono text-[11px] text-fg-dim">
          <span>{e.metric}</span>
          <span>·</span>
          <span>{e.traffic}% traffic</span>
          <span>·</span>
          <span>{e.variants} variants</span>
        </div>
      </div>
      <div className={`mono-num text-right text-[16px] font-semibold ${liftCls}`}>
        {e.lift === null ? "—" : e.lift > 0 ? `+${e.lift}%` : `${e.lift}%`}
        {e.liftCi && <div className="font-mono text-[11px] font-normal text-fg-dim">{e.liftCi}</div>}
      </div>
      <div className="mono-num text-right text-[13px] text-fg-muted">{e.p}</div>
      <div className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1.5 rounded-full ${dotCls}`} />
        {e.status}
      </div>
      <div className="mono-num text-right text-[13px] text-fg-dim">{e.started}</div>
    </div>
  );
}

/* ---------------- Expanded experiment ---------------- */

function ExpandedExperiment() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">Detail view</div>
          <h2 className="mt-1 flex items-center gap-3 text-[20px] font-semibold tracking-tight">
            <span className="font-mono">checkout-v2</span>
            <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[11px] font-normal text-cyan">winner</span>
            <span className="font-mono text-[12px] font-normal text-fg-dim">Apr 12 → today · 18 days</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Continue ramp</button>
          <button className="rounded-md border border-amber/30 bg-amber/[0.06] px-3 py-1.5 text-[12px] text-amber hover:bg-amber/10">Stop</button>
          <button className="rounded-md border border-cyan bg-cyan/10 px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">Promote winner</button>
        </div>
      </div>

      <div className="flex flex-col gap-10 rounded-xl border border-line bg-surface px-8 py-8">
        <Hypothesis />
        <Section eyebrow="Variants">
          <VariantCompare />
        </Section>
        <Section eyebrow="Conversion funnel" caption="Variant B vs control across the 5-step checkout">
          <ConversionFunnel />
        </Section>
        <Section eyebrow="Daily lift" caption="Conversion · variant B vs control · 95% CI">
          <DailyLiftChart />
        </Section>
        <Section eyebrow="Segment analysis" caption="Lift by plan, region, and channel">
          <SegmentAnalysis />
        </Section>
        <Section eyebrow="Statistical analysis">
          <StatisticalAnalysis />
        </Section>
      </div>
    </section>
  );
}

function Section({
  eyebrow,
  caption,
  children,
}: {
  eyebrow: string;
  caption?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">{eyebrow}</div>
        {caption && <div className="mt-1 text-[13px] text-fg-muted">{caption}</div>}
      </div>
      {children}
    </div>
  );
}

function Hypothesis() {
  return (
    <div>
      <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">Hypothesis</div>
      <p className="max-w-3xl text-[16px] leading-relaxed text-fg">
        A simplified single-page checkout will reduce cart abandonment by removing the multi-step friction
        that currently sees ~40% of users drop off between the address and payment steps.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] text-fg-dim">
        <span>
          primary metric · <span className="text-fg-muted">conversion_rate</span>
        </span>
        <span>
          guardrail · <span className="text-fg-muted">support_ticket_rate</span>
        </span>
        <span>
          linked flag ·{" "}
          <Link to="/v2/flags" className="text-cyan hover:underline">
            checkout_v2_enabled
          </Link>
        </span>
      </div>
    </div>
  );
}

function VariantCompare() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <div className="rounded-lg border border-line bg-surface-2/40 px-6 py-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[12px] text-fg">Control · current checkout</span>
          <span className="font-mono text-[11px] text-fg-dim">42,184 subjects</span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Stat label="Conv. rate" value="12.4" unit="%" />
          <Stat label="Avg revenue" value="$28" unit=".40" />
          <Stat label="Samples" value="5,231" />
        </div>
      </div>
      <div className="rounded-lg border border-cyan/30 bg-surface-2/40 px-6 py-5">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-mono text-[12px] text-cyan">Variant B · single-page</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[11px] text-cyan">
            winner
          </span>
        </div>
        <div className="grid grid-cols-3 gap-4">
          <Stat label="Conv. rate" value="14.7" unit="%" tone="cyan" delta="+18.2% lift" />
          <Stat label="Avg revenue" value="$29" unit=".10" delta="+2.5%" />
          <Stat label="Samples" value="6,200" />
        </div>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  unit,
  tone = "neutral",
  delta,
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "neutral" | "cyan";
  delta?: string;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mt-2 mono-num text-[28px] font-semibold leading-none tracking-tighter ${tone === "cyan" ? "text-cyan" : "text-fg"}`}>
        {value}
        {unit && <span className="text-[14px] font-normal text-fg-muted">{unit}</span>}
      </div>
      {delta && (
        <div className={`mt-2 font-mono text-[11px] ${tone === "cyan" ? "text-cyan" : "text-fg-dim"}`}>{delta}</div>
      )}
    </div>
  );
}

function ConversionFunnel() {
  const steps = [
    { name: "Cart view", control: 100, variant: 100 },
    { name: "Address entered", control: 78, variant: 84 },
    { name: "Payment entered", control: 52, variant: 68 },
    { name: "Order review", control: 38, variant: 56 },
    { name: "Purchased", control: 12.4, variant: 14.7 },
  ];
  return (
    <div>
      <div className="mb-4 flex gap-4 font-mono text-[11px]">
        <span className="flex items-center gap-2 text-fg-muted">
          <span className="block size-2 rounded-sm bg-fg-muted" />
          control
        </span>
        <span className="flex items-center gap-2 text-cyan">
          <span className="block size-2 rounded-sm bg-cyan" />
          variant B
        </span>
      </div>
      <div className="flex flex-col gap-5">
        {steps.map((s, i) => (
          <div key={i} className="grid grid-cols-[160px_1fr] items-center gap-6">
            <div>
              <div className="font-mono text-[11px] text-fg-dim">step {i + 1}</div>
              <div className="text-[14px] text-fg">{s.name}</div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-fg-muted" style={{ width: `${s.control}%` }} />
                </div>
                <span className="mono-num w-12 text-right font-mono text-[11px] text-fg-muted">{s.control}%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-cyan" style={{ width: `${s.variant}%` }} />
                </div>
                <span className="mono-num w-12 text-right font-mono text-[11px] text-cyan">{s.variant}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyLiftChart() {
  const days = [-2.4, -1.8, 0.4, 2.6, 4.8, 6.2, 7.4, 9.8, 11.2, 12.4, 13.6, 14.2, 14.8, 15.4, 16.2, 16.8, 17.4, 18.2];
  const upper = days.map((v) => v + 2.4);
  const lower = days.map((v) => Math.max(v - 2.4, -8));
  const w = 600,
    h = 160;
  const max = 22,
    min = -8;
  const map = (v: number) => h - ((v - min) / (max - min)) * h;
  const path = (vals: number[]) => vals.map((v, i) => `${(i / (vals.length - 1)) * w},${map(v)}`).join(" L");
  const band = `M${path(upper)} L${[...lower]
    .reverse()
    .map((v, i) => `${((lower.length - 1 - i) / (lower.length - 1)) * w},${map(v)}`)
    .join(" L")} Z`;
  return (
    <div>
      <div className="mb-4 flex items-baseline gap-3">
        <span className="mono-num text-[28px] font-semibold tracking-tighter text-cyan">+18.2%</span>
        <span className="font-mono text-[12px] text-fg-muted">today · ↑ 3.4 over 7d</span>
      </div>
      <svg className="h-[160px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((y) => (
          <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />
        ))}
        <line x1="0" y1={map(0)} x2={w} y2={map(0)} stroke="var(--color-line-strong)" strokeDasharray="2 2" />
        <path d={band} fill="rgba(34,211,238,0.08)" />
        <path d={`M${path(days)}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>day 0</span>
        <span>day 9</span>
        <span>day 18 · today</span>
      </div>
    </div>
  );
}

function SegmentAnalysis() {
  const segments = [
    {
      group: "by plan",
      rows: [
        { k: "Free", lift: 12.4, p: "0.04" },
        { k: "Pro", lift: 18.8, p: "<0.01", best: true },
        { k: "Enterprise", lift: 22.1, p: "<0.01", best: true },
      ],
    },
    {
      group: "by region",
      rows: [
        { k: "us-east", lift: 19.4, p: "<0.01", best: true },
        { k: "us-west", lift: 17.2, p: "<0.01" },
        { k: "eu-west", lift: 14.8, p: "0.02" },
        { k: "ap-south", lift: 8.2, p: "0.18" },
      ],
    },
    {
      group: "by channel",
      rows: [
        { k: "organic", lift: 22.4, p: "<0.01", best: true },
        { k: "paid", lift: 14.2, p: "0.02" },
        { k: "referral", lift: 9.8, p: "0.12" },
      ],
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {segments.map((s) => (
        <div key={s.group}>
          <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{s.group}</div>
          <div className="flex flex-col gap-3">
            {s.rows.map((r) => (
              <div key={r.k} className="grid grid-cols-[90px_1fr_56px] items-center gap-3">
                <span className={`font-mono text-[12px] ${r.best ? "text-cyan" : "text-fg"}`}>{r.k}</span>
                <span className="h-1.5 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${r.best ? "bg-cyan" : "bg-fg-muted"}`}
                    style={{ width: `${Math.min(r.lift * 4, 100)}%` }}
                  />
                </span>
                <span className={`mono-num text-right font-mono text-[12px] ${r.best ? "text-cyan" : "text-fg-muted"}`}>
                  +{r.lift}%
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StatisticalAnalysis() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Confidence interval</div>
        <div className="mt-3 mono-num text-[24px] font-semibold tracking-tighter text-cyan">[+16.1%, +20.3%]</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">95% CI · mean +18.2%</div>
        <div className="relative mt-4 h-3 overflow-hidden rounded bg-surface-2">
          <span className="absolute top-0 bottom-0 bg-cyan/30" style={{ left: "60%", width: "12%" }} />
          <span className="absolute top-0 bottom-0 w-px bg-cyan" style={{ left: "66%" }} />
          <span className="absolute top-0 bottom-0 w-px bg-fg-dim" style={{ left: "50%" }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[11px] text-fg-dim">
          <span>-20%</span>
          <span>0</span>
          <span>+30%</span>
        </div>
      </div>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Sample size</div>
        <div className="mt-3 mono-num text-[24px] font-semibold tracking-tighter">11,431 / 8,200</div>
        <div className="mt-1 font-mono text-[11px] text-green">exceeded by 39%</div>
        <div className="mt-4 h-1.5 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-green" style={{ width: "100%" }} />
        </div>
        <div className="mt-2 font-mono text-[11px] text-fg-dim">required at 80% power · MDE 5%</div>
      </div>
      <div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">Days to decision</div>
        <div className="mt-3 mono-num text-[24px] font-semibold tracking-tighter">18 / 14 expected</div>
        <div className="mt-1 font-mono text-[11px] text-fg-dim">threshold reached on day 11</div>
        <div className="mt-4 flex h-1.5 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan" style={{ width: "61%" }} />
          <span className="block h-full bg-fg-muted/40" style={{ width: "39%" }} />
        </div>
        <div className="mt-2 font-mono text-[11px] text-fg-dim">power 99% · stop early permitted</div>
      </div>
    </div>
  );
}
