import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings/quotas")({
  component: QuotasPage,
});

function QuotasPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <PendingRequests />
      <FilterBar />
      <QuotasTable />
      <DenialReasons />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex items-end justify-between border-b border-line pb-4">
      <div>
        <h2 className="text-[22px] font-semibold leading-[1.1] tracking-tighter">Service quotas</h2>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-fg-muted">
          <span>
            <span className="mono-num text-fg">47</span> quotas across{" "}
            <span className="mono-num text-fg">9</span> services
          </span>
          <span className="text-fg-dim">·</span>
          <span className="text-amber">
            <span className="mono-num">3</span> approaching limits
          </span>
          <span className="text-fg-dim">·</span>
          <span className="text-red">
            <span className="mono-num">1</span> over
          </span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <a
          href="#"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          Docs
        </a>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Request increase
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total quotas", v: "47", delta: "9 services tracked", spark: "M0,15 L20,15 L40,15 L60,15 L80,15" },
    { lbl: "Approaching · >80%", v: "3", delta: "soft warning", color: "amber" as const, spark: "M0,18 L20,16 L40,14 L60,12 L80,10" },
    { lbl: "Exceeded", v: "1", delta: "verifications · soft cap hit", color: "red" as const, spark: "M0,20 L20,18 L40,14 L60,8 L80,4" },
    { lbl: "Pending requests", v: "2", delta: "1 under review · 1 approved", spark: "M0,15 L20,13 L40,11 L60,10 L80,9" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 text-[24px] font-semibold tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : ""
            }`}
          >
            {x.v}
          </div>
          <div
            className={`mono-num mt-0.5 text-[11px] ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : "text-fg-muted"
            }`}
          >
            {x.delta}
          </div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-16" viewBox="0 0 80 22">
            <path
              d={x.spark}
              fill="none"
              stroke={
                x.color === "amber"
                  ? "var(--color-amber)"
                  : x.color === "red"
                    ? "var(--color-red)"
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

function PendingRequests() {
  return (
    <section className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="mb-4 flex items-end justify-between border-b border-line pb-3">
        <div>
          <h3 className="text-[15px] font-semibold tracking-tight">Pending increase requests</h3>
          <div className="mt-0.5 text-[12px] text-fg-muted">
            Active requests visible to your account team. Most decisions in &lt; 48h.
          </div>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          {PENDING.length} open
        </span>
      </div>
      <div className="overflow-hidden rounded-lg border border-line">
        <div className="grid grid-cols-[180px_1fr_120px_120px_120px_120px] gap-3 border-b border-line bg-surface-2 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
          <span>id</span>
          <span>quota</span>
          <span className="text-right">current</span>
          <span className="text-right">target</span>
          <span>submitted</span>
          <span className="text-right">status</span>
        </div>
        {PENDING.map((r) => (
          <div
            key={r.id}
            className="grid grid-cols-[180px_1fr_120px_120px_120px_120px] items-center gap-3 border-b border-line bg-surface px-3 py-2.5 text-[12px] last:border-b-0 hover:bg-surface-2"
          >
            <span className="font-mono text-[11px] text-fg">{r.id}</span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium">{r.quota}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">
                {r.service} · {r.by} · {r.reason}
              </div>
            </div>
            <span className="mono-num text-right text-[11px] text-fg-muted">{r.current}</span>
            <span className="mono-num text-right text-[11px] text-fg">{r.target}</span>
            <span className="font-mono text-[10px] text-fg-muted mono-num">{r.submitted}</span>
            <div className="flex justify-end">
              <span
                className={`inline-flex items-center gap-1 rounded border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${
                  r.status === "approved"
                    ? "border-green/30 bg-green/[0.05] text-green"
                    : r.status === "denied"
                      ? "border-red/30 bg-red/[0.05] text-red"
                      : "border-amber/30 bg-amber/[0.05] text-amber"
                }`}
              >
                <span
                  className={`size-1 rounded-full ${
                    r.status === "approved"
                      ? "bg-green"
                      : r.status === "denied"
                        ? "bg-red"
                        : "bg-amber"
                  }`}
                />
                {r.status === "under_review"
                  ? "under review"
                  : r.status === "approved"
                    ? "approved"
                    : "denied"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

const SERVICES = ["All", "APIs", "Keys", "Identities", "Gateway", "Deploys", "Databases", "KV", "Webhooks", "Drains"] as const;

function FilterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <div className="flex flex-wrap gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
        {SERVICES.map((s, i) => (
          <a
            key={s}
            href="#"
            className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium ${
              i === 0 ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"
            }`}
          >
            {s}
          </a>
        ))}
      </div>
      <div className="flex max-w-[420px] flex-1 items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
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
        Search quota name or code…
        <kbd className="ml-auto rounded border border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim">
          /
        </kbd>
      </div>
      <label className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <input type="checkbox" className="size-3.5 rounded border-line-strong" />
        Only approaching
      </label>
      <label className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs text-fg-muted">
        <input type="checkbox" className="size-3.5 rounded border-line-strong" />
        Increasable only
      </label>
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
  pct: number; // 0..200ish
  spark: string;
  status: QuotaStatus;
  hint?: string;
  // exceeded?: boolean;
};

