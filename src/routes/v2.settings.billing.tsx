import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/billing")({
  component: BillingSettings,
});

function BillingSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-16">
      <Header />
      <SpendHero />
      <PlanComparison />
      <PaymentMethods />
      <BillingContact />
      <TaxInfo />
      <Credits />
      <RecentCharges />
    </div>
  );
}

function Header() {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <Link to="/v2/settings">Settings</Link>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-[26px] font-semibold leading-[1.05] tracking-tighter">Plan & billing</h1>
          <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-fg-muted">
            Manage your subscription, payment method, and tax details. Pro plan is active and renewing on May 22.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a
            href="#"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Stripe portal
          </a>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Manage subscription
          </button>
        </div>
      </div>
    </section>
  );
}

const QUOTAS = [
  { label: "Verifications", v: "1M / mo", note: "$0.20 per 1k overage" },
  { label: "Ratelimits", v: "10M / mo", note: "$0.04 per 1k overage" },
  { label: "KV namespace ops", v: "8M / mo", note: "$0.0086 per 1k overage" },
  { label: "KV storage", v: "1 GB", note: "$0.50 / GB-mo overage" },
  { label: "Database queries", v: "5M / mo", note: "$0.06 per 1k overage" },
  { label: "Database storage", v: "5 GB", note: "$0.40 / GB-mo overage" },
  { label: "Egress", v: "100 GB / mo", note: "$0.09 / GB overage" },
  { label: "Audit log retention", v: "90 days", note: "extend to 365d on request" },
  { label: "Workspace members", v: "Unlimited", note: "SSO & SAML included" },
  { label: "API gateways", v: "Up to 4", note: "managed in 4 regions" },
];

function SpendHero() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>Current cycle</Eyebrow>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="text-[13px] text-fg-muted">Month-to-date spend</div>
          <div className="mono-num text-[44px] font-semibold leading-none tracking-tighter text-fg">
            $483.21
          </div>
          <div className="text-[13px] text-fg-muted">
            Forecast period end <span className="mono-num text-fg">$612</span> · Pro plan
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
              <span className="text-fg">payment up to date</span>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:border-l lg:border-line lg:pl-10">
          <div className="text-[13px] text-fg-muted">Plan</div>
          <div className="text-[24px] font-semibold leading-none tracking-tight text-fg">Pro</div>
          <div className="text-[13px] text-fg-muted">
            <span className="mono-num text-fg">$25</span>/mo base + usage
            <br />
            Auto-renews <span className="text-fg">May 22, 2026</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:border-l lg:border-line lg:pl-10">
          <div className="text-[13px] text-fg-muted">Cycle</div>
          <div className="mono-num text-[24px] font-semibold leading-none tracking-tight text-fg">
            Day 22<span className="text-fg-dim"> / 30</span>
          </div>
          <div className="text-[13px] text-fg-muted">
            Apr 22 — May 22, 2026
            <br />
            <Link
              to="/v2/settings/usage"
              className="underline decoration-fg-dim underline-offset-2 hover:text-fg"
            >
              View detailed usage
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-4 border-t border-line pt-8">
        <div className="flex items-end justify-between">
          <Eyebrow>Pro plan quotas</Eyebrow>
          <a
            href="#"
            className="text-[12px] text-fg-muted underline decoration-fg-dim underline-offset-2 hover:text-fg"
          >
            switch to annual
          </a>
        </div>
        <div className="grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {QUOTAS.map((q) => (
            <div key={q.label} className="flex flex-col gap-1">
              <div className="text-[13px] text-fg-muted">{q.label}</div>
              <div className="mono-num text-[18px] font-medium tracking-tight text-fg">{q.v}</div>
              <div className="text-[12px] text-fg-dim">{q.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-6">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          Change plan
        </button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
          Pause auto-renew
        </button>
        <button className="rounded-md border border-line bg-transparent px-3 py-1.5 text-[12px] font-medium text-red hover:border-red/40 hover:bg-red/[0.05]">
          Cancel subscription
        </button>
      </div>
    </section>
  );
}

