import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/quotas-org")({
  component: QuotasOrgPage,
});

function QuotasOrgPage() {
  return (
    <div className="space-y-16">
      <Header />
      <Hero />
      <QuotasList />
      <PendingReview />
      <AutoScaleCard />
      <ChangeHistory />
      <PerCustomerQuota />
      <ForecastingCard />
    </div>
  );
}

/* =========================================================================
   SECTION HELPERS
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
      {children}
    </div>
  );
}

function SectionHead({ eyebrow, title, sub, right }: { eyebrow: string; title: string; sub?: string; right?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold leading-tight tracking-tight text-fg">{title}</h2>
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
    <section className="pt-2">
      <Eyebrow>Platform</Eyebrow>
      <div className="mt-3 flex items-end justify-between gap-8">
        <div className="max-w-3xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
            Org-wide quotas
          </h1>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Twenty-four platform limits enforced across every service. Most have ample headroom — a few do not.
          </p>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <Link to="/v2/settings/quotas" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Per-resource quotas</Link>
          <Link to="/v2/settings/budgets" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Budgets</Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Request increase</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Most urgent</Eyebrow>
      <div className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-[1.6fr_1fr_1fr]">
        {/* Hero focus: the single quota at >95% */}
        <div className="bg-surface p-8">
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-red ring-4 ring-red/15" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-red">At limit</span>
          </div>
          <div className="mt-4 mono-num text-[44px] font-semibold leading-none tracking-tight text-red">
            94<span className="ml-1 align-top text-[20px] font-normal text-fg-dim">%</span>
          </div>
          <div className="mt-4 text-[17px] font-medium text-fg">Custom domains</div>
          <div className="mt-1 text-[14px] text-fg-muted">
            <span className="mono-num font-mono text-fg">47 / 50</span> used · projected to hit cap in <span className="text-red">~8 days</span>
          </div>
          <div className="mt-6 flex gap-2">
            <button className="rounded-md border border-fg bg-fg px-3 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Request increase</button>
            <Link to="/v2/settings/quotas" className="rounded-md border border-line bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">View quota</Link>
          </div>
        </div>

        {/* Supporting: near limit count */}
        <div className="bg-surface p-8">
          <Eyebrow>Near limit</Eyebrow>
          <div className="mt-4 mono-num text-[36px] font-semibold leading-none tracking-tight text-amber">4</div>
          <div className="mt-3 text-[14px] text-fg-muted">quotas above 80% of capacity</div>
          <div className="mt-6 text-[13px] text-fg-dim">
            API requests/sec, active keys, audit retention, workflows
          </div>
        </div>

        {/* Supporting: avg headroom */}
        <div className="bg-surface p-8">
          <Eyebrow>Avg headroom</Eyebrow>
          <div className="mt-4 mono-num text-[36px] font-semibold leading-none tracking-tight text-fg">
            47<span className="ml-1 align-top text-[18px] font-normal text-fg-dim">%</span>
          </div>
          <div className="mt-3 text-[14px] text-fg-muted">
            <span className="text-amber">↓ 12pp</span> vs 30 days ago
          </div>
          <div className="mt-6 text-[13px] text-fg-dim">
            24 quotas tracked across 12 services
          </div>
        </div>
      </div>

      {/* Quiet supporting numbers */}
      <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-[13px] text-fg-muted">
        <span><span className="mono-num font-mono text-fg">3</span> auto-increases · 30d <span className="text-fg-dim">(+$184/mo run-rate)</span></span>
        <span><span className="mono-num font-mono text-amber">1</span> manual review pending <span className="text-fg-dim">(active-keys → 100k)</span></span>
      </div>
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
    <section>
      <SectionHead
        eyebrow="All quotas"
        title="Org-wide limits"
        sub="Twenty-four platform limits, sorted by percentage of cap."
        right={
          <div className="flex gap-2">
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Filter</button>
            <button className="rounded-md border border-line bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Export</button>
          </div>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[2fr_120px_120px_70px_100px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Quota</span>
          <span className="text-right">Usage</span>
          <span>Fill</span>
          <span className="text-right">%</span>
          <span className="text-right">ETA</span>
        </div>
        {QUOTAS.map((q) => <QuotaRow key={q.name} q={q} />)}
      </div>
    </section>
  );
}

