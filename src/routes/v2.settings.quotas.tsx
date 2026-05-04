import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings/quotas")({
  component: QuotasPage,
});

function QuotasPage() {
  return (
    <div className="flex min-w-0 flex-col gap-12 pb-16">
      <Header />
      <Highlights />
      <Pending />
      <Browse />
      <Denials />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6 pt-2">
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            Settings · Quotas
          </div>
          <h2 className="mt-3 text-[28px] font-semibold leading-[1.05] tracking-tight">
            Service quotas
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            Limits applied to your workspace, broken down by service. Most can be raised on
            request — typical turnaround is under 48 hours.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2 pt-1">
          <a
            href="#"
            className="rounded-md px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg"
          >
            Docs
          </a>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Request increase
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HIGHLIGHTS — lead with the headline
   ========================================================================= */

function Highlights() {
  return (
    <section className="flex flex-col gap-6">
      <Eyebrow>This period</Eyebrow>

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline gap-3">
          <span className="mono-num text-[26px] font-semibold tracking-tight text-red">1</span>
          <span className="text-[18px] font-medium text-fg">quota over its limit</span>
        </div>
        <p className="text-[14px] leading-relaxed text-fg-muted">
          <span className="font-medium text-fg">Verifications per month</span> hit{" "}
          <span className="mono-num">1,340,000</span> against a{" "}
          <span className="mono-num">1,000,000</span> soft cap. A grace period runs until the end
          of the billing period.{" "}
          <a href="#" className="text-fg underline decoration-fg-dim underline-offset-[3px] hover:decoration-fg">
            Review request
          </a>
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-10 gap-y-6 border-t border-line pt-6 lg:grid-cols-4">
        <Metric label="Total quotas" value="47" hint="across 9 services" />
        <Metric label="Approaching" value="3" hint="over 80% used" tone="amber" />
        <Metric label="Exceeded" value="1" hint="soft cap hit" tone="red" />
        <Metric label="Pending requests" value="2" hint="1 review · 1 approved" />
      </div>
    </section>
  );
}

function Metric({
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
  const toneCls = tone === "amber" ? "text-amber" : tone === "red" ? "text-red" : "text-fg";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">{label}</div>
      <div className={`mono-num text-[26px] font-semibold tracking-tight ${toneCls}`}>{value}</div>
      <div className="text-[12px] text-fg-muted">{hint}</div>
    </div>
  );
}

/* =========================================================================
   PENDING REQUESTS
   ========================================================================= */

const PENDING: {
  id: string;
  quota: string;
  service: string;
  current: string;
  target: string;
  status: "under_review" | "approved" | "denied";
  submitted: string;
  by: string;
  reason: string;
}[] = [
  {
    id: "qreq_4xKf2pNm9bQrSw",
    quota: "Verifications per month",
    service: "Keys",
    current: "1.0M default",
    target: "5.0M",
    status: "under_review",
    submitted: "2 days ago",
    by: "chronark",
    reason: "Q2 onboarding for Fireworks-AI is projected to push us past the soft cap by ~30%.",
  },
  {
    id: "qreq_8nR2TqWfPa9dKp3",
    quota: "Egress GB per month",
    service: "Gateway",
    current: "50 GB default",
    target: "500 GB",
    status: "approved",
    submitted: "5 days ago",
    by: "perkinsjr",
    reason: "Sustained traffic from cal.com tenant — approved with 24h notice if hard cap is needed.",
  },
];

function Pending() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Open requests"
        title="Pending increase requests"
        sub="Visible to your account team. Most decisions in under 48 hours."
        rightHint={`${PENDING.length} open`}
      />

      <div className="flex flex-col">
        {PENDING.map((r, i) => (
          <div
            key={r.id}
            className={`grid grid-cols-[1fr_auto] gap-x-8 gap-y-3 py-5 sm:grid-cols-[1fr_180px_140px] ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                <span className="text-[15px] font-medium text-fg">{r.quota}</span>
                <span className="font-mono text-[11px] text-fg-dim">{r.service}</span>
              </div>
              <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-fg-muted">
                {r.reason}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-fg-dim">
                <span>{r.id}</span>
                <span>·</span>
                <span>by {r.by}</span>
                <span>·</span>
                <span>{r.submitted}</span>
              </div>
            </div>
            <div className="flex flex-col gap-1 sm:items-end">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
                Target
              </div>
              <div className="mono-num text-[15px] font-medium text-fg">{r.target}</div>
              <div className="mono-num text-[12px] text-fg-muted">from {r.current}</div>
            </div>
            <div className="flex sm:justify-end">
              <Pill
                tone={r.status === "approved" ? "green" : r.status === "denied" ? "red" : "amber"}
                label={r.status === "under_review" ? "under review" : r.status}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BROWSE — filter + table + expand + paginate
   ========================================================================= */

const SERVICES = [
  "All",
  "APIs",
  "Keys",
  "Identities",
  "Gateway",
  "Deploys",
  "Databases",
  "KV",
  "Webhooks",
  "Drains",
] as const;

function Browse() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="All quotas"
        title="Browse"
        sub="Filter by service or search by name and code. Increasable quotas show a request button when expanded."
      />
      <FilterBar />
      <QuotasTable />
    </section>
  );
}

function FilterBar() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]">
        {SERVICES.map((s, i) => (
          <a
            key={s}
            href="#"
            className={`relative pb-1.5 ${
              i === 0
                ? "font-medium text-fg after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-fg"
                : "text-fg-muted hover:text-fg"
            }`}
          >
            {s}
          </a>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <div className="flex max-w-[420px] flex-1 items-center gap-2 border-b border-line py-2 text-[13px] text-fg-muted focus-within:border-fg-muted">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-fg-dim"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span>Search quota name or code…</span>
          <kbd className="ml-auto font-mono text-[11px] text-fg-dim">/</kbd>
        </div>
        <label className="inline-flex items-center gap-2 text-[13px] text-fg-muted hover:text-fg">
          <input type="checkbox" className="size-3.5 rounded border-line-strong" />
          Only approaching
        </label>
        <label className="inline-flex items-center gap-2 text-[13px] text-fg-muted hover:text-fg">
          <input type="checkbox" className="size-3.5 rounded border-line-strong" />
          Increasable only
        </label>
      </div>
    </div>
  );
}

/* =========================================================================
   QUOTAS TABLE
   ========================================================================= */

type QuotaStatus = "default" | "override" | "pending" | "approved";

type Quota = {
  service: string;
  name: string;
  code: string;
  defaultLimit: string;
  appliedLimit?: string;
  used: string;
  pct: number;
  spark: string;
  status: QuotaStatus;
  hint?: string;
};

const QUOTAS: Quota[] = [
  { service: "Keys", name: "Keys per API", code: "keys.per_api", defaultLimit: "10,000", appliedLimit: "100,000", used: "2,847", pct: 2.8, spark: "M0,18 L20,17 L40,16 L60,15 L80,14", status: "override", hint: "Pro tier override applied Jan 18" },
  { service: "Keys", name: "Verifications per month", code: "keys.verify.month", defaultLimit: "1,000,000", used: "1,340,000", pct: 134, spark: "M0,18 L20,12 L40,8 L60,4 L80,2", status: "pending", hint: "Soft cap exceeded · grace until period end" },
  { service: "Keys", name: "Verifications per second (peak)", code: "keys.verify.qps", defaultLimit: "5,000", appliedLimit: "20,000", used: "12,400", pct: 62, spark: "M0,16 L20,15 L40,12 L60,10 L80,9", status: "override" },
  { service: "Keys", name: "Key prefixes per API", code: "keys.prefix.per_api", defaultLimit: "5", used: "2", pct: 40, spark: "M0,15 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Keys", name: "Bulk-create batch size", code: "keys.bulk.batch", defaultLimit: "1,000", used: "—", pct: 0, spark: "M0,18 L20,18 L40,18 L60,18 L80,18", status: "default" },

  { service: "Identities", name: "Identities per workspace", code: "identities.workspace", defaultLimit: "10,000", used: "8,247", pct: 82, spark: "M0,18 L20,15 L40,12 L60,8 L80,5", status: "default", hint: "Approaching default — consider increase" },
  { service: "Identities", name: "Aliases per identity", code: "identities.aliases", defaultLimit: "32", used: "12 avg", pct: 38, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Identities", name: "Metadata size per identity", code: "identities.meta_kb", defaultLimit: "16 KB", used: "8 KB avg", pct: 50, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },

  { service: "APIs", name: "APIs per workspace", code: "api.per_workspace", defaultLimit: "5", appliedLimit: "50", used: "4", pct: 8, spark: "M0,15 L20,15 L40,14 L60,14 L80,14", status: "override" },
  { service: "APIs", name: "Permissions per API", code: "api.perms", defaultLimit: "100", used: "24", pct: 24, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },
  { service: "APIs", name: "Roles per API", code: "api.roles", defaultLimit: "50", used: "11", pct: 22, spark: "M0,16 L20,15 L40,15 L60,15 L80,15", status: "default" },

  { service: "Webhooks", name: "Webhook endpoints", code: "webhooks.endpoints", defaultLimit: "20", appliedLimit: "50", used: "7", pct: 14, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Webhooks", name: "Events / sec per endpoint", code: "webhooks.eps", defaultLimit: "200", used: "84 avg", pct: 42, spark: "M0,16 L20,15 L40,12 L60,10 L80,9", status: "default" },
  { service: "Webhooks", name: "Retry attempts", code: "webhooks.retries", defaultLimit: "12", used: "12 max", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Webhooks", name: "Payload size", code: "webhooks.payload_kb", defaultLimit: "1 MB", used: "256 KB avg", pct: 25, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },

  { service: "KV", name: "KV namespaces", code: "kv.namespaces", defaultLimit: "10", appliedLimit: "50", used: "4", pct: 8, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "override" },
  { service: "KV", name: "KV ops per second (peak)", code: "kv.ops_qps", defaultLimit: "50", appliedLimit: "5,000", used: "84,000 peak", pct: 168, spark: "M0,18 L20,14 L40,8 L60,4 L80,2", status: "approved", hint: "Hard cap raised · approved Apr 18" },
  { service: "KV", name: "KV value size", code: "kv.value_kb", defaultLimit: "256 KB", used: "12 KB avg", pct: 5, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "KV", name: "KV TTL (seconds)", code: "kv.ttl", defaultLimit: "31,536,000", used: "—", pct: 0, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },

  { service: "Databases", name: "Database connections", code: "db.connections", defaultLimit: "100", appliedLimit: "200", used: "84 avg", pct: 42, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "override" },
  { service: "Databases", name: "Storage per database (GB)", code: "db.storage_gb", defaultLimit: "50", used: "18", pct: 36, spark: "M0,16 L20,16 L40,15 L60,15 L80,14", status: "default" },
  { service: "Databases", name: "Read replicas", code: "db.replicas", defaultLimit: "2", appliedLimit: "5", used: "3", pct: 60, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Databases", name: "Backup retention (days)", code: "db.backup_days", defaultLimit: "7", appliedLimit: "30", used: "30", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "override" },

  { service: "Workspace", name: "Audit retention (days)", code: "audit.retention_d", defaultLimit: "30", appliedLimit: "365", used: "365", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "override" },
  { service: "Workspace", name: "SSO seats", code: "workspace.sso_seats", defaultLimit: "50", used: "5", pct: 10, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Workspace", name: "Members", code: "workspace.members", defaultLimit: "25", used: "5", pct: 20, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Workspace", name: "Roles per workspace", code: "workspace.roles", defaultLimit: "20", used: "6", pct: 30, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },
  { service: "Workspace", name: "API tokens", code: "workspace.tokens", defaultLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },

  { service: "Gateway", name: "Egress GB per month", code: "gateway.egress_gb", defaultLimit: "50", used: "67", pct: 134, spark: "M0,18 L20,14 L40,9 L60,5 L80,3", status: "approved", hint: "Pending hard-cap raise to 500 GB" },
  { service: "Gateway", name: "Custom domains", code: "gateway.domains", defaultLimit: "5", appliedLimit: "25", used: "5", pct: 100, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "override", hint: "All 5 default slots used — override available" },
  { service: "Gateway", name: "Firewall rules", code: "gateway.fw_rules", defaultLimit: "100", used: "42", pct: 42, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Gateway", name: "TLS certificates", code: "gateway.tls", defaultLimit: "10", used: "5", pct: 50, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Gateway", name: "Concurrent log drains", code: "gateway.drains", defaultLimit: "5", appliedLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },

  { service: "Deploys", name: "Build minutes per month", code: "deploys.build_min", defaultLimit: "1,000", used: "412", pct: 41, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "default" },
  { service: "Deploys", name: "Function memory (MB)", code: "deploys.fn_mem", defaultLimit: "512", appliedLimit: "2,048", used: "1,024 max", pct: 50, spark: "M0,16 L20,15 L40,14 L60,13 L80,12", status: "override" },
  { service: "Deploys", name: "Cron jobs per workspace", code: "deploys.crons", defaultLimit: "20", used: "8", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Deploys", name: "Concurrent deploys", code: "deploys.concurrency", defaultLimit: "3", used: "1 avg", pct: 33, spark: "M0,16 L20,16 L40,15 L60,14 L80,13", status: "default" },
  { service: "Deploys", name: "Rollback history", code: "deploys.rollback_n", defaultLimit: "20", used: "11", pct: 55, spark: "M0,16 L20,15 L40,15 L60,14 L80,13", status: "default" },

  { service: "Drains", name: "Drain endpoints", code: "drains.endpoints", defaultLimit: "5", appliedLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Drains", name: "Drain throughput (events/s)", code: "drains.eps", defaultLimit: "5,000", used: "1,840 peak", pct: 37, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "default" },
];

function QuotasTable() {
  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-[1.7fr_140px_180px_120px] gap-6 border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        <span>Quota</span>
        <span className="text-right">Limit</span>
        <span>Usage</span>
        <span className="text-right">Status</span>
      </div>
      {QUOTAS.map((q, i) => (
        <QuotaRow key={q.code} q={q} expanded={i === 1} />
      ))}
      <div className="mt-2 flex items-center justify-between border-t border-line pt-5 text-[13px] text-fg-muted">
        <span>
          Showing <span className="text-fg">{QUOTAS.length}</span> of 47 quotas
        </span>
        <div className="flex items-center gap-4 font-mono text-[12px]">
          <a href="#" className="text-fg-dim hover:text-fg">
            ← Prev
          </a>
          <span className="mono-num text-fg">2 / 4</span>
          <a href="#" className="text-fg hover:text-fg-muted">
            Next →
          </a>
        </div>
      </div>
    </div>
  );
}

function QuotaRow({ q, expanded }: { q: Quota; expanded: boolean }) {
  const tone = q.pct >= 100 ? "red" : q.pct >= 80 ? "amber" : "fg";
  const usedColor = tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg";
  const barColor = tone === "red" ? "bg-red" : tone === "amber" ? "bg-amber" : "bg-fg-muted";
  const barWidth = `${Math.min(q.pct, 100)}%`;
  const overflowWidth = q.pct > 100 ? `${Math.min(q.pct - 100, 100)}%` : "0%";

  return (
    <>
      <div className="grid grid-cols-[1.7fr_140px_180px_120px] items-center gap-6 border-b border-line py-4 text-[13px]">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="truncate font-medium text-fg">{q.name}</span>
            <span className="font-mono text-[11px] text-fg-dim">{q.service}</span>
          </div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{q.code}</div>
        </div>

        <div className="flex flex-col items-end">
          <span className="mono-num text-[13px] text-fg">
            {q.appliedLimit ?? q.defaultLimit}
          </span>
          {q.appliedLimit && (
            <span className="mono-num text-[11px] text-fg-dim">
              default {q.defaultLimit}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className={`mono-num text-[13px] ${usedColor}`}>{q.used}</span>
            <span
              className={`mono-num text-[11px] ${
                tone === "red" ? "text-red" : tone === "amber" ? "text-amber" : "text-fg-muted"
              }`}
            >
              {q.pct}%
            </span>
          </div>
          <div className="relative h-[3px] overflow-hidden rounded-full bg-line">
            <span className={`absolute inset-y-0 left-0 ${barColor}`} style={{ width: barWidth }} />
            {q.pct > 100 && (
              <span
                className="absolute inset-y-0 left-0 bg-red opacity-50"
                style={{ width: overflowWidth }}
              />
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <StatusPill status={q.status} />
        </div>
      </div>
      {expanded && <QuotaExpand q={q} />}
    </>
  );
}

function StatusPill({ status }: { status: QuotaStatus }) {
  const map: Record<QuotaStatus, { label: string; tone: PillTone }> = {
    default: { label: "default", tone: "neutral" },
    override: { label: "override", tone: "cyan" },
    pending: { label: "pending", tone: "amber" },
    approved: { label: "approved", tone: "green" },
  };
  const it = map[status];
  return <Pill tone={it.tone} label={it.label} />;
}

const HISTORY: { ts: string; from: string; to: string; by: string; reason: string }[] = [
  { ts: "Apr 18, 2026", from: "5.0M", to: "5.0M", by: "support@unkey", reason: "Approved hard-cap unchanged · soft warning lifted" },
  { ts: "Apr 02, 2026", from: "1.0M", to: "5.0M", by: "support@unkey", reason: "Quota raise approved · Pro tier override" },
  { ts: "Mar 14, 2026", from: "default", to: "1.0M", by: "system", reason: "Default applied on plan upgrade Free → Pro" },
  { ts: "Jan 22, 2026", from: "—", to: "default", by: "system", reason: "Initial provisioning · Free plan default" },
  { ts: "Jan 18, 2026", from: "—", to: "—", by: "system", reason: "Workspace created" },
];

function QuotaExpand({ q }: { q: Quota }) {
  return (
    <div className="grid grid-cols-1 gap-12 border-b border-line bg-surface-2/40 px-6 py-8 lg:grid-cols-2">
      <div>
        <Eyebrow>Limit history</Eyebrow>
        <ol className="mt-5 flex flex-col">
          {HISTORY.map((h, i) => (
            <li
              key={h.ts}
              className={`flex flex-col gap-1 py-3 sm:grid sm:grid-cols-[110px_1fr] sm:gap-x-6 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <span className="mono-num font-mono text-[11px] text-fg-muted">{h.ts}</span>
              <div className="min-w-0">
                <div className="font-mono text-[12px]">
                  <span className="text-fg-dim">{h.from}</span>
                  <span className="px-1.5 text-fg-dim">→</span>
                  <span className="text-fg">{h.to}</span>
                </div>
                <div className="mt-1 text-[12px] leading-relaxed text-fg-muted">{h.reason}</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">by {h.by}</div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8">
          <Eyebrow>Related quotas</Eyebrow>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {["keys.verify.qps", "keys.per_api", "gateway.egress_gb", "audit.retention_d"].map((c) => (
              <a
                key={c}
                href="#"
                className="font-mono text-[12px] text-fg-muted underline decoration-fg-dim/40 underline-offset-[3px] hover:text-fg hover:decoration-fg"
              >
                {c}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div>
        <Eyebrow>Request increase</Eyebrow>
        <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5">
          <Field label="Target value">
            <input
              defaultValue="5,000,000"
              className="w-full border-b border-line bg-transparent pb-2 font-mono text-[14px] text-fg outline-none focus:border-fg"
            />
          </Field>
          <Field label="Urgency">
            <select className="w-full border-b border-line bg-transparent pb-2 text-[14px] text-fg outline-none focus:border-fg">
              <option>Within 7 days (standard)</option>
              <option>Within 48h</option>
              <option>Same day · escalate</option>
            </select>
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Reason">
            <textarea
              defaultValue={`Verifications hit ${q.used} this period — projected ${q.appliedLimit ?? q.defaultLimit} by EOM with current customer growth. Need headroom before Q3 onboarding.`}
              className="min-h-[64px] w-full resize-y border-b border-line bg-transparent pb-2 text-[13px] leading-relaxed text-fg outline-none focus:border-fg"
            />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="Business justification">
            <textarea
              defaultValue="Active customer onboarding — Fireworks-AI projected to bring 1.8M additional verifications in May. Failing soft cap would impact production traffic."
              className="min-h-[48px] w-full resize-y border-b border-line bg-transparent pb-2 text-[13px] leading-relaxed text-fg outline-none focus:border-fg"
            />
          </Field>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="text-[12px] text-fg-muted">
            Most decisions in &lt; 48h · paid plans get priority routing.
          </div>
          <div className="flex gap-2">
            <button className="rounded-md px-3 py-2 text-[13px] font-medium text-fg-muted hover:text-fg">
              Cancel
            </button>
            <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
              Submit request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
        {label}
      </span>
      {children}
    </label>
  );
}

/* =========================================================================
   DENIAL REASONS REFERENCE
   ========================================================================= */

const DENIAL_REASONS: { code: string; title: string; body: string }[] = [
  {
    code: "QUOTA_NOT_INCREASABLE",
    title: "Hard ceiling",
    body: "Some quotas are platform-wide guardrails (e.g. webhook payload size, KV value size). They cannot be raised individually — open a feature request.",
  },
  {
    code: "PLAN_LIMIT",
    title: "Plan does not include this scale",
    body: "The target value exceeds what the Pro plan supports. Upgrade to Enterprise or contact sales for a custom contract.",
  },
  {
    code: "INSUFFICIENT_USAGE_HISTORY",
    title: "Not enough usage signal yet",
    body: "Less than 14 days of meaningful usage on this quota — re-submit once we can validate sustained demand.",
  },
  {
    code: "ABUSE_HEURISTIC",
    title: "Flagged by anti-abuse",
    body: "Automated heuristics paused this quota. A human will review and reach out within 24h — no action needed.",
  },
];

function Denials() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHead
        eyebrow="Reference"
        title="Why a request might be denied"
        sub="If we deny a request, the response will include the exact code below."
      />

      <div className="grid grid-cols-1 gap-x-10 gap-y-7 sm:grid-cols-2">
        {DENIAL_REASONS.map((d) => (
          <div key={d.code} className="flex flex-col gap-2">
            <code className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-dim">
              {d.code}
            </code>
            <div className="text-[15px] font-medium text-fg">{d.title}</div>
            <p className="text-[13px] leading-relaxed text-fg-muted">{d.body}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-[13px] text-fg-muted">
        <span>Need help shaping a request?</span>
        <Link
          to="/v2/audit"
          className="text-fg underline decoration-fg-dim underline-offset-[3px] hover:decoration-fg"
        >
          Email support
        </Link>
        <a
          href="#"
          className="text-fg underline decoration-fg-dim underline-offset-[3px] hover:decoration-fg"
        >
          Quotas API reference
        </a>
      </div>
    </section>
  );
}

/* =========================================================================
   PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
      {children}
    </div>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  rightHint,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  rightHint?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-2 text-[18px] font-semibold tracking-tight">{title}</h3>
        {sub && <p className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">{sub}</p>}
      </div>
      {rightHint && (
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
          {rightHint}
        </span>
      )}
    </div>
  );
}

type PillTone = "neutral" | "green" | "amber" | "red" | "cyan";

function Pill({ tone, label }: { tone: PillTone; label: string }) {
  const cls: Record<PillTone, string> = {
    neutral: "text-fg-muted",
    green: "text-green",
    amber: "text-amber",
    red: "text-red",
    cyan: "text-cyan",
  };
  const dot: Record<PillTone, string> = {
    neutral: "bg-fg-dim",
    green: "bg-green",
    amber: "bg-amber",
    red: "bg-red",
    cyan: "bg-cyan",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] ${cls[tone]}`}
    >
      <span className={`size-1 rounded-full ${dot[tone]}`} />
      {label}
    </span>
  );
}
