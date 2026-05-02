import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/monetize")({
  component: MonetizePage,
});

function MonetizePage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <PricingPlans />
      <PaywallRules />
      <MeteringCard />
      <PricingExperiments />
      <PlanMover />
      <TopRevenueCustomers />
      <TrialConversion />
      <QuotaBurnAlerts />
      <StripeSync />
      <CheckoutPreview />
      <AiCopilot />
      <Discounts />
      <Affiliates />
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
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Monetize</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Monetize</h1>
          <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
            beta
          </span>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Turn your API into a product</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">4</span> plans</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">412</span> paying customers</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-cyan">$42k</span> MRR</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">$87</span> ARPU</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link
          to="/app/customer"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          Customers
        </Link>
        <Link
          to="/app/settings/billing"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          Plan & billing
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          + New plan
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP — 7 metrics
   ========================================================================= */

function KpiStrip() {
  const k: Array<{
    lbl: string;
    v: string;
    unit?: string;
    delta: string;
    color?: "cyan" | "amber" | "green" | "red";
    spark: string;
  }> = [
    { lbl: "Plans", v: "4", delta: "Free · Pro · Scale · Enterprise", spark: "M0,17 L80,17" },
    { lbl: "Paying customers", v: "412", delta: "+18 this month", color: "green", spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "MRR", v: "$42", unit: "k", delta: "+$3.4k MoM", color: "cyan", spark: "M0,18 L20,16 L40,14 L60,10 L80,6" },
    { lbl: "ARR", v: "$504", unit: "k", delta: "annual run rate", color: "cyan", spark: "M0,18 L20,16 L40,13 L60,9 L80,5" },
    { lbl: "ARPU", v: "$87", delta: "+$4 vs last month", color: "green", spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Churn 30d", v: "3.4%", delta: "−0.6pp vs prev", color: "amber", spark: "M0,12 L20,14 L40,15 L60,16 L80,17" },
    { lbl: "Trial-to-paid", v: "47%", delta: "+5pp vs prev", color: "cyan", spark: "M0,18 L20,16 L40,14 L60,11 L80,9" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-7">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span
            className={`mono-num text-[22px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "cyan" ? "text-cyan" : x.color === "green" ? "text-green" : x.color === "red" ? "text-red" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span
            className={`mono-num text-[10px] ${
              x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : x.color === "cyan" ? "text-cyan" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3 h-7 w-16" viewBox="0 0 80 22">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "amber"
                  ? "var(--color-amber)"
                  : x.color === "cyan"
                  ? "var(--color-cyan)"
                  : x.color === "green"
                  ? "var(--color-green)"
                  : "var(--color-fg-dim)"
              }
              strokeWidth="1.4"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   PRICING PLANS — 4 tier cards
   ========================================================================= */

type Plan = {
  id: string;
  name: string;
  price: string;
  priceSub?: string;
  customers: number;
  features: string[];
  overage: string;
  stripe: string;
  highlight?: "cyan" | "purple";
  isDefault?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "plan_free",
    name: "Free",
    price: "$0",
    priceSub: "/ month",
    customers: 1842,
    features: [
      "10k verifications / mo",
      "1k KV ops / mo",
      "7-day audit retention",
      "1 region · iad1",
      "Community support",
      "Unkey watermark",
    ],
    overage: "Hard cap · upgrade prompt",
    stripe: "prod_QAh****fJa9",
  },
  {
    id: "plan_pro",
    name: "Pro",
    price: "$25",
    priceSub: "/ month",
    customers: 318,
    features: [
      "1M verifications / mo",
      "100k KV ops / mo",
      "30-day audit retention",
      "3 regions",
      "Email support · 24h SLA",
      "Custom domains",
    ],
    overage: "$0.0001 / verification",
    stripe: "prod_QAh****Lwm2",
    highlight: "cyan",
    isDefault: true,
  },
  {
    id: "plan_scale",
    name: "Scale",
    price: "$250",
    priceSub: "/ month",
    customers: 84,
    features: [
      "10M verifications / mo",
      "5M KV ops / mo",
      "90-day audit retention",
      "All regions · multi-region",
      "Slack support · 4h SLA",
      "SSO · audit log export",
    ],
    overage: "$0.00005 / verification",
    stripe: "prod_QAh****Vn8K",
  },
  {
    id: "plan_enterprise",
    name: "Enterprise",
    price: "Custom",
    priceSub: "annual contracts",
    customers: 10,
    features: [
      "Unlimited verifications",
      "Custom retention",
      "Dedicated infrastructure",
      "All regions · BYOC",
      "Dedicated CSM · 1h SLA",
      "Custom contracts · DPA · MSA",
    ],
    overage: "Negotiated · committed-use",
    stripe: "prod_QAh****Zr4P",
    highlight: "purple",
  },
];

function PricingPlans() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Pricing plans</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            4 tiers · 412 paying customers · default tier highlighted in cyan
          </div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            ⇅ Reorder
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            + Add plan
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {PLANS.map((p) => {
          const ring =
            p.highlight === "cyan"
              ? "ring-1 ring-inset ring-cyan/40"
              : p.highlight === "purple"
              ? "ring-1 ring-inset ring-purple/40"
              : "";
          return (
            <div key={p.id} className={`relative flex flex-col bg-surface px-5 py-5 ${ring}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-semibold tracking-tight text-fg">{p.name}</span>
                  {p.isDefault && (
                    <span className="rounded border border-cyan/30 bg-cyan/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                      default
                    </span>
                  )}
                  {p.highlight === "purple" && (
                    <span className="rounded border border-purple/30 bg-purple/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-purple">
                      sales-led
                    </span>
                  )}
                </div>
                <span className="font-mono text-[10px] text-fg-dim">{p.customers} on plan</span>
              </div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="mono-num text-[28px] font-semibold leading-none tracking-tighter text-fg">{p.price}</span>
                {p.priceSub && <span className="text-[11px] text-fg-muted">{p.priceSub}</span>}
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-line pt-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[12px] text-fg-muted">
                    <span className="mt-1 size-1 shrink-0 rounded-full bg-fg-dim" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-line pt-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">overage</div>
                <div className="mono-num mt-0.5 text-[11px] text-fg-muted">{p.overage}</div>
              </div>
              <div className="mt-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">stripe product</div>
                <div className="mono-num mt-0.5 truncate text-[11px] text-fg">{p.stripe}</div>
              </div>
              <div className="mt-4 flex gap-1.5 border-t border-line pt-3 font-mono text-[10px]">
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
                  Edit
                </button>
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
                  Promote
                </button>
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 text-fg-muted hover:text-fg">
                  Archive
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   PAYWALL RULES — visual rule editor
   ========================================================================= */

type PaywallRule = {
  i: number;
  matcher: string;
  action: "BLOCK" | "RATE-LIMIT" | "GRACE-PERIOD" | "CHARGE-OVERAGE";
  prompt: string;
  hits: string;
};

const PAYWALL_RULES: PaywallRule[] = [
  {
    i: 1,
    matcher: `path == "/v1/keys.batch" AND plan != "scale|enterprise"`,
    action: "BLOCK",
    prompt: "Batch operations require Scale. Upgrade →",
    hits: "1,284",
  },
  {
    i: 2,
    matcher: `path =~ "^/v1/ai/.*" AND plan == "free"`,
    action: "BLOCK",
    prompt: "AI gateway is a Pro feature. Start trial →",
    hits: "8,412",
  },
  {
    i: 3,
    matcher: `verifications.month > plan.quota.verifications`,
    action: "CHARGE-OVERAGE",
    prompt: "Overage at $0.0001 / verification · invoice on month-end",
    hits: "412",
  },
  {
    i: 4,
    matcher: `kv.month > plan.quota.kv AND plan == "free"`,
    action: "BLOCK",
    prompt: "Free tier KV cap reached. Upgrade →",
    hits: "84",
  },
  {
    i: 5,
    matcher: `region != "iad1" AND plan == "free"`,
    action: "RATE-LIMIT",
    prompt: "Multi-region requires Pro · throttling at 10rps",
    hits: "2,418",
  },
  {
    i: 6,
    matcher: `audit.retention.requested > plan.audit.days`,
    action: "BLOCK",
    prompt: "90-day retention requires Scale. Upgrade →",
    hits: "142",
  },
  {
    i: 7,
    matcher: `subscription.status == "past_due"`,
    action: "GRACE-PERIOD",
    prompt: "Payment failed · 7-day grace period · update billing",
    hits: "3",
  },
  {
    i: 8,
    matcher: `feature == "sso" AND plan != "scale|enterprise"`,
    action: "BLOCK",
    prompt: "SSO is a Scale feature. Contact sales →",
    hits: "18",
  },
  {
    i: 9,
    matcher: `feature == "byoc" AND plan != "enterprise"`,
    action: "BLOCK",
    prompt: "Bring-your-own-cloud is Enterprise-only. Talk to sales →",
    hits: "4",
  },
  {
    i: 10,
    matcher: `support.tickets.month > plan.quota.tickets`,
    action: "CHARGE-OVERAGE",
    prompt: "Extra tickets at $25 each · billed monthly",
    hits: "12",
  },
];

function PaywallRules() {
  const actionTone = (a: PaywallRule["action"]) =>
    a === "BLOCK" ? "red" : a === "RATE-LIMIT" ? "amber" : a === "GRACE-PERIOD" ? "cyan" : "green";

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Paywall rules</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            10 rules · evaluated top-down · drag to reorder · tracked in /app/audit
          </div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <Link to="/app/audit" className="text-fg-muted hover:text-fg">View enforcement log →</Link>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            + rule
          </button>
        </div>
      </div>
      <div className="space-y-1.5 px-5 py-4">
        {PAYWALL_RULES.map((r) => {
          const tone = actionTone(r.action);
          const border =
            tone === "red"
              ? "border-red/30 bg-red/[0.03]"
              : tone === "amber"
              ? "border-amber/30 bg-amber/[0.03]"
              : tone === "cyan"
              ? "border-cyan/30 bg-cyan/[0.03]"
              : "border-green/30 bg-green/[0.03]";
          const tag =
            tone === "red"
              ? "border-red/40 bg-red/[0.06] text-red"
              : tone === "amber"
              ? "border-amber/40 bg-amber/[0.06] text-amber"
              : tone === "cyan"
              ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
              : "border-green/40 bg-green/[0.06] text-green";
          return (
            <div key={r.i} className={`grid grid-cols-[24px_140px_1fr_auto] items-center gap-3 rounded border px-3 py-2.5 ${border}`}>
              <span className="font-mono text-[10px] text-fg-dim">⋮⋮ #{r.i}</span>
              <span className={`inline-flex justify-center rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${tag}`}>
                {r.action}
              </span>
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] text-fg">{r.matcher}</div>
                <div className="mt-0.5 text-[11px] text-fg-muted">{r.prompt}</div>
              </div>
              <span className="mono-num shrink-0 text-right font-mono text-[10px] text-fg-dim">{r.hits}/30d</span>
            </div>
          );
        })}
      </div>
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <span className="text-cyan">●</span> rules fire on every API request · auth-api caches decision 30s · cohort split by{" "}
        <Link to="/app/identity" className="text-cyan hover:underline">identity</Link>
      </div>
    </section>
  );
}

/* =========================================================================
   METERING CARD — 6 meters
   ========================================================================= */

type Meter = {
  id: string;
  name: string;
  sql: string;
  freq: string;
  stripe: string;
  reported: string;
};

const METERS: Meter[] = [
  {
    id: "ver",
    name: "verifications",
    sql: `SELECT count() FROM api_logs WHERE event='key.verify' GROUP BY identity, MONTH`,
    freq: "real-time · streaming",
    stripe: "price_meter_QAh****Ver1",
    reported: "412M / mo",
  },
  {
    id: "kv",
    name: "kv-ops",
    sql: `SELECT sum(reads + writes) FROM kv_ops GROUP BY namespace, MONTH`,
    freq: "5-minute aggregate",
    stripe: "price_meter_QAh****Kv2",
    reported: "84M / mo",
  },
  {
    id: "audit",
    name: "audit-retention-days",
    sql: `SELECT max(retention_days) FROM audit_config GROUP BY workspace, MONTH`,
    freq: "daily snapshot",
    stripe: "price_meter_QAh****Aud3",
    reported: "90 days avg",
  },
  {
    id: "ai",
    name: "ai-tokens-routed",
    sql: `SELECT sum(prompt_tokens + completion_tokens) FROM ai_gateway GROUP BY identity, MONTH`,
    freq: "real-time · streaming",
    stripe: "price_meter_QAh****Ai4",
    reported: "1.4B / mo",
  },
  {
    id: "egress",
    name: "egress-bytes",
    sql: `SELECT sum(response_bytes) FROM api_logs GROUP BY identity, region, MONTH`,
    freq: "1-hour aggregate",
    stripe: "price_meter_QAh****Eg5",
    reported: "8.4 TB / mo",
  },
  {
    id: "support",
    name: "support-tickets",
    sql: `SELECT count() FROM support_tickets WHERE state='resolved' GROUP BY plan, MONTH`,
    freq: "ticket-close webhook",
    stripe: "price_meter_QAh****Sup6",
    reported: "248 / mo",
  },
];

function MeteringCard() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Metering</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            6 metered dimensions · streamed to Stripe · reported on invoice
          </div>
        </div>
        <Link to="/app/webhooks" className="text-[11px] text-fg-muted hover:text-fg">View Stripe webhooks →</Link>
      </div>
      <div className="grid grid-cols-[160px_1fr_140px_180px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>meter</span>
        <span>definition</span>
        <span>frequency</span>
        <span>stripe binding</span>
        <span className="text-right">reported · 30d</span>
      </div>
      {METERS.map((m) => (
        <div key={m.id} className="grid grid-cols-[160px_1fr_140px_180px_120px] items-start gap-3 border-t border-line px-5 py-3 text-[12px] hover:bg-surface-2">
          <div className="min-w-0">
            <div className="font-mono text-[12px] text-fg">{m.name}</div>
            <div className="font-mono text-[10px] text-fg-dim">id · {m.id}</div>
          </div>
          <div className="min-w-0 overflow-hidden rounded border border-line bg-surface-2/40 px-2.5 py-1.5">
            <code className="block truncate font-mono text-[10.5px] leading-snug text-fg-muted">{m.sql}</code>
          </div>
          <span className="font-mono text-[11px] text-fg-muted">{m.freq}</span>
          <span className="mono-num truncate font-mono text-[11px] text-fg">{m.stripe}</span>
          <span className="mono-num text-right text-[12px] font-medium text-fg">{m.reported}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   PRICING EXPERIMENTS
   ========================================================================= */

function PricingExperiments() {
  const exps = [
    {
      id: "exp_pro_29",
      name: "Pro at $25 vs $29",
      status: "winning",
      detail: "variant B (+$29) leading +12% conversion · 1.4k samples · p<0.05",
      tone: "cyan" as const,
    },
    {
      id: "exp_free_quota",
      name: "Free tier 10k vs 5k verifications",
      status: "testing",
      detail: "84k samples · trending toward 5k cap · trial-to-paid +3pp",
      tone: "amber" as const,
    },
    {
      id: "exp_annual_disc",
      name: "Annual 20% discount vs monthly only",
      status: "running",
      detail: "412 samples · annual conv 8% · ARR uplift +$14k/year",
      tone: "cyan" as const,
    },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Pricing experiments</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 active · A/B variants assigned by identity hash</div>
        </div>
        <Link to="/app/experiments" className="text-[11px] text-fg-muted hover:text-fg">All experiments →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        {exps.map((e) => (
          <Link
            key={e.id}
            to="/app/experiments"
            className="bg-surface px-5 py-4 hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${e.tone === "cyan" ? "bg-cyan animate-pulse" : "bg-amber"}`} />
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{e.id}</span>
              <span
                className={`ml-auto rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                  e.tone === "cyan"
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : "border-amber/40 bg-amber/[0.06] text-amber"
                }`}
              >
                {e.status}
              </span>
            </div>
            <div className="mt-2 text-[13px] font-medium text-fg">{e.name}</div>
            <div className="mt-1 text-[11px] text-fg-muted">{e.detail}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PLAN MOVER — Sankey-style
   ========================================================================= */

function PlanMover() {
  // Sources on left, destinations on right. Stack heights ∝ counts.
  const W = 900;
  const H = 280;
  const PADX = 100;
  const innerW = W - 2 * PADX;

  const sources = [
    { id: "trial", label: "Trial", count: 440, color: "var(--color-fg-muted)" },
    { id: "free", label: "Free", count: 1842, color: "var(--color-fg-dim)" },
    { id: "pro", label: "Pro", count: 318, color: "var(--color-cyan)" },
    { id: "scale", label: "Scale", count: 84, color: "var(--color-purple)" },
  ];

  const dests = [
    { id: "free", label: "Free", color: "var(--color-fg-dim)" },
    { id: "pro", label: "Pro", color: "var(--color-cyan)" },
    { id: "scale", label: "Scale", color: "var(--color-purple)" },
    { id: "enterprise", label: "Enterprise", color: "var(--color-amber)" },
    { id: "churned", label: "Churned", color: "var(--color-red)" },
  ];

  // Movements (last 30d)
  const flows: Array<{ from: string; to: string; n: number }> = [
    { from: "trial", to: "free", n: 84 },
    { from: "trial", to: "pro", n: 28 },
    { from: "trial", to: "scale", n: 4 },
    { from: "trial", to: "churned", n: 12 },
    { from: "free", to: "pro", n: 18 },
    { from: "free", to: "churned", n: 84 },
    { from: "pro", to: "scale", n: 4 },
    { from: "pro", to: "free", n: 6 },
    { from: "pro", to: "churned", n: 12 },
    { from: "scale", to: "enterprise", n: 2 },
    { from: "scale", to: "pro", n: 1 },
  ];

  const totalSrc = sources.reduce((a, s) => a + s.count, 0);
  let yAcc = 12;
  const srcRects = sources.map((s) => {
    const h = (s.count / totalSrc) * (H - 24);
    const r = { ...s, y: yAcc, h };
    yAcc += h + 6;
    return r;
  });

  const destTotals: Record<string, number> = {};
  flows.forEach((f) => (destTotals[f.to] = (destTotals[f.to] || 0) + f.n));
  const destSum = Object.values(destTotals).reduce((a, b) => a + b, 0);

  yAcc = 12;
  const destRects = dests.map((d) => {
    const n = destTotals[d.id] || 1;
    const h = (n / destSum) * (H - 24);
    const r = { ...d, y: yAcc, h, n };
    yAcc += h + 6;
    return r;
  });

  // For ribbon paths we need cursors per src and per dest
  const srcCursor: Record<string, number> = {};
  const destCursor: Record<string, number> = {};
  srcRects.forEach((s) => (srcCursor[s.id] = s.y));
  destRects.forEach((d) => (destCursor[d.id] = d.y));

  const ribbons = flows.map((f) => {
    const src = srcRects.find((s) => s.id === f.from)!;
    const dst = destRects.find((d) => d.id === f.to)!;
    const srcThick = (f.n / src.count) * src.h;
    const dstThick = (f.n / (destTotals[f.to] || 1)) * dst.h;
    const sy = srcCursor[f.from];
    const dy = destCursor[f.to];
    srcCursor[f.from] = sy + srcThick;
    destCursor[f.to] = dy + dstThick;
    const x0 = PADX + 30;
    const x1 = W - PADX - 30;
    const cx0 = x0 + innerW * 0.35;
    const cx1 = x1 - innerW * 0.35;
    const path =
      `M${x0},${sy} ` +
      `C${cx0},${sy} ${cx1},${dy} ${x1},${dy} ` +
      `L${x1},${dy + dstThick} ` +
      `C${cx1},${dy + dstThick} ${cx0},${sy + srcThick} ${x0},${sy + srcThick} Z`;
    return { ...f, path, color: dst.color };
  });

  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Plan transitions · 30d</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            customer movement between plans · Sankey · churn flows in red
          </div>
        </div>
        <div className="flex gap-3 font-mono text-[10px] text-fg-muted">
          <span><span className="text-cyan">412</span> trial</span>
          <span><span className="text-cyan">28</span> trial→pro</span>
          <span><span className="text-purple">4</span> pro→scale</span>
          <span><span className="text-red">108</span> churned</span>
        </div>
      </div>
      <div className="px-5 py-5">
        <svg viewBox={`0 0 ${W} ${H + 30}`} className="block w-full">
          {/* ribbons */}
          {ribbons.map((r, i) => (
            <path key={i} d={r.path} fill={r.color} fillOpacity={r.to === "churned" ? 0.35 : 0.22} stroke={r.color} strokeOpacity="0.5" strokeWidth="0.5" />
          ))}
          {/* source rects */}
          {srcRects.map((s) => (
            <g key={s.id}>
              <rect x={PADX} y={s.y} width="30" height={s.h} fill={s.color} opacity="0.85" />
              <text x={PADX - 6} y={s.y + s.h / 2 + 3} textAnchor="end" className="fill-fg font-mono" fontSize="10">
                {s.label}
              </text>
              <text x={PADX - 6} y={s.y + s.h / 2 + 14} textAnchor="end" className="fill-fg-dim font-mono" fontSize="9">
                {s.count}
              </text>
            </g>
          ))}
          {/* dest rects */}
          {destRects.map((d) => (
            <g key={d.id}>
              <rect x={W - PADX - 30} y={d.y} width="30" height={d.h} fill={d.color} opacity="0.85" />
              <text x={W - PADX + 6} y={d.y + d.h / 2 + 3} className="fill-fg font-mono" fontSize="10">
                {d.label}
              </text>
              <text x={W - PADX + 6} y={d.y + d.h / 2 + 14} className="fill-fg-dim font-mono" fontSize="9">
                +{d.n}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}

/* =========================================================================
   TOP REVENUE CUSTOMERS
   ========================================================================= */

type RevCustomer = {
  name: string;
  plan: "Pro" | "Scale" | "Enterprise";
  mrr: number;
  ltv: number;
  churnRisk: number;
  expansion: number;
  contractEnd: string;
};

const REV_CUSTOMERS: RevCustomer[] = [
  { name: "fireworks-ai", plan: "Enterprise", mrr: 4200, ltv: 142000, churnRisk: 8, expansion: 92, contractEnd: "2027-03-14" },
  { name: "cal.com", plan: "Enterprise", mrr: 3200, ltv: 98000, churnRisk: 12, expansion: 78, contractEnd: "2026-09-01" },
  { name: "mintlify", plan: "Scale", mrr: 1800, ltv: 42000, churnRisk: 18, expansion: 84, contractEnd: "2026-08-12" },
  { name: "midday", plan: "Scale", mrr: 1200, ltv: 28000, churnRisk: 22, expansion: 71, contractEnd: "2026-07-04" },
  { name: "trigger.dev", plan: "Scale", mrr: 800, ltv: 18000, churnRisk: 14, expansion: 68, contractEnd: "2026-11-22" },
  { name: "dub", plan: "Scale", mrr: 800, ltv: 16400, churnRisk: 32, expansion: 54, contractEnd: "2026-06-18" },
  { name: "papermark", plan: "Pro", mrr: 600, ltv: 9800, churnRisk: 28, expansion: 62, contractEnd: "monthly" },
  { name: "polar.sh", plan: "Pro", mrr: 400, ltv: 6200, churnRisk: 38, expansion: 48, contractEnd: "monthly" },
  { name: "openstatus", plan: "Pro", mrr: 200, ltv: 2400, churnRisk: 58, expansion: 32, contractEnd: "monthly" },
  { name: "morph-ai", plan: "Pro", mrr: 250, ltv: 1200, churnRisk: 71, expansion: 28, contractEnd: "monthly" },
  { name: "supacrud", plan: "Pro", mrr: 250, ltv: 1100, churnRisk: 24, expansion: 41, contractEnd: "monthly" },
  { name: "linkpilot", plan: "Pro", mrr: 250, ltv: 980, churnRisk: 32, expansion: 38, contractEnd: "monthly" },
];

function TopRevenueCustomers() {
  const riskTone = (n: number) => (n >= 60 ? "red" : n >= 30 ? "amber" : "green");
  const oppTone = (n: number) => (n >= 70 ? "cyan" : n >= 50 ? "fg" : "fg-dim");
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Top revenue customers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 of 412 · sorted by MRR · churn-risk and expansion scored by AI</div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <Link to="/app/customer" className="text-fg-muted hover:text-fg">All customers →</Link>
          <a href="#" className="text-fg-muted hover:text-fg">CSV ↓</a>
        </div>
      </div>
      <div className="grid grid-cols-[1.5fr_90px_80px_100px_90px_110px_120px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>customer</span>
        <span>plan</span>
        <span className="text-right">MRR</span>
        <span className="text-right">LTV</span>
        <span className="text-right">churn risk</span>
        <span className="text-right">expansion</span>
        <span className="text-right">contract</span>
      </div>
      {REV_CUSTOMERS.map((c) => {
        const risk = riskTone(c.churnRisk);
        const opp = oppTone(c.expansion);
        return (
          <Link
            key={c.name}
            to="/app/customer"
            className="grid grid-cols-[1.5fr_90px_80px_100px_90px_110px_120px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="grid size-5 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[9px] text-fg-muted">
                {c.name.slice(0, 2)}
              </span>
              <span className="font-mono text-[12px] text-fg truncate">{c.name}</span>
            </div>
            <span className={`font-mono text-[10px] uppercase tracking-wider ${
              c.plan === "Enterprise" ? "text-amber" : c.plan === "Scale" ? "text-purple" : "text-cyan"
            }`}>
              {c.plan}
            </span>
            <span className="mono-num text-right text-fg">${c.mrr.toLocaleString()}</span>
            <span className="mono-num text-right text-fg-muted">${c.ltv.toLocaleString()}</span>
            <span className="text-right">
              <span className={`mono-num inline-flex items-center gap-1.5 font-mono text-[11px] ${
                risk === "red" ? "text-red" : risk === "amber" ? "text-amber" : "text-green"
              }`}>
                <span className="block h-1 w-10 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${risk === "red" ? "bg-red" : risk === "amber" ? "bg-amber" : "bg-green"}`}
                    style={{ width: `${c.churnRisk}%` }}
                  />
                </span>
                {c.churnRisk}
              </span>
            </span>
            <span className="text-right">
              <span className={`mono-num inline-flex items-center gap-1.5 font-mono text-[11px] ${
                opp === "cyan" ? "text-cyan" : opp === "fg" ? "text-fg" : "text-fg-dim"
              }`}>
                <span className="block h-1 w-10 overflow-hidden rounded bg-surface-2">
                  <span
                    className={`block h-full ${opp === "cyan" ? "bg-cyan" : opp === "fg" ? "bg-fg-muted" : "bg-fg-dim"}`}
                    style={{ width: `${c.expansion}%` }}
                  />
                </span>
                {c.expansion}
              </span>
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{c.contractEnd}</span>
          </Link>
        );
      })}
    </section>
  );
}

/* =========================================================================
   TRIAL CONVERSION FUNNEL
   ========================================================================= */

function TrialConversion() {
  const steps = [
    { l: "signed up", n: 920, pct: 100 },
    { l: "activated", n: 781, pct: 85 },
    { l: "completed onboarding", n: 612, pct: 67 },
    { l: "first API call", n: 548, pct: 60 },
    { l: "hit quota", n: 482, pct: 52 },
    { l: "converted", n: 432, pct: 47 },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Trial conversion</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="mono-num text-cyan">47%</span> trial-to-paid · 920 trials in last 30 days · drop-off funnel
          </div>
        </div>
        <Link to="/app/experiments" className="text-[11px] text-fg-muted hover:text-fg">A/B onboarding →</Link>
      </div>
      <div className="px-5 py-5">
        <div className="space-y-2">
          {steps.map((s, i) => {
            const prev = i === 0 ? 920 : steps[i - 1]!.n;
            const drop = prev - s.n;
            const dropPct = i === 0 ? 0 : ((prev - s.n) / prev) * 100;
            return (
              <div key={s.l} className="grid grid-cols-[180px_1fr_80px_80px_60px] items-center gap-3">
                <span className="text-[12px] text-fg">{s.l}</span>
                <div className="relative h-7 overflow-hidden rounded bg-surface-2">
                  <div
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan/30 to-cyan/10"
                    style={{ width: `${s.pct}%` }}
                  />
                  <div className="absolute inset-y-0 left-0 flex items-center pl-2.5">
                    <span className="mono-num font-mono text-[11px] text-fg">{s.n.toLocaleString()}</span>
                  </div>
                </div>
                <span className="mono-num text-right font-mono text-[11px] text-fg">{s.pct}%</span>
                <span className={`mono-num text-right font-mono text-[10px] ${dropPct > 15 ? "text-amber" : "text-fg-dim"}`}>
                  {i === 0 ? "—" : `−${drop}`}
                </span>
                <span className={`mono-num text-right font-mono text-[10px] ${dropPct > 15 ? "text-amber" : "text-fg-dim"}`}>
                  {i === 0 ? "—" : `−${dropPct.toFixed(0)}%`}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-4 rounded border border-amber/30 bg-amber/[0.04] px-3 py-2 text-[11px] text-amber">
          <span className="font-mono text-[10px] uppercase tracking-wider">attention · </span>
          biggest drop is "completed onboarding" → "first API call" (
          <span className="mono-num">−18%</span>) · suggests friction in SDK install. Consider an inline curl-snippet step.
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   QUOTA BURN ALERTS
   ========================================================================= */

function QuotaBurnAlerts() {
  const customers = [
    { name: "stackshift", plan: "Pro", burn: 92, eta: "May 4", action: "auto-upsell scheduled" },
    { name: "vendia-os", plan: "Pro", burn: 88, eta: "May 5", action: "CS reach-out queued" },
    { name: "tracebloc", plan: "Pro", burn: 86, eta: "May 6", action: "auto-upsell scheduled" },
    { name: "raster.dev", plan: "Pro", burn: 84, eta: "May 7", action: "auto-upsell scheduled" },
    { name: "neoship", plan: "Pro", burn: 84, eta: "May 7", action: "queued for May 1" },
    { name: "midday", plan: "Scale", burn: 82, eta: "May 8", action: "expansion outreach" },
    { name: "openstatus", plan: "Pro", burn: 81, eta: "May 8", action: "auto-upsell scheduled" },
    { name: "shadowfox-ai", plan: "Pro", burn: 81, eta: "May 9", action: "auto-upsell scheduled" },
    { name: "linkpilot", plan: "Pro", burn: 80, eta: "May 9", action: "auto-upsell scheduled" },
    { name: "calicoreply", plan: "Pro", burn: 80, eta: "May 9", action: "auto-upsell scheduled" },
    { name: "zenstamp", plan: "Pro", burn: 80, eta: "May 10", action: "auto-upsell scheduled" },
    { name: "polar.sh", plan: "Pro", burn: 80, eta: "May 10", action: "expansion outreach" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.02]">
      <div className="flex items-center justify-between border-b border-amber/20 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md border border-amber/40 bg-amber/10 font-mono text-[12px] text-amber">⚠</span>
          <div>
            <h3 className="text-[13px] font-semibold tracking-tight">Quota burn · upsell opportunities</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              12 customers will hit 80%+ before month-end · auto-upsell email sequences scheduled
            </div>
          </div>
        </div>
        <a href="#" className="text-[11px] text-amber hover:text-fg">Edit upsell template →</a>
      </div>
      <div className="grid grid-cols-[1.4fr_80px_120px_90px_1fr] gap-3 border-b border-amber/15 bg-amber/[0.02] px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>customer</span>
        <span>plan</span>
        <span>burn · today</span>
        <span>hits 100% · eta</span>
        <span>action</span>
      </div>
      {customers.map((c) => (
        <div key={c.name} className="grid grid-cols-[1.4fr_80px_120px_90px_1fr] items-center gap-3 border-t border-amber/15 px-5 py-2 text-[11.5px]">
          <Link to="/app/customer" className="font-mono text-[12px] text-fg hover:underline">{c.name}</Link>
          <span className={`font-mono text-[10px] uppercase tracking-wider ${c.plan === "Scale" ? "text-purple" : "text-cyan"}`}>{c.plan}</span>
          <span className="flex items-center gap-2">
            <span className="block h-1 w-16 overflow-hidden rounded bg-surface-2">
              <span className="block h-full bg-amber" style={{ width: `${c.burn}%` }} />
            </span>
            <span className="mono-num font-mono text-[11px] text-amber">{c.burn}%</span>
          </span>
          <span className="mono-num font-mono text-[11px] text-fg-muted">{c.eta}</span>
          <span className="text-[11px] text-fg-muted">{c.action}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   STRIPE SYNC CARD
   ========================================================================= */

function StripeSync() {
  const stats = [
    { l: "customers synced", v: "412", sub: "stripe ↔ unkey", tone: "green" as const },
    { l: "webhooks · last hour", v: "14", sub: "all 200", tone: "cyan" as const },
    { l: "invoices · MTD", v: "412", sub: "$42,184 generated", tone: "fg" as const },
    { l: "failed payments", v: "3", sub: "in dunning", tone: "amber" as const },
  ];
  const events = [
    { e: "invoice.payment_succeeded", c: "fireworks-ai", t: "12s ago", amt: "$4,200", ok: true },
    { e: "customer.subscription.updated", c: "midday", t: "3m ago", amt: "Pro→Scale", ok: true },
    { e: "invoice.payment_failed", c: "morph-ai", t: "8m ago", amt: "$250", ok: false },
    { e: "customer.subscription.created", c: "stackshift", t: "14m ago", amt: "Pro · trial→paid", ok: true },
    { e: "invoice.finalized", c: "cal.com", t: "22m ago", amt: "$3,200", ok: true },
    { e: "checkout.session.completed", c: "raster.dev", t: "31m ago", amt: "Pro · annual", ok: true },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.06] font-mono text-[10px] uppercase tracking-wider text-purple">
            S
          </span>
          <div>
            <h3 className="text-[14px] font-semibold tracking-tight">Stripe sync</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              healthy · last reconcile 14s ago · webhook signing key rotated 18d ago
            </div>
          </div>
        </div>
        <Link to="/app/webhooks" className="text-[11px] text-fg-muted hover:text-fg">Webhook log →</Link>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.l} className="bg-surface px-4 py-3.5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{s.l}</div>
            <div
              className={`mono-num mt-1 text-[20px] font-semibold tracking-tighter ${
                s.tone === "amber" ? "text-amber" : s.tone === "cyan" ? "text-cyan" : s.tone === "green" ? "text-green" : "text-fg"
              }`}
            >
              {s.v}
            </div>
            <div className="font-mono text-[10px] text-fg-dim">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="border-b border-line bg-surface-2/50 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          recent webhook events
        </div>
        {events.map((ev, i) => (
          <div key={i} className="grid grid-cols-[200px_140px_1fr_100px_24px] items-center gap-3 border-t border-line px-5 py-2 text-[11.5px]">
            <span className="font-mono text-[11px] text-fg-muted">{ev.e}</span>
            <Link to="/app/customer" className="font-mono text-[11px] text-fg hover:underline">{ev.c}</Link>
            <span className="mono-num font-mono text-[11px] text-fg-dim">{ev.amt}</span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{ev.t}</span>
            <span className={`size-1.5 rounded-full ${ev.ok ? "bg-green" : "bg-red"}`} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SELF-SERVE CHECKOUT PREVIEW
   ========================================================================= */

function CheckoutPreview() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Self-serve checkout · preview</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            customer-facing pricing card · embedded on /pricing · matches /app/customer billing experience
          </div>
        </div>
        <div className="flex gap-2 font-mono text-[10px]">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
            Open in browser
          </button>
          <Link to="/app/customer" className="text-fg-muted hover:text-fg">Customer view →</Link>
        </div>
      </div>
      <div className="bg-surface-2/40 px-8 py-8">
        <div className="mx-auto max-w-3xl rounded-xl border border-line-strong bg-surface px-8 py-8 shadow-sm">
          <div className="text-center">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Pricing</div>
            <h4 className="mt-1 text-[20px] font-semibold tracking-tight">Choose the plan that fits your team</h4>
            <p className="mt-1 text-[12px] text-fg-muted">No credit card for Free · Cancel anytime · Annual saves 20%</p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
            {PLANS.slice(0, 3).map((p) => {
              const highlight = p.isDefault;
              return (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-lg border px-5 py-5 ${
                    highlight ? "border-cyan/50 bg-cyan/[0.04]" : "border-line bg-surface-2/40"
                  }`}
                >
                  {highlight && (
                    <span className="absolute -top-2 left-5 rounded-full border border-cyan/40 bg-cyan/15 px-2 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                      most popular
                    </span>
                  )}
                  <div className="text-[14px] font-semibold tracking-tight">{p.name}</div>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="mono-num text-[24px] font-semibold tracking-tighter">{p.price}</span>
                    {p.priceSub && <span className="text-[11px] text-fg-muted">{p.priceSub}</span>}
                  </div>
                  <ul className="mt-3 space-y-1 border-t border-line pt-3 text-[11.5px] text-fg-muted">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                  <button
                    className={`mt-4 rounded-md py-1.5 text-[12px] font-semibold ${
                      highlight ? "bg-fg text-canvas hover:bg-fg/90" : "border border-line-strong bg-surface text-fg hover:bg-surface-2"
                    }`}
                  >
                    {p.id === "plan_free" ? "Start free" : "Start trial"}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-4 text-center text-[11px] text-fg-dim">
            Need more? <span className="text-fg underline">Talk to sales</span> for Enterprise pricing.
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AI PRICING COPILOT
   ========================================================================= */

function AiCopilot() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.04] to-surface">
      <div className="flex items-center justify-between border-b border-purple/20 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="grid size-7 place-items-center rounded-md border border-purple/30 bg-purple/[0.08] font-mono text-[12px] text-purple">
            ✦
          </span>
          <div>
            <h3 className="text-[14px] font-semibold tracking-tight text-purple">AI pricing copilot</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              suggestions based on conversion data, churn, and competitor pricing · model · gpt-4-pricing-v2
            </div>
          </div>
        </div>
        <Link to="/app/ai" className="text-[11px] text-purple hover:text-fg">AI gateway →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-purple/10 lg:grid-cols-[1fr_220px]">
        <div className="bg-surface px-5 py-5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-purple">suggested change</div>
          <div className="mt-1 text-[14px] font-medium text-fg">
            Bump <span className="font-mono text-cyan">Pro</span> from{" "}
            <span className="mono-num">$25</span> →{" "}
            <span className="mono-num text-purple">$29</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded border border-line bg-surface-2/40 px-3 py-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">projected MRR</div>
              <div className="mono-num mt-0.5 text-[15px] font-semibold text-green">+$4.2k</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-3 py-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">trial conv.</div>
              <div className="mono-num mt-0.5 text-[15px] font-semibold text-amber">−2pp</div>
            </div>
            <div className="rounded border border-line bg-surface-2/40 px-3 py-2">
              <div className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">risk-adjusted EV</div>
              <div className="mono-num mt-0.5 text-[15px] font-semibold text-purple">+$3.1k</div>
            </div>
          </div>
          <div className="mt-3 text-[11.5px] leading-snug text-fg-muted">
            Based on the 12% conversion lift in the running A/B (variant B at $29). Risk-adjusted by historical
            decay of price sensitivity (90-day lookback) and competitor benchmarks (clerk · workos · auth0).
            Recommended rollout: ramp via experiment to 25% → 50% → 100% over 14 days.
          </div>
        </div>
        <div className="flex flex-col gap-2 bg-surface px-5 py-5">
          <button className="rounded-md border border-purple bg-purple px-3 py-2 text-[12px] font-semibold text-canvas hover:bg-purple/90">
            Apply via experiment
          </button>
          <Link
            to="/app/experiments"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-center font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
          >
            Open in experiments
          </Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Snooze 7 days
          </button>
          <div className="mt-2 border-t border-line pt-2 font-mono text-[10px] text-fg-dim">
            confidence · <span className="text-purple">82%</span> · samples · 1,418
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DISCOUNTS / COUPONS
   ========================================================================= */

function Discounts() {
  const codes = [
    { code: "LAUNCH50", desc: "50% off first 3 months · Pro & Scale", redeems: 84, expiry: "2026-06-30", tone: "cyan" as const },
    { code: "EARLY20", desc: "20% off forever · early adopters", redeems: 412, expiry: "expired Apr 12", tone: "fg-dim" as const },
    { code: "FRIENDS", desc: "$0 forever for friends · Pro tier", redeems: 14, expiry: "no expiry", tone: "cyan" as const },
    { code: "FOUNDERS-LIFETIME", desc: "Lifetime Scale · invite-only", redeems: 8, expiry: "no expiry · invite", tone: "purple" as const },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Discounts & coupons</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 active · synced to Stripe coupons</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          + new code
        </button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {codes.map((c) => (
          <div key={c.code} className="bg-surface px-4 py-4">
            <div className="flex items-center justify-between">
              <span
                className={`mono-num inline-flex rounded border px-2 py-px font-mono text-[11px] uppercase tracking-wider ${
                  c.tone === "cyan"
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : c.tone === "purple"
                    ? "border-purple/40 bg-purple/[0.06] text-purple"
                    : "border-line-strong bg-surface-2 text-fg-dim"
                }`}
              >
                {c.code}
              </span>
              <span className="font-mono text-[10px] text-fg-dim">{c.expiry}</span>
            </div>
            <div className="mt-2 text-[12px] text-fg-muted">{c.desc}</div>
            <div className="mt-2 mono-num font-mono text-[11px] text-fg-muted">
              <span className="text-fg">{c.redeems}</span> redemptions
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   AFFILIATES
   ========================================================================= */

function Affiliates() {
  const top = [
    { name: "theo.gg", refs: 18, paid: 720 },
    { name: "shipfa.st", refs: 14, paid: 560 },
    { name: "indie-hackers", refs: 12, paid: 480 },
    { name: "cal.com/blog", refs: 10, paid: 400 },
    { name: "leerob.io", refs: 8, paid: 320 },
    { name: "vercel/blog", refs: 6, paid: 240 },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Affiliate program</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="mono-num text-fg">14</span> active referrers ·{" "}
            <span className="mono-num text-fg">84</span> referrals (30d) ·{" "}
            <span className="mono-num text-green">$4,200</span> paid out ·{" "}
            <span className="mono-num text-fg">20%</span> revenue share for 12 months
          </div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 font-mono text-[10px] text-fg-muted hover:bg-surface-2 hover:text-fg">
          payout policy
        </button>
      </div>
      <div className="grid grid-cols-[1fr_140px_140px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>top referrer</span>
        <span className="text-right">referrals · 30d</span>
        <span className="text-right">paid · 30d</span>
      </div>
      {top.map((t) => (
        <div key={t.name} className="grid grid-cols-[1fr_140px_140px] items-center gap-3 border-t border-line px-5 py-2 text-[12px]">
          <span className="font-mono text-[12px] text-fg">{t.name}</span>
          <span className="mono-num text-right text-fg">{t.refs}</span>
          <span className="mono-num text-right text-green">${t.paid.toLocaleString()}</span>
        </div>
      ))}
      <div className="border-t border-line bg-surface-2/40 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <span className="text-cyan">●</span> referral attribution: 60-day cookie · UTM · payout via Stripe Connect ·{" "}
        next payout cycle <span className="text-fg">May 1</span>
      </div>
    </section>
  );
}