function QuotaRow({ q }: { q: Quota }) {
  const fmt = q.fmt ?? fmtN;
  const pct = Math.round((q.current / q.limit) * 100);
  const tone = q.color === "red" ? "text-red" : q.color === "amber" ? "text-amber" : "text-fg";
  const fillTone = q.color === "red" ? "bg-red" : q.color === "amber" ? "bg-amber" : "bg-green/70";
  const dot = q.color === "red" ? "bg-red ring-3 ring-red/15" : q.color === "amber" ? "bg-amber ring-3 ring-amber/15" : "bg-green/60";
  return (
    <div className="grid grid-cols-[2fr_120px_120px_70px_100px] items-center gap-4 border-t border-line px-6 py-4 hover:bg-surface-2">
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          <span className={`size-1.5 rounded-full ${dot}`} />
          <span className="truncate text-[14px] text-fg">{q.name}</span>
        </div>
        <div className="ml-4 mt-1 font-mono text-[11px] text-fg-dim">{q.service}</div>
      </div>
      <span className="mono-num text-right font-mono text-[13px] text-fg-muted">
        {fmt(q.current)} <span className="text-fg-dim">/ {fmt(q.limit)}</span>
      </span>
      <span className="block h-1 overflow-hidden rounded-full bg-surface-2">
        <span className={`block h-full ${fillTone}`} style={{ width: `${pct}%` }} />
      </span>
      <span className={`mono-num text-right font-mono text-[14px] font-semibold ${tone}`}>{pct}%</span>
      <span className={`text-right font-mono text-[11px] ${q.color === "red" ? "text-red" : q.color === "amber" ? "text-amber" : "text-fg-dim"}`}>{q.eta ?? "—"}</span>
    </div>
  );
}

/* =========================================================================
   PENDING REVIEW
   ========================================================================= */

