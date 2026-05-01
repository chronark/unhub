import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/advisor")({
  component: AdvisorPage,
});

function AdvisorPage() {
  return (
    <>
      <Header />
      <Scorecard />
      <KpiStrip />
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_300px]">
        <div className="flex min-w-0 flex-col gap-5">
          <Section title="Cost" sub="5 recommendations · est. $188/mo" tone="cyan" count={5}>
            {COST_RECS.map((r, i) => <RecCard key={i} r={r} />)}
          </Section>
          <Section title="Security" sub="4 recommendations · 1 amber" tone="amber" count={4}>
            {SECURITY_RECS.map((r, i) => <RecCard key={i} r={r} />)}
          </Section>
          <Section title="Performance" sub="3 recommendations" tone="fg" count={3}>
            {PERF_RECS.map((r, i) => <RecCard key={i} r={r} />)}
          </Section>
          <Section title="Reliability" sub="2 recommendations · 1 critical" tone="red" count={2}>
            {RELIABILITY_RECS.map((r, i) => <RecCard key={i} r={r} />)}
          </Section>
          <ResolvedStrip />
        </div>
        <aside className="flex flex-col gap-4">
          <Settings />
          <Compliance />
        </aside>
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Advisor</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Advisor</h1>
        <p className="mt-1.5 text-sm text-fg-muted">
          Optimization recommendations across cost, security, performance, and reliability ·{" "}
          <strong className="text-fg">12</strong> open ·{" "}
          <strong className="text-fg">$187/mo</strong> estimated savings
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Subscribe digest</button>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Export PDF</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Run scan now</button>
      </div>
    </section>
  );
}

function Gauge({ value, max = 100, size = 92, label, sub }: { value: number; max?: number; size?: number; label: string; sub?: string }) {
  const r = (size - 12) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circ = 2 * Math.PI * r;
  const dash = (value / max) * circ;
  const color = value >= 80 ? "var(--color-green)" : value >= 60 ? "var(--color-amber)" : "var(--color-red)";
  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={cx} cy={cy} r={r} stroke="var(--color-surface-2)" strokeWidth="6" fill="none" />
          <circle
            cx={cx}
            cy={cy}
            r={r}
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={`${dash} ${circ}`}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="mono-num text-[22px] font-semibold leading-none tracking-tighter text-fg">{value}</span>
          <span className="font-mono text-[9px] text-fg-dim">/{max}</span>
        </div>
      </div>
      <span className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      {sub && <span className="font-mono text-[10px] text-fg-dim">{sub}</span>}
    </div>
  );
}

function Scorecard() {
  return (
    <section className="mb-4 grid grid-cols-1 gap-4 rounded-xl border border-line bg-gradient-to-b from-surface-2 to-surface px-6 py-5 lg:grid-cols-[280px_1fr]">
      <div className="flex flex-col items-center justify-center gap-2 border-r border-line pr-6 lg:items-start">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Workspace score</div>
        <div className="flex items-center gap-4">
          <Gauge value={78} size={108} label="" />
          <div>
            <div className="mono-num text-[42px] font-semibold leading-none tracking-tighter text-fg">78<span className="ml-px text-[16px] font-normal text-fg-muted">/100</span></div>
            <div className="mt-1 font-mono text-[11px] text-green">↑ 4 pts vs last scan</div>
            <div className="mt-2 text-[11px] text-fg-muted">Above industry median (72)</div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Gauge value={68} label="cost" sub="−$187 possible" />
        <Gauge value={84} label="security" sub="2 amber" />
        <Gauge value={82} label="performance" sub="1 hotspot" />
        <Gauge value={74} label="reliability" sub="1 critical" />
      </div>
    </section>
  );
}

