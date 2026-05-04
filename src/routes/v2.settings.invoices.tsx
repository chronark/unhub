import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/invoices")({
  component: InvoicesSettings,
});

type Status = "paid" | "pending" | "failed" | "refunded";

type Invoice = {
  id: string;
  date: string;
  period: string;
  amount: string;
  amountN: number;
  status: Status;
  note?: string;
};

const INVOICES: Invoice[] = [
  { id: "INV-2026-0422", date: "Apr 22, 2026", period: "Mar 22 → Apr 22, 2026", amount: "$612.04", amountN: 612.04, status: "pending", note: "auto-charge scheduled May 01" },
  { id: "INV-2026-0322", date: "Mar 22, 2026", period: "Feb 22 → Mar 22, 2026", amount: "$498.71", amountN: 498.71, status: "paid" },
  { id: "INV-2026-0222", date: "Feb 22, 2026", period: "Jan 22 → Feb 22, 2026", amount: "$521.22", amountN: 521.22, status: "paid" },
  { id: "INV-2026-0122-R", date: "Jan 28, 2026", period: "Dec 22 → Jan 22, 2026 (refund)", amount: "-$48.10", amountN: -48.1, status: "refunded", note: "ratelimit overage misclassified" },
  { id: "INV-2026-0122", date: "Jan 22, 2026", period: "Dec 22 → Jan 22, 2026", amount: "$402.18", amountN: 402.18, status: "paid" },
  { id: "INV-2025-1222-FX", date: "Dec 24, 2025", period: "Nov 22 → Dec 22, 2025", amount: "$381.94", amountN: 381.94, status: "failed", note: "card declined · do_not_honor · auto-retry on Dec 26" },
  { id: "INV-2025-1222", date: "Dec 22, 2025", period: "Nov 22 → Dec 22, 2025", amount: "$381.94", amountN: 381.94, status: "paid" },
  { id: "INV-2025-1122", date: "Nov 22, 2025", period: "Oct 22 → Nov 22, 2025", amount: "$362.41", amountN: 362.41, status: "paid" },
  { id: "INV-2025-1022", date: "Oct 22, 2025", period: "Sep 22 → Oct 22, 2025", amount: "$298.12", amountN: 298.12, status: "paid" },
  { id: "INV-2025-0922", date: "Sep 22, 2025", period: "Aug 22 → Sep 22, 2025", amount: "$284.18", amountN: 284.18, status: "paid" },
  { id: "INV-2025-0822", date: "Aug 22, 2025", period: "Jul 22 → Aug 22, 2025", amount: "$251.84", amountN: 251.84, status: "paid" },
  { id: "INV-2025-0722", date: "Jul 22, 2025", period: "Jun 22 → Jul 22, 2025", amount: "$214.91", amountN: 214.91, status: "paid" },
  { id: "INV-2025-0622", date: "Jun 22, 2025", period: "May 22 → Jun 22, 2025", amount: "$142.30", amountN: 142.3, status: "paid" },
  { id: "INV-2025-0522", date: "May 22, 2025", period: "Apr 22 → May 22, 2025", amount: "$98.40", amountN: 98.4, status: "paid" },
  { id: "INV-2025-0422", date: "Apr 22, 2025", period: "Mar 22 → Apr 22, 2025", amount: "$25.00", amountN: 25.0, status: "paid", note: "first invoice on Pro plan" },
];

function InvoicesSettings() {
  return (
    <div className="flex min-w-0 flex-col gap-16 pb-20">
      <Header />
      <PendingLead />
      <HistorySection />
      <SelectedInvoiceSection />
      <AnnualPrepay />
    </div>
  );
}

