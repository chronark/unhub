import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/monetize")({
  component: MonetizePage,
});

function MonetizePage() {
  return (
    <div className="space-y-16 pb-20">
      <Header />
      <RevenueHero />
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
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="pt-2">
      <div className="mb-3 flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Monetize</span>
      </div>
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Monetize</h1>
            <span className="rounded border border-cyan/30 bg-cyan/[0.05] px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              beta
            </span>
          </div>
          <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
            Turn your API into a product — plans, paywalls, metering, and Stripe sync, all in one place.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link
            to="/v2/customer"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2"
          >
            Customers
          </Link>
          <Link
            to="/v2/settings/billing"
            className="rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[13px] hover:bg-surface-2"
          >
            Plan & billing
          </Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            New plan
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   REVENUE HERO — three big stats
   ========================================================================= */

function RevenueHero() {
  return (
    <section>
      <Eyebrow>This month</Eyebrow>
      <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        <HeroStat
          label="Monthly recurring revenue"
          value="$42k"
          delta="+$3.4k vs last month"
          tone="cyan"
          sub="annual run rate · $504k"
        />
        <HeroStat
          label="Paying customers"
          value="412"
          delta="+18 net new"
          tone="green"
          sub="ARPU · $87 (+$4)"
        />
        <HeroStat
          label="Trial-to-paid"
          value="47%"
          delta="+5pp vs prev period"
          tone="cyan"
          sub="churn · 3.4% (−0.6pp)"
          subTone="amber"
        />
      </div>
    </section>
  );
}

function HeroStat({
  label,
  value,
  delta,
  sub,
  tone,
  subTone,
}: {
  label: string;
  value: string;
  delta: string;
  sub: string;
  tone: "cyan" | "green" | "fg";
  subTone?: "amber" | "fg-muted";
}) {
  const valueColor = tone === "cyan" ? "text-cyan" : tone === "green" ? "text-green" : "text-fg";
  const deltaColor = tone === "cyan" ? "text-cyan" : tone === "green" ? "text-green" : "text-fg-muted";
  const subColor = subTone === "amber" ? "text-amber" : "text-fg-muted";
  return (
    <div className="bg-surface px-7 py-7">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mono-num mt-3 text-[36px] font-semibold leading-none tracking-tighter ${valueColor}`}>
        {value}
      </div>
      <div className={`mono-num mt-2 text-[13px] ${deltaColor}`}>{delta}</div>
      <div className={`mono-num mt-1 text-[12px] ${subColor}`}>{sub}</div>
    </div>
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
    <section>
      <SectionHead
        eyebrow="Plans"
        title="Pricing tiers"
        sub="Four tiers, 412 paying customers. Pro is the default."
        action={
          <div className="flex gap-2 font-mono text-[11px]">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
              Reorder
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-fg-muted hover:text-fg">
              Add plan
            </button>
          </div>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
        {PLANS.map((p) => {
          const ring =
            p.highlight === "cyan"
              ? "ring-1 ring-inset ring-cyan/40"
              : p.highlight === "purple"
              ? "ring-1 ring-inset ring-purple/40"
              : "";
          return (
            <div key={p.id} className={`relative flex flex-col bg-surface px-6 py-6 ${ring}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-semibold tracking-tight text-fg">{p.name}</span>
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
              </div>
              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="mono-num text-[32px] font-semibold leading-none tracking-tighter text-fg">{p.price}</span>
                {p.priceSub && <span className="text-[12px] text-fg-muted">{p.priceSub}</span>}
              </div>
              <div className="mono-num mt-2 text-[12px] text-fg-muted">
                <span className="text-fg">{p.customers}</span> on plan
              </div>
              <ul className="mt-6 space-y-2 border-t border-line pt-5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-fg-muted">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-fg-dim" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-3 border-t border-line pt-5">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Overage</div>
                  <div className="mono-num mt-1 text-[12px] text-fg-muted">{p.overage}</div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Stripe product</div>
                  <div className="mono-num mt-1 truncate text-[12px] text-fg">{p.stripe}</div>
                </div>
              </div>
              <div className="mt-6 flex gap-1.5 border-t border-line pt-5 font-mono text-[11px]">
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1.5 text-fg-muted hover:text-fg">
                  Edit
                </button>
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1.5 text-fg-muted hover:text-fg">
                  Promote
                </button>
                <button className="flex-1 rounded border border-line-strong bg-surface px-2 py-1.5 text-fg-muted hover:text-fg">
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
   PAYWALL RULES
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
    <section>
      <SectionHead
        eyebrow="Enforcement"
        title="Paywall rules"
        sub="10 rules evaluated top-down on every API request, cached 30s."
        action={
          <Link to="/v2/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Enforcement log →
          </Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {PAYWALL_RULES.map((r) => {
            const tone = actionTone(r.action);
            const tag =
              tone === "red"
                ? "border-red/40 bg-red/[0.06] text-red"
                : tone === "amber"
                ? "border-amber/40 bg-amber/[0.06] text-amber"
                : tone === "cyan"
                ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                : "border-green/40 bg-green/[0.06] text-green";
            return (
              <div
                key={r.i}
                className="grid grid-cols-[40px_140px_1fr_80px] items-center gap-4 px-5 py-4"
              >
                <span className="font-mono text-[11px] text-fg-dim">#{r.i}</span>
                <span
                  className={`inline-flex justify-center rounded border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${tag}`}
                >
                  {r.action}
                </span>
                <div className="min-w-0">
                  <div className="truncate font-mono text-[12px] text-fg">{r.matcher}</div>
                  <div className="mt-1 text-[12px] text-fg-muted">{r.prompt}</div>
                </div>
                <span className="mono-num shrink-0 text-right font-mono text-[11px] text-fg-dim">
                  {r.hits}/30d
                </span>
              </div>
            );
          })}
        </div>
        <div className="border-t border-line bg-surface-2/40 px-5 py-3 font-mono text-[11px] text-fg-muted">
          <span className="text-cyan">●</span> cohort split by{" "}
          <Link to="/v2/identity" className="text-cyan hover:underline">
            identity
          </Link>{" "}
          · drag to reorder
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   METERING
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
    freq: "real-time",
    stripe: "price_meter_QAh****Ver1",
    reported: "412M / mo",
  },
  {
    id: "kv",
    name: "kv-ops",
    sql: `SELECT sum(reads + writes) FROM kv_ops GROUP BY namespace, MONTH`,
    freq: "5-min aggregate",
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
    freq: "real-time",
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
    <section>
      <SectionHead
        eyebrow="Metering"
        title="Six metered dimensions"
        sub="Streamed to Stripe and reported on invoices."
        action={
          <Link to="/v2/webhooks" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Stripe webhooks →
          </Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {METERS.map((m) => (
            <div
              key={m.id}
              className="grid grid-cols-[180px_1fr_120px] items-start gap-6 px-6 py-5"
            >
              <div className="min-w-0">
                <div className="font-mono text-[13px] text-fg">{m.name}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">{m.freq}</div>
              </div>
              <div className="min-w-0">
                <code className="block truncate rounded border border-line bg-surface-2/40 px-3 py-1.5 font-mono text-[11px] leading-relaxed text-fg-muted">
                  {m.sql}
                </code>
                <div className="mono-num mt-2 truncate font-mono text-[11px] text-fg-dim">
                  {m.stripe}
                </div>
              </div>
              <div className="text-right">
                <div className="mono-num text-[15px] font-semibold text-fg">{m.reported}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
                  reported · 30d
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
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
    <section>
      <SectionHead
        eyebrow="Experiments"
        title="Pricing experiments"
        sub="Three active A/B tests, variants assigned by identity hash."
        action={
          <Link to="/v2/experiments" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            All experiments →
          </Link>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        {exps.map((e) => (
          <Link
            key={e.id}
            to="/v2/experiments"
            className="bg-surface px-6 py-6 hover:bg-surface-2"
          >
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${e.tone === "cyan" ? "bg-cyan animate-pulse" : "bg-amber"}`} />
              <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{e.id}</span>
              <span
                className={`ml-auto rounded border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                  e.tone === "cyan"
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : "border-amber/40 bg-amber/[0.06] text-amber"
                }`}
              >
                {e.status}
              </span>
            </div>
            <div className="mt-4 text-[15px] font-medium text-fg">{e.name}</div>
            <div className="mt-2 text-[12px] leading-relaxed text-fg-muted">{e.detail}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PLAN MOVER — Sankey
   ========================================================================= */

function PlanMover() {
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
    <section>
      <SectionHead
        eyebrow="Lifecycle"
        title="Plan transitions · 30d"
        sub="Customer movement between plans. Churn flows in red."
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-2 gap-6 border-b border-line px-6 py-4 sm:grid-cols-4">
          <SmallStat label="Trials" value="412" tone="cyan" />
          <SmallStat label="Trial → Pro" value="28" tone="cyan" />
          <SmallStat label="Pro → Scale" value="4" tone="purple" />
          <SmallStat label="Churned" value="108" tone="red" />
        </div>
        <div className="px-6 py-8">
          <svg viewBox={`0 0 ${W} ${H + 30}`} className="block w-full">
            {ribbons.map((r, i) => (
              <path
                key={i}
                d={r.path}
                fill={r.color}
                fillOpacity={r.to === "churned" ? 0.35 : 0.22}
                stroke={r.color}
                strokeOpacity="0.5"
                strokeWidth="0.5"
              />
            ))}
            {srcRects.map((s) => (
              <g key={s.id}>
                <rect x={PADX} y={s.y} width="30" height={s.h} fill={s.color} opacity="0.85" />
                <text x={PADX - 8} y={s.y + s.h / 2 + 3} textAnchor="end" className="fill-fg font-mono" fontSize="11">
                  {s.label}
                </text>
                <text x={PADX - 8} y={s.y + s.h / 2 + 16} textAnchor="end" className="fill-fg-dim font-mono" fontSize="10">
                  {s.count}
                </text>
              </g>
            ))}
            {destRects.map((d) => (
              <g key={d.id}>
                <rect x={W - PADX - 30} y={d.y} width="30" height={d.h} fill={d.color} opacity="0.85" />
                <text x={W - PADX + 8} y={d.y + d.h / 2 + 3} className="fill-fg font-mono" fontSize="11">
                  {d.label}
                </text>
                <text x={W - PADX + 8} y={d.y + d.h / 2 + 16} className="fill-fg-dim font-mono" fontSize="10">
                  +{d.n}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}

function SmallStat({ label, value, tone }: { label: string; value: string; tone: "cyan" | "purple" | "red" | "fg" }) {
  const c =
    tone === "cyan" ? "text-cyan" : tone === "purple" ? "text-purple" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div>
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{label}</div>
      <div className={`mono-num mt-1 text-[20px] font-semibold tracking-tighter ${c}`}>{value}</div>
    </div>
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
  return (
    <section>
      <SectionHead
        eyebrow="Revenue"
        title="Top customers by MRR"
        sub="12 of 412. Risk and expansion scored by the AI copilot."
        action={
          <div className="flex gap-3 font-mono text-[11px]">
            <Link to="/v2/customer" className="text-fg-muted hover:text-fg">All customers →</Link>
            <a href="#" className="text-fg-muted hover:text-fg">CSV ↓</a>
          </div>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.5fr_100px_100px_120px_120px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Customer</span>
          <span>Plan</span>
          <span className="text-right">MRR</span>
          <span className="text-right">Risk</span>
          <span className="text-right">Contract</span>
        </div>
        <div className="divide-y divide-line">
          {REV_CUSTOMERS.map((c) => {
            const risk = riskTone(c.churnRisk);
            return (
              <Link
                key={c.name}
                to="/v2/customer"
                className="grid grid-cols-[1.5fr_100px_100px_120px_120px] items-center gap-4 px-6 py-4 text-[13px] hover:bg-surface-2"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="grid size-6 place-items-center rounded border border-line-strong bg-surface-2 font-mono text-[10px] text-fg-muted">
                    {c.name.slice(0, 2)}
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[13px] text-fg truncate">{c.name}</div>
                    <div className="mono-num font-mono text-[11px] text-fg-dim">LTV ${c.ltv.toLocaleString()}</div>
                  </div>
                </div>
                <span
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    c.plan === "Enterprise" ? "text-amber" : c.plan === "Scale" ? "text-purple" : "text-cyan"
                  }`}
                >
                  {c.plan}
                </span>
                <span className="mono-num text-right text-[14px] font-medium text-fg">
                  ${c.mrr.toLocaleString()}
                </span>
                <span className="text-right">
                  <span
                    className={`mono-num inline-flex items-center gap-2 font-mono text-[11px] ${
                      risk === "red" ? "text-red" : risk === "amber" ? "text-amber" : "text-green"
                    }`}
                  >
                    <span className="block h-1 w-12 overflow-hidden rounded bg-surface-2">
                      <span
                        className={`block h-full ${risk === "red" ? "bg-red" : risk === "amber" ? "bg-amber" : "bg-green"}`}
                        style={{ width: `${c.churnRisk}%` }}
                      />
                    </span>
                    {c.churnRisk}
                  </span>
                </span>
                <span className="mono-num text-right font-mono text-[11px] text-fg-dim">
                  {c.contractEnd}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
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
    <section>
      <SectionHead
        eyebrow="Funnel"
        title="Trial conversion"
        sub="47% trial-to-paid · 920 trials in the last 30 days."
        action={
          <Link to="/v2/experiments" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            A/B onboarding →
          </Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="px-6 py-7">
          <div className="space-y-3">
            {steps.map((s, i) => {
              const prev = i === 0 ? 920 : steps[i - 1]!.n;
              const drop = prev - s.n;
              const dropPct = i === 0 ? 0 : ((prev - s.n) / prev) * 100;
              return (
                <div
                  key={s.l}
                  className="grid grid-cols-[200px_1fr_70px_90px] items-center gap-4"
                >
                  <span className="text-[13px] text-fg">{s.l}</span>
                  <div className="relative h-9 overflow-hidden rounded bg-surface-2">
                    <div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan/30 to-cyan/10"
                      style={{ width: `${s.pct}%` }}
                    />
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                      <span className="mono-num font-mono text-[12px] text-fg">
                        {s.n.toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <span className="mono-num text-right font-mono text-[12px] text-fg">{s.pct}%</span>
                  <span
                    className={`mono-num text-right font-mono text-[11px] ${
                      dropPct > 15 ? "text-amber" : "text-fg-dim"
                    }`}
                  >
                    {i === 0 ? "—" : `−${drop} (${dropPct.toFixed(0)}%)`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="border-t border-line bg-amber/[0.04] px-6 py-4 text-[12px] leading-relaxed text-amber">
          <span className="font-mono text-[10px] uppercase tracking-wider">Attention · </span>
          biggest drop is "completed onboarding" → "first API call" (
          <span className="mono-num">−18%</span>) · suggests friction in SDK install. Consider an inline
          curl-snippet step.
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
    <section>
      <SectionHead
        eyebrow="Upsell"
        title="Quota burn alerts"
        sub="12 customers will hit 80%+ before month-end."
        action={
          <a href="#" className="font-mono text-[11px] text-amber hover:text-fg">
            Edit upsell template →
          </a>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.02]">
        <div className="grid grid-cols-[1.4fr_80px_140px_90px_1fr] gap-4 border-b border-amber/15 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>Customer</span>
          <span>Plan</span>
          <span>Burn</span>
          <span>ETA</span>
          <span>Action</span>
        </div>
        <div className="divide-y divide-amber/15">
          {customers.map((c) => (
            <div
              key={c.name}
              className="grid grid-cols-[1.4fr_80px_140px_90px_1fr] items-center gap-4 px-6 py-3.5 text-[12px]"
            >
              <Link to="/v2/customer" className="font-mono text-[13px] text-fg hover:underline">
                {c.name}
              </Link>
              <span
                className={`font-mono text-[11px] uppercase tracking-wider ${
                  c.plan === "Scale" ? "text-purple" : "text-cyan"
                }`}
              >
                {c.plan}
              </span>
              <span className="flex items-center gap-2">
                <span className="block h-1 w-20 overflow-hidden rounded bg-surface-2">
                  <span className="block h-full bg-amber" style={{ width: `${c.burn}%` }} />
                </span>
                <span className="mono-num font-mono text-[12px] text-amber">{c.burn}%</span>
              </span>
              <span className="mono-num font-mono text-[12px] text-fg-muted">{c.eta}</span>
              <span className="text-[12px] text-fg-muted">{c.action}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   STRIPE SYNC
   ========================================================================= */

function StripeSync() {
  const events = [
    { e: "invoice.payment_succeeded", c: "fireworks-ai", t: "12s ago", amt: "$4,200", ok: true },
    { e: "customer.subscription.updated", c: "midday", t: "3m ago", amt: "Pro→Scale", ok: true },
    { e: "invoice.payment_failed", c: "morph-ai", t: "8m ago", amt: "$250", ok: false },
    { e: "customer.subscription.created", c: "stackshift", t: "14m ago", amt: "Pro · trial→paid", ok: true },
    { e: "invoice.finalized", c: "cal.com", t: "22m ago", amt: "$3,200", ok: true },
    { e: "checkout.session.completed", c: "raster.dev", t: "31m ago", amt: "Pro · annual", ok: true },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Billing"
        title="Stripe sync"
        sub="Healthy · last reconcile 14s ago · webhook signing key rotated 18d ago."
        action={
          <Link to="/v2/webhooks" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Webhook log →
          </Link>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3">
        <div className="bg-surface px-6 py-6">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Customers synced</div>
          <div className="mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter text-green">
            412
          </div>
          <div className="mt-2 text-[12px] text-fg-muted">stripe ↔ unkey · all good</div>
        </div>
        <div className="bg-surface px-6 py-6">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Invoices · MTD</div>
          <div className="mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter text-fg">
            412
          </div>
          <div className="mono-num mt-2 text-[12px] text-fg-muted">$42,184 generated</div>
        </div>
        <div className="bg-surface px-6 py-6">
          <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Failed payments</div>
          <div className="mono-num mt-3 text-[28px] font-semibold leading-none tracking-tighter text-amber">
            3
          </div>
          <div className="mt-2 text-[12px] text-fg-muted">in dunning · 14 webhooks last hour</div>
        </div>
      </div>
      <div className="mt-px overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          Recent webhook events
        </div>
        <div className="divide-y divide-line">
          {events.map((ev, i) => (
            <div
              key={i}
              className="grid grid-cols-[220px_160px_1fr_100px_24px] items-center gap-4 px-6 py-3 text-[12px]"
            >
              <span className="font-mono text-[12px] text-fg-muted">{ev.e}</span>
              <Link to="/v2/customer" className="font-mono text-[12px] text-fg hover:underline">
                {ev.c}
              </Link>
              <span className="mono-num font-mono text-[12px] text-fg-dim">{ev.amt}</span>
              <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{ev.t}</span>
              <span className={`size-1.5 rounded-full ${ev.ok ? "bg-green" : "bg-red"}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   CHECKOUT PREVIEW
   ========================================================================= */

function CheckoutPreview() {
  return (
    <section>
      <SectionHead
        eyebrow="Customer view"
        title="Self-serve checkout preview"
        sub="The pricing card embedded on /pricing — what your customers see."
        action={
          <Link to="/v2/customer" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Customer view →
          </Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface-2/40 px-8 py-12">
        <div className="mx-auto max-w-3xl rounded-xl border border-line-strong bg-surface px-10 py-10">
          <div className="text-center">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Pricing</div>
            <h4 className="mt-2 text-[24px] font-semibold tracking-tight">
              Choose the plan that fits your team
            </h4>
            <p className="mt-2 text-[13px] text-fg-muted">
              No credit card for Free · cancel anytime · annual saves 20%
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {PLANS.slice(0, 3).map((p) => {
              const highlight = p.isDefault;
              return (
                <div
                  key={p.id}
                  className={`relative flex flex-col rounded-lg border px-6 py-6 ${
                    highlight ? "border-cyan/50 bg-cyan/[0.04]" : "border-line bg-surface-2/40"
                  }`}
                >
                  {highlight && (
                    <span className="absolute -top-2 left-5 rounded-full border border-cyan/40 bg-cyan/15 px-2 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
                      most popular
                    </span>
                  )}
                  <div className="text-[15px] font-semibold tracking-tight">{p.name}</div>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="mono-num text-[28px] font-semibold tracking-tighter">{p.price}</span>
                    {p.priceSub && <span className="text-[12px] text-fg-muted">{p.priceSub}</span>}
                  </div>
                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-[12px] text-fg-muted">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f}>· {f}</li>
                    ))}
                  </ul>
                  <button
                    className={`mt-6 rounded-md py-2 text-[13px] font-semibold ${
                      highlight
                        ? "bg-fg text-canvas hover:bg-fg/90"
                        : "border border-line-strong bg-surface text-fg hover:bg-surface-2"
                    }`}
                  >
                    {p.id === "plan_free" ? "Start free" : "Start trial"}
                  </button>
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-center text-[12px] text-fg-dim">
            Need more? <span className="text-fg underline">Talk to sales</span> for Enterprise pricing.
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AI COPILOT
   ========================================================================= */

function AiCopilot() {
  return (
    <section>
      <SectionHead
        eyebrow="AI"
        title="Pricing copilot"
        sub="Suggestions from conversion data, churn, and competitor pricing."
        action={
          <Link to="/v2/ai" className="font-mono text-[11px] text-purple hover:text-fg">
            AI gateway →
          </Link>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-b from-purple/[0.04] to-surface">
        <div className="grid grid-cols-1 gap-px bg-purple/10 lg:grid-cols-[1fr_240px]">
          <div className="bg-surface px-7 py-7">
            <div className="font-mono text-[10px] uppercase tracking-wider text-purple">Suggested change</div>
            <div className="mt-3 text-[20px] font-medium leading-tight text-fg">
              Bump <span className="font-mono text-cyan">Pro</span> from{" "}
              <span className="mono-num">$25</span> →{" "}
              <span className="mono-num text-purple">$29</span>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded border border-line bg-surface-2/40 px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Projected MRR</div>
                <div className="mono-num mt-2 text-[20px] font-semibold text-green">+$4.2k</div>
              </div>
              <div className="rounded border border-line bg-surface-2/40 px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Trial conv.</div>
                <div className="mono-num mt-2 text-[20px] font-semibold text-amber">−2pp</div>
              </div>
              <div className="rounded border border-line bg-surface-2/40 px-4 py-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Risk-adj. EV</div>
                <div className="mono-num mt-2 text-[20px] font-semibold text-purple">+$3.1k</div>
              </div>
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-fg-muted">
              Based on the 12% conversion lift in the running A/B (variant B at $29). Risk-adjusted by
              historical decay of price sensitivity (90-day lookback) and competitor benchmarks (clerk · workos
              · auth0). Recommended rollout: ramp via experiment 25% → 50% → 100% over 14 days.
            </p>
          </div>
          <div className="flex flex-col gap-2 bg-surface px-6 py-7">
            <button className="rounded-md border border-purple bg-purple px-3 py-2.5 text-[13px] font-semibold text-canvas hover:bg-purple/90">
              Apply via experiment
            </button>
            <Link
              to="/v2/experiments"
              className="rounded-md border border-line-strong bg-surface px-3 py-2 text-center font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg"
            >
              Open in experiments
            </Link>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
              Snooze 7 days
            </button>
            <div className="mt-3 border-t border-line pt-3 font-mono text-[11px] text-fg-dim">
              confidence · <span className="text-purple">82%</span>
              <br />
              samples · 1,418
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DISCOUNTS
   ========================================================================= */

function Discounts() {
  const codes = [
    { code: "LAUNCH50", desc: "50% off first 3 months · Pro & Scale", redeems: 84, expiry: "2026-06-30", tone: "cyan" as const },
    { code: "EARLY20", desc: "20% off forever · early adopters", redeems: 412, expiry: "expired Apr 12", tone: "fg-dim" as const },
    { code: "FRIENDS", desc: "$0 forever for friends · Pro tier", redeems: 14, expiry: "no expiry", tone: "cyan" as const },
    { code: "FOUNDERS-LIFETIME", desc: "Lifetime Scale · invite-only", redeems: 8, expiry: "no expiry · invite", tone: "purple" as const },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Promotions"
        title="Discounts & coupons"
        sub="Four active codes, synced to Stripe coupons."
        action={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            New code
          </button>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-2">
        {codes.map((c) => (
          <div key={c.code} className="bg-surface px-6 py-5">
            <div className="flex items-center justify-between">
              <span
                className={`mono-num inline-flex rounded border px-2.5 py-0.5 font-mono text-[12px] uppercase tracking-wider ${
                  c.tone === "cyan"
                    ? "border-cyan/40 bg-cyan/[0.06] text-cyan"
                    : c.tone === "purple"
                    ? "border-purple/40 bg-purple/[0.06] text-purple"
                    : "border-line-strong bg-surface-2 text-fg-dim"
                }`}
              >
                {c.code}
              </span>
              <span className="font-mono text-[11px] text-fg-dim">{c.expiry}</span>
            </div>
            <div className="mt-3 text-[13px] text-fg-muted">{c.desc}</div>
            <div className="mt-2 mono-num font-mono text-[12px] text-fg-muted">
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
    <section>
      <SectionHead
        eyebrow="Referrals"
        title="Affiliate program"
        sub="14 active referrers · 84 referrals (30d) · $4,200 paid out · 20% rev-share for 12 months."
        action={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg-muted hover:bg-surface-2 hover:text-fg">
            Payout policy
          </button>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_140px_140px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>Top referrer</span>
          <span className="text-right">Referrals · 30d</span>
          <span className="text-right">Paid · 30d</span>
        </div>
        <div className="divide-y divide-line">
          {top.map((t) => (
            <div
              key={t.name}
              className="grid grid-cols-[1fr_140px_140px] items-center gap-4 px-6 py-3.5 text-[13px]"
            >
              <span className="font-mono text-[13px] text-fg">{t.name}</span>
              <span className="mono-num text-right text-fg">{t.refs}</span>
              <span className="mono-num text-right text-green">${t.paid.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-line bg-surface-2/40 px-6 py-3 font-mono text-[11px] text-fg-muted">
          <span className="text-cyan">●</span> 60-day cookie · UTM · payout via Stripe Connect · next cycle{" "}
          <span className="text-fg">May 1</span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="max-w-xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
        <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">{sub}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