const PLANS = [
  {
    name: "Free",
    price: "$0",
    sub: "/mo",
    blurb: "For hobby projects and getting started.",
    feats: [
      ["Verifications", "10k / mo"],
      ["Ratelimits", "100k / mo"],
      ["Regions", "2 (iad1, lhr1)"],
      ["Audit retention", "30 days"],
      ["SSO & SAML", "—"],
      ["Dedicated support", "Community"],
      ["SLA", "Best effort"],
    ],
    cta: "Downgrade",
  },
  {
    name: "Pro",
    price: "$25",
    sub: "/mo + usage",
    blurb: "For production workloads with overage pricing.",
    current: true,
    feats: [
      ["Verifications", "1M / mo + overage"],
      ["Ratelimits", "10M / mo + overage"],
      ["Regions", "All 6 regions"],
      ["Audit retention", "90 days"],
      ["SSO & SAML", "Included"],
      ["Dedicated support", "Email · 24h SLA"],
      ["SLA", "99.9% uptime"],
    ],
    cta: "Current plan",
  },
  {
    name: "Enterprise",
    price: "Custom",
    sub: "annual contract",
    blurb: "For high-volume + compliance workloads.",
    feats: [
      ["Verifications", "Custom · committed"],
      ["Ratelimits", "Unlimited"],
      ["Regions", "Dedicated + private"],
      ["Audit retention", "Up to 7 years"],
      ["SSO & SAML", "Included + SCIM"],
      ["Dedicated support", "Slack channel + CSM"],
      ["SLA", "99.99% · 1h response"],
    ],
    cta: "Contact sales",
    accent: true,
  },
];