function Header() {
  const total = INVOICES.filter((i) => i.status === "paid").reduce((a, b) => a + b.amountN, 0);
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span>/</span>
        <Link to="/v2/settings" className="hover:text-fg">Settings</Link>
        <span>/</span>
        <span className="text-fg-muted">Invoices</span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-[640px]">
          <h1 className="text-[28px] font-semibold leading-[1.05] tracking-tighter">Invoices &amp; receipts</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            A monthly billing record for the Chronark workspace. Invoices issue on the 22nd and auto-charge on the 1st.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
            Email all to billing@
          </button>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Download all (ZIP)
          </button>
        </div>
      </div>

      <dl className="grid grid-cols-2 gap-x-10 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
        <Stat label="Lifetime billed" value={`$${total.toFixed(2)}`} hint="across 13 paid invoices" />
        <Stat label="Pending" value="$612.04" hint="auto-charge May 01" tone="amber" />
        <Stat label="Failed" value="1" hint="retrying Dec 26" tone="red" />
        <Stat label="Avg. monthly" value="$305.21" hint="last 6 months" />
      </dl>
    </section>
  );
}

function Stat({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: string;
  hint: string;
  tone?: "amber" | "red";
}) {
  const valueTone = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</dt>
      <dd className={`mono-num text-[24px] font-semibold tracking-tight ${valueTone}`}>{value}</dd>
      <dd className="text-[13px] text-fg-muted">{hint}</dd>
    </div>
  );
}

function PendingLead() {
  return (
    <section className="flex flex-col gap-3">
      <Eyebrow>Most recent</Eyebrow>
      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[14px] text-fg">INV-2026-0422</span>
            <StatusPill s="pending" />
          </div>
          <div className="text-[18px] leading-snug text-fg">
            <span className="mono-num font-semibold">$612.04</span> due — auto-charge scheduled for May 01, 06:00 UTC.
          </div>
          <div className="text-[13px] text-fg-muted">
            Period Mar 22 → Apr 22, 2026 · billed to •••• 4242 · we'll email a copy to billing@chronark.com.
          </div>
        </div>
        <div className="flex gap-2">
          <a href="#selected" className="rounded-md px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
            View detail
          </a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
            Pay now
          </a>
        </div>
      </div>
    </section>
  );
}

const STATUS_FILTERS: Array<{ k: Status | "all"; label: string; n: number }> = [
  { k: "all", label: "All", n: 15 },
  { k: "paid", label: "Paid", n: 13 },
  { k: "pending", label: "Pending", n: 1 },
  { k: "failed", label: "Failed", n: 1 },
  { k: "refunded", label: "Refunded", n: 1 },
];

