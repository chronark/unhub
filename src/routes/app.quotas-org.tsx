import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/quotas-org")({
  component: QuotasOrgPage,
});

function QuotasOrgPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <QuotasList />
      <div className="mb-4 grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
        <AutoScaleCard />
        <PendingReview />
      </div>
      <ChangeHistory />
      <PerCustomerQuota />
      <ForecastingCard />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Platform quotas</h1>
        <p className="mt-2 text-sm text-fg-muted">
          Track org-wide usage against platform limits ·{" "}
          <strong className="text-amber">4 quotas at &gt;80%</strong> ·{" "}
          <strong className="text-red">1 at &gt;95%</strong>
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/settings/quotas" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Per-resource quotas</Link>
        <Link to="/app/settings/budgets" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Budgets</Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Request increase</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; color?: "amber" | "red" | "green"; spark: string }> = [
    { lbl: "Quotas tracked", v: "24", delta: "across 12 services", spark: "M0,18 L20,17 L40,17 L60,17 L80,17" },
    { lbl: "Near limit · >80%", v: "4", delta: "amber threshold", color: "amber", spark: "M0,16 L20,15 L40,14 L60,12 L80,10" },
    { lbl: "At limit · >95%", v: "1", delta: "custom-domains 47/50", color: "red", spark: "M0,18 L20,16 L40,14 L60,8 L80,3" },
    { lbl: "Auto-increases · 30d", v: "3", delta: "$184 added run-rate", color: "green", spark: "M0,18 L40,15 L80,12" },
    { lbl: "Manual review pending", v: "1", delta: "active-keys → 100k", color: "amber", spark: "M0,17 L80,16" },
    { lbl: "Avg headroom", v: "47", unit: "%", delta: "↓ 12pp vs 30d", spark: "M0,12 L20,13 L40,14 L60,15 L80,16" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[10px] ${x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg-muted"}`}>{x.delta}</span>
          <svg className="absolute bottom-2.5 right-3.5 h-6 w-16" viewBox="0 0 80 22">
            <path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : x.color === "red" ? "var(--color-red)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"} strokeWidth="1.4" />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   QUOTAS LIST
   ========================================================================= */

type Quota = {
  name: string;
  service: string;
  current: number;
  limit: number;
  unit?: string;
  fmt?: (n: number) => string;
  trend: string;
  eta?: string;
  color: "green" | "amber" | "red";
};

const fmtN = (n: number) => n.toLocaleString();
const fmtK = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : `${n}`);

const QUOTAS: Quota[] = [
  { name: "API requests/sec (peak)", service: "Gateway", current: 8400, limit: 10000, unit: "rps", fmt: fmtK, trend: "M0,18 L20,16 L40,13 L60,9 L80,6", eta: "~14 days", color: "amber" },
  { name: "Active keys", service: "Keys", current: 47000, limit: 50000, unit: "keys", fmt: fmtK, trend: "M0,17 L20,15 L40,12 L60,8 L80,4", eta: "~6 days", color: "amber" },
  { name: "Audit-log retention", service: "Audit", current: 90, limit: 90, unit: "days", trend: "M0,17 L80,17", eta: "at limit", color: "amber" },
  { name: "Workflows", service: "Workflows", current: 24, limit: 30, unit: "wf", trend: "M0,17 L40,15 L80,12", eta: "~22 days", color: "amber" },
  { name: "Custom domains", service: "Network", current: 47, limit: 50, unit: "domains", trend: "M0,18 L20,17 L40,14 L60,11 L80,7", eta: "~8 days", color: "red" },
  { name: "Concurrent connections", service: "Gateway", current: 18400, limit: 50000, unit: "conn", fmt: fmtK, trend: "M0,18 L40,17 L80,16", color: "green" },
  { name: "Identities", service: "Identity", current: 28000, limit: 100000, unit: "ids", fmt: fmtK, trend: "M0,18 L40,17 L80,15", color: "green" },
  { name: "KV namespaces", service: "Storage", current: 12, limit: 100, unit: "ns", trend: "M0,17 L40,17 L80,16", color: "green" },
  { name: "Buckets", service: "Storage", current: 18, limit: 100, unit: "bkts", trend: "M0,17 L40,17 L80,17", color: "green" },
  { name: "Vector indexes", service: "Vectors", current: 4, limit: 50, unit: "idx", trend: "M0,18 L80,18", color: "green" },
  { name: "Functions", service: "Functions", current: 184, limit: 500, unit: "fns", trend: "M0,17 L40,16 L80,15", color: "green" },
  { name: "Workers", service: "Workers", current: 47, limit: 200, unit: "workers", trend: "M0,17 L40,16 L80,15", color: "green" },
  { name: "Queues", service: "Queues", current: 12, limit: 100, unit: "queues", trend: "M0,17 L80,17", color: "green" },
  { name: "Topics", service: "Streams", current: 28, limit: 200, unit: "topics", trend: "M0,17 L40,17 L80,17", color: "green" },
  { name: "Streams", service: "Streams", current: 12, limit: 50, unit: "streams", trend: "M0,17 L80,17", color: "green" },
  { name: "Cron jobs", service: "Schedules", current: 47, limit: 200, unit: "crons", trend: "M0,17 L80,16", color: "green" },
  { name: "Webhooks", service: "Webhooks", current: 84, limit: 500, unit: "hooks", trend: "M0,17 L80,16", color: "green" },
  { name: "Drains", service: "Logs", current: 6, limit: 20, unit: "drains", trend: "M0,17 L80,17", color: "green" },
  { name: "Synthetic checks", service: "Synthetics", current: 18, limit: 100, unit: "checks", trend: "M0,17 L80,17", color: "green" },
  { name: "Edge-config keys", service: "Edge-config", current: 184, limit: 1000, unit: "keys", trend: "M0,18 L40,17 L80,16", color: "green" },
  { name: "IAM roles", service: "IAM", current: 12, limit: 50, unit: "roles", trend: "M0,17 L80,17", color: "green" },
  { name: "SSO providers", service: "SSO", current: 2, limit: 5, unit: "idps", trend: "M0,17 L80,17", color: "green" },
  { name: "Secret stores", service: "Secrets", current: 8, limit: 50, unit: "stores", trend: "M0,17 L80,17", color: "green" },
  { name: "Schema registries", service: "Schemas", current: 4, limit: 20, unit: "regs", trend: "M0,17 L80,17", color: "green" },
];

function QuotasList() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Org-wide quotas</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">24 platform limits · sorted by % of limit</div>
        </div>
        <div className="flex gap-2">
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Filter</button>
          <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Export</button>
        </div>
      </div>
      <div className="grid grid-cols-[1.6fr_90px_120px_60px_120px_60px_90px_70px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>quota</span>
        <span>service</span>
        <span className="text-right">usage</span>
        <span className="text-right">%</span>
        <span>fill</span>
        <span className="text-right">trend 7d</span>
        <span>eta</span>
        <span className="text-right">action</span>
      </div>
      {QUOTAS.map((q) => <QuotaRow key={q.name} q={q} />)}
    </section>
  );
}

