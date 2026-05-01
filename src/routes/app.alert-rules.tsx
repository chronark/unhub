import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/alert-rules")({
  component: AlertRulesPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function AlertRulesPage() {
  return (
    <>
      <Header />
      <KpiStrip />
      <FilterBar />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1.05fr]">
        <RulesTable />
        <RuleEditor />
      </div>
      <Templates />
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
          <Link to="/app/alerts">Alerts</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Rules</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Alert rules</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span className="mono-num text-fg">47</span>
          <span>rules</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-red">12</span>
          <span>firing</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-amber">4</span>
          <span>in shadow</span>
          <span className="text-fg-dim">·</span>
          <span className="mono-num text-fg-dim">3</span>
          <span>disabled</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤓ Export YAML</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">⤒ Import</button>
        <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">+ New rule</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Total rules", v: "47", delta: "+3 this month", spark: "M0,18 L20,17 L40,16 L60,15 L80,14" },
    { lbl: "Active", v: "40", delta: "12 firing", color: "red" as const, spark: "M0,18 L20,16 L40,14 L60,11 L80,8" },
    { lbl: "Shadow mode", v: "4", delta: "evaluating", color: "amber" as const, spark: "M0,17 L20,17 L40,16 L60,16 L80,15" },
    { lbl: "Disabled", v: "3", delta: "manually paused", spark: "M0,17 L80,17" },
    { lbl: "Avg eval time", v: "8", unit: "ms", delta: "p99 41ms", color: "green" as const, spark: "M0,17 L20,16 L40,17 L60,16 L80,15" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="relative flex min-h-[112px] flex-col gap-1.5 bg-surface px-4 py-4 hover:bg-surface-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</span>
          <span className={`mono-num text-[26px] font-semibold leading-none tracking-tighter ${
            x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg"
          }`}>
            {x.v}
            {x.unit && <span className="ml-1 text-[13px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${
            x.color === "red" ? "text-red" : x.color === "amber" ? "text-amber" : x.color === "green" ? "text-green" : "text-fg-muted"
          }`}>
            {x.delta}
          </span>
          <svg className="absolute bottom-2.5 right-3.5 h-7 w-20" viewBox="0 0 80 28">
            <path
              d={x.spark}
              fill="none"
              stroke={x.color === "red" ? "var(--color-red)" : x.color === "amber" ? "var(--color-amber)" : x.color === "green" ? "var(--color-green)" : "var(--color-fg-dim)"}
              strokeWidth="1.4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  return (
    <div className="mb-4 rounded-xl border border-line bg-surface px-3 py-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-fg-dim">⚡</span>
        <code className="flex-1 min-w-[280px] font-mono text-[12px] text-fg">
          <span className="text-cyan">status</span>
          <span className="text-fg-muted">:</span>
          <span className="text-green">active</span>
          {" AND "}
          <span className="text-cyan">severity</span>
          <span className="text-fg-muted">~=</span>
          <span className="text-green">"P0|P1"</span>
          {" | "}
          <span className="text-fg-muted">order by</span> <span className="text-cyan">fires_24h desc</span>
        </code>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg hover:text-fg">status</button>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">owner</button>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">service</button>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">severity</button>
        <span className="rounded-full border border-fg-muted/30 bg-surface-2 px-2 py-px font-mono text-[10px] text-fg-muted">
          18 matches
        </span>
      </div>
    </div>
  );
}

/* =========================================================================
   RULES TABLE
   ========================================================================= */

type RuleStatus = "firing" | "active" | "ack" | "shadow" | "disabled";
type Severity = "P0" | "P1" | "P2" | "P3";

type Rule = {
  id: string;
  name: string;
  query: string;
  sev: Severity;
  fires24h: number;
  lastFired: string;
  owner: { name: string; av?: string };
  status: RuleStatus;
  selected?: boolean;
};

const RULES: Rule[] = [
  {
    id: "rule_5xx_p0",
    name: "5xx error rate > 2%",
    query: 'rate(http_requests_total{status_class="5xx"}[5m]) / rate(http_requests_total[5m]) > 0.02',
    sev: "P0",
    fires24h: 3,
    lastFired: "12m ago",
    owner: { name: "perkinsjr", av: AV.perkinsjr },
    status: "firing",
    selected: true,
  },
  {
    id: "rule_p99_lat",
    name: "p99 latency > 200ms for 5min",
    query: "histogram_quantile(0.99, rate(http_request_duration_seconds_bucket[5m])) > 0.2",
    sev: "P1",
    fires24h: 2,
    lastFired: "22m ago",
    owner: { name: "chronark", av: AV.chronark },
    status: "firing",
  },
  {
    id: "rule_wh_backlog",
    name: "Webhook delivery backlog > 10k",
    query: "sum(webhook_queue_depth{}) > 10000",
    sev: "P0",
    fires24h: 1,
    lastFired: "4m ago",
    owner: { name: "chronark", av: AV.chronark },
    status: "firing",
  },
  {
    id: "rule_repl_lag",
    name: "DB replication lag > 30s",
    query: "max(mysql_slave_seconds_behind_master) > 30",
    sev: "P1",
    fires24h: 1,
    lastFired: "6m ago",
    owner: { name: "chronark", av: AV.chronark },
    status: "ack",
  },
  {
    id: "rule_quota_burn",
    name: "Quota burn forecast > 100% by month-end",
    query: "predict_linear(quota_used[7d], days_left * 86400) > quota_limit",
    sev: "P2",
    fires24h: 1,
    lastFired: "1h ago",
    owner: { name: "perkinsjr", av: AV.perkinsjr },
    status: "active",
  },
  {
    id: "rule_auth_brute",
    name: "Failed auth from single IP > 50/min",
    query: 'sum by(source_ip) (rate(auth_failures_total[1m])) > 50',
    sev: "P1",
    fires24h: 4,
    lastFired: "36m ago",
    owner: { name: "ogzhanolguncu", av: AV.ogzhan },
    status: "active",
  },
  {
    id: "rule_drain_fail",
    name: "Drain delivery success < 95%",
    query: "rate(drain_deliveries_ok[5m]) / rate(drain_deliveries_total[5m]) < 0.95",
    sev: "P1",
    fires24h: 2,
    lastFired: "22m ago",
    owner: { name: "perkinsjr", av: AV.perkinsjr },
    status: "firing",
  },
  {
    id: "rule_2fa_miss",
    name: "Member 2FA missing > 0",
    query: "sum(workspace_members_without_2fa) > 0",
    sev: "P3",
    fires24h: 1,
    lastFired: "4h ago",
    owner: { name: "Flo4604", av: AV.flo },
    status: "ack",
  },
  {
    id: "rule_cert_exp",
    name: "Cert expiring < 14 days",
    query: "(cert_expiry_timestamp - time()) < 14 * 86400",
    sev: "P2",
    fires24h: 1,
    lastFired: "8h ago",
    owner: { name: "Flo4604", av: AV.flo },
    status: "active",
  },
  {
    id: "rule_cold_start",
    name: "Cold start p99 > 500ms",
    query: 'histogram_quantile(0.99, rate(cold_start_seconds_bucket[5m])) > 0.5',
    sev: "P2",
    fires24h: 0,
    lastFired: "yesterday",
    owner: { name: "chronark", av: AV.chronark },
    status: "active",
  },
  {
    id: "rule_id_quota",
    name: "Identity quota burn > 90%",
    query: "(identity_used / identity_limit) > 0.9",
    sev: "P2",
    fires24h: 2,
    lastFired: "2h ago",
    owner: { name: "perkinsjr", av: AV.perkinsjr },
    status: "active",
  },
  {
    id: "rule_gw_shadow",
    name: "Gateway shadow rule diff > threshold",
    query: "abs(rate(gateway_decision_shadow_diff[5m])) > 0.05",
    sev: "P2",
    fires24h: 0,
    lastFired: "—",
    owner: { name: "Flo4604", av: AV.flo },
    status: "shadow",
  },
  {
    id: "rule_slack_fail",
    name: "Slack notification delivery failed",
    query: "increase(notification_failures_total{channel=\"slack\"}[5m]) > 3",
    sev: "P3",
    fires24h: 0,
    lastFired: "yesterday",
    owner: { name: "perkinsjr", av: AV.perkinsjr },
    status: "active",
  },
  {
    id: "rule_kv_spike",
    name: "KV ops/s spike > 10x baseline",
    query: 'rate(kv_ops_total[1m]) > 10 * avg_over_time(rate(kv_ops_total[1m])[1d])',
    sev: "P1",
    fires24h: 1,
    lastFired: "22m ago",
    owner: { name: "chronark", av: AV.chronark },
    status: "ack",
  },
  {
    id: "rule_audit_gap",
    name: "Audit log gap > 5min",
    query: '(time() - max(audit_event_ts)) > 300',
    sev: "P1",
    fires24h: 0,
    lastFired: "yesterday",
    owner: { name: "ogzhanolguncu", av: AV.ogzhan },
    status: "shadow",
  },
  {
    id: "rule_build_fail",
    name: "Build failed > 3 in 1h",
    query: "increase(ci_build_failures_total[1h]) > 3",
    sev: "P2",
    fires24h: 0,
    lastFired: "3d ago",
    owner: { name: "Flo4604", av: AV.flo },
    status: "disabled",
  },
];

function RulesTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2.5 text-xs">
        <span className="text-fg-muted">{RULES.length} rules · sorted by <button className="rounded border border-line-strong bg-surface px-2 py-0.5 ml-1 font-mono text-[10px] text-fg">last fired ↓</button></span>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">⤓ CSV</button>
      </div>
      <div className="grid grid-cols-[100px_1fr_44px_55px_70px_28px_70px] gap-2 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>name · query</span>
        <span className="text-right">sev</span>
        <span className="text-right">24h</span>
        <span className="text-right">last</span>
        <span />
        <span className="text-right">status</span>
      </div>
      <div className="max-h-[820px] overflow-y-auto">
        {RULES.map((r) => (
          <RuleRow key={r.id} r={r} />
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2.5 text-[11px] text-fg-muted">
        <span>showing all {RULES.length} of <strong className="text-fg">47</strong> rules</span>
        <a href="#" className="text-fg-muted hover:text-fg">show 31 more →</a>
      </div>
    </section>
  );
}

function RuleRow({ r }: { r: Rule }) {
  const sevText = r.sev === "P0" ? "text-red" : r.sev === "P1" ? "text-amber" : r.sev === "P2" ? "text-amber" : "text-fg-muted";
  const statusPill =
    r.status === "firing"
      ? "border-red/40 bg-red/[0.06] text-red"
      : r.status === "ack"
      ? "border-amber/40 bg-amber/[0.05] text-amber"
      : r.status === "shadow"
      ? "border-line-strong bg-surface-2 text-fg-muted"
      : r.status === "disabled"
      ? "border-line bg-surface text-fg-dim"
      : "border-green/40 bg-green/[0.05] text-green";
  const dot =
    r.status === "firing"
      ? "bg-red"
      : r.status === "ack"
      ? "bg-amber"
      : r.status === "shadow"
      ? "bg-fg-dim"
      : r.status === "disabled"
      ? "bg-fg-dim"
      : "bg-green";
  const pulse = r.status === "firing";
  const rowCls = r.selected ? "bg-surface-2 ring-1 ring-fg/20" : "hover:bg-surface-2";
  return (
    <div className={`grid grid-cols-[100px_1fr_44px_55px_70px_28px_70px] items-center gap-2 border-t border-line px-4 py-2.5 text-[11px] ${rowCls}`}>
      <span className="truncate font-mono text-[10px] text-fg-dim">{r.id}</span>
      <div className="min-w-0">
        <div className="flex items-center gap-2 truncate">
          {pulse ? (
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className={`relative inline-flex size-1.5 rounded-full ${dot}`} />
            </span>
          ) : (
            <span className={`size-1 rounded-full ${dot}`} />
          )}
          <span className={`truncate ${r.status === "disabled" ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
        </div>
        <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">└ {r.query}</div>
      </div>
      <span className={`text-right font-mono text-[10px] font-semibold uppercase ${sevText}`}>{r.sev}</span>
      <span className={`mono-num text-right text-[11px] ${r.fires24h > 0 ? "text-fg" : "text-fg-dim"}`}>{r.fires24h}</span>
      <span className="mono-num text-right text-[10px] text-fg-dim">{r.lastFired}</span>
      <span>
        {r.owner.av ? (
          <img src={r.owner.av} alt={r.owner.name} className="!size-4" />
        ) : (
          <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">T</span>
        )}
      </span>
      <span className={`inline-flex items-center justify-center rounded-full border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${statusPill}`}>
        {r.status}
      </span>
    </div>
  );
}

