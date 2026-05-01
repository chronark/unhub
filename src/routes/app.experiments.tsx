import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/experiments")({
  component: ExperimentsPage,
});

function ExperimentsPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <BigWinner />
      <ExperimentsTable />
      <ExpandedExperiment />
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Experiments</h1>
        <p className="mt-2 text-sm text-fg-muted">
          <strong className="text-cyan">8 active</strong> · <strong className="text-fg">12 completed</strong> ·
          <strong className="text-green"> 3 with significant lift</strong> this quarter
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⤓ Export</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ New experiment</button>
      </div>
    </section>
  );
}

function KpiStrip() {
  const k = [
    { lbl: "Active", v: "8", delta: "running or ramping", color: "cyan" as const, spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Completed", v: "12", delta: "this quarter", spark: "M0,20 L20,18 L40,16 L60,14 L80,12" },
    { lbl: "Significant lifts", v: "3", delta: "p<0.05", color: "green" as const, spark: "M0,22 L20,18 L40,15 L60,11 L80,7" },
    { lbl: "Subjects · 7d", v: "1.2", unit: "M", delta: "↑ 8% vs prev", up: true, spark: "M0,20 L20,18 L40,16 L60,12 L80,9" },
    { lbl: "Avg duration", v: "14", unit: "d", delta: "from launch → decision", spark: "M0,17 L20,17 L40,16 L60,16 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[116px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${x.color === "green" ? "text-green" : x.color === "cyan" ? "text-cyan" : ""}`}>
            {x.v}
            {x.unit && <span className="ml-px text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${x.up ? "text-green" : x.color === "green" ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path d={x.spark} fill="none" stroke={x.color === "green" ? "var(--color-green)" : x.color === "cyan" ? "var(--color-cyan)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

function BigWinner() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-r from-cyan/[0.06] to-transparent">
      <div className="flex items-center gap-4 px-5 py-4">
        <div className="flex size-10 items-center justify-center rounded-full bg-cyan/15 ring-2 ring-cyan/30">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-cyan">
            <path d="m12 2 3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-cyan">Big winner</span>
            <span className="rounded border border-cyan/30 bg-cyan/[0.08] px-1.5 py-px font-mono text-[10px] text-cyan">ready to ship</span>
          </div>
          <div className="mt-0.5 text-[14px] font-medium">
            <span className="font-mono text-fg">checkout-v2</span>
            <span className="ml-2 text-fg-muted">→</span>
            <span className="ml-2 text-cyan font-mono">+18.2%</span>
            <span className="ml-1 text-fg-muted">conversion</span>
            <span className="ml-3 text-fg-dim">·</span>
            <span className="ml-3 font-mono text-fg-muted">p&lt;0.01</span>
          </div>
        </div>
        <button className="shrink-0 rounded border border-cyan bg-cyan/10 px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/15">Promote winner →</button>
      </div>
    </section>
  );
}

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
    <div className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[180px_1fr_60px_70px_120px_90px_60px_80px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>name</span>
        <span>hypothesis</span>
        <span className="text-right">traffic</span>
        <span className="text-right">variants</span>
        <span>metric</span>
        <span className="text-right">lift</span>
        <span className="text-right">p-value</span>
        <span className="text-right">status</span>
        <span className="text-right">started</span>
      </div>
      {EXPS.map((e) => <ExpRow key={e.id} e={e} />)}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>Showing <strong className="text-fg">12</strong> of 20 experiments</span>
        <div className="flex gap-1">
          {["←", "1", "2", "→"].map((p, i) => (
            <a key={p + i} href="#" className={`rounded border px-2.5 py-1 font-mono text-[11px] ${i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"}`}>{p}</a>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExpRow({ e }: { e: Exp }) {
  const liftCls =
    e.lift === null ? "text-fg-dim" :
    e.lift > 1 && (e.p.startsWith("<") || parseFloat(e.p) < 0.05) ? (e.highlight === "cyan" ? "text-cyan" : "text-green") :
    e.lift < -1 && (e.p.startsWith("<") || parseFloat(e.p) < 0.05) ? "text-red" :
    "text-fg-muted";
  const statusCls =
    e.status === "running" ? "text-fg-muted" :
    e.status === "ramping" ? "text-cyan" :
    e.status === "winner" ? (e.highlight === "cyan" ? "text-cyan" : "text-green") :
    e.status === "inconclusive" ? "text-fg-dim" :
    e.status === "stopped" ? "text-amber" :
    e.status === "scheduled" ? "text-fg-dim" :
    e.status === "completed" ? "text-fg-muted" : "text-fg-muted";
  const dotCls =
    e.status === "running" ? "bg-fg-muted" :
    e.status === "ramping" ? "bg-cyan" :
    e.status === "winner" ? (e.highlight === "cyan" ? "bg-cyan" : "bg-green") :
    e.status === "stopped" ? "bg-amber" :
    e.status === "scheduled" ? "bg-fg-dim" :
    "bg-fg-muted";
  return (
    <div className={`grid grid-cols-[180px_1fr_60px_70px_120px_90px_60px_80px_60px] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${e.expanded ? "bg-cyan/[0.03]" : ""}`}>
      <span className="truncate font-mono text-[11px] text-fg">{e.name}</span>
      <span className="truncate text-fg-muted">{e.hypothesis}</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{e.traffic}%</span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{e.variants}</span>
      <span className="truncate font-mono text-[10px] text-fg-dim">{e.metric}</span>
      <span className={`mono-num text-right text-[11px] font-semibold ${liftCls}`}>
        {e.lift === null ? "—" : (e.lift > 0 ? `+${e.lift}%` : `${e.lift}%`)}
        {e.liftCi && <span className="ml-1 font-normal text-[9px] text-fg-dim">{e.liftCi}</span>}
      </span>
      <span className="mono-num text-right text-[11px] text-fg-muted">{e.p}</span>
      <span className={`inline-flex items-center justify-end gap-1.5 font-mono text-[10px] uppercase tracking-wider ${statusCls}`}>
        <span className={`size-1 rounded-full ${dotCls}`} />
        {e.status}
      </span>
      <span className="mono-num text-right text-[10px] text-fg-dim">{e.started}</span>
    </div>
  );
}

function ExpandedExperiment() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-5 py-3">
        <div className="flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/15" />
          <span className="font-mono text-[12px] font-medium">checkout-v2</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">winner</span>
          <span className="font-mono text-[10px] text-fg-dim">Apr 12 → today · 18 days</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Continue ramp</button>
          <button className="rounded border border-amber/30 bg-amber/[0.06] px-2.5 py-1 text-[11px] text-amber hover:bg-amber/10">Stop</button>
          <button className="rounded border border-cyan bg-cyan/10 px-2.5 py-1 text-[11px] font-semibold text-cyan hover:bg-cyan/15">Promote winner</button>
        </div>
      </div>

      {/* Hypothesis */}
      <div className="border-b border-line px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Hypothesis</div>
        <p className="mt-1 text-[13px] text-fg">
          A simplified single-page checkout will reduce cart abandonment by removing the multi-step friction
          that currently sees ~40% of users drop off between the address and payment steps.
        </p>
        <div className="mt-2 flex flex-wrap gap-3 font-mono text-[10px] text-fg-dim">
          <span>primary metric · <span className="text-fg-muted">conversion_rate</span></span>
          <span>guardrail · <span className="text-fg-muted">support_ticket_rate</span></span>
          <span>linked flag · <Link to="/app/flags" className="text-cyan hover:underline">checkout_v2_enabled</Link></span>
        </div>
      </div>

      <VariantCompare />
      <ConversionFunnel />
      <DailyLiftChart />
      <SegmentAnalysis />
      <StatisticalAnalysis />
    </section>
  );
}

function VariantCompare() {
  return (
    <div className="grid grid-cols-1 gap-px border-b border-line bg-line lg:grid-cols-2">
      <div className="bg-surface px-5 py-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium text-fg-muted">Control · current checkout</span>
          <span className="font-mono text-[10px] text-fg-dim">42,184 subjects</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">conv. rate</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter">12.4<span className="text-[12px] text-fg-muted">%</span></div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">avg revenue</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter">$28<span className="text-[12px] text-fg-muted">.40</span></div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">samples</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter">5,231</div>
          </div>
        </div>
      </div>
      <div className="bg-surface px-5 py-4 ring-1 ring-inset ring-cyan/30">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium text-cyan">Variant B · single-page</span>
          <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[10px] text-cyan">winner</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">conv. rate</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter text-cyan">14.7<span className="text-[12px] text-fg-muted">%</span></div>
            <div className="mt-0.5 font-mono text-[10px] text-cyan">+18.2% lift</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">avg revenue</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter">$29<span className="text-[12px] text-fg-muted">.10</span></div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">+2.5%</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">samples</div>
            <div className="mt-0.5 mono-num text-2xl font-semibold tracking-tighter">6,200</div>
          </div>
        </div>
      </div>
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
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Conversion funnel</h4>
        <div className="flex gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-fg-muted"><span className="block size-2 rounded bg-fg-muted" />control</span>
          <span className="flex items-center gap-1.5 text-cyan"><span className="block size-2 rounded bg-cyan" />variant B</span>
        </div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {steps.map((s, i) => (
          <div key={i} className="rounded border border-line bg-surface-2/40 px-3 py-2.5">
            <div className="mb-2 font-mono text-[10px] text-fg-dim">step {i + 1} · {s.name}</div>
            <div className="space-y-1.5">
              <div>
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-fg-muted">control</span>
                  <span className="text-fg">{s.control}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded bg-surface">
                  <span className="block h-full bg-fg-muted" style={{ width: `${s.control}%` }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-cyan">variant B</span>
                  <span className="text-cyan">{s.variant}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded bg-surface">
                  <span className="block h-full bg-cyan" style={{ width: `${s.variant}%` }} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DailyLiftChart() {
  // 18 days of lift values reaching ~18.2%
  const days = [-2.4, -1.8, 0.4, 2.6, 4.8, 6.2, 7.4, 9.8, 11.2, 12.4, 13.6, 14.2, 14.8, 15.4, 16.2, 16.8, 17.4, 18.2];
  const upper = days.map((v) => v + 2.4);
  const lower = days.map((v) => Math.max(v - 2.4, -8));
  const w = 600, h = 140;
  const max = 22, min = -8;
  const map = (v: number) => h - ((v - min) / (max - min)) * h;
  const path = (vals: number[]) => vals.map((v, i) => `${(i / (vals.length - 1)) * w},${map(v)}`).join(" L");
  const band = `M${path(upper)} L${[...lower].reverse().map((v, i) => `${((lower.length - 1 - i) / (lower.length - 1)) * w},${map(v)}`).join(" L")} Z`;
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h4 className="text-[12px] font-semibold">Daily lift</h4>
          <div className="font-mono text-[10px] text-fg-dim">conversion · variant B vs control · 95% CI</div>
        </div>
        <span className="font-mono text-[11px] text-cyan">+18.2% today · ↑ 3.4 over 7d</span>
      </div>
      <svg className="h-[140px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        {[0.25, 0.5, 0.75].map((y) => <line key={y} x1="0" y1={h * y} x2={w} y2={h * y} stroke="var(--color-line)" />)}
        <line x1="0" y1={map(0)} x2={w} y2={map(0)} stroke="var(--color-line-strong)" strokeDasharray="2 2" />
        <path d={band} fill="rgba(34,211,238,0.08)" />
        <path d={`M${path(days)}`} fill="none" stroke="var(--color-cyan)" strokeWidth="1.6" />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>day 0</span>
        <span>day 9</span>
        <span>day 18 · today</span>
      </div>
    </div>
  );
}

function SegmentAnalysis() {
  const segments = [
    { group: "by plan", rows: [
      { k: "Free", lift: 12.4, p: "0.04" },
      { k: "Pro", lift: 18.8, p: "<0.01", best: true },
      { k: "Enterprise", lift: 22.1, p: "<0.01", best: true },
    ] },
    { group: "by region", rows: [
      { k: "us-east", lift: 19.4, p: "<0.01", best: true },
      { k: "us-west", lift: 17.2, p: "<0.01" },
      { k: "eu-west", lift: 14.8, p: "0.02" },
      { k: "ap-south", lift: 8.2, p: "0.18" },
    ] },
    { group: "by channel", rows: [
      { k: "organic", lift: 22.4, p: "<0.01", best: true },
      { k: "paid", lift: 14.2, p: "0.02" },
      { k: "referral", lift: 9.8, p: "0.12" },
    ] },
  ];
  return (
    <div className="border-b border-line px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Segment analysis</h4>
        <span className="font-mono text-[10px] text-fg-dim">lift % by segment · primary metric</span>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {segments.map((s) => (
          <div key={s.group} className="rounded border border-line bg-surface-2/40 px-3 py-3">
            <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{s.group}</div>
            <div className="flex flex-col gap-1.5">
              {s.rows.map((r) => (
                <div key={r.k} className="grid grid-cols-[80px_1fr_50px_44px] items-center gap-2 font-mono text-[10px]">
                  <span className={r.best ? "text-cyan" : "text-fg"}>{r.k}</span>
                  <span className="h-1.5 overflow-hidden rounded bg-surface">
                    <span className={`block h-full ${r.best ? "bg-cyan" : "bg-fg-muted"}`} style={{ width: `${Math.min(r.lift * 4, 100)}%` }} />
                  </span>
                  <span className={`text-right ${r.best ? "text-cyan" : "text-fg-muted"}`}>+{r.lift}%</span>
                  <span className="text-right text-fg-dim">{r.p}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatisticalAnalysis() {
  return (
    <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
      <div className="bg-surface px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Confidence interval</div>
        <div className="mt-1 mono-num text-xl font-semibold text-cyan">[+16.1%, +20.3%]</div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim">95% CI · mean +18.2%</div>
        <div className="mt-3 h-3 overflow-hidden rounded bg-surface-2 relative">
          <span className="absolute top-0 bottom-0 bg-cyan/30" style={{ left: "60%", width: "12%" }} />
          <span className="absolute top-0 bottom-0 w-px bg-cyan" style={{ left: "66%" }} />
          <span className="absolute top-0 bottom-0 w-px bg-fg-dim" style={{ left: "50%" }} />
        </div>
        <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
          <span>-20%</span>
          <span>0</span>
          <span>+30%</span>
        </div>
      </div>
      <div className="bg-surface px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Sample size</div>
        <div className="mt-1 mono-num text-xl font-semibold">11,431 / 8,200</div>
        <div className="mt-1 font-mono text-[10px] text-green">↑ exceeded by 39%</div>
        <div className="mt-3 h-1.5 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-green" style={{ width: "100%" }} />
        </div>
        <div className="mt-2 font-mono text-[10px] text-fg-dim">required at 80% power · MDE 5%</div>
      </div>
      <div className="bg-surface px-5 py-4">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Days to decision</div>
        <div className="mt-1 mono-num text-xl font-semibold">18 / 14 expected</div>
        <div className="mt-1 font-mono text-[10px] text-fg-dim">decision threshold reached on day 11</div>
        <div className="mt-3 flex h-1.5 overflow-hidden rounded bg-surface-2">
          <span className="block h-full bg-cyan" style={{ width: "61%" }} />
          <span className="block h-full bg-fg-muted/40" style={{ width: "39%" }} />
        </div>
        <div className="mt-2 font-mono text-[10px] text-fg-dim">power 99% · stop early permitted</div>
      </div>
    </div>
  );
}