function QuotaRow({ q }: { q: Quota }) {
  const fmt = q.fmt ?? fmtN;
  const pct = Math.round((q.current / q.limit) * 100);
  const tone = q.color === "red" ? "red" : q.color === "amber" ? "amber" : "green";
  const fillTone = q.color === "red" ? "bg-red" : q.color === "amber" ? "bg-amber" : "bg-green";
  return (
    <div className={`grid grid-cols-[1.6fr_90px_120px_60px_120px_60px_90px_70px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${q.color === "red" ? "bg-red/[0.03]" : q.color === "amber" ? "bg-amber/[0.02]" : ""}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className={`size-1.5 rounded-full ${q.color === "red" ? "bg-red ring-3 ring-red/15" : q.color === "amber" ? "bg-amber ring-3 ring-amber/15" : "bg-green/70"}`} />
          <span className="truncate text-[12px] font-medium text-fg">{q.name}</span>
        </div>
      </div>
      <span className="font-mono text-[10px] text-fg-muted">{q.service}</span>
      <span className="mono-num text-right font-mono text-[11px] text-fg">
        {fmt(q.current)} <span className="text-fg-dim">/ {fmt(q.limit)}</span>
      </span>
      <span className={`mono-num text-right font-mono text-[12px] font-semibold text-${tone}`}>{pct}%</span>
      <span className="h-1.5 overflow-hidden rounded bg-surface-2">
        <span className={`block h-full ${fillTone}`} style={{ width: `${pct}%` }} />
      </span>
      <svg className="ml-auto h-4 w-12" viewBox="0 0 80 22">
        <path d={q.trend} fill="none" stroke={q.color === "red" ? "var(--color-red)" : q.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.2" />
      </svg>
      <span className={`font-mono text-[10px] ${q.color === "red" ? "text-red" : q.color === "amber" ? "text-amber" : "text-fg-dim"}`}>{q.eta ?? "—"}</span>
      <button className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">Request +</button>
    </div>
  );
}

/* =========================================================================
   AUTO-SCALE CARD
   ========================================================================= */

function AutoScaleCard() {
  const enabled = [
    { name: "API requests/sec", target: "10k → 20k", note: "auto-grant up to 20k" },
    { name: "Active keys", target: "50k → 100k", note: "manual review beyond" },
    { name: "Concurrent conns", target: "50k → 100k", note: "auto-grant" },
    { name: "Functions", target: "500 → 2k", note: "auto-grant" },
    { name: "Webhooks", target: "500 → 1k", note: "auto-grant" },
    { name: "Edge-config keys", target: "1k → 5k", note: "auto-grant" },
  ];
  const recent = [
    { ts: "yesterday", quota: "API requests/sec", action: "granted", from: "8k", to: "10k", reason: "approaching 80% threshold", color: "green" },
    { ts: "3d ago", quota: "Custom domains", action: "denied (budget)", from: "50", to: "100", reason: "would push monthly cost +$184", color: "amber" },
    { ts: "5d ago", quota: "Audit-log retention", action: "granted-with-CTO-approval", from: "30d", to: "90d", reason: "compliance — SOC 2 Type II", color: "purple" },
    { ts: "12d ago", quota: "Concurrent conns", action: "granted", from: "20k", to: "50k", reason: "fireworks-ai onboarding", color: "green" },
  ];
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Auto-scale quotas</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 quotas auto-increase · linked to <Link to="/app/settings/budgets" className="text-cyan hover:underline">budgets</Link></div>
        </div>
        <button className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-wider hover:bg-surface-2">Configure</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-2">
        {enabled.map((e) => (
          <div key={e.name} className="bg-surface px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-fg">{e.name}</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-green">auto-scale</span>
            </div>
            <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{e.target}</div>
            <div className="mt-1 font-mono text-[10px] text-fg-dim">{e.note}</div>
          </div>
        ))}
      </div>
      <div className="border-t border-line px-5 py-3">
        <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Last 4 auto-increases</div>
        {recent.map((r, i) => (
          <div key={i} className="border-t border-line py-2 first:border-t-0">
            <div className="flex items-center gap-2 text-xs">
              <span className={`font-mono text-[10px] uppercase tracking-wider text-${r.color}`}>{r.action}</span>
              <span className="text-fg">{r.quota}</span>
              <span className="ml-auto font-mono text-[10px] text-fg-dim">{r.ts}</span>
            </div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
              <span className="text-fg-muted">{r.from}</span> → <span className="text-fg">{r.to}</span> · {r.reason}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   PENDING REVIEW
   ========================================================================= */

function PendingReview() {
  return (
    <div className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.03]">
      <div className="border-b border-amber/20 bg-amber/[0.05] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-amber" />
          </span>
          <h3 className="text-[13px] font-medium">Quota review · pending</h3>
          <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-amber">awaiting approval</span>
        </div>
      </div>
      <div className="px-5 py-4">
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[11px]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Quota</div>
            <div className="mt-0.5 text-fg">Active keys</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Service</div>
            <div className="mt-0.5 text-fg">Keys</div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Current → target</div>
            <div className="mt-0.5 mono-num font-mono text-fg">50k → <span className="text-amber">100k</span></div>
          </div>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Submitted by</div>
            <div className="mt-0.5 text-fg">chronark</div>
          </div>
          <div className="col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Reason</div>
            <div className="mt-0.5 text-fg-muted">
              Increase active-keys 50k → 100k for{" "}
              <Link to="/app/customer" className="text-cyan hover:underline">fireworks-ai</Link> customer growth — projected to hit 50k cap in ~6 days at current trajectory.
            </div>
          </div>
          <div className="col-span-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">Cost impact</div>
            <div className="mt-0.5 mono-num font-mono text-fg-muted">+$84/mo · within budget headroom of <span className="text-fg">$117</span></div>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded-md border border-green/40 bg-green/[0.06] px-3 py-2 text-[12px] font-semibold text-green hover:bg-green/[0.12]">Approve</button>
          <button className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] font-medium hover:bg-surface-2">Discuss</button>
          <button className="flex-1 rounded-md border border-red/40 bg-red/[0.06] px-3 py-2 text-[12px] font-semibold text-red hover:bg-red/[0.12]">Deny</button>
        </div>
        <Link to="/app/audit" className="mt-3 inline-block font-mono text-[10px] text-fg-muted hover:text-fg">view full request →</Link>
      </div>
    </div>
  );
}

/* =========================================================================
   CHANGE HISTORY
   ========================================================================= */

function ChangeHistory() {
  const rows = [
    { ts: "yesterday", who: "auto-scale", quota: "API requests/sec", from: "8k", to: "10k", reason: "auto-grant · 80% threshold" },
    { ts: "3d ago", who: "system", quota: "Custom domains", from: "50", to: "50", reason: "denied · budget cap" },
    { ts: "5d ago", who: "chronark", quota: "Audit-log retention", from: "30d", to: "90d", reason: "SOC 2 Type II compliance" },
    { ts: "12d ago", who: "auto-scale", quota: "Concurrent conns", from: "20k", to: "50k", reason: "fireworks-ai onboarding" },
    { ts: "18d ago", who: "perkinsjr", quota: "Workflows", from: "15", to: "30", reason: "billing pipeline expansion" },
    { ts: "26d ago", who: "chronark", quota: "Functions", from: "200", to: "500", reason: "edge-fn rollout" },
    { ts: "44d ago", who: "system", quota: "Webhooks", from: "200", to: "500", reason: "auto-grant · usage growth" },
    { ts: "62d ago", who: "ogzhanolguncu", quota: "Edge-config keys", from: "500", to: "1000", reason: "feature-flag platform launch" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Quota change history</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">8 most-recent changes · all changes audit-logged</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[11px] text-fg-muted hover:text-fg">audit log →</Link>
      </div>
      <div className="grid grid-cols-[80px_120px_1fr_140px_2fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>when</span><span>who</span><span>quota</span><span>from → to</span><span>reason</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="grid grid-cols-[80px_120px_1fr_140px_2fr] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
          <span className="font-mono text-[10px] text-fg-dim">{r.ts}</span>
          <span className="font-mono text-[11px] text-fg-muted">{r.who}</span>
          <span className="truncate text-fg">{r.quota}</span>
          <span className="mono-num font-mono text-[11px]">
            <span className="text-fg-dim">{r.from}</span> → <span className="text-fg">{r.to}</span>
          </span>
          <span className="truncate text-fg-muted">{r.reason}</span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   PER-CUSTOMER QUOTA
   ========================================================================= */

function PerCustomerQuota() {
  const customers = [
    { name: "fireworks-ai", tier: "enterprise", keys: 47000, keysLimit: 50000, rps: 4200, rpsLimit: 5000, color: "amber", note: "near keys cap" },
    { name: "midday", tier: "enterprise", keys: 12000, keysLimit: 25000, rps: 1800, rpsLimit: 2500, color: "fg-muted" },
    { name: "cal-com", tier: "enterprise", keys: 8400, keysLimit: 25000, rps: 1200, rpsLimit: 2500, color: "fg-muted" },
    { name: "dub", tier: "enterprise", keys: 4800, keysLimit: 10000, rps: 480, rpsLimit: 1000, color: "fg-muted" },
    { name: "papermark", tier: "enterprise", keys: 2400, keysLimit: 10000, rps: 184, rpsLimit: 1000, color: "fg-muted" },
    { name: "raycast", tier: "enterprise", keys: 1800, keysLimit: 10000, rps: 412, rpsLimit: 1000, color: "fg-muted" },
    { name: "trigger-dev", tier: "enterprise", keys: 1200, keysLimit: 5000, rps: 84, rpsLimit: 500, color: "fg-muted" },
    { name: "supabase-internal", tier: "enterprise", keys: 4200, keysLimit: 5000, rps: 412, rpsLimit: 500, color: "amber", note: "near keys cap" },
    { name: "linear-app", tier: "enterprise", keys: 800, keysLimit: 5000, rps: 84, rpsLimit: 500, color: "fg-muted" },
    { name: "framer", tier: "enterprise", keys: 600, keysLimit: 5000, rps: 47, rpsLimit: 500, color: "fg-muted" },
    { name: "resend-dev", tier: "enterprise", keys: 412, keysLimit: 5000, rps: 28, rpsLimit: 500, color: "fg-muted" },
    { name: "internal-eng", tier: "internal", keys: 84, keysLimit: 1000, rps: 12, rpsLimit: 100, color: "fg-muted" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Per-customer quotas</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">12 enterprise tenants · per-tenant limits enforced at the gateway</div>
        </div>
        <Link to="/app/customer" className="font-mono text-[11px] text-fg-muted hover:text-fg">all customers →</Link>
      </div>
      <div className="grid grid-cols-[1fr_80px_120px_60px_120px_120px_60px_120px_60px] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>customer</span>
        <span>tier</span>
        <span className="text-right">keys</span>
        <span className="text-right">%</span>
        <span>fill</span>
        <span className="text-right">rps</span>
        <span className="text-right">%</span>
        <span>fill</span>
        <span className="text-right">action</span>
      </div>
      {customers.map((c) => {
        const keysPct = Math.round((c.keys / c.keysLimit) * 100);
        const rpsPct = Math.round((c.rps / c.rpsLimit) * 100);
        const tone = c.color === "amber" ? "amber" : "fg-muted";
        return (
          <div key={c.name} className={`grid grid-cols-[1fr_80px_120px_60px_120px_120px_60px_120px_60px] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2 ${c.color === "amber" ? "bg-amber/[0.02]" : ""}`}>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className={`size-1.5 rounded-full bg-${tone}`} />
                <span className="truncate font-mono text-[12px] text-fg">{c.name}</span>
              </div>
              {c.note && <div className="ml-3.5 font-mono text-[10px] text-amber">{c.note}</div>}
            </div>
            <span className="font-mono text-[10px] text-fg-muted">{c.tier}</span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">
              {fmtK(c.keys)} <span className="text-fg-dim">/ {fmtK(c.keysLimit)}</span>
            </span>
            <span className={`mono-num text-right text-[11px] ${keysPct > 90 ? "text-amber" : "text-fg-muted"}`}>{keysPct}%</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${keysPct > 90 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${keysPct}%` }} />
            </span>
            <span className="mono-num text-right font-mono text-[11px] text-fg-muted">
              {fmtK(c.rps)} <span className="text-fg-dim">/ {fmtK(c.rpsLimit)}</span>
            </span>
            <span className={`mono-num text-right text-[11px] ${rpsPct > 90 ? "text-amber" : "text-fg-muted"}`}>{rpsPct}%</span>
            <span className="h-1.5 overflow-hidden rounded bg-surface-2">
              <span className={`block h-full ${rpsPct > 90 ? "bg-amber" : "bg-fg-muted"}`} style={{ width: `${rpsPct}%` }} />
            </span>
            <button className="text-right font-mono text-[10px] text-fg-muted hover:text-fg">Adjust</button>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   FORECASTING CARD
   ========================================================================= */

function ForecastingCard() {
  const projections = [
    { quota: "Custom domains", d30: "+8 → 55", d60: "+18 → 65", d90: "+32 → 79", note: "trending fast · request increase recommended" },
    { quota: "Active keys", d30: "+18k → 65k", d60: "+38k → 85k", d90: "+62k → 109k", note: "fireworks-ai growth" },
    { quota: "API requests/sec", d30: "+1.2k → 9.6k", d60: "+2.6k → 11k", d90: "+4.2k → 12.6k", note: "auto-scale will trigger" },
    { quota: "Workflows", d30: "+4 → 28", d60: "+8 → 32", d90: "+12 → 36", note: "billing-pipeline expansion" },
    { quota: "Webhooks", d30: "+12 → 96", d60: "+24 → 108", d90: "+38 → 122", note: "ample headroom" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Forecasting · 30 / 60 / 90 days</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Project quota state based on growth · linked to <Link to="/app/capacity" className="text-cyan hover:underline">capacity planning</Link></div>
        </div>
        <Link to="/app/capacity" className="rounded border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Open capacity →</Link>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-3">
        <ForecastSpark title="Custom domains" current={47} limit={50} d30={55} d60={65} d90={79} color="red" />
        <ForecastSpark title="Active keys" current={47} limit={50} d30={65} d60={85} d90={109} color="amber" />
        <ForecastSpark title="API requests/sec" current={84} limit={100} d30={96} d60={110} d90={126} color="amber" />
      </div>
      <div className="border-t border-line">
        <div className="grid grid-cols-[1.4fr_120px_120px_120px_2fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>quota</span><span>+30 days</span><span>+60 days</span><span>+90 days</span><span>note</span>
        </div>
        {projections.map((p) => (
          <div key={p.quota} className="grid grid-cols-[1.4fr_120px_120px_120px_2fr] items-center gap-3 border-t border-line px-4 py-2 text-xs hover:bg-surface-2">
            <span className="text-fg">{p.quota}</span>
            <span className="mono-num font-mono text-[11px] text-fg-muted">{p.d30}</span>
            <span className="mono-num font-mono text-[11px] text-fg-muted">{p.d60}</span>
            <span className="mono-num font-mono text-[11px] text-fg-muted">{p.d90}</span>
            <span className="truncate text-fg-muted">{p.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ForecastSpark({ title, current, limit, d30, d60, d90, color }: { title: string; current: number; limit: number; d30: number; d60: number; d90: number; color: "red" | "amber" | "green" }) {
  const w = 200, h = 80;
  const max = Math.max(d90, limit) * 1.05;
  const pts = [current, d30, d60, d90];
  const path = pts.map((v, i) => `${(i / 3) * w},${h - (v / max) * h * 0.85 - 6}`).join(" L");
  const limY = h - (limit / max) * h * 0.85 - 6;
  const stroke = color === "red" ? "var(--color-red)" : color === "amber" ? "var(--color-amber)" : "var(--color-green)";
  return (
    <div className="bg-surface px-4 py-3">
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[12px] font-medium text-fg">{title}</span>
        <span className={`mono-num font-mono text-[11px] text-${color}`}>{Math.round((d90 / limit) * 100)}% in 90d</span>
      </div>
      <svg className="h-[80px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <line x1="0" y1={limY} x2={w} y2={limY} stroke="var(--color-line-strong)" strokeDasharray="4 2" />
        <text x={w - 4} y={limY - 2} textAnchor="end" fontSize="7" className="fill-fg-dim font-mono">limit</text>
        <path d={`M${path}`} fill="none" stroke={stroke} strokeWidth="1.6" />
        {pts.map((v, i) => (
          <circle key={i} cx={(i / 3) * w} cy={h - (v / max) * h * 0.85 - 6} r="2" fill={stroke} />
        ))}
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
        <span>now</span><span>+30</span><span>+60</span><span>+90</span>
      </div>
    </div>
  );
}