/* =========================================================================
   RULE EDITOR — selected: 5xx error rate > 2%
   ========================================================================= */

function RuleEditor() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            <h3 className="text-[13px] font-medium">Editing · 5xx error rate &gt; 2%</h3>
            <span className="rounded border border-red/40 bg-red/[0.06] px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-red">firing</span>
          </div>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="font-mono text-fg-dim">rule_5xx_p0</span> · edited <span className="text-fg">2d ago</span> by <span className="text-fg">perkinsjr</span> · revision <span className="font-mono text-fg-dim">r_18</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">↻ Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">⇄ Dry-run</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Save</button>
        </div>
      </div>

      <div className="px-5 py-4">
        {/* QUERY EDITOR */}
        <SectionTitle>Query</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/60">
          <div className="flex items-center justify-between border-b border-line bg-surface px-3 py-1.5 font-mono text-[10px]">
            <div className="flex items-center gap-2">
              <button className="rounded border border-fg/40 bg-surface px-2 py-0.5 text-fg">PromQL</button>
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">SQL</button>
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">expr</button>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-green/40 bg-green/[0.05] px-1.5 py-px text-[9px] font-mono uppercase tracking-wider text-green">
                <span className="size-1 rounded-full bg-green" />valid
              </span>
              <span className="font-mono text-[10px] text-fg-dim">eval 8ms</span>
            </div>
          </div>
          <pre className="overflow-x-auto px-3 py-2.5 font-mono text-[12px] leading-relaxed">
            <span className="text-cyan">rate</span>
            <span className="text-fg">(http_requests_total</span>
            <span className="text-fg-muted">{`{`}</span>
            <span className="text-green">status_class</span>
            <span className="text-fg-muted">=</span>
            <span className="text-amber">"5xx"</span>
            <span className="text-fg-muted">{`}`}</span>
            <span className="text-fg">[</span>
            <span className="text-purple">5m</span>
            <span className="text-fg">])</span>
            {"\n  / "}
            <span className="text-cyan">rate</span>
            <span className="text-fg">(http_requests_total[</span>
            <span className="text-purple">5m</span>
            <span className="text-fg">])</span>
            {"\n  "}
            <span className="text-fg-muted">&gt;</span>{" "}
            <span className="text-red">0.02</span>
          </pre>
        </div>

        {/* PREVIEW CHART */}
        <SectionTitle className="mt-4">Live preview · last 6 hours</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/60 px-3 py-3">
          <svg viewBox="0 0 580 140" className="w-full">
            {/* grid lines */}
            {[0, 35, 70, 105].map((y) => (
              <line key={y} x1="20" y1={y + 5} x2="580" y2={y + 5} stroke="var(--color-line)" strokeWidth="0.6" />
            ))}
            {/* threshold dashed line */}
            <line x1="20" y1="55" x2="580" y2="55" stroke="var(--color-red)" strokeDasharray="4,3" strokeWidth="1" opacity="0.7" />
            <text x="22" y="52" className="fill-red font-mono" fontSize="8">threshold 0.02</text>
            {/* firing windows highlight */}
            <rect x="240" y="5" width="50" height="115" fill="var(--color-red)" opacity="0.10" />
            <rect x="420" y="5" width="34" height="115" fill="var(--color-red)" opacity="0.10" />
            <rect x="510" y="5" width="65" height="115" fill="var(--color-red)" opacity="0.14" />
            {/* metric line */}
            <path
              d="M20,100 L60,98 L100,95 L140,92 L180,80 L220,68 L240,52 L260,42 L280,40 L300,72 L340,90 L380,92 L420,76 L440,52 L454,68 L480,84 L510,46 L540,28 L575,18"
              fill="none"
              stroke="var(--color-fg)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* x labels */}
            {[
              ["−6h", 24],
              ["−4h", 175],
              ["−2h", 330],
              ["−1h", 440],
              ["now", 555],
            ].map(([t, x]) => (
              <text key={t as string} x={x as number} y="135" className="fill-fg-dim font-mono" fontSize="8">{t}</text>
            ))}
          </svg>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-fg-muted">
            <span>3 firing windows in last 6h</span>
            <span className="text-fg-dim">range 0% – 4.2%</span>
          </div>
        </div>

        {/* TIMING & SEVERITY */}
        <div className="mt-4 grid grid-cols-3 gap-3">
          <FieldGroup label="Severity">
            <div className="flex gap-1">
              {(["P0", "P1", "P2", "P3"] as const).map((s) => (
                <button
                  key={s}
                  className={`flex-1 rounded border px-2 py-1.5 font-mono text-[11px] font-semibold ${
                    s === "P0" ? "border-red/40 bg-red/[0.10] text-red" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </FieldGroup>
          <FieldGroup label="For">
            <div className="flex items-center rounded border border-line-strong bg-surface px-2.5 py-1.5">
              <span className="mono-num flex-1 text-[12px] text-fg">5</span>
              <span className="font-mono text-[10px] text-fg-muted">min</span>
            </div>
          </FieldGroup>
          <FieldGroup label="Evaluate every">
            <div className="flex items-center rounded border border-line-strong bg-surface px-2.5 py-1.5">
              <span className="mono-num flex-1 text-[12px] text-fg">30</span>
              <span className="font-mono text-[10px] text-fg-muted">sec</span>
            </div>
          </FieldGroup>
        </div>

        {/* SCOPE FILTERS */}
        <SectionTitle className="mt-4">Scope · labels</SectionTitle>
        <div className="grid grid-cols-2 gap-3">
          <DropdownPill label="service" value="auth-api" options={["auth-api", "billing-worker", "mail-service", "webhook-dispatcher"]} />
          <DropdownPill label="region" value="all regions" options={["all regions", "iad1", "lhr1", "bom1", "gru1"]} />
          <DropdownPill label="environment" value="production" options={["production", "staging", "preview"]} />
          <DropdownPill label="customer" value="all" options={["all", "fireworks-ai", "cal.com", "midday", "mintlify", "dub", "papermark"]} />
        </div>

        {/* NOTIFICATION ROUTING */}
        <SectionTitle className="mt-4">Notification routing</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/40 px-4 py-4">
          <RoutingArrow severity="P0" channels={["pagerduty · on-call", "slack · #unkey-incidents", "sms · primary", "email · ops@"]} tone="red" />
          <RoutingArrow severity="P1" channels={["pagerduty · low-urgency", "slack · #unkey-incidents", "email · ops@"]} tone="amber" />
          <RoutingArrow severity="P2" channels={["slack · #unkey-incidents", "email · ops@"]} tone="amber" />
          <RoutingArrow severity="P3" channels={["slack · #unkey-watch"]} tone="muted" />
        </div>

        {/* AUTO-MITIGATION */}
        <SectionTitle className="mt-4">Auto-mitigation</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/60 px-3 py-3">
          <div className="flex items-center gap-2 text-[12px]">
            <span className="font-mono text-[10px] text-fg-muted">on fire →</span>
            <select className="flex-1 rounded border border-line-strong bg-surface px-2 py-1 font-mono text-[11px] text-fg focus:border-fg-muted focus:outline-none" defaultValue="drain">
              <option value="none">do nothing (page only)</option>
              <option value="drain">drain traffic from region</option>
              <option value="rollback">rollback to last good version</option>
              <option value="scaleup">scale up + page on-call</option>
              <option value="page">page on-call (skip first responder)</option>
            </select>
          </div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[10px] text-fg-dim">
            <span>action</span>
            <span className="rounded border border-amber/30 bg-amber/[0.05] px-1.5 py-px text-amber">drain 50% from affected region</span>
            <span>·</span>
            <span>cooldown</span>
            <span className="text-fg-muted">15min</span>
            <span>·</span>
            <span>last engaged</span>
            <span className="text-fg-muted">12:46 today</span>
          </div>
        </div>

        {/* TEST FIRE */}
        <SectionTitle className="mt-4">Test fire</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/60 px-3 py-3">
          <div className="flex items-center gap-2">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[11px] text-fg hover:bg-surface-2">⚡ Test fire</button>
            <span className="text-[11px] text-fg-muted">simulates a fire — sends to test routes only, no on-call disturbed</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded border border-line bg-line lg:grid-cols-3">
            <div className="bg-surface-2 px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-red" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">pagerduty</span>
              </div>
              <div className="mt-1 text-[11px] text-fg">P0 · auth-api · bom1</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">would page perkinsjr (test mode)</div>
            </div>
            <div className="bg-surface-2 px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-fg-muted" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">slack</span>
              </div>
              <div className="mt-1 text-[11px] text-fg">#unkey-test-alerts</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">5xx error rate &gt; 2% [TEST]</div>
            </div>
            <div className="bg-surface-2 px-3 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-fg-muted" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">email</span>
              </div>
              <div className="mt-1 text-[11px] text-fg">ops@unkey.com</div>
              <div className="mt-0.5 font-mono text-[10px] text-fg-dim">[TEST] [P0] auth-api 5xx spike</div>
            </div>
          </div>
        </div>

        {/* ANNOTATIONS */}
        <SectionTitle className="mt-4">Annotations</SectionTitle>
        <div className="space-y-2">
          <Annotation
            label="title"
            value={`{{ $labels.region }} 5xx spike >2% on {{ $labels.service }}`}
          />
          <Annotation
            label="description"
            value={`Error rate is {{ $value | humanizePercentage }} (target <2%). Current: {{ $value }} err/min.`}
          />
          <Annotation
            label="runbook"
            value={`https://runbooks.unkey.com/auth-api/5xx-spike.md`}
          />
        </div>

        {/* RECENT FIRES */}
        <SectionTitle className="mt-4">Recent fires · last 8</SectionTitle>
        <div className="overflow-hidden rounded-md border border-line bg-surface-2/40">
          <div className="grid grid-cols-[110px_1fr_60px_120px] gap-2 border-b border-line bg-surface-2 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            <span>fired at</span>
            <span>region</span>
            <span className="text-right">duration</span>
            <span>acknowledged by</span>
          </div>
          {[
            { ts: "today 12:42", region: "bom1 · 412 err/min", dur: "12m", who: "perkinsjr (active)", av: AV.perkinsjr, hot: true },
            { ts: "yesterday", region: "bom1 · 412 err/min", dur: "16m", who: "perkinsjr", av: AV.perkinsjr },
            { ts: "3d ago", region: "bom1 · 287 err/min", dur: "9m", who: "chronark", av: AV.chronark },
            { ts: "1w ago", region: "bom1 · 342 err/min", dur: "22m", who: "perkinsjr", av: AV.perkinsjr },
            { ts: "1w ago", region: "iad1 · 184 err/min", dur: "4m", who: "ogzhanolguncu", av: AV.ogzhan },
            { ts: "2w ago", region: "lhr1 · 208 err/min", dur: "6m", who: "chronark", av: AV.chronark },
            { ts: "3w ago", region: "bom1 · 511 err/min", dur: "31m", who: "perkinsjr", av: AV.perkinsjr },
            { ts: "1mo ago", region: "gru1 · 142 err/min", dur: "3m", who: "Flo4604", av: AV.flo },
          ].map((r, i) => (
            <div key={i} className="grid grid-cols-[110px_1fr_60px_120px] items-center gap-2 border-t border-line px-3 py-1.5 text-[11px] hover:bg-surface">
              <span className="mono-num text-[10px] text-fg-dim">{r.ts}</span>
              <span className={`truncate font-mono text-[11px] ${r.hot ? "text-red" : "text-fg-muted"}`}>{r.region}</span>
              <span className="mono-num text-right text-[10px] text-fg-muted">{r.dur}</span>
              <span className="flex items-center gap-1.5 truncate">
                <img src={r.av} alt={r.who} className="!size-3.5" />
                <span className={`truncate text-[10px] ${r.hot ? "text-fg" : "text-fg-muted"}`}>{r.who}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted ${className}`}>{children}</div>;
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function DropdownPill({ label, value, options }: { label: string; value: string; options: string[] }) {
  return (
    <label className="flex flex-col">
      <span className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <select
        defaultValue={value}
        className="rounded border border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11px] text-fg focus:border-fg-muted focus:outline-none"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function RoutingArrow({ severity, channels, tone }: { severity: Severity; channels: string[]; tone: "red" | "amber" | "muted" }) {
  const sevCls =
    tone === "red"
      ? "border-red/40 bg-red/[0.10] text-red"
      : tone === "amber"
      ? "border-amber/40 bg-amber/[0.08] text-amber"
      : "border-line-strong bg-surface text-fg-muted";
  return (
    <div className="flex items-center gap-2 border-b border-line py-2 last:border-b-0">
      <span className={`inline-flex w-9 justify-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${sevCls}`}>
        {severity}
      </span>
      <span className="font-mono text-[14px] leading-none text-fg-dim">→</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {channels.map((c) => (
          <span key={c} className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function Annotation({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[80px_1fr] items-center gap-2 rounded border border-line bg-surface-2/60 px-2.5 py-1.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <code className="truncate font-mono text-[11px] text-fg">{value}</code>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

function Templates() {
  const tpls = [
    { name: "Error rate", desc: "rate of 5xx / total > X%", icon: "fire" },
    { name: "Latency SLO", desc: "p99 latency burn-rate", icon: "speed" },
    { name: "Backlog", desc: "queue depth > threshold", icon: "stack" },
    { name: "Auth abuse", desc: "failed logins / IP / min", icon: "shield" },
    { name: "Quota burn", desc: "forecast quota exhaustion", icon: "burn" },
    { name: "Cold start", desc: "p99 startup duration", icon: "snow" },
    { name: "Replication lag", desc: "DB / cache replication lag", icon: "db" },
    { name: "Drain failure", desc: "log drain delivery success", icon: "drain" },
  ];
  return (
    <section className="my-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[13px] font-medium">Common templates</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Start from a known pattern · 8 of 24 templates</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Browse library →</a>
      </div>
      <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
        {tpls.map((t) => (
          <button key={t.name} className="bg-surface px-4 py-4 text-left hover:bg-surface-2">
            <div className="flex items-center gap-2.5">
              <span className="grid size-7 place-items-center rounded-md border border-line-strong bg-surface-2 text-fg-muted">
                <TplIcon kind={t.icon} />
              </span>
              <span className="text-[13px] font-medium text-fg">{t.name}</span>
            </div>
            <div className="mt-1.5 font-mono text-[10px] text-fg-muted">{t.desc}</div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-[10px] text-fg-dim">used 14× in workspace</span>
              <span className="font-mono text-[10px] text-cyan">+ use →</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function TplIcon({ kind }: { kind: string }) {
  const c = { width: "12", height: "12", viewBox: "0 0 16 16", fill: "currentColor" } as const;
  switch (kind) {
    case "fire":
      return (
        <svg {...c}>
          <path d="M8 .5s2.5 3 2.5 5.5a2.5 2.5 0 0 1-5 0c0-1 .5-2 1-2.5 0 1.5 1 2 1.5 2 0-2-1-3-1-4.5L8 .5Zm-3 8a3 3 0 0 0 6 0c1 .5 2 2 2 4 0 3-2.5 5-5 5s-5-2-5-5c0-2 1-3.5 2-4Z" />
        </svg>
      );
    case "speed":
      return (
        <svg {...c}>
          <path d="M8 1a7 7 0 0 0-6.06 10.5l1.27-.74A5.5 5.5 0 1 1 13.5 9h1.5A7 7 0 0 0 8 1Zm-.5 6.5L4 11l3.5-1.5L11 6 7.5 7.5Z" />
        </svg>
      );
    case "stack":
      return (
        <svg {...c}>
          <path d="M2 3h12v2H2V3Zm0 4h12v2H2V7Zm0 4h12v2H2v-2Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...c}>
          <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Z" />
        </svg>
      );
    case "burn":
      return (
        <svg {...c}>
          <path d="M2 2h12v3H2V2Zm0 4.5h9v3H2v-3Zm0 4.5h6v3H2v-3Z" />
        </svg>
      );
    case "snow":
      return (
        <svg {...c}>
          <path d="M8 1v14M1 8h14M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case "db":
      return (
        <svg {...c}>
          <path d="M8 1.5c-3 0-5.5 1-5.5 2.5v8c0 1.5 2.5 2.5 5.5 2.5s5.5-1 5.5-2.5V4c0-1.5-2.5-2.5-5.5-2.5Zm0 1.5c2.5 0 4 .8 4 1S10.5 5 8 5 4 4.2 4 4s1.5-1 4-1Z" />
        </svg>
      );
    case "drain":
      return (
        <svg {...c}>
          <path d="M3 3h10v3H3V3Zm0 4h10v2H3V7Zm2 3h6v2H5v-2Zm2 3h2v1H7v-1Z" />
        </svg>
      );
    default:
      return <svg {...c}><circle cx="8" cy="8" r="3" /></svg>;
  }
}
