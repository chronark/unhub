import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/invoices")({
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
    <div className="flex min-w-0 flex-col gap-8">
      <Header />
      <FilterBar />
      <InvoicesTable />
      <DetailPreview />
      <AnnualPrepay />
    </div>
  );
}

function Header() {
  const total = INVOICES.filter((i) => i.status === "paid").reduce((a, b) => a + b.amountN, 0);
  return (
    <section className="flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/app/settings">Settings</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Invoices</span>
        </div>
        <h1 className="text-[24px] font-semibold leading-[1.1] tracking-tighter">Invoices & receipts</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>13 paid · 1 pending · 1 failed · 1 refunded</span>
          <span className="text-fg-dim">·</span>
          <span>auto-charged on the 1st</span>
          <span className="text-fg-dim">·</span>
          <span>
            lifetime <span className="mono-num text-fg">${total.toFixed(2)}</span>
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">
          Email all to billing@
        </button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Download all (ZIP)
        </button>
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

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {STATUS_FILTERS.map((s, i) => (
          <a
            key={s.k}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
              i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {s.label}
            <span className="font-mono text-[10px] text-fg-dim">{s.n}</span>
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        Search by invoice ID, period, or PO number
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">/</kbd>
      </div>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        Last 12 months ▾
      </a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        Currency: USD ▾
      </a>
      <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
        Export
      </a>
    </div>
  );
}

function StatusPill({ s }: { s: Status }) {
  const map = {
    paid: { c: "border-green/30 bg-green/[0.07] text-green", l: "paid" },
    pending: { c: "border-amber/30 bg-amber/[0.07] text-amber", l: "pending" },
    failed: { c: "border-red/30 bg-red/[0.07] text-red", l: "failed" },
    refunded: { c: "border-cyan/30 bg-cyan/[0.07] text-cyan", l: "refunded" },
  } as const;
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${map[s].c}`}
    >
      {map[s].l}
    </span>
  );
}

function InvoicesTable() {
  return (
    <section>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[170px_120px_1fr_110px_90px_120px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>invoice #</span>
          <span>issued</span>
          <span>billing period</span>
          <span className="text-right">amount</span>
          <span className="text-right">status</span>
          <span className="text-right">actions</span>
          <span />
        </div>
        {INVOICES.map((inv, i) => (
          <div
            key={inv.id}
            className={`grid grid-cols-[170px_120px_1fr_110px_90px_120px_60px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2 ${
              inv.status === "failed" ? "bg-red/[0.025]" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate font-mono text-[11px] text-fg">{inv.id}</span>
                {i === 0 && (
                  <span className="rounded border border-line-strong bg-surface px-1 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                    new
                  </span>
                )}
              </div>
              {inv.note && (
                <div
                  className={`mt-0.5 font-mono text-[10px] ${
                    inv.status === "failed" ? "text-red" : inv.status === "refunded" ? "text-cyan" : "text-fg-dim"
                  }`}
                >
                  {inv.note}
                </div>
              )}
            </div>
            <span className="font-mono text-[11px] text-fg-muted">{inv.date}</span>
            <span className="truncate font-mono text-[11px] text-fg-muted">{inv.period}</span>
            <span className={`mono-num text-right text-[12px] ${inv.amountN < 0 ? "text-cyan" : "text-fg"}`}>
              {inv.amount}
            </span>
            <span className="text-right">
              <StatusPill s={inv.status} />
            </span>
            <div className="flex items-center justify-end gap-2 font-mono text-[10px] text-fg-muted">
              <a href="#" className="hover:text-fg">PDF ↓</a>
              {inv.status === "failed" && <a href="#" className="text-red hover:underline">Retry</a>}
              {inv.status !== "failed" && <a href="#" className="hover:text-fg">View →</a>}
            </div>
            <span />
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
          <span>
            Showing <strong className="text-fg">15</strong> of 15 invoices
          </span>
          <div className="flex gap-1">
            {["←", "1", "→"].map((p, i) => (
              <a
                key={p + i}
                href="#"
                className={`rounded border px-2.5 py-1 font-mono text-[11px] ${
                  i === 1 ? "border-fg bg-fg text-canvas" : "border-line-strong bg-surface text-fg-muted hover:text-fg"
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

const DETAIL_LINES = [
  { l: "Pro plan base", n: "fixed monthly", v: "$25.00" },
  { l: "Verifications overage", n: "340,000 × $0.20 / 1k", v: "$68.00" },
  { l: "DB storage overage", n: "0.8 GB × $0.40 / GB-mo", v: "$0.32" },
  { l: "Egress beyond plan", n: "—", v: "$0.00" },
  { l: "Audit retention beyond 90d", n: "12 GB × $0.20 / GB-mo", v: "$2.40" },
  { l: "Premium support", n: "monthly", v: "$15.00" },
];

const TIMELINE = [
  { ts: "Apr 22, 2026 · 00:01 UTC", l: "Invoice issued", desc: "Generated automatically at end of cycle.", icon: "•" },
  { ts: "Apr 22, 2026 · 00:01 UTC", l: "Emailed", desc: "Sent to billing@chronark.com + 3 CC", icon: "✓" },
  { ts: "Apr 25, 2026 · 09:14 UTC", l: "Reminder sent", desc: "T-7 day reminder for due-on-1st auto-charge.", icon: "→" },
  { ts: "May 01, 2026 · 06:00 UTC", l: "Charge attempted", desc: "Will charge •••• 4242 for $612.04 USD", icon: "⏳", future: true },
];

function DetailPreview() {
  return (
    <section>
      <SectionHead title="Selected invoice · INV-2026-0422" sub="Click any row above to load its detail. Showing the most recent." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center justify-between border-b border-line bg-gradient-to-r from-amber/[0.05] to-transparent px-5 py-4">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">Invoice</div>
              <div className="mt-1 flex items-center gap-2">
                <span className="font-mono text-[15px] font-medium text-fg">INV-2026-0422</span>
                <StatusPill s="pending" />
              </div>
              <div className="mt-1 font-mono text-[11px] text-fg-muted">
                Issued Apr 22, 2026 · period Mar 22 → Apr 22, 2026
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">Amount due</div>
              <div className="mono-num mt-1 text-[24px] font-semibold tracking-tight">$612.04</div>
              <div className="font-mono text-[11px] text-fg-muted">USD · auto-charge May 01</div>
            </div>
          </div>

          <div className="px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-[13px] font-medium">Line items</h4>
              <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
                Open in Stripe ↗
              </a>
            </div>
            {DETAIL_LINES.map((d, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_auto] items-baseline gap-3 border-t border-line py-2 first:border-t-0 first:pt-0"
              >
                <div>
                  <div className="text-[12px] text-fg">{d.l}</div>
                  <div className="font-mono text-[10px] text-fg-dim">{d.n}</div>
                </div>
                <span className="mono-num text-[13px] text-fg">{d.v}</span>
              </div>
            ))}
            <div className="grid grid-cols-[1fr_auto] gap-3 border-t border-line pt-2.5 text-[12px]">
              <span className="text-fg-muted">Subtotal</span>
              <span className="mono-num text-fg">$110.72</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-3 py-1 text-[12px]">
              <span className="text-fg-muted">Plan base</span>
              <span className="mono-num text-fg">$25.00</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-3 py-1 text-[12px]">
              <span className="text-fg-muted">VAT · reverse charge (DE329872834)</span>
              <span className="mono-num text-fg-dim">$0.00</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-3 py-1 text-[12px]">
              <span className="text-fg-muted">Credits applied</span>
              <span className="mono-num text-cyan">−$0.00</span>
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-3 border-t border-line-strong pt-2 font-mono text-[12px]">
              <span className="uppercase tracking-wider text-fg-muted">Total · USD</span>
              <span className="mono-num text-[16px] font-semibold text-fg">$612.04</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-line bg-surface-2 px-5 py-3 text-[11px] text-fg-muted">
            <span>
              Bill to:{" "}
              <span className="text-fg">Chronark GmbH · billing@chronark.com</span>
            </span>
            <div className="flex gap-2">
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-canvas">
                Email me a copy
              </button>
              <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-canvas">
                Download PDF
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-surface px-5 py-4">
          <h4 className="mb-3 text-[13px] font-medium">Charge timeline</h4>
          <ol className="relative ml-2 space-y-3 border-l border-line pl-5">
            {TIMELINE.map((t, i) => (
              <li key={i} className="relative">
                <span
                  className={`absolute -left-[27px] top-0.5 grid size-4 place-items-center rounded-full border ${
                    t.future
                      ? "border-line-strong bg-surface text-fg-dim"
                      : "border-fg bg-fg text-canvas"
                  } font-mono text-[8px]`}
                >
                  {t.icon}
                </span>
                <div className={`text-[12px] ${t.future ? "text-fg-muted" : "text-fg"}`}>{t.l}</div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{t.ts}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-fg-muted">{t.desc}</div>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2.5 text-[11px]">
            <div className="font-medium text-amber">Pending auto-charge</div>
            <div className="mt-1 leading-snug text-fg-muted">
              We'll attempt charge on May 01 at 06:00 UTC. If your card fails, the invoice will move to "failed" with up to 3 smart retries.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AnnualPrepay() {
  return (
    <section className="overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.05] to-transparent px-6 py-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-cyan/30 bg-cyan/[0.07] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              save 15%
            </span>
            <h3 className="text-[15px] font-semibold tracking-tight">Switch to annual prepayment</h3>
          </div>
          <div className="mt-1 max-w-[640px] text-[12px] leading-snug text-fg-muted">
            Based on your last 6 months ($2,438), prepaying 12 months at your current run-rate would save you about{" "}
            <span className="font-mono text-fg">$732/yr</span>. Overage still bills monthly. Cancel anytime — unused commit refunds pro-rata.
          </div>
        </div>
        <div className="flex shrink-0 items-end gap-3">
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-muted">Est. yearly savings</div>
            <div className="mono-num mt-1 text-[22px] font-semibold tracking-tight text-cyan">$732</div>
          </div>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3.5 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/15">
            Compare annual →
          </button>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  title,
  sub,
  action,
}: {
  title: string;
  sub: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between border-b border-line pb-3">
      <div>
        <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
        <div className="mt-0.5 text-[12px] text-fg-muted">{sub}</div>
      </div>
      {action}
    </div>
  );
}