function PendingReview() {
  return (
    <section>
      <SectionHead
        eyebrow="Awaiting approval"
        title="One quota change pending review"
        sub="Submitted by chronark, projected to hit cap in 6 days."
      />
      <div className="overflow-hidden rounded-xl border border-amber/30 bg-amber/[0.03]">
        <div className="border-b border-amber/20 px-8 py-5">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-amber" />
            </span>
            <span className="text-[15px] font-medium text-fg">Active keys · increase to 100k</span>
            <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.12em] text-amber">pending</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-6 px-8 py-6 md:grid-cols-3">
          <div>
            <Eyebrow>Service</Eyebrow>
            <div className="mt-2 text-[14px] text-fg">Keys</div>
          </div>
          <div>
            <Eyebrow>Current → target</Eyebrow>
            <div className="mt-2 mono-num font-mono text-[14px] text-fg">50k → <span className="text-amber">100k</span></div>
          </div>
          <div>
            <Eyebrow>Cost impact</Eyebrow>
            <div className="mt-2 mono-num font-mono text-[14px] text-fg">+$84/mo</div>
            <div className="mt-1 text-[12px] text-fg-muted">within $117 budget headroom</div>
          </div>
          <div className="md:col-span-3">
            <Eyebrow>Reason</Eyebrow>
            <p className="mt-2 max-w-3xl text-[14px] leading-relaxed text-fg-muted">
              Increase active-keys 50k → 100k for{" "}
              <Link to="/v2/customer" className="text-cyan hover:underline">fireworks-ai</Link>{" "}
              customer growth — projected to hit 50k cap in ~6 days at current trajectory.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-amber/20 bg-amber/[0.04] px-8 py-4">
          <button className="rounded-md border border-green/40 bg-green/[0.06] px-4 py-2 text-[13px] font-semibold text-green hover:bg-green/[0.12]">Approve</button>
          <button className="rounded-md border border-line bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">Discuss</button>
          <button className="rounded-md border border-red/40 bg-red/[0.06] px-4 py-2 text-[13px] font-semibold text-red hover:bg-red/[0.12]">Deny</button>
          <Link to="/v2/audit" className="ml-auto font-mono text-[11px] text-fg-muted hover:text-fg">view full request →</Link>
        </div>
      </div>
    </section>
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
    { ts: "5d ago", quota: "Audit-log retention", action: "granted with CTO approval", from: "30d", to: "90d", reason: "compliance — SOC 2 Type II", color: "purple" },
    { ts: "12d ago", quota: "Concurrent conns", action: "granted", from: "20k", to: "50k", reason: "fireworks-ai onboarding", color: "green" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Auto-scale"
        title="Six quotas auto-increase"
        sub={undefined}
        right={
          <Link to="/v2/settings/budgets" className="text-[13px] text-cyan hover:underline">Linked to budgets →</Link>
        }
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
        {enabled.map((e) => (
          <div key={e.name} className="bg-surface px-6 py-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-medium text-fg">{e.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-green">auto</span>
            </div>
            <div className="mt-2 mono-num font-mono text-[13px] text-fg-muted">{e.target}</div>
            <div className="mt-1 text-[12px] text-fg-dim">{e.note}</div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <Eyebrow>Last 4 auto-increases</Eyebrow>
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          {recent.map((r, i) => (
            <div key={i} className={`flex items-start gap-6 px-6 py-4 ${i > 0 ? "border-t border-line" : ""}`}>
              <span className={`mt-0.5 w-44 shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-${r.color}`}>{r.action}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[14px] text-fg">{r.quota}</div>
                <div className="mt-1 text-[13px] text-fg-muted">
                  <span className="mono-num font-mono text-fg-dim">{r.from}</span>
                  <span className="mono-num font-mono"> → </span>
                  <span className="mono-num font-mono text-fg">{r.to}</span>
                  <span className="text-fg-dim"> · {r.reason}</span>
                </div>
              </div>
              <span className="font-mono text-[11px] text-fg-dim">{r.ts}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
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
    <section>
      <SectionHead
        eyebrow="History"
        title="Recent quota changes"
        sub="Eight most-recent changes. All audit-logged."
        right={<Link to="/v2/audit" className="text-[13px] text-cyan hover:underline">Audit log →</Link>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_1fr_180px_2fr] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>When</span>
          <span>Quota · who</span>
          <span>From → to</span>
          <span>Reason</span>
        </div>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[110px_1fr_180px_2fr] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2">
            <span className="font-mono text-[12px] text-fg-dim">{r.ts}</span>
            <div className="min-w-0">
              <div className="truncate text-[14px] text-fg">{r.quota}</div>
              <div className="mt-0.5 font-mono text-[11px] text-fg-muted">{r.who}</div>
            </div>
            <span className="mono-num font-mono text-[13px]">
              <span className="text-fg-dim">{r.from}</span>
              <span> → </span>
              <span className="text-fg">{r.to}</span>
            </span>
            <span className="truncate text-[13px] text-fg-muted">{r.reason}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PER-CUSTOMER QUOTA
   ========================================================================= */

function PerCustomerQuota() {
  const customers = [
    { name: "fireworks-ai", tier: "enterprise", keys: 47000, keysLimit: 50000, rps: 4200, rpsLimit: 5000, color: "amber", note: "near keys cap" },
    { name: "midday", tier: "enterprise", keys: 12000, keysLimit: 25000, rps: 1800, rpsLimit: 2500, color: "neutral" },
    { name: "cal-com", tier: "enterprise", keys: 8400, keysLimit: 25000, rps: 1200, rpsLimit: 2500, color: "neutral" },
    { name: "dub", tier: "enterprise", keys: 4800, keysLimit: 10000, rps: 480, rpsLimit: 1000, color: "neutral" },
    { name: "papermark", tier: "enterprise", keys: 2400, keysLimit: 10000, rps: 184, rpsLimit: 1000, color: "neutral" },
    { name: "raycast", tier: "enterprise", keys: 1800, keysLimit: 10000, rps: 412, rpsLimit: 1000, color: "neutral" },
    { name: "trigger-dev", tier: "enterprise", keys: 1200, keysLimit: 5000, rps: 84, rpsLimit: 500, color: "neutral" },
    { name: "supabase-internal", tier: "enterprise", keys: 4200, keysLimit: 5000, rps: 412, rpsLimit: 500, color: "amber", note: "near keys cap" },
    { name: "linear-app", tier: "enterprise", keys: 800, keysLimit: 5000, rps: 84, rpsLimit: 500, color: "neutral" },
    { name: "framer", tier: "enterprise", keys: 600, keysLimit: 5000, rps: 47, rpsLimit: 500, color: "neutral" },
    { name: "resend-dev", tier: "enterprise", keys: 412, keysLimit: 5000, rps: 28, rpsLimit: 500, color: "neutral" },
    { name: "internal-eng", tier: "internal", keys: 84, keysLimit: 1000, rps: 12, rpsLimit: 100, color: "neutral" },
  ];
  return (
    <section>
      <SectionHead
        eyebrow="Per-tenant"
        title="Customer quotas"
        sub="Twelve tenants. Per-tenant limits enforced at the gateway."
        right={<Link to="/v2/customer" className="text-[13px] text-cyan hover:underline">All customers →</Link>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.4fr_140px_140px_140px] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
          <span>Customer</span>
          <span className="text-right">Keys</span>
          <span className="text-right">RPS</span>
          <span className="text-right">Action</span>
        </div>
        {customers.map((c) => {
          const keysPct = Math.round((c.keys / c.keysLimit) * 100);
          const rpsPct = Math.round((c.rps / c.rpsLimit) * 100);
          const isWarn = c.color === "amber";
          const dot = isWarn ? "bg-amber ring-3 ring-amber/15" : "bg-fg-dim/60";
          return (
            <div key={c.name} className="grid grid-cols-[1.4fr_140px_140px_140px] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className={`size-1.5 rounded-full ${dot}`} />
                  <span className="truncate font-mono text-[13px] text-fg">{c.name}</span>
                </div>
                <div className="ml-4 mt-1 font-mono text-[11px] text-fg-dim">
                  {c.tier}
                  {c.note && <span className="ml-2 text-amber">· {c.note}</span>}
                </div>
              </div>
              <div className="text-right">
                <div className={`mono-num font-mono text-[13px] font-medium ${keysPct > 90 ? "text-amber" : "text-fg"}`}>{keysPct}%</div>
                <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">{fmtK(c.keys)} / {fmtK(c.keysLimit)}</div>
              </div>
              <div className="text-right">
                <div className={`mono-num font-mono text-[13px] font-medium ${rpsPct > 90 ? "text-amber" : "text-fg"}`}>{rpsPct}%</div>
                <div className="mono-num mt-0.5 font-mono text-[11px] text-fg-dim">{fmtK(c.rps)} / {fmtK(c.rpsLimit)}</div>
              </div>
              <button className="text-right font-mono text-[12px] text-fg-muted hover:text-fg">Adjust →</button>
            </div>
          );
        })}
      </div>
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
    <section className="pb-12">
      <SectionHead
        eyebrow="Forecast"
        title="Where quotas will be in 90 days"
        sub="Projection based on growth trends."
        right={<Link to="/v2/capacity" className="text-[13px] text-cyan hover:underline">Capacity planning →</Link>}
      />

      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-3">
        <ForecastSpark title="Custom domains" current={47} limit={50} d30={55} d60={65} d90={79} color="red" />
        <ForecastSpark title="Active keys" current={47} limit={50} d30={65} d60={85} d90={109} color="amber" />
        <ForecastSpark title="API requests/sec" current={84} limit={100} d30={96} d60={110} d90={126} color="amber" />
      </div>

      <div className="mt-10">
        <Eyebrow>All projections</Eyebrow>
        <div className="mt-4 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="grid grid-cols-[1.6fr_1fr_1fr_1fr_2fr] gap-6 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-dim">
            <span>Quota</span>
            <span>+30 days</span>
            <span>+60 days</span>
            <span>+90 days</span>
            <span>Note</span>
          </div>
          {projections.map((p) => (
            <div key={p.quota} className="grid grid-cols-[1.6fr_1fr_1fr_1fr_2fr] items-center gap-6 border-t border-line px-6 py-4 hover:bg-surface-2">
              <span className="text-[14px] text-fg">{p.quota}</span>
              <span className="mono-num font-mono text-[13px] text-fg-muted">{p.d30}</span>
              <span className="mono-num font-mono text-[13px] text-fg-muted">{p.d60}</span>
              <span className="mono-num font-mono text-[13px] text-fg">{p.d90}</span>
              <span className="truncate text-[13px] text-fg-muted">{p.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ForecastSpark({ title, current, limit, d30, d60, d90, color }: { title: string; current: number; limit: number; d30: number; d60: number; d90: number; color: "red" | "amber" | "green" }) {
  const w = 240, h = 100;
  const max = Math.max(d90, limit) * 1.05;
  const pts = [current, d30, d60, d90];
  const path = pts.map((v, i) => `${(i / 3) * w},${h - (v / max) * h * 0.8 - 10}`).join(" L");
  const limY = h - (limit / max) * h * 0.8 - 10;
  const stroke = color === "red" ? "var(--color-red)" : color === "amber" ? "var(--color-amber)" : "var(--color-green)";
  const toneText = color === "red" ? "text-red" : color === "amber" ? "text-amber" : "text-green";
  return (
    <div className="bg-surface px-6 py-6">
      <Eyebrow>{title}</Eyebrow>
      <div className={`mt-3 mono-num font-mono text-[28px] font-semibold leading-none tracking-tight ${toneText}`}>
        {Math.round((d90 / limit) * 100)}<span className="ml-1 align-top text-[14px] font-normal text-fg-dim">% in 90d</span>
      </div>
      <svg className="mt-5 h-[100px] w-full" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <line x1="0" y1={limY} x2={w} y2={limY} stroke="var(--color-line-strong)" strokeDasharray="4 2" />
        <text x={w - 4} y={limY - 3} textAnchor="end" fontSize="8" className="fill-fg-dim font-mono">limit</text>
        <path d={`M${path}`} fill="none" stroke={stroke} strokeWidth="1.6" />
        {pts.map((v, i) => (
          <circle key={i} cx={(i / 3) * w} cy={h - (v / max) * h * 0.8 - 10} r="2.5" fill={stroke} />
        ))}
      </svg>
      <div className="mt-2 flex justify-between font-mono text-[11px] text-fg-dim">
        <span>now</span><span>+30</span><span>+60</span><span>+90</span>
      </div>
    </div>
  );
}