const QUOTAS: Quota[] = [
  // Keys
  { service: "Keys", name: "Keys per API", code: "keys.per_api", defaultLimit: "10,000", appliedLimit: "100,000", used: "2,847", pct: 2.8, spark: "M0,18 L20,17 L40,16 L60,15 L80,14", status: "override", hint: "Pro tier override applied Jan 18" },
  { service: "Keys", name: "Verifications per month", code: "keys.verify.month", defaultLimit: "1,000,000", used: "1,340,000", pct: 134, spark: "M0,18 L20,12 L40,8 L60,4 L80,2", status: "pending", hint: "Soft cap exceeded · grace until period end" },
  { service: "Keys", name: "Verifications per second (peak)", code: "keys.verify.qps", defaultLimit: "5,000", appliedLimit: "20,000", used: "12,400", pct: 62, spark: "M0,16 L20,15 L40,12 L60,10 L80,9", status: "override" },
  { service: "Keys", name: "Key prefixes per API", code: "keys.prefix.per_api", defaultLimit: "5", used: "2", pct: 40, spark: "M0,15 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Keys", name: "Bulk-create batch size", code: "keys.bulk.batch", defaultLimit: "1,000", used: "—", pct: 0, spark: "M0,18 L20,18 L40,18 L60,18 L80,18", status: "default" },

  // Identities
  { service: "Identities", name: "Identities per workspace", code: "identities.workspace", defaultLimit: "10,000", used: "8,247", pct: 82, spark: "M0,18 L20,15 L40,12 L60,8 L80,5", status: "default", hint: "Approaching default — consider increase" },
  { service: "Identities", name: "Aliases per identity", code: "identities.aliases", defaultLimit: "32", used: "12 avg", pct: 38, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Identities", name: "Metadata size per identity", code: "identities.meta_kb", defaultLimit: "16 KB", used: "8 KB avg", pct: 50, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },

  // APIs
  { service: "APIs", name: "APIs per workspace", code: "api.per_workspace", defaultLimit: "5", appliedLimit: "50", used: "4", pct: 8, spark: "M0,15 L20,15 L40,14 L60,14 L80,14", status: "override" },
  { service: "APIs", name: "Permissions per API", code: "api.perms", defaultLimit: "100", used: "24", pct: 24, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },
  { service: "APIs", name: "Roles per API", code: "api.roles", defaultLimit: "50", used: "11", pct: 22, spark: "M0,16 L20,15 L40,15 L60,15 L80,15", status: "default" },

  // Webhooks
  { service: "Webhooks", name: "Webhook endpoints", code: "webhooks.endpoints", defaultLimit: "20", appliedLimit: "50", used: "7", pct: 14, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Webhooks", name: "Events / sec per endpoint", code: "webhooks.eps", defaultLimit: "200", used: "84 avg", pct: 42, spark: "M0,16 L20,15 L40,12 L60,10 L80,9", status: "default" },
  { service: "Webhooks", name: "Retry attempts", code: "webhooks.retries", defaultLimit: "12", used: "12 max", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Webhooks", name: "Payload size", code: "webhooks.payload_kb", defaultLimit: "1 MB", used: "256 KB avg", pct: 25, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },

  // KV
  { service: "KV", name: "KV namespaces", code: "kv.namespaces", defaultLimit: "10", appliedLimit: "50", used: "4", pct: 8, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "override" },
  { service: "KV", name: "KV ops per second (peak)", code: "kv.ops_qps", defaultLimit: "50", appliedLimit: "5,000", used: "84,000 peak", pct: 168, spark: "M0,18 L20,14 L40,8 L60,4 L80,2", status: "approved", hint: "Hard cap raised · approved Apr 18" },
  { service: "KV", name: "KV value size", code: "kv.value_kb", defaultLimit: "256 KB", used: "12 KB avg", pct: 5, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "KV", name: "KV TTL (seconds)", code: "kv.ttl", defaultLimit: "31,536,000", used: "—", pct: 0, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },

  // Databases
  { service: "Databases", name: "Database connections", code: "db.connections", defaultLimit: "100", appliedLimit: "200", used: "84 avg", pct: 42, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "override" },
  { service: "Databases", name: "Storage per database (GB)", code: "db.storage_gb", defaultLimit: "50", used: "18", pct: 36, spark: "M0,16 L20,16 L40,15 L60,15 L80,14", status: "default" },
  { service: "Databases", name: "Read replicas", code: "db.replicas", defaultLimit: "2", appliedLimit: "5", used: "3", pct: 60, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Databases", name: "Backup retention (days)", code: "db.backup_days", defaultLimit: "7", appliedLimit: "30", used: "30", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "override" },

  // Workspace / general
  { service: "Workspace", name: "Audit retention (days)", code: "audit.retention_d", defaultLimit: "30", appliedLimit: "365", used: "365", pct: 100, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "override" },
  { service: "Workspace", name: "SSO seats", code: "workspace.sso_seats", defaultLimit: "50", used: "5", pct: 10, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Workspace", name: "Members", code: "workspace.members", defaultLimit: "25", used: "5", pct: 20, spark: "M0,16 L20,16 L40,16 L60,16 L80,16", status: "default" },
  { service: "Workspace", name: "Roles per workspace", code: "workspace.roles", defaultLimit: "20", used: "6", pct: 30, spark: "M0,16 L20,16 L40,15 L60,15 L80,15", status: "default" },
  { service: "Workspace", name: "API tokens", code: "workspace.tokens", defaultLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },

  // Gateway
  { service: "Gateway", name: "Egress GB per month", code: "gateway.egress_gb", defaultLimit: "50", used: "67", pct: 134, spark: "M0,18 L20,14 L40,9 L60,5 L80,3", status: "approved", hint: "Pending hard-cap raise to 500 GB" },
  { service: "Gateway", name: "Custom domains", code: "gateway.domains", defaultLimit: "5", appliedLimit: "25", used: "5", pct: 100, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "override", hint: "All 5 default slots used — override available" },
  { service: "Gateway", name: "Firewall rules", code: "gateway.fw_rules", defaultLimit: "100", used: "42", pct: 42, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Gateway", name: "TLS certificates", code: "gateway.tls", defaultLimit: "10", used: "5", pct: 50, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Gateway", name: "Concurrent log drains", code: "gateway.drains", defaultLimit: "5", appliedLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },

  // Deploys
  { service: "Deploys", name: "Build minutes per month", code: "deploys.build_min", defaultLimit: "1,000", used: "412", pct: 41, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "default" },
  { service: "Deploys", name: "Function memory (MB)", code: "deploys.fn_mem", defaultLimit: "512", appliedLimit: "2,048", used: "1,024 max", pct: 50, spark: "M0,16 L20,15 L40,14 L60,13 L80,12", status: "override" },
  { service: "Deploys", name: "Cron jobs per workspace", code: "deploys.crons", defaultLimit: "20", used: "8", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "default" },
  { service: "Deploys", name: "Concurrent deploys", code: "deploys.concurrency", defaultLimit: "3", used: "1 avg", pct: 33, spark: "M0,16 L20,16 L40,15 L60,14 L80,13", status: "default" },
  { service: "Deploys", name: "Rollback history", code: "deploys.rollback_n", defaultLimit: "20", used: "11", pct: 55, spark: "M0,16 L20,15 L40,15 L60,14 L80,13", status: "default" },

  // Drains
  { service: "Drains", name: "Drain endpoints", code: "drains.endpoints", defaultLimit: "5", appliedLimit: "10", used: "4", pct: 40, spark: "M0,16 L20,15 L40,15 L60,14 L80,14", status: "override" },
  { service: "Drains", name: "Drain throughput (events/s)", code: "drains.eps", defaultLimit: "5,000", used: "1,840 peak", pct: 37, spark: "M0,16 L20,15 L40,14 L60,12 L80,11", status: "default" },
];

function QuotasTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid grid-cols-[120px_1.6fr_140px_140px_120px_180px_120px_120px] gap-3 border-b border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>service</span>
        <span>quota</span>
        <span className="text-right">default</span>
        <span className="text-right">applied</span>
        <span className="text-right">used</span>
        <span>% of limit</span>
        <span>trend · 7d</span>
        <span className="text-right">status</span>
      </div>
      {QUOTAS.map((q, i) => (
        <QuotaRow key={q.code} q={q} expanded={i === 1} />
      ))}
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-5 py-3 text-xs text-fg-muted">
        <span>
          Showing <strong className="text-fg">{QUOTAS.length}</strong> of 47 quotas
        </span>
        <div className="flex gap-1">
          {["←", "1", "2", "→"].map((p, i) => (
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
    </section>
  );
}

function QuotaRow({ q, expanded }: { q: Quota; expanded: boolean }) {
  const pctColor = q.pct >= 100 ? "red" : q.pct >= 80 ? "amber" : "fg";
  const barColor = q.pct >= 100 ? "bg-red" : q.pct >= 80 ? "bg-amber" : "bg-fg-muted";
  const barWidth = `${Math.min(q.pct, 100)}%`;
  const overflowWidth = q.pct > 100 ? `${Math.min(q.pct - 100, 100)}%` : "0%";

  return (
    <>
      <div
        className={`grid grid-cols-[120px_1.6fr_140px_140px_120px_180px_120px_120px] items-center gap-3 border-t border-line px-4 py-2.5 text-[12px] hover:bg-surface-2 ${
          expanded ? "bg-surface-2" : ""
        }`}
      >
        <span className="font-mono text-[11px] text-fg-muted">{q.service}</span>
        <div className="min-w-0">
          <div className="truncate text-[12px] font-medium">{q.name}</div>
          <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{q.code}</div>
        </div>
        <span className="mono-num text-right text-[11px] text-fg-muted">{q.defaultLimit}</span>
        <span className="mono-num text-right text-[11px] text-fg">{q.appliedLimit ?? "—"}</span>
        <span
          className={`mono-num text-right text-[11px] ${
            q.pct >= 100 ? "text-red" : q.pct >= 80 ? "text-amber" : "text-fg"
          }`}
        >
          {q.used}
        </span>
        <div className="flex items-center gap-2">
          <div className="relative h-1.5 flex-1 overflow-hidden rounded bg-surface">
            <span className={`absolute inset-y-0 left-0 ${barColor}`} style={{ width: barWidth }} />
            {q.pct > 100 && (
              <span
                className="absolute inset-y-0 left-0 bg-red opacity-50"
                style={{ width: overflowWidth }}
              />
            )}
          </div>
          <span
            className={`mono-num w-12 text-right text-[10px] ${
              pctColor === "red" ? "text-red" : pctColor === "amber" ? "text-amber" : "text-fg-muted"
            }`}
          >
            {q.pct}%
          </span>
        </div>
        <svg className="h-5 w-20" viewBox="0 0 80 22">
          <path
            d={q.spark}
            fill="none"
            stroke={
              q.pct >= 100
                ? "var(--color-red)"
                : q.pct >= 80
                  ? "var(--color-amber)"
                  : "var(--color-fg-dim)"
            }
            strokeWidth="1.4"
          />
        </svg>
        <div className="flex justify-end">
          <StatusPill status={q.status} />
        </div>
      </div>
      {expanded && <QuotaExpand q={q} />}
    </>
  );
}

function StatusPill({ status }: { status: QuotaStatus }) {
  const map: Record<QuotaStatus, { label: string; cls: string; dot: string }> = {
    default: { label: "default", cls: "border-line-strong bg-surface text-fg-muted", dot: "bg-fg-dim" },
    override: { label: "override", cls: "border-cyan/30 bg-cyan/[0.05] text-cyan", dot: "bg-cyan" },
    pending: { label: "pending", cls: "border-amber/30 bg-amber/[0.05] text-amber", dot: "bg-amber" },
    approved: { label: "approved", cls: "border-green/30 bg-green/[0.05] text-green", dot: "bg-green" },
  };
  const it = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded border px-2 py-px font-mono text-[10px] uppercase tracking-wider ${it.cls}`}
    >
      <span className={`size-1 rounded-full ${it.dot}`} />
      {it.label}
    </span>
  );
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
    <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-[1fr_1fr]">
      <div className="bg-surface-2 px-5 py-4">
        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          Limit history
        </div>
        <div className="mt-2.5 overflow-hidden rounded-md border border-line">
          {HISTORY.map((h) => (
            <div
              key={h.ts}
              className="grid grid-cols-[100px_120px_1fr] gap-2 border-b border-line bg-surface px-3 py-2 text-[11px] last:border-b-0"
            >
              <span className="font-mono text-fg-muted mono-num">{h.ts}</span>
              <span className="font-mono text-fg">
                <span className="text-fg-dim">{h.from}</span> →{" "}
                <span className="text-fg">{h.to}</span>
              </span>
              <div className="min-w-0">
                <div className="truncate text-fg-muted">{h.reason}</div>
                <div className="font-mono text-[10px] text-fg-dim">by {h.by}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            Related quotas
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["keys.verify.qps", "keys.per_api", "gateway.egress_gb", "audit.retention_d"].map((c) => (
              <a
                key={c}
                href="#"
                className="rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[10px] text-fg-muted hover:text-fg"
              >
                {c}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-surface-2 px-5 py-4">
        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
          Request increase
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-3">
          <label className="text-[11px] text-fg-muted">
            Target value
            <input
              defaultValue="5,000,000"
              className="mt-1 w-full rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[12px] text-fg outline-none focus:border-fg-muted"
            />
          </label>
          <label className="text-[11px] text-fg-muted">
            Urgency
            <select className="mt-1 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted">
              <option>Within 7 days (standard)</option>
              <option>Within 48h</option>
              <option>Same day · escalate</option>
            </select>
          </label>
        </div>
        <label className="mt-3 block text-[11px] text-fg-muted">
          Reason
          <textarea
            defaultValue={`Verifications hit ${q.used} this period — projected ${q.appliedLimit ?? q.defaultLimit} by EOM with current customer growth. Need headroom before Q3 onboarding.`}
            className="mt-1 min-h-[64px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted"
          />
        </label>
        <label className="mt-3 block text-[11px] text-fg-muted">
          Business justification
          <textarea
            defaultValue="Active customer onboarding — Fireworks-AI projected to bring 1.8M additional verifications in May. Failing soft cap would impact production traffic."
            className="mt-1 min-h-[48px] w-full resize-y rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] text-fg outline-none focus:border-fg-muted"
          />
        </label>
        <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
          <div className="text-[11px] text-fg-muted">
            Most decisions in &lt; 48h · paid plans get priority routing.
          </div>
          <div className="flex gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium text-fg-muted hover:bg-canvas">
              Cancel
            </button>
            <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-[12px] font-semibold text-canvas hover:bg-fg/90">
              Submit request
            </button>
          </div>
        </div>
      </div>
    </div>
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

function DenialReasons() {
  return (
    <section className="rounded-xl border border-line bg-surface px-6 py-5">
      <div className="mb-3 border-b border-line pb-2">
        <h3 className="text-[15px] font-semibold tracking-tight">Why a request might be denied</h3>
        <div className="mt-0.5 text-[12px] text-fg-muted">
          Reference. We tell you the exact code on the request page if it happens.
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
        {DENIAL_REASONS.map((d) => (
          <div key={d.code} className="bg-surface px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="text-[12px] font-medium">{d.title}</div>
              <code className="font-mono text-[10px] text-fg-dim">{d.code}</code>
            </div>
            <div className="mt-1 text-[11px] leading-relaxed text-fg-muted">{d.body}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-[11px] text-fg-muted">
        <span>Need help shaping a request?</span>
        <Link
          to="/app/audit"
          className="text-fg underline decoration-fg-dim underline-offset-2 hover:decoration-fg"
        >
          Email support
        </Link>
        <span className="text-fg-dim">·</span>
        <a href="#" className="text-fg underline decoration-fg-dim underline-offset-2 hover:decoration-fg">
          Quotas API reference
        </a>
      </div>
    </section>
  );
}