function HistorySection() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Eyebrow>History</Eyebrow>
          <h2 className="text-[18px] font-semibold tracking-tight">All 15 invoices</h2>
          <p className="text-[13px] text-fg-muted">Filter by status, search by ID or PO, or export to CSV.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
            Last 12 months
          </a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
            USD
          </a>
          <span className="text-fg-dim">·</span>
          <a href="#" className="text-[13px] text-fg-muted hover:text-fg">
            Export CSV
          </a>
        </div>
      </div>

      <FilterBar />
      <InvoicesTable />
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-6 border-y border-line py-3">
      <div className="flex items-center gap-5">
        {STATUS_FILTERS.map((s, i) => (
          <a
            key={s.k}
            href="#"
            className={`inline-flex items-center gap-1.5 text-[13px] ${
              i === 0 ? "font-medium text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {s.label}
            <span className="font-mono text-[11px] text-fg-dim">{s.n}</span>
          </a>
        ))}
      </div>
      <div className="ml-auto flex max-w-[360px] flex-1 items-center gap-2 text-[13px] text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          placeholder="Search invoice ID, period, or PO"
          className="min-w-0 flex-1 bg-transparent text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
        />
        <kbd className="font-mono text-[11px] text-fg-dim">/</kbd>
      </div>
    </div>
  );
}

function StatusPill({ s }: { s: Status }) {
  const map = {
    paid: { c: "text-green", l: "Paid" },
    pending: { c: "text-amber", l: "Pending" },
    failed: { c: "text-red", l: "Failed" },
    refunded: { c: "text-cyan", l: "Refunded" },
  } as const;
  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] ${map[s].c}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {map[s].l}
    </span>
  );
}

function InvoicesTable() {
  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-[180px_1fr_120px_120px_80px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
        <span>Invoice</span>
        <span>Period</span>
        <span className="text-right">Amount</span>
        <span>Status</span>
        <span className="text-right">Actions</span>
      </div>
      {INVOICES.map((inv, i) => (
        <div
          key={inv.id}
          className="group grid grid-cols-[180px_1fr_120px_120px_80px] items-center gap-6 border-b border-line py-5"
        >
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="truncate font-mono text-[13px] text-fg">{inv.id}</span>
              {i === 0 && (
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-dim">new</span>
              )}
            </div>
            <span className="font-mono text-[11px] text-fg-dim">{inv.date}</span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="truncate text-[13px] text-fg-muted">{inv.period}</span>
            {inv.note && (
              <span
                className={`truncate text-[12px] ${
                  inv.status === "failed" ? "text-red" : inv.status === "refunded" ? "text-cyan" : "text-fg-dim"
                }`}
              >
                {inv.note}
              </span>
            )}
          </div>
          <span className={`mono-num text-right text-[14px] ${inv.amountN < 0 ? "text-cyan" : "text-fg"}`}>
            {inv.amount}
          </span>
          <span>
            <StatusPill s={inv.status} />
          </span>
          <div className="flex items-center justify-end gap-4 text-[12px] text-fg-muted opacity-0 transition group-hover:opacity-100">
            <a href="#" className="hover:text-fg">PDF</a>
            {inv.status === "failed" ? (
              <a href="#" className="text-red hover:underline">Retry</a>
            ) : (
              <a href="#" className="hover:text-fg">View</a>
            )}
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between pt-4 text-[13px] text-fg-muted">
        <span>
          Showing <span className="text-fg">15</span> of 15 invoices
        </span>
        <div className="flex gap-4">
          <a href="#" className="text-fg-dim">← Prev</a>
          <span className="font-mono text-[11px] text-fg-dim">1 / 1</span>
          <a href="#" className="text-fg-dim">Next →</a>
        </div>
      </div>
    </div>
  );
}

const DETAIL_LINES = [
  { l: "Pro plan base", n: "fixed monthly", v: "$25.00" },
  { l: "Verifications overage", n: "340,000 × $0.20 / 1k", v: "$68.00" },
  { l: "DB storage overage", n: "0.8 GB × $0.40 / GB-mo", v: "$0.32" },
  { l: "Egress beyond plan", n: "—", v: "$0.00" },
  { l: "Audit retention beyond 90d", n: "12 GB × $0.20 / GB-mo", v: "$2.40" },
  { l: "Premium support", n: "monthly", v: "$15.00" },
];

const TIMELINE = [
  { ts: "Apr 22, 2026 · 00:01 UTC", l: "Invoice issued", desc: "Generated automatically at end of cycle." },
  { ts: "Apr 22, 2026 · 00:01 UTC", l: "Emailed", desc: "Sent to billing@chronark.com + 3 CC" },
  { ts: "Apr 25, 2026 · 09:14 UTC", l: "Reminder sent", desc: "T-7 day reminder for due-on-1st auto-charge." },
  { ts: "May 01, 2026 · 06:00 UTC", l: "Charge attempted", desc: "Will charge •••• 4242 for $612.04 USD", future: true },
];

function SelectedInvoiceSection() {
  return (
    <section id="selected" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Eyebrow>Selected · INV-2026-0422</Eyebrow>
        <h2 className="text-[18px] font-semibold tracking-tight">Invoice detail</h2>
        <p className="text-[13px] text-fg-muted">Click any row above to load its detail. Showing the most recent invoice.</p>
      </div>

      <div className="grid grid-cols-1 gap-12 border-t border-line pt-6 lg:grid-cols-[1.4fr_1fr]">
        <InvoiceDetail />
        <ChargeTimeline />
      </div>
    </section>
  );
}

function InvoiceDetail() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[14px] text-fg">INV-2026-0422</span>
            <StatusPill s="pending" />
          </div>
          <div className="text-[13px] text-fg-muted">
            Issued Apr 22, 2026 · period Mar 22 → Apr 22, 2026
          </div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Amount due</div>
          <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter">$612.04</div>
          <div className="mt-1 text-[13px] text-fg-muted">USD · auto-charge May 01</div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Eyebrow>Line items</Eyebrow>
          <a href="#" className="font-mono text-[11px] text-fg-dim hover:text-fg">
            Open in Stripe ↗
          </a>
        </div>
        <div className="flex flex-col">
          {DETAIL_LINES.map((d, i) => (
            <div
              key={i}
              className="grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-line py-3 last:border-b-0"
            >
              <div className="flex flex-col gap-1">
                <div className="text-[14px] text-fg">{d.l}</div>
                <div className="font-mono text-[11px] text-fg-dim">{d.n}</div>
              </div>
              <span className="mono-num text-[14px] text-fg">{d.v}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-line pt-4">
        <SummaryRow label="Subtotal" value="$110.72" />
        <SummaryRow label="Plan base" value="$25.00" />
        <SummaryRow label="VAT · reverse charge (DE329872834)" value="$0.00" muted />
        <SummaryRow label="Credits applied" value="−$0.00" tone="cyan" />
        <div className="mt-2 flex items-baseline justify-between border-t border-line-strong pt-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">Total · USD</span>
          <span className="mono-num text-[20px] font-semibold tracking-tight text-fg">$612.04</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4 text-[13px] text-fg-muted">
        <span>
          Bill to <span className="text-fg">Chronark GmbH</span> · billing@chronark.com
        </span>
        <div className="flex gap-4">
          <button className="text-fg-muted hover:text-fg">Email me a copy</button>
          <button className="text-fg-muted hover:text-fg">Download PDF</button>
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  label,
  value,
  muted,
  tone,
}: {
  label: string;
  value: string;
  muted?: boolean;
  tone?: "cyan";
}) {
  const valueClass = tone === "cyan" ? "text-cyan" : muted ? "text-fg-dim" : "text-fg";
  return (
    <div className="flex items-baseline justify-between text-[13px]">
      <span className="text-fg-muted">{label}</span>
      <span className={`mono-num ${valueClass}`}>{value}</span>
    </div>
  );
}

function ChargeTimeline() {
  return (
    <div className="flex flex-col gap-6">
      <Eyebrow>Charge timeline</Eyebrow>
      <ol className="relative ml-2 flex flex-col gap-6 border-l border-line pl-6">
        {TIMELINE.map((t, i) => (
          <li key={i} className="relative flex flex-col gap-1">
            <span
              className={`absolute -left-[27px] top-1 grid size-2.5 place-items-center rounded-full ${
                t.future ? "bg-line-strong" : "bg-fg"
              }`}
            />
            <div className={`text-[14px] ${t.future ? "text-fg-muted" : "text-fg"}`}>{t.l}</div>
            <div className="font-mono text-[11px] text-fg-dim">{t.ts}</div>
            <div className="text-[13px] leading-snug text-fg-muted">{t.desc}</div>
          </li>
        ))}
      </ol>

      <div className="flex flex-col gap-2 border-l-2 border-amber pl-4">
        <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber">Pending auto-charge</div>
        <div className="text-[13px] leading-relaxed text-fg-muted">
          We'll attempt charge on May 01 at 06:00 UTC. If your card fails, the invoice moves to "failed" with up to 3 smart retries.
        </div>
      </div>
    </div>
  );
}

function AnnualPrepay() {
  return (
    <section className="flex flex-col gap-4 border-t border-line pt-8">
      <Eyebrow>Recommendation</Eyebrow>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-[640px] flex-col">
          <h3 className="text-[18px] font-semibold tracking-tight">Switch to annual prepayment, save 15%</h3>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Based on your last 6 months (<span className="mono-num text-fg">$2,438</span>), prepaying 12 months at your current run-rate would save about{" "}
            <span className="mono-num text-cyan">$732/yr</span>. Overage still bills monthly. Cancel anytime — unused commit refunds pro-rata.
          </p>
        </div>
        <div className="flex items-end gap-8">
          <div className="text-right">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">Est. yearly savings</div>
            <div className="mono-num mt-2 text-[28px] font-semibold tracking-tighter text-cyan">$732</div>
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
            Compare annual →
          </button>
        </div>
      </div>
    </section>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">{children}</div>
  );
}