function PlanComparison() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Plans"
        title="Compare what's available"
        sub="All plans include unlimited members, audit log, and access to all regions."
        action={
          <a href="#" className="text-[12px] text-fg-muted underline decoration-fg-dim underline-offset-2 hover:text-fg">
            Full pricing page
          </a>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col gap-5 bg-surface p-7 ${p.current ? "ring-1 ring-cyan/40 ring-inset" : ""}`}
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-semibold tracking-tight">{p.name}</span>
                {p.current && (
                  <span className="rounded-full border border-cyan/30 bg-cyan/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
                    current
                  </span>
                )}
              </div>
              <div className="mono-num text-[28px] font-semibold leading-none tracking-tighter">
                {p.price}
                <span className="ml-1.5 text-[12px] font-normal text-fg-muted">{p.sub}</span>
              </div>
              <p className="text-[13px] leading-snug text-fg-muted">{p.blurb}</p>
            </div>

            <ul className="flex flex-col gap-2.5 border-t border-line pt-5 text-[12px]">
              {p.feats.map(([k, v]) => (
                <li key={k} className="grid grid-cols-[1fr_auto] gap-3">
                  <span className="text-fg-muted">{k}</span>
                  <span className="font-mono text-fg">{v}</span>
                </li>
              ))}
            </ul>

            <button
              disabled={p.current}
              className={`mt-auto w-full rounded-md px-3 py-2 text-[13px] font-medium ${
                p.current
                  ? "border border-line bg-surface-2 text-fg-muted"
                  : p.accent
                    ? "border border-cyan/40 bg-cyan/[0.07] text-cyan hover:bg-cyan/15"
                    : "border border-line-strong bg-surface hover:bg-surface-2"
              }`}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

function PaymentMethods() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Payment"
        title="Payment method"
        sub="Charges run on the 1st of each month for the prior cycle."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-6 rounded-lg border border-line bg-surface p-7">
          <div className="flex items-center gap-4">
            <span className="grid h-10 w-16 place-items-center rounded-md bg-gradient-to-br from-blue to-purple font-mono text-[11px] font-bold uppercase tracking-wider text-white">
              visa
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[14px] text-fg">•••• •••• •••• 4242</div>
              <div className="mt-1 text-[12px] text-fg-muted">
                exp 09/27 · Andreas Thomas · added Jan 14, 2025
              </div>
            </div>
            <span className="rounded-full border border-green/30 bg-green/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              default
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 border-t border-line pt-6 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Eyebrow>Billing address</Eyebrow>
              <div className="text-[13px] leading-relaxed text-fg">
                548 Market St #62124
                <br />
                San Francisco, CA 94104
                <br />
                United States
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Eyebrow>Tax ID</Eyebrow>
              <div className="font-mono text-[13px] text-fg">DE329 872 834</div>
              <div className="text-[12px] text-fg-muted">VAT · verified Mar 2026</div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-line pt-5 text-[12px]">
            <div className="text-fg-muted">
              Stripe customer ID:{" "}
              <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[11px] text-fg">
                cus_QJ8nR2TqWfPa
              </code>
            </div>
            <div className="flex gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
                Edit
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
                Replace
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-lg border border-dashed border-line-strong bg-surface p-7">
          <div className="flex flex-col gap-2">
            <div className="text-[14px] font-semibold">Backup payment method</div>
            <div className="text-[12px] leading-relaxed text-fg-muted">
              We'll fall back to a backup card if your primary fails. Recommended to avoid service interruption on overage charges.
            </div>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Add backup payment method
          </button>
          <div className="text-[11px] text-fg-dim">
            Cards retried up to 3× with smart-decline routing.
          </div>
        </div>
      </div>
    </section>
  );
}

function BillingContact() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Notifications"
        title="Billing email & CC"
        sub="Invoices, receipts, payment failures, and dunning notifications go here."
      />
      <div className="rounded-lg border border-line bg-surface p-7">
        <Field label="Primary billing email" hint="Receives invoices and payment notifications.">
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">@</span>
            <input
              defaultValue="billing@chronark.com"
              className="w-full bg-transparent font-mono text-[13px] text-fg outline-none"
            />
            <span className="ml-2 rounded-full border border-green/30 bg-green/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              verified
            </span>
          </div>
        </Field>

        <Field label="CC list" hint="Up to 5 additional recipients on every invoice email.">
          <div className="flex flex-wrap gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            {["andreas@unkey.com", "ops@chronark.com", "finance@chronark.com"].map((e) => (
              <span
                key={e}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg"
              >
                {e}
                <button className="text-fg-dim hover:text-red">×</button>
              </span>
            ))}
            <input
              placeholder="add@email.com"
              className="min-w-[160px] flex-1 bg-transparent font-mono text-[12px] text-fg outline-none placeholder:text-fg-dim"
            />
          </div>
        </Field>

        <Field
          label="Invoice PO number"
          hint="Optional. Appears on every invoice for procurement systems that need it."
        >
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            <input
              defaultValue="PO-CHR-2026-Q2"
              className="w-full bg-transparent font-mono text-[13px] text-fg outline-none"
            />
          </div>
        </Field>
      </div>
    </section>
  );
}

function TaxInfo() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Compliance"
        title="Tax & legal"
        sub="Required for compliant invoicing in most jurisdictions."
      />
      <div className="rounded-lg border border-line bg-surface p-7">
        <Field label="Business legal name" hint="As it should appear on receipts and invoices.">
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            <input defaultValue="Chronark GmbH" className="w-full bg-transparent text-fg outline-none" />
          </div>
        </Field>

        <Field label="Country" hint="Used to determine applicable tax rates.">
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            <select className="w-full appearance-none bg-transparent text-fg outline-none" defaultValue="DE">
              <option value="DE">Germany</option>
              <option value="US">United States</option>
              <option value="GB">United Kingdom</option>
              <option value="FR">France</option>
            </select>
          </div>
        </Field>

        <Field label="Tax ID / VAT number" hint="EU VAT, US EIN, etc. We validate this with VIES on save.">
          <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px]">
            <span className="mr-1.5 select-none font-mono text-[11px] text-fg-dim">DE</span>
            <input
              defaultValue="329 872 834"
              className="w-full bg-transparent font-mono text-[13px] text-fg outline-none"
            />
            <span className="ml-2 rounded-full border border-green/30 bg-green/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              VIES verified
            </span>
          </div>
        </Field>

        <Field label="VAT registration status" hint="Affects whether VAT is added to your invoices.">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[13px]">
              <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
              <span className="text-fg">Registered · reverse-charge applied</span>
            </div>
            <div className="text-[12px] leading-relaxed text-fg-muted">
              Future invoices will include the note{" "}
              <span className="font-mono text-fg-dim">
                "VAT reverse charge — Article 196 of Council Directive 2006/112/EC"
              </span>
              .
            </div>
          </div>
        </Field>
      </div>
    </section>
  );
}

const CREDIT_HISTORY = [
  { date: "Jan 14, 2026", desc: "YC W26 batch credit", amount: "+$500.00", remaining: "$500.00" },
  { date: "Dec 02, 2025", desc: "Hackathon sponsorship credit", amount: "+$100.00", remaining: "$0.00", used: true },
  { date: "Sep 18, 2025", desc: "Loyalty bonus · 12 months", amount: "+$50.00", remaining: "$0.00", used: true },
  { date: "Aug 03, 2025", desc: "Outage credit · S1 incident #INC-3214", amount: "+$24.18", remaining: "$0.00", used: true },
];

function Credits() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Credits"
        title="Credits & promotions"
        sub="Credits are applied automatically to your next invoice."
        action={
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            Redeem code
          </button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-2">
          <div className="text-[13px] text-fg-muted">Available credit</div>
          <div className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg">
            $500.00
          </div>
          <div className="text-[13px] text-fg-muted">
            Expires <span className="text-fg">Jan 14, 2027</span>
            <span className="mx-1.5 text-fg-dim">·</span>
            <span className="text-amber">use within 8 months</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <code className="rounded border border-line-strong bg-surface-2 px-2 py-1 font-mono text-[11px] text-fg-muted">
            YC-W26-CHRONARK
          </code>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
            Show terms
          </button>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-3">
        <Eyebrow>History</Eyebrow>
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div className="grid grid-cols-[140px_1fr_120px_110px] gap-3 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>date</span>
            <span>description</span>
            <span className="text-right">amount</span>
            <span className="text-right">remaining</span>
          </div>
          {CREDIT_HISTORY.map((c, i) => (
            <div
              key={i}
              className={`grid grid-cols-[140px_1fr_120px_110px] items-center gap-3 border-t border-line/70 px-6 py-4 text-[13px] ${
                c.used ? "text-fg-dim" : "text-fg"
              }`}
            >
              <span className="font-mono text-[12px] text-fg-muted">{c.date}</span>
              <span className={c.used ? "" : "text-fg"}>{c.desc}</span>
              <span className={`mono-num text-right ${c.used ? "text-fg-dim" : "text-green"}`}>{c.amount}</span>
              <span className="mono-num text-right">{c.remaining}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const RECENT_CHARGES = [
  { date: "Apr 01, 2026", desc: "Pro plan · Mar 2026 cycle + overage", amount: "$498.71", status: "paid" },
  { date: "Mar 01, 2026", desc: "Pro plan · Feb 2026 cycle + overage", amount: "$521.22", status: "paid" },
  { date: "Feb 01, 2026", desc: "Pro plan · Jan 2026 cycle + overage", amount: "$402.18", status: "paid" },
  { date: "Jan 14, 2026", desc: "YC credit applied · -$500.00", amount: "-$500.00", status: "credit" },
  { date: "Jan 01, 2026", desc: "Pro plan · Dec 2025 cycle + overage", amount: "$381.94", status: "paid" },
];

function RecentCharges() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="History"
        title="Recent charges"
        sub="Last 5 charges on this card. See all history under invoices."
        action={
          <Link
            to="/v2/settings/invoices"
            className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2"
          >
            All invoices
          </Link>
        }
      />
      <div className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="grid grid-cols-[140px_1fr_120px_80px] gap-3 px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>date</span>
          <span>description</span>
          <span className="text-right">amount</span>
          <span className="text-right">status</span>
        </div>
        {RECENT_CHARGES.map((c, i) => {
          const tone =
            c.status === "paid" ? "text-green" : c.status === "credit" ? "text-cyan" : "text-fg-muted";
          return (
            <div
              key={i}
              className="grid grid-cols-[140px_1fr_120px_80px] items-center gap-3 border-t border-line/70 px-6 py-4 text-[13px]"
            >
              <span className="font-mono text-[12px] text-fg-muted">{c.date}</span>
              <span className="truncate text-fg">{c.desc}</span>
              <span className="mono-num text-right text-fg">{c.amount}</span>
              <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${tone}`}>{c.status}</span>
            </div>
          );
        })}
        <div className="flex justify-end border-t border-line/70 px-6 py-3">
          <a href="#" className="font-mono text-[11px] text-fg-muted hover:text-fg">
            Download all receipts (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-muted">{children}</div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow?: string;
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="flex flex-col gap-2">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="text-[20px] font-semibold leading-tight tracking-tight">{title}</h2>
        <p className="max-w-xl text-[13px] leading-relaxed text-fg-muted">{sub}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 lg:grid-cols-[220px_1fr]">
      <div>
        <div className="text-[14px] font-medium text-fg">{label}</div>
        {hint && <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{hint}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