function KpiStrip() {
  const items = [
    { lbl: "Estimated savings", v: "$187", unit: "/mo", delta: "across 5 cost wins", up: true },
    { lbl: "Open recommendations", v: "12", delta: "4 cost · 4 sec · 3 perf · 2 rel" },
    { lbl: "Critical", v: "1", delta: "Datadog drain failing 4h", color: "red" as const },
    { lbl: "Resolved · 30d", v: "23", delta: "$418 saved cumulative", up: true },
  ];
  return (
    <section className="mb-2 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
      {items.map((k) => (
        <div key={k.lbl} className="relative flex min-h-[92px] flex-col gap-1.5 bg-surface px-4 py-4">
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{k.lbl}</span>
          <span className={`mono-num text-[24px] font-semibold leading-none tracking-tighter ${k.color === "red" ? "text-red" : ""}`}>
            {k.v}
            {k.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{k.unit}</span>}
          </span>
          <span className={`mono-num text-[11px] ${k.up ? "text-green" : k.color === "red" ? "text-red" : "text-fg-muted"}`}>{k.delta}</span>
        </div>
      ))}
    </section>
  );
}

function Section({ title, sub, tone, count, children }: { title: string; sub: string; tone: "cyan" | "amber" | "fg" | "red"; count: number; children: React.ReactNode }) {
  const tonecls =
    tone === "cyan" ? "text-cyan border-cyan/40" :
    tone === "amber" ? "text-amber border-amber/40" :
    tone === "red" ? "text-red border-red/40" :
    "text-fg border-line-strong";
  return (
    <section>
      <div className="mb-3 flex items-end justify-between">
        <div className="flex items-center gap-3">
          <span className={`inline-flex size-7 shrink-0 items-center justify-center rounded-md border bg-surface font-mono text-xs font-semibold uppercase ${tonecls}`}>{count}</span>
          <div>
            <h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>
            <div className="mt-0.5 text-[11px] text-fg-muted">{sub}</div>
          </div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Configure {title.toLowerCase()} →</a>
      </div>
      <div className="grid grid-cols-1 gap-3">{children}</div>
    </section>
  );
}

type Severity = "info" | "warn" | "crit" | "applied";
type Rec = {
  sev: Severity;
  title: React.ReactNode;
  desc: React.ReactNode;
  impact: { label: string; value: string; tone?: "green" | "amber" | "red" };
  actions: Array<{ label: string; primary?: boolean }>;
  preview?: React.ReactNode;
};

