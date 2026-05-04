import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/alert-rules")({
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
    <div className="space-y-12">
      <Header />
      <Hero />
      <RulesSection />
      <EditorSection />
      <Templates />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="flex items-end justify-between gap-8">
      <div className="max-w-2xl">
        <div className="mb-4 flex items-center gap-2 text-[12px] text-fg-muted">
          <Link to="/v2">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <Link to="/v2/alerts">Alerts</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Rules</span>
        </div>
        <h1 className="text-[34px] font-semibold leading-[1.05] tracking-tighter">Alert rules</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-fg-muted">
          47 rules watching your workspace. 12 are firing right now.
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Export</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:bg-surface-2 hover:text-fg">Import</button>
        <button className="rounded-md border border-fg bg-fg px-4 py-1.5 text-[13px] font-semibold text-canvas hover:bg-fg/90">New rule</button>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — lead insight: 12 firing
   ========================================================================= */

function Hero() {
  return (
    <section>
      <EyebrowLabel>Right now</EyebrowLabel>
      <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
        {/* Hero stat */}
        <div className="bg-surface p-8 lg:col-span-1">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-red">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-red" />
            </span>
            firing
          </div>
          <div className="mt-4 mono-num text-[64px] font-semibold leading-none tracking-tighter text-red">12</div>
          <div className="mt-3 text-[14px] text-fg-muted">
            rules tripped, last fire <span className="text-fg">4 minutes ago</span>
          </div>
        </div>

        {/* Supporting stats */}
        <div className="bg-surface p-8">
          <div className="text-[11px] font-mono uppercase tracking-wider text-fg-muted">Healthy</div>
          <div className="mt-4 mono-num text-[36px] font-semibold leading-none tracking-tighter text-green">28</div>
          <div className="mt-3 text-[14px] text-fg-muted">
            evaluating cleanly · avg <span className="mono-num text-fg">8ms</span>
          </div>
        </div>

        <div className="bg-surface p-8">
          <div className="text-[11px] font-mono uppercase tracking-wider text-fg-muted">Not paging</div>
          <div className="mt-4 flex items-baseline gap-3">
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-amber">4</span>
            <span className="text-[14px] text-fg-muted">shadow</span>
            <span className="mono-num text-[36px] font-semibold leading-none tracking-tighter text-fg-dim">3</span>
            <span className="text-[14px] text-fg-muted">disabled</span>
          </div>
          <div className="mt-3 text-[14px] text-fg-muted">paused or evaluating only</div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   RULES SECTION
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

function RulesSection() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <EyebrowLabel>Rules</EyebrowLabel>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">All rules</h2>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-fg-muted">
          <span>{RULES.length} of 47</span>
          <span className="text-fg-dim">·</span>
          <button className="hover:text-fg">sorted by last fired</button>
        </div>
      </div>

      {/* filter */}
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
        <code className="flex-1 min-w-[280px] font-mono text-[13px] text-fg">
          <span className="text-cyan">status</span>
          <span className="text-fg-muted">:</span>
          <span className="text-green">active</span>
          <span className="text-fg-muted"> AND </span>
          <span className="text-cyan">severity</span>
          <span className="text-fg-muted">~=</span>
          <span className="text-green">"P0|P1"</span>
        </code>
        <span className="font-mono text-[11px] text-fg-muted">18 matches</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_72px_60px_72px_88px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-dim">
          <span>Rule</span>
          <span className="text-right">Sev</span>
          <span className="text-right">24h</span>
          <span className="text-right">Last</span>
          <span className="text-right">Status</span>
        </div>
        <div>
          {RULES.map((r) => (
            <RuleRow key={r.id} r={r} />
          ))}
        </div>
        <div className="border-t border-line px-6 py-3 text-[13px] text-fg-muted">
          <a href="#" className="hover:text-fg">Show 31 more rules</a>
        </div>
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
  const rowCls = r.selected ? "bg-surface-2" : "hover:bg-surface-2/60";
  return (
    <div className={`grid grid-cols-[1fr_72px_60px_72px_88px] items-center gap-4 border-t border-line px-6 py-4 text-[14px] ${rowCls}`}>
      <div className="min-w-0">
        <div className="flex items-center gap-2.5">
          {pulse ? (
            <span className="relative flex size-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className={`relative inline-flex size-2 rounded-full ${dot}`} />
            </span>
          ) : (
            <span className={`size-1.5 shrink-0 rounded-full ${dot}`} />
          )}
          <span className={`truncate ${r.status === "disabled" ? "text-fg-dim" : "text-fg"}`}>{r.name}</span>
        </div>
        <div className="mt-1 truncate font-mono text-[11px] text-fg-dim">{r.id}</div>
      </div>
      <span className={`text-right font-mono text-[12px] font-semibold uppercase ${sevText}`}>{r.sev}</span>
      <span className={`mono-num text-right text-[14px] ${r.fires24h > 0 ? "text-fg" : "text-fg-dim"}`}>{r.fires24h}</span>
      <span className="mono-num text-right text-[12px] text-fg-muted">{r.lastFired}</span>
      <span className={`inline-flex items-center justify-center justify-self-end rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${statusPill}`}>
        {r.status}
      </span>
    </div>
  );
}

/* =========================================================================
   EDITOR SECTION
   ========================================================================= */

function EditorSection() {
  return (
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <EyebrowLabel>Editing</EyebrowLabel>
          <div className="mt-2 flex items-center gap-3">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-red" />
            </span>
            <h2 className="text-[20px] font-semibold tracking-tight">5xx error rate &gt; 2%</h2>
            <span className="rounded-full border border-red/40 bg-red/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-red">firing</span>
          </div>
          <div className="mt-2 text-[13px] text-fg-muted">
            <span className="font-mono text-fg-dim">rule_5xx_p0</span> · edited <span className="text-fg">2d ago</span> by <span className="text-fg">perkinsjr</span> · revision <span className="font-mono text-fg-dim">r_18</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Diff</button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[13px] text-fg-muted hover:text-fg">Dry-run</button>
          <button className="rounded-md border border-fg bg-fg px-4 py-1.5 text-[13px] font-semibold text-canvas">Save</button>
        </div>
      </div>

      <div className="space-y-10 rounded-2xl border border-line bg-surface p-8">
        {/* QUERY */}
        <div>
          <EyebrowLabel>Query</EyebrowLabel>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/60">
            <div className="flex items-center justify-between border-b border-line px-4 py-2">
              <div className="flex items-center gap-2 font-mono text-[11px]">
                <button className="rounded border border-fg/40 bg-surface px-2 py-0.5 text-fg">PromQL</button>
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">SQL</button>
                <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">expr</button>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-green">
                  <span className="size-1.5 rounded-full bg-green" />valid
                </span>
                <span className="text-fg-dim">eval 8ms</span>
              </div>
            </div>
            <pre className="overflow-x-auto px-5 py-4 font-mono text-[14px] leading-relaxed">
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
        </div>

        {/* PREVIEW */}
        <div>
          <div className="flex items-baseline justify-between">
            <EyebrowLabel>Live preview</EyebrowLabel>
            <span className="font-mono text-[11px] text-fg-dim">last 6 hours · range 0% – 4.2%</span>
          </div>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/60 p-5">
            <svg viewBox="0 0 580 140" className="w-full">
              {[0, 35, 70, 105].map((y) => (
                <line key={y} x1="20" y1={y + 5} x2="580" y2={y + 5} stroke="var(--color-line)" strokeWidth="0.5" />
              ))}
              <line x1="20" y1="55" x2="580" y2="55" stroke="var(--color-red)" strokeDasharray="4,3" strokeWidth="1" opacity="0.7" />
              <text x="22" y="52" className="fill-red font-mono" fontSize="9">threshold 0.02</text>
              <rect x="240" y="5" width="50" height="115" fill="var(--color-red)" opacity="0.10" />
              <rect x="420" y="5" width="34" height="115" fill="var(--color-red)" opacity="0.10" />
              <rect x="510" y="5" width="65" height="115" fill="var(--color-red)" opacity="0.14" />
              <path
                d="M20,100 L60,98 L100,95 L140,92 L180,80 L220,68 L240,52 L260,42 L280,40 L300,72 L340,90 L380,92 L420,76 L440,52 L454,68 L480,84 L510,46 L540,28 L575,18"
                fill="none"
                stroke="var(--color-fg)"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              {[
                ["−6h", 24],
                ["−4h", 175],
                ["−2h", 330],
                ["−1h", 440],
                ["now", 555],
              ].map(([t, x]) => (
                <text key={t as string} x={x as number} y="135" className="fill-fg-dim font-mono" fontSize="9">{t}</text>
              ))}
            </svg>
            <div className="mt-3 font-mono text-[11px] text-red">3 firing windows in last 6h</div>
          </div>
        </div>

        {/* TIMING */}
        <div>
          <EyebrowLabel>Timing &amp; severity</EyebrowLabel>
          <div className="mt-3 grid grid-cols-3 gap-4">
            <FieldGroup label="Severity">
              <div className="flex gap-1.5">
                {(["P0", "P1", "P2", "P3"] as const).map((s) => (
                  <button
                    key={s}
                    className={`flex-1 rounded-md border px-2 py-2 font-mono text-[12px] font-semibold ${
                      s === "P0" ? "border-red/40 bg-red/[0.10] text-red" : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </FieldGroup>
            <FieldGroup label="For">
              <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2">
                <span className="mono-num flex-1 text-[14px] text-fg">5</span>
                <span className="font-mono text-[11px] text-fg-muted">min</span>
              </div>
            </FieldGroup>
            <FieldGroup label="Evaluate every">
              <div className="flex items-center rounded-md border border-line-strong bg-surface px-3 py-2">
                <span className="mono-num flex-1 text-[14px] text-fg">30</span>
                <span className="font-mono text-[11px] text-fg-muted">sec</span>
              </div>
            </FieldGroup>
          </div>
        </div>

        {/* SCOPE */}
        <div>
          <EyebrowLabel>Scope</EyebrowLabel>
          <div className="mt-3 grid grid-cols-2 gap-4">
            <DropdownPill label="service" value="auth-api" options={["auth-api", "billing-worker", "mail-service", "webhook-dispatcher"]} />
            <DropdownPill label="region" value="all regions" options={["all regions", "iad1", "lhr1", "bom1", "gru1"]} />
            <DropdownPill label="environment" value="production" options={["production", "staging", "preview"]} />
            <DropdownPill label="customer" value="all" options={["all", "fireworks-ai", "cal.com", "midday", "mintlify", "dub", "papermark"]} />
          </div>
        </div>

        {/* ROUTING */}
        <div>
          <EyebrowLabel>Notification routing</EyebrowLabel>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/40">
            <RoutingArrow severity="P0" channels={["pagerduty · on-call", "slack · #unkey-incidents", "sms · primary", "email · ops@"]} tone="red" />
            <RoutingArrow severity="P1" channels={["pagerduty · low-urgency", "slack · #unkey-incidents", "email · ops@"]} tone="amber" />
            <RoutingArrow severity="P2" channels={["slack · #unkey-incidents", "email · ops@"]} tone="amber" />
            <RoutingArrow severity="P3" channels={["slack · #unkey-watch"]} tone="muted" />
          </div>
        </div>

        {/* AUTO-MITIGATION */}
        <div>
          <EyebrowLabel>Auto-mitigation</EyebrowLabel>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/60 p-5">
            <div className="flex items-center gap-3 text-[14px]">
              <span className="font-mono text-[11px] text-fg-muted">on fire →</span>
              <select className="flex-1 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[13px] text-fg focus:border-fg-muted focus:outline-none" defaultValue="drain">
                <option value="none">do nothing (page only)</option>
                <option value="drain">drain traffic from region</option>
                <option value="rollback">rollback to last good version</option>
                <option value="scaleup">scale up + page on-call</option>
                <option value="page">page on-call (skip first responder)</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px] text-fg-dim">
              <span className="rounded-full border border-amber/30 bg-amber/[0.05] px-2 py-0.5 text-amber">drain 50% from affected region</span>
              <span>cooldown <span className="text-fg-muted">15min</span></span>
              <span>·</span>
              <span>last engaged <span className="text-fg-muted">12:46 today</span></span>
            </div>
          </div>
        </div>

        {/* TEST FIRE */}
        <div>
          <EyebrowLabel>Test fire</EyebrowLabel>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/60 p-5">
            <div className="flex items-center gap-3">
              <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] text-fg hover:bg-surface-2">Run test fire</button>
              <span className="text-[13px] text-fg-muted">simulates a fire — sends to test routes only, no on-call disturbed</span>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line lg:grid-cols-3">
              <div className="bg-surface-2 p-4">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-red" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">pagerduty</span>
                </div>
                <div className="mt-2 text-[14px] text-fg">P0 · auth-api · bom1</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">would page perkinsjr (test mode)</div>
              </div>
              <div className="bg-surface-2 p-4">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-fg-muted" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">slack</span>
                </div>
                <div className="mt-2 text-[14px] text-fg">#unkey-test-alerts</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">5xx error rate &gt; 2% [TEST]</div>
              </div>
              <div className="bg-surface-2 p-4">
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-fg-muted" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">email</span>
                </div>
                <div className="mt-2 text-[14px] text-fg">ops@unkey.com</div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">[TEST] [P0] auth-api 5xx spike</div>
              </div>
            </div>
          </div>
        </div>

        {/* ANNOTATIONS */}
        <div>
          <EyebrowLabel>Annotations</EyebrowLabel>
          <div className="mt-3 space-y-2">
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
        </div>

        {/* RECENT FIRES */}
        <div>
          <EyebrowLabel>Recent fires · last 8</EyebrowLabel>
          <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface-2/40">
            <div className="grid grid-cols-[120px_1fr_70px_140px] gap-3 border-b border-line px-5 py-2.5 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              <span>Fired at</span>
              <span>Region</span>
              <span className="text-right">Duration</span>
              <span>Acknowledged</span>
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
              <div key={i} className="grid grid-cols-[120px_1fr_70px_140px] items-center gap-3 border-t border-line px-5 py-3 text-[13px] hover:bg-surface">
                <span className="mono-num text-[12px] text-fg-dim">{r.ts}</span>
                <span className={`truncate font-mono text-[13px] ${r.hot ? "text-red" : "text-fg-muted"}`}>{r.region}</span>
                <span className="mono-num text-right text-[12px] text-fg-muted">{r.dur}</span>
                <span className="flex items-center gap-2 truncate">
                  <img src={r.av} alt={r.who} className="!size-4" />
                  <span className={`truncate text-[12px] ${r.hot ? "text-fg" : "text-fg-muted"}`}>{r.who}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function EyebrowLabel({ children }: { children: React.ReactNode }) {
  return <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">{children}</div>;
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</div>
      {children}
    </div>
  );
}

function DropdownPill({ label, value, options }: { label: string; value: string; options: string[] }) {
  return (
    <label className="flex flex-col">
      <span className="mb-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</span>
      <select
        defaultValue={value}
        className="rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-[13px] text-fg focus:border-fg-muted focus:outline-none"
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
    <div className="flex items-center gap-3 border-b border-line px-5 py-3 last:border-b-0">
      <span className={`inline-flex w-10 justify-center rounded-md border px-2 py-1 font-mono text-[11px] font-semibold ${sevCls}`}>
        {severity}
      </span>
      <span className="font-mono text-[15px] leading-none text-fg-dim">→</span>
      <div className="flex flex-wrap items-center gap-1.5">
        {channels.map((c) => (
          <span key={c} className="rounded border border-line-strong bg-surface px-2 py-0.5 font-mono text-[11px] text-fg-muted">
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

function Annotation({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[100px_1fr] items-center gap-3 rounded-md border border-line bg-surface-2/60 px-4 py-3">
      <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{label}</span>
      <code className="truncate font-mono text-[13px] text-fg">{value}</code>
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
    <section>
      <div className="mb-4 flex items-end justify-between">
        <div>
          <EyebrowLabel>Templates</EyebrowLabel>
          <h2 className="mt-2 text-[20px] font-semibold tracking-tight">Start from a pattern</h2>
          <p className="mt-1 text-[13px] text-fg-muted">8 of 24 known patterns</p>
        </div>
        <a href="#" className="text-[13px] text-fg-muted hover:text-fg">Browse library →</a>
      </div>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {tpls.map((t) => (
          <button key={t.name} className="bg-surface p-6 text-left hover:bg-surface-2">
            <div className="flex items-center gap-3">
              <span className="grid size-8 place-items-center rounded-md border border-line-strong bg-surface-2 text-fg-muted">
                <TplIcon kind={t.icon} />
              </span>
              <span className="text-[15px] font-medium text-fg">{t.name}</span>
            </div>
            <div className="mt-3 font-mono text-[11px] text-fg-muted">{t.desc}</div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[11px] text-fg-dim">used 14× here</span>
              <span className="font-mono text-[11px] text-cyan">use →</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

function TplIcon({ kind }: { kind: string }) {
  const c = { width: "14", height: "14", viewBox: "0 0 16 16", fill: "currentColor" } as const;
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