function sevBadge(s: Severity) {
  const m: Record<Severity, { label: string; cls: string }> = {
    info: { label: "info", cls: "border-line-strong bg-surface-2 text-fg-muted" },
    warn: { label: "warn", cls: "border-amber/40 bg-amber/10 text-amber" },
    crit: { label: "critical", cls: "border-red/40 bg-red/10 text-red" },
    applied: { label: "applied", cls: "border-green/40 bg-green/10 text-green" },
  };
  const b = m[s];
  return <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${b.cls}`}>{b.label}</span>;
}

function RecCard({ r }: { r: Rec }) {
  const isApplied = r.sev === "applied";
  return (
    <div className={`rounded-xl border ${r.sev === "crit" ? "border-red/35 bg-red/[0.025]" : r.sev === "warn" ? "border-amber/30 bg-amber/[0.02]" : "border-line bg-surface"} px-5 py-4`}>
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {sevBadge(r.sev)}
        <h3 className={`text-[13.5px] font-semibold ${isApplied ? "text-fg-dim line-through" : "text-fg"}`}>{r.title}</h3>
        {isApplied && <span className="font-mono text-[14px] leading-none text-green">✓</span>}
      </div>
      <p className={`text-[12px] leading-relaxed ${isApplied ? "text-fg-dim" : "text-fg-muted"}`}>{r.desc}</p>
      {r.preview && <div className="mt-3">{r.preview}</div>}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{r.impact.label}</span>
          <span className={`mono-num text-[13.5px] font-semibold ${
            r.impact.tone === "green" ? "text-green" :
            r.impact.tone === "amber" ? "text-amber" :
            r.impact.tone === "red" ? "text-red" :
            "text-fg"
          }`}>{r.impact.value}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {r.actions.map((a, i) => (
            <button
              key={i}
              className={`rounded-md px-2.5 py-1 text-[11px] ${a.primary ? "border border-fg bg-fg font-semibold text-canvas hover:bg-fg/90" : "border border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"}`}
              disabled={isApplied}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function KeysPreview() {
  const keys: Array<[string, string, string]> = [
    ["k_4mKfJaQwLp", "training · us-east-1", "47d"],
    ["k_old_2pLwSm", "ci-runner · idle", "92d"],
    ["k_8nR2TqVcXz", "deprecated-sdk · v0.4", "184d"],
    ["k_1aBcDeFgHi", "preview · pr-117", "62d"],
  ];
  return (
    <div className="rounded-lg border border-line bg-surface-2/40 px-3 py-2">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] text-fg-muted">
        <span>showing 4 of 412</span>
        <a href="#" className="text-fg-dim hover:text-fg">See all →</a>
      </div>
      {keys.map(([id, ctx, age]) => (
        <div key={id} className="grid grid-cols-[16px_140px_1fr_60px] items-center gap-2 border-t border-line py-1 text-xs first:border-t-0">
          <input type="checkbox" className="size-3 accent-fg" defaultChecked />
          <code className="font-mono text-[11px] text-fg">{id}</code>
          <span className="truncate font-mono text-[10px] text-fg-muted">{ctx}</span>
          <span className="mono-num text-right text-[10px] text-fg-dim">unused {age}</span>
        </div>
      ))}
    </div>
  );
}

function NamespacePreview() {
  const ns: Array<[string, string, string]> = [
    ["ns_pricing_drafts", "0 reads · 14d", "$4.20"],
    ["ns_legacy_v0", "0 reads · 41d", "$6.80"],
    ["ns_test_seed", "0 reads · 28d", "$3.10"],
    ["ns_csat_archive", "0 reads · 32d", "$5.40"],
  ];
  return (
    <div className="rounded-lg border border-line bg-surface-2/40 px-3 py-2">
      {ns.map(([n, meta, cost]) => (
        <div key={n} className="grid grid-cols-[1fr_140px_60px] items-center gap-2 border-t border-line py-1 text-xs first:border-t-0">
          <code className="font-mono text-[11px] text-fg">{n}</code>
          <span className="font-mono text-[10px] text-fg-muted">{meta}</span>
          <span className="mono-num text-right text-[11px] text-fg-muted">{cost}</span>
        </div>
      ))}
      <div className="mt-1 flex justify-between border-t border-line pt-1.5 font-mono text-[10px] text-fg-dim">
        <span>4 of 8</span>
        <a href="#" className="hover:text-fg">View all →</a>
      </div>
    </div>
  );
}

function DDLPreview() {
  return (
    <pre className="overflow-x-auto rounded-lg border border-line bg-surface-2/60 p-3 font-mono text-[11px] leading-[1.7] text-fg-muted">
      <span className="text-fg-dim">-- proposed DDL · events-clickhouse</span>{"\n"}
      <span className="text-cyan">CREATE INDEX</span> idx_events_created_at{"\n"}
      <span className="text-cyan">  ON</span> events (<span className="text-amber">created_at</span>){"\n"}
      <span className="text-cyan">  WHERE</span> created_at <span className="text-fg-muted">&gt;=</span> <span className="text-amber">'2026-04-01'</span>;{"\n"}
      <span className="text-fg-dim">-- est. impact: −820ms p99 on top dashboard query</span>
    </pre>
  );
}

const COST_RECS: Rec[] = [
  {
    sev: "warn",
    title: "412 keys haven't been used in 30 days",
    desc: <>Out of 1,847 active keys, 412 have not verified once in the last 30 days. Archive to free up identity slots and reduce <code className="font-mono text-fg">key.verify</code> overhead. Keys can be restored from the archive within 90 days.</>,
    impact: { label: "monthly savings", value: "$48", tone: "green" },
    actions: [{ label: "Review" }, { label: "Archive selected", primary: true }],
    preview: <KeysPreview />,
  },
  {
    sev: "info",
    title: "8 KV namespaces with 0 reads in 14 days",
    desc: <>These namespaces contain stored values but have not been read since you last verified them. Total stored size: 14.8 MB. Deletion is reversible for 30 days from snapshot.</>,
    impact: { label: "monthly savings", value: "$32", tone: "green" },
    actions: [{ label: "Review" }, { label: "Delete", primary: true }],
    preview: <NamespacePreview />,
  },
  {
    sev: "warn",
    title: "Egress to ap-south-1 is 5× higher than other regions",
    desc: <>bom1 sent 412 GB to <code className="font-mono text-fg">auth-cache · iad</code> in the last 30d — likely a missing regional cache replica. Cross-region traffic is billed at 4× rate.</>,
    impact: { label: "monthly impact", value: "$78", tone: "amber" },
    actions: [{ label: "Investigate", primary: true }, { label: "Dismiss" }],
  },
  {
    sev: "info",
    title: "Audit retention is 90 days but most queries cover < 30 days",
    desc: <>Of 1,247 audit queries in the last 30d, 96% queried windows shorter than 30 days. Reducing retention to 30d keeps the same query coverage and reduces ClickHouse storage by 14.2 GB.</>,
    impact: { label: "monthly savings", value: "$24", tone: "green" },
    actions: [{ label: "Configure retention", primary: true }, { label: "Dismiss" }],
  },
  {
    sev: "info",
    title: "Datadog drain forwarding 3.2M events/day; 84% are health checks",
    desc: <>The default forwarder ships every event to Datadog. A simple filter (<code className="font-mono text-fg">path != /healthz</code>) drops noise without affecting alerting.</>,
    impact: { label: "monthly savings", value: "$84", tone: "green" },
    actions: [{ label: "Apply filter", primary: true }, { label: "Customize" }],
  },
];

const SECURITY_RECS: Rec[] = [
  {
    sev: "warn",
    title: <>Member <code className="font-mono">Flo4604</code> doesn't have 2FA enabled</>,
    desc: <>Flo has admin scope on <strong className="text-fg">production</strong> and <strong className="text-fg">billing</strong> resources. SSO is configured but 2FA is not enforced. SOC 2 §CC6.1 requires MFA on privileged accounts.</>,
    impact: { label: "risk", value: "elevated", tone: "amber" },
    actions: [{ label: "Force enrollment", primary: true }, { label: "Send reminder" }],
  },
  {
    sev: "warn",
    title: <>API token <code className="font-mono">uk_root_xxx</code> hasn't rotated in 187 days</>,
    desc: <>Best practice is to rotate root keys every 90 days. This token was used to issue 142 keys this month. Rotating now will not interrupt running workloads — old token has a 24h overlap window.</>,
    impact: { label: "risk", value: "moderate", tone: "amber" },
    actions: [{ label: "Rotate now", primary: true }, { label: "Schedule" }],
  },
  {
    sev: "warn",
    title: <><code className="font-mono">VAULT_TOKEN</code> expiring in 6 days</>,
    desc: <>Used by 3 services (auth-api, billing-worker, webhook-dispatcher). Rotation triggers a rolling restart with 0 downtime. Last rotated 184 days ago.</>,
    impact: { label: "risk", value: "expires soon", tone: "amber" },
    actions: [{ label: "Rotate now", primary: true }, { label: "Snooze 24h" }],
  },
  {
    sev: "info",
    title: "1 webhook endpoint signed with weak secret (8 chars)",
    desc: <>Endpoint <code className="font-mono text-fg">https://hooks.midday.com/unkey</code> uses an 8-character HMAC secret. Recommendation is ≥ 32 characters of high entropy.</>,
    impact: { label: "risk", value: "low", tone: "amber" },
    actions: [{ label: "Regenerate", primary: true }, { label: "Notify owner" }],
  },
];

const PERF_RECS: Rec[] = [
  {
    sev: "info",
    title: <>Database <code className="font-mono">prod-postgres-iad</code> cache hit rate is 78%</>,
    desc: <>Cache hit rate has dropped over 7 days (from 94% to 78%). <code className="font-mono text-fg">shared_buffers</code> is currently 1 GB on a 16 GB instance. Increase to 2 GB to restore hot-set residency.</>,
    impact: { label: "perf gain", value: "+12% qps", tone: "green" },
    actions: [{ label: "Apply (1m restart)", primary: true }, { label: "Analyze" }],
  },
  {
    sev: "info",
    title: <>Top slow query in <code className="font-mono">events-clickhouse</code> could benefit from a partial index on <code className="font-mono">created_at</code></>,
    desc: <>Query for the dashboard "Top routes by traffic" runs in 1.2s p99. A partial index on rows from the last 30 days reduces scan from 412M to 18M rows.</>,
    impact: { label: "p99", value: "−820ms", tone: "green" },
    actions: [{ label: "Preview DDL" }, { label: "Apply", primary: true }],
    preview: <DDLPreview />,
  },
  {
    sev: "warn",
    title: <>p99 on <code className="font-mono">POST /v1/keys.verify</code> in ap-south-1 is 147ms vs 71ms global</>,
    desc: <>bom1 latency is consistently 76ms above the rest. Likely cross-region call to <code className="font-mono text-fg">auth-cache · iad</code>. Consider deploying a read replica in ap-south-1.</>,
    impact: { label: "p99", value: "−76ms", tone: "green" },
    actions: [{ label: "Open route", primary: true }, { label: "Provision replica" }],
  },
];

const RELIABILITY_RECS: Rec[] = [
  {
    sev: "crit",
    title: <>Drain "Datadog production" failing for 4h · backlog at 84,217 events</>,
    desc: <>Auth error from Datadog API since <code className="font-mono text-fg">10:18 UTC</code>. Buffer at 64% of disk allocation; will start dropping events in ~2h. Last successful flush at 06:14 UTC.</>,
    impact: { label: "severity", value: "critical", tone: "red" },
    actions: [{ label: "Re-auth", primary: true }, { label: "Pause drain" }, { label: "Open Datadog" }],
  },
  {
    sev: "warn",
    title: <>Database <code className="font-mono">staging-mysql</code> replication lag elevated · last 6h</>,
    desc: <>Replica <code className="font-mono text-fg">staging-mysql-replica-1</code> is 14s behind the primary, up from 0.4s baseline. CPU on replica is 92% sustained. Consider scaling up or rebalancing read traffic.</>,
    impact: { label: "severity", value: "elevated", tone: "amber" },
    actions: [{ label: "Scale up", primary: true }, { label: "Investigate" }],
  },
];

function ResolvedStrip() {
  const wins: Array<[string, string]> = [
    ["Archived 287 stale keys", "saved $34/mo · 12d ago"],
    ["Rotated all expiring tokens", "5 tokens · 7d ago"],
    ["Right-sized eu-west-1 instance", "saved $112/mo · 21d ago"],
    ["Enabled 2FA workspace-wide", "11 members · 26d ago"],
  ];
  return (
    <section className="rounded-xl border border-green/20 bg-green/[0.02] px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-6 items-center justify-center rounded-md border border-green/40 bg-green/15 font-mono text-[12px] text-green">✓</span>
          <h3 className="text-[13px] font-semibold text-fg">Recently resolved</h3>
          <span className="rounded border border-green/40 bg-green/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-green">23 in 30d</span>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">View archive →</a>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
        {wins.map(([title, sub]) => (
          <div key={title} className="rounded-lg border border-line bg-surface px-3 py-2.5">
            <div className="text-[12px] font-medium text-fg">{title}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-muted">{sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Settings() {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">
        Settings
        <a href="#" className="text-[11px] font-normal text-fg-muted hover:text-fg">All →</a>
      </h4>
      <div className="space-y-3.5 text-[12px]">
        <div>
          <div className="mb-1 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">Aggressiveness</span>
            <span className="font-mono text-[11px] text-fg">balanced</span>
          </div>
          <div className="flex h-1 overflow-hidden rounded bg-surface-2">
            <span className="block w-1/3 bg-fg-muted" />
            <span className="block w-1/3 bg-fg" />
            <span className="block w-1/3 bg-surface-2" />
          </div>
          <div className="mt-1 flex justify-between font-mono text-[9px] text-fg-dim">
            <span>conservative</span><span>balanced</span><span>aggressive</span>
          </div>
        </div>
        <div className="grid grid-cols-[1fr_28px] items-center gap-2 border-t border-line pt-3">
          <div>
            <div className="text-fg">Weekly digest</div>
            <div className="font-mono text-[10px] text-fg-muted">andreas@unkey.com · Mondays 9am</div>
          </div>
          <span className="inline-flex h-3.5 w-7 justify-end rounded-full bg-green/30 p-px">
            <span className="size-[12px] rounded-full bg-green" />
          </span>
        </div>
        <div className="grid grid-cols-[1fr_28px] items-center gap-2 border-t border-line pt-3">
          <div>
            <div className="text-fg">Auto-apply low-risk</div>
            <div className="font-mono text-[10px] text-fg-muted">archive only after 30d unused</div>
          </div>
          <span className="inline-flex h-3.5 w-7 rounded-full bg-surface-2 border border-line-strong p-px">
            <span className="size-[12px] rounded-full bg-fg-muted" />
          </span>
        </div>
        <div className="border-t border-line pt-3">
          <div className="mb-1 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Excluded resources</div>
          <div className="flex flex-wrap gap-1.5">
            {["k_root_*", "ns_compliance_*", "audit-archive"].map((t) => (
              <span key={t} className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted">{t}</span>
            ))}
            <button className="rounded border border-dashed border-line-strong px-1.5 py-px font-mono text-[10px] text-fg-dim hover:text-fg">+ add</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Compliance() {
  const items: Array<[string, string, "ok" | "amber" | "red", string]> = [
    ["SOC 2 type II", "108 / 112 controls", "ok", "97%"],
    ["GDPR · DPA", "12 / 14 sub-processors", "amber", "85%"],
    ["ISO 27001", "in progress · audit Q3", "amber", "62%"],
    ["HIPAA BAA", "not in scope", "ok", "—"],
  ];
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4">
      <h4 className="mb-3 flex items-center justify-between text-[12px] font-semibold">
        Compliance
        <Link to="/security" className="text-[11px] font-normal text-fg-muted hover:text-fg">Security →</Link>
      </h4>
      {items.map(([name, sub, state, pct]) => (
        <div key={name} className="grid grid-cols-[1fr_50px] items-center gap-2 border-t border-line py-2 text-xs first:border-t-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={`size-1.5 rounded-full ${state === "ok" ? "bg-green" : state === "amber" ? "bg-amber" : "bg-red"}`} />
              <span className="text-fg">{name}</span>
            </div>
            <div className="mt-0.5 truncate font-mono text-[10px] text-fg-muted">{sub}</div>
          </div>
          <span className={`mono-num text-right text-[11px] ${state === "ok" ? "text-fg" : state === "amber" ? "text-amber" : "text-red"}`}>{pct}</span>
        </div>
      ))}
      <div className="mt-3 flex gap-2 border-t border-line pt-3">
        <Link to="/app/audit" className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-center text-[11px] text-fg-muted hover:bg-surface-2">Audit log</Link>
        <a href="#" className="flex-1 rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-center text-[11px] text-fg-muted hover:bg-surface-2">Reports</a>
      </div>
    </div>
  );
}
