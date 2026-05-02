import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/access")({
  component: AccessPage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function AccessPage() {
  return (
    <div className="flex min-w-0 flex-col gap-6">
      <Header />
      <KpiStrip />
      <ApplicationsGrid />
      <PolicyEditor />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_360px]">
        <LiveDecisionsFeed />
        <IdentityProviders />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.2fr_1fr]">
        <DevicesTable />
        <JitRequests />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <RiskScoring />
        <AuditTrail />
      </div>
      <FailureMode />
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
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Access</span>
        </div>
        <div className="flex items-center gap-3">
          <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Access</h1>
          <span className="size-2 rounded-full bg-green ring-3 ring-green/15" />
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">enforcing · fail-closed</span>
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>Zero-trust identity-aware proxy</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">47</span> applications protected</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">4.2k</span> authenticated sessions</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">12</span> policies</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <Link to="/app/tunnels" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">↗ Tunnels</Link>
        <Link to="/app/settings/sso" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⚙ SSO settings</Link>
        <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">+ New policy</button>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">+ Protect app</button>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k = [
    { lbl: "Apps protected", v: "47", delta: "12 HTTP · 8 SSH · 3 RDP · 4 DB", up: true, spark: "M0,18 L20,17 L40,15 L60,13 L80,11" },
    { lbl: "Auth sessions", v: "4.2", unit: "k", delta: "↑ 8% vs yesterday", up: true, spark: "M0,18 L20,15 L40,12 L60,10 L80,7" },
    { lbl: "Block events · 24h", v: "412", delta: "geo + device + MFA", color: "amber" as const, spark: "M0,18 L20,17 L40,16 L60,12 L80,8" },
    { lbl: "Identity providers", v: "3", delta: "Okta primary · 1 sync warn", spark: "M0,16 L20,16 L40,16 L60,16 L80,16" },
    { lbl: "Devices enrolled", v: "47", delta: "1 posture warning", color: "amber" as const, spark: "M0,16 L20,15 L40,15 L60,15 L80,14" },
    { lbl: "Policy eval/sec", v: "412", delta: "p99 0.8ms · edge", spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
  ];
  return (
    <section className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-6">
      {k.map((x) => (
        <div key={x.lbl} className="relative bg-surface px-5 py-4 hover:bg-surface-2">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">{x.lbl}</div>
          <div className={`mono-num mt-1.5 text-[22px] font-semibold tracking-tighter ${x.color === "amber" ? "text-amber" : ""}`}>
            {x.v}{x.unit && <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">{x.unit}</span>}
          </div>
          <div className={`mono-num mt-0.5 text-[10px] ${x.up ? "text-green" : x.color === "amber" ? "text-amber" : "text-fg-muted"}`}>{x.delta}</div>
          <svg className="absolute bottom-3 right-3.5 h-6 w-14" viewBox="0 0 80 22"><path d={x.spark} fill="none" stroke={x.color === "amber" ? "var(--color-amber)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   APPLICATIONS GRID
   ========================================================================= */

type Proto = "HTTP" | "SSH" | "RDP" | "VNC" | "DB-bastion" | "K8s" | "Custom-TCP";

type App = {
  name: string;
  hostname: string;
  proto: Proto;
  backend: { label: string; to: "/app/tunnels" | "/app/network" };
  policy: string;
  policyTone: "muted" | "purple" | "amber" | "cyan" | "green";
  users: number;
  status: "active" | "idle" | "warn";
  pulse?: boolean;
  notes?: string;
};

const APPS: App[] = [
  { name: "internal-grafana", hostname: "grafana.internal", proto: "HTTP", backend: { label: "tun_4mKfJa", to: "/app/tunnels" }, policy: "engineering", policyTone: "purple", users: 47, status: "active", pulse: true, notes: "1 active session" },
  { name: "k8s-prod", hostname: "kube.internal", proto: "K8s", backend: { label: "tun_8nR2Tq", to: "/app/tunnels" }, policy: "sr-engineers", policyTone: "amber", users: 8, status: "active" },
  { name: "prod-postgres", hostname: "db.internal", proto: "DB-bastion", backend: { label: "tun_zk4Kx7", to: "/app/tunnels" }, policy: "on-call · JIT", policyTone: "cyan", users: 4, status: "active" },
  { name: "internal-jira", hostname: "jira.internal", proto: "HTTP", backend: { label: "tun_5xVnPl", to: "/app/tunnels" }, policy: "allhands", policyTone: "muted", users: 84, status: "active" },
  { name: "wiki-confluence", hostname: "wiki.internal", proto: "HTTP", backend: { label: "tun_9wQrKn", to: "/app/tunnels" }, policy: "allhands", policyTone: "muted", users: 84, status: "active" },
  { name: "ssh-bastion", hostname: "bastion.internal", proto: "SSH", backend: { label: "10.0.99.0/24", to: "/app/network" }, policy: "engineering + device-trust", policyTone: "purple", users: 18, status: "active" },
  { name: "billing-admin", hostname: "billing-admin.internal", proto: "HTTP", backend: { label: "tun_billing", to: "/app/tunnels" }, policy: "finance + 1Password", policyTone: "amber", users: 4, status: "active" },
  { name: "support-readonly", hostname: "support.internal", proto: "HTTP", backend: { label: "tun_support", to: "/app/tunnels" }, policy: "support + 2FA", policyTone: "muted", users: 12, status: "active" },
  { name: "legacy-rdp-windows", hostname: "rdp.internal", proto: "RDP", backend: { label: "tun_rdp", to: "/app/tunnels" }, policy: "sr-engineers + auditor", policyTone: "amber", users: 3, status: "idle" },
  { name: "vault-ui", hostname: "vault.internal", proto: "HTTP", backend: { label: "tun_1aBcDe", to: "/app/tunnels" }, policy: "sr-engineers", policyTone: "amber", users: 8, status: "active" },
  { name: "ci-runner-vnc", hostname: "ci-vnc.internal", proto: "VNC", backend: { label: "tun_2pLwSm", to: "/app/tunnels" }, policy: "engineering", policyTone: "purple", users: 11, status: "idle" },
  { name: "metabase", hostname: "metabase.internal", proto: "HTTP", backend: { label: "tun_metabase", to: "/app/tunnels" }, policy: "data + analytics", policyTone: "cyan", users: 22, status: "active" },
  { name: "kafka-control", hostname: "kafka.internal", proto: "Custom-TCP", backend: { label: "10.0.5.0/24", to: "/app/network" }, policy: "sr-engineers · scoped", policyTone: "amber", users: 6, status: "active" },
  { name: "redis-bastion", hostname: "redis-bastion.internal", proto: "DB-bastion", backend: { label: "tun_3xQv9L", to: "/app/tunnels" }, policy: "on-call · JIT only", policyTone: "cyan", users: 4, status: "warn", notes: "JIT only" },
];

function ApplicationsGrid() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Applications</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 of 47 protected · click any to edit policy or view sessions</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
            {[["all", "47", true], ["HTTP", "23"], ["SSH", "8"], ["DB", "4"], ["RDP", "3"]].map(([l, n, a]) => (
              <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-[11px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                {l as string}<span className="font-mono text-[10px] text-fg-dim">{n as string}</span>
              </button>
            ))}
          </div>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">+ App</button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {APPS.map((a) => <AppCard key={a.name} a={a} />)}
      </div>
    </section>
  );
}

function AppCard({ a }: { a: App }) {
  const protoCls: Record<Proto, string> = {
    HTTP: "border-cyan/30 bg-cyan/[0.05] text-cyan",
    SSH: "border-green/30 bg-green/[0.05] text-green",
    RDP: "border-amber/30 bg-amber/[0.05] text-amber",
    VNC: "border-amber/30 bg-amber/[0.05] text-amber",
    "DB-bastion": "border-purple/30 bg-purple/[0.05] text-purple",
    K8s: "border-blue/30 bg-blue/[0.05] text-blue",
    "Custom-TCP": "border-line-strong bg-surface-2 text-fg-muted",
  };
  const policyCls = {
    purple: "border-purple/30 bg-purple/[0.05] text-purple",
    amber: "border-amber/30 bg-amber/[0.05] text-amber",
    cyan: "border-cyan/30 bg-cyan/[0.05] text-cyan",
    green: "border-green/30 bg-green/[0.05] text-green",
    muted: "border-line-strong bg-surface-2 text-fg-muted",
  } as const;
  const statusDot =
    a.status === "active" ? "bg-green" :
    a.status === "warn" ? "bg-amber" :
    "bg-fg-dim";
  return (
    <div className="bg-surface px-4 py-3.5 hover:bg-surface-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`relative flex size-1.5 shrink-0`}>
            {a.pulse && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />}
            <span className={`relative inline-flex size-1.5 rounded-full ${a.pulse ? "bg-cyan" : statusDot}`} />
          </span>
          <span className="truncate text-[12.5px] font-medium text-fg">{a.name}</span>
        </div>
        <span className={`shrink-0 rounded border px-1 py-px font-mono text-[9px] uppercase tracking-wider ${protoCls[a.proto]}`}>{a.proto}</span>
      </div>
      <div className="mt-1.5 truncate font-mono text-[10.5px] text-fg-muted">{a.hostname}</div>
      <div className="mt-2.5 grid grid-cols-2 gap-y-1.5 text-[10px]">
        <span className="font-mono text-fg-dim uppercase tracking-wider">backend</span>
        <Link to={a.backend.to} className="truncate text-right font-mono text-fg-muted hover:text-fg">{a.backend.label}</Link>

        <span className="font-mono text-fg-dim uppercase tracking-wider">policy</span>
        <span className={`truncate text-right rounded border px-1 py-px font-mono ${policyCls[a.policyTone]}`}>{a.policy}</span>

        <span className="font-mono text-fg-dim uppercase tracking-wider">users</span>
        <span className="mono-num text-right font-mono text-fg-muted">{a.users}</span>
      </div>
      {a.pulse && (
        <div className="mt-2.5 flex items-center gap-1.5 rounded border border-cyan/30 bg-cyan/[0.04] px-2 py-1 font-mono text-[10px] text-cyan">
          <img src={AV.chronark} alt="chronark" className="!size-3.5" />
          <span className="truncate">chronark · live now</span>
        </div>
      )}
      {a.notes && !a.pulse && (
        <div className="mt-2.5 truncate font-mono text-[10px] text-fg-dim">{a.notes}</div>
      )}
    </div>
  );
}

/* =========================================================================
   POLICY EDITOR
   ========================================================================= */

function PolicyEditor() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-purple ring-3 ring-purple/15" />
          <div>
            <h3 className="text-[13px] font-medium">Policy editor — engineering</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              Applied to <span className="text-fg">12 apps</span> · last edited <span className="text-fg-muted">26m ago</span> by <span className="text-fg">chronark</span> · revision <code className="font-mono text-[10px] text-fg-dim">r_847</code>
            </div>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <label className="flex items-center gap-2 text-[11px] text-fg-muted">
            <span className="relative inline-flex h-4 w-7 items-center rounded-full bg-cyan/30">
              <span className="inline-block size-3 translate-x-3.5 rounded-full bg-cyan transition-transform" />
            </span>
            <span className="font-mono text-cyan">shadow mode</span>
          </label>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">↻ Roll back</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">⇄ Test</button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">Save draft</button>
          <button className="rounded-md border border-fg bg-fg px-2.5 py-1 text-[11px] font-semibold text-canvas">Promote</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]">
        <ConditionsPane />
        <SimulatorPane />
      </div>
    </section>
  );
}

type CondType = "Identity" | "Group" | "IP" | "Country" | "Device" | "Time" | "MFA" | "Service-token" | "Risk-score";

type Cond = {
  join?: "AND" | "OR";
  type: CondType;
  op: string;
  value: string;
  detail?: string;
};

const CONDS: Cond[] = [
  { type: "Group", op: "is in", value: "engineering", detail: "synced from Okta · 24 members" },
  { join: "AND", type: "Device", op: "is", value: "enrolled & posture-verified", detail: "Crowdstrike + Okta Verify" },
  { join: "AND", type: "Country", op: "in", value: "[US, DE, IN, BR]", detail: "exclude high-risk (CN, RU, KP, IR)" },
  { join: "AND", type: "MFA", op: "verified within", value: "1h", detail: "step-up if stale" },
  { join: "AND", type: "Time", op: "within", value: "business hours OR on-call", detail: "rotation synced from /app/oncall" },
  { join: "AND", type: "Risk-score", op: "<", value: "0.6", detail: "real-time computed" },
];

function ConditionsPane() {
  return (
    <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
      <div className="mb-3 flex items-center justify-between">
        <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">conditions · all of</div>
        <button className="rounded border border-line-strong bg-surface-2 px-2 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">+ Add condition</button>
      </div>
      <div className="space-y-1.5">
        {CONDS.map((c, i) => <CondCard key={i} c={c} />)}
      </div>

      <div className="mt-5 mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">action</div>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        <ActionPill label="ALLOW" tone="green" selected />
        <ActionPill label="BLOCK" tone="red" />
        <ActionPill label="CHALLENGE-MFA" tone="amber" />
        <ActionPill label="REQUIRE-1PASSWORD-VERIFY" tone="cyan" />
        <ActionPill label="JIT-PROVISION-W-APPROVAL" tone="purple" />
        <ActionPill label="LOG-ONLY (shadow)" tone="muted" />
      </div>

      <div className="mt-5 mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">applies to apps</div>
      <div className="flex flex-wrap gap-1.5">
        {["internal-grafana", "ssh-bastion", "vault-ui", "k8s-prod", "ci-runner-vnc", "kafka-control", "metabase", "+ 5 more"].map((app) => (
          <span key={app} className="rounded border border-purple/30 bg-purple/[0.05] px-2 py-px font-mono text-[10px] text-purple">{app}</span>
        ))}
      </div>
    </div>
  );
}

function CondCard({ c }: { c: Cond }) {
  const typeCls: Record<CondType, string> = {
    Identity: "border-cyan/30 bg-cyan/[0.05] text-cyan",
    Group: "border-cyan/30 bg-cyan/[0.05] text-cyan",
    IP: "border-fg-muted/30 bg-surface-2 text-fg-muted",
    Country: "border-amber/30 bg-amber/[0.05] text-amber",
    Device: "border-green/30 bg-green/[0.05] text-green",
    Time: "border-purple/30 bg-purple/[0.05] text-purple",
    MFA: "border-blue/30 bg-blue/[0.05] text-blue",
    "Service-token": "border-line-strong bg-surface-2 text-fg-muted",
    "Risk-score": "border-red/30 bg-red/[0.05] text-red",
  };
  return (
    <div className="rounded-md border border-line bg-surface-2/40 p-2.5 hover:bg-surface-2">
      <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
        {c.join && <span className="rounded border border-line-strong bg-surface px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">{c.join}</span>}
        <span className={`rounded border px-1.5 py-px font-mono text-[10px] uppercase tracking-wider ${typeCls[c.type]}`}>{c.type}</span>
        <span className="font-mono text-[10.5px] text-fg-muted">{c.op}</span>
        <span className="font-mono text-[11px] text-fg">{c.value}</span>
        <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-fg-dim">
          <button className="rounded border border-line-strong bg-surface px-1 py-px hover:text-fg">edit</button>
          <button className="rounded border border-line-strong bg-surface px-1 py-px hover:text-red">×</button>
        </span>
      </div>
      {c.detail && <div className="mt-1 truncate font-mono text-[10px] text-fg-dim">└ {c.detail}</div>}
    </div>
  );
}

function ActionPill({ label, tone, selected }: { label: string; tone: "green" | "red" | "amber" | "cyan" | "purple" | "muted"; selected?: boolean }) {
  const cls =
    tone === "green" ? "border-green/40 bg-green/[0.06] text-green" :
    tone === "red" ? "border-red/40 bg-red/[0.06] text-red" :
    tone === "amber" ? "border-amber/40 bg-amber/[0.06] text-amber" :
    tone === "cyan" ? "border-cyan/40 bg-cyan/[0.06] text-cyan" :
    tone === "purple" ? "border-purple/40 bg-purple/[0.06] text-purple" :
    "border-line-strong bg-surface-2 text-fg-muted";
  return (
    <button className={`flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[10.5px] uppercase tracking-wider ${cls} ${selected ? "ring-1 ring-fg/15" : "opacity-70 hover:opacity-100"}`}>
      <span>{label}</span>
      {selected && <span className="font-sans text-[9px] normal-case tracking-tight text-fg-muted">selected</span>}
    </button>
  );
}

/* =========================================================================
   POLICY SIMULATOR
   ========================================================================= */

function SimulatorPane() {
  const checks = [
    { lbl: "group · engineering", outcome: "pass", detail: "Flo4604 ∈ engineering" },
    { lbl: "device · enrolled & verified", outcome: "pass", detail: "MacBook · Crowdstrike OK" },
    { lbl: "country · in [US,DE,IN,BR]", outcome: "pass", detail: "DE · Berlin" },
    { lbl: "MFA · within 1h", outcome: "fail", detail: "last MFA 2h 18m ago — STEP UP" },
    { lbl: "time · business hours OR on-call", outcome: "pass", detail: "Tue 14:42 CEST" },
    { lbl: "risk-score < 0.6", outcome: "pass", detail: "current 0.18" },
  ];
  return (
    <div className="bg-surface-2/30 px-5 py-5">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-[12px] font-semibold">Policy simulator</h4>
        <span className="font-mono text-[10px] text-fg-muted">test before promote</span>
      </div>
      <div className="space-y-2 rounded-md border border-line bg-surface px-3 py-3">
        <SimRow label="identity" value="Flo4604" mono right={<img src={AV.flo} alt="Flo" className="!size-4" />} />
        <SimRow label="application" value="internal-grafana" mono />
        <SimRow label="time" value="2026-05-01 14:42 UTC" mono />
        <SimRow label="ip / geo" value="82.18.114.9 · Berlin · DE" mono />
        <SimRow label="device" value="MacBook · macOS 14.6" />
        <button className="mt-1 w-full rounded-md border border-fg bg-fg px-2 py-1.5 text-[11px] font-semibold text-canvas">▶ simulate</button>
      </div>

      <div className="mt-4 mb-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">evaluation</div>
      <div className="overflow-hidden rounded-md border border-line">
        {checks.map((c, i) => (
          <div key={i} className="grid grid-cols-[16px_1fr_70px] items-center gap-2 border-t border-line px-3 py-1.5 text-[11px] first:border-t-0">
            <span className={`size-2 rounded-full ${c.outcome === "pass" ? "bg-green" : "bg-amber"}`} />
            <div className="min-w-0">
              <div className="font-mono text-fg">{c.lbl}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{c.detail}</div>
            </div>
            <span className={`text-right font-mono text-[10px] uppercase tracking-wider ${c.outcome === "pass" ? "text-green" : "text-amber"}`}>{c.outcome}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-md border border-amber/30 bg-amber/[0.04] px-3 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded border border-amber/40 bg-amber/15 px-1.5 py-px text-[10px] uppercase tracking-wider text-amber">CHALLENGE</span>
          <span className="text-amber">step-up MFA required</span>
        </div>
        <div className="mt-1 font-mono text-[10px] text-fg-muted">
          5 of 6 conditions pass · MFA stale → step-up to webauthn before allow
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 font-mono text-[10px]">
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">ALLOW</div>
          <div className="mono-num mt-0.5 text-[14px] text-green">3,847</div>
          <div className="text-fg-dim">/h would allow</div>
        </div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">CHL</div>
          <div className="mono-num mt-0.5 text-[14px] text-amber">412</div>
          <div className="text-fg-dim">/h would challenge</div>
        </div>
        <div className="rounded border border-line bg-surface-2 px-2 py-1.5">
          <div className="text-fg-dim uppercase tracking-wider">BLOCK</div>
          <div className="mono-num mt-0.5 text-[14px] text-red">87</div>
          <div className="text-fg-dim">/h would block</div>
        </div>
      </div>
    </div>
  );
}

function SimRow({ label, value, mono, right }: { label: string; value: string; mono?: boolean; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-line py-1 text-[11px] last:border-b-0">
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`flex items-center gap-2 ${mono ? "font-mono text-[11px] text-fg" : "text-fg"}`}>
        {value}
        {right}
      </span>
    </div>
  );
}

/* =========================================================================
   LIVE DECISIONS FEED
   ========================================================================= */

type Decision = {
  ts: string;
  user: keyof typeof AV | "service" | "ci";
  userName: string;
  app: string;
  decision: "ALLOW" | "BLOCK" | "CHALLENGE";
  reason: string;
  latency: string;
  region: string;
};

const DECISIONS: Decision[] = [
  { ts: "10:42:18.412", user: "chronark", userName: "chronark", app: "internal-grafana", decision: "ALLOW", reason: "policy=engineering pass", latency: "0.4ms", region: "iad1" },
  { ts: "10:42:18.398", user: "perkinsjr", userName: "perkinsjr", app: "ssh-bastion", decision: "ALLOW", reason: "policy=engineering pass · device-trust", latency: "0.6ms", region: "lhr1" },
  { ts: "10:42:18.371", user: "service", userName: "ci-runner-bot", app: "k8s-prod", decision: "BLOCK", reason: "device-not-enrolled blocked", latency: "0.3ms", region: "iad1" },
  { ts: "10:42:18.344", user: "ogzhan", userName: "ogzhanolguncu", app: "metabase", decision: "ALLOW", reason: "policy=data-analytics pass", latency: "0.4ms", region: "lhr1" },
  { ts: "10:42:18.321", user: "flo", userName: "Flo4604", app: "internal-grafana", decision: "CHALLENGE", reason: "MFA-stale challenged · step-up", latency: "0.5ms", region: "lhr1" },
  { ts: "10:42:18.298", user: "perkinsjr", userName: "perkinsjr", app: "billing-admin", decision: "BLOCK", reason: "geo=PK blocked · not in allowlist", latency: "0.3ms", region: "lhr1" },
  { ts: "10:42:18.271", user: "chronark", userName: "chronark", app: "vault-ui", decision: "ALLOW", reason: "policy=sr-engineers pass", latency: "0.4ms", region: "iad1" },
  { ts: "10:42:18.244", user: "ogzhan", userName: "ogzhanolguncu", app: "ssh-bastion", decision: "ALLOW", reason: "policy=engineering pass + 1Password-verify", latency: "0.7ms", region: "lhr1" },
  { ts: "10:42:18.218", user: "ci", userName: "github-actions", app: "ci-runner-vnc", decision: "ALLOW", reason: "service-token=ci-bot scoped", latency: "0.3ms", region: "iad1" },
  { ts: "10:42:18.198", user: "service", userName: "anonymous", app: "internal-grafana", decision: "BLOCK", reason: "no-identity · default-deny", latency: "0.2ms", region: "lhr1" },
  { ts: "10:42:18.171", user: "chronark", userName: "chronark", app: "k8s-prod", decision: "ALLOW", reason: "policy=sr-engineers pass", latency: "0.5ms", region: "iad1" },
  { ts: "10:42:18.144", user: "flo", userName: "Flo4604", app: "internal-jira", decision: "ALLOW", reason: "policy=allhands pass", latency: "0.4ms", region: "lhr1" },
  { ts: "10:42:18.118", user: "ogzhan", userName: "ogzhanolguncu", app: "metabase", decision: "CHALLENGE", reason: "risk-score=0.71 · step-up MFA", latency: "0.6ms", region: "lhr1" },
  { ts: "10:42:18.091", user: "service", userName: "anonymous", app: "k8s-prod", decision: "BLOCK", reason: "asn-reputation<30 blocked", latency: "0.3ms", region: "lhr1" },
  { ts: "10:42:18.064", user: "perkinsjr", userName: "perkinsjr", app: "wiki-confluence", decision: "ALLOW", reason: "policy=allhands pass", latency: "0.3ms", region: "lhr1" },
  { ts: "10:42:18.041", user: "chronark", userName: "chronark", app: "internal-grafana", decision: "ALLOW", reason: "policy=engineering pass", latency: "0.4ms", region: "iad1" },
];

function LiveDecisionsFeed() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span className="relative flex size-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />
          <span className="relative inline-flex size-2 rounded-full bg-green" />
        </span>
        <span className="font-mono text-xs">
          <strong className="font-medium text-fg">live decisions</strong>
          <span className="text-fg-muted"> · </span>
          <span className="mono-num text-fg">412</span>
          <span className="text-fg-muted"> evals/sec</span>
        </span>
        <div className="ml-auto flex items-center gap-2 font-mono text-[10px]">
          <span className="rounded-full border border-green/30 bg-green/[0.04] px-2 py-px text-green">allow</span>
          <span className="rounded-full border border-amber/30 bg-amber/[0.04] px-2 py-px text-amber">challenge</span>
          <span className="rounded-full border border-red/30 bg-red/[0.04] px-2 py-px text-red">block</span>
          <Link to="/app/audit" className="ml-2 text-fg-muted hover:text-fg">audit log →</Link>
        </div>
      </div>
      <div className="grid grid-cols-[110px_140px_1fr_100px_1.2fr_70px_60px] gap-3 border-b border-line bg-surface px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>time</span>
        <span>identity</span>
        <span>application</span>
        <span>decision</span>
        <span>reason</span>
        <span className="text-right">lat</span>
        <span className="text-right">region</span>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {DECISIONS.map((d, i) => <DecisionRow key={i} d={d} />)}
      </div>
      <div className="flex items-center justify-between border-t border-line bg-surface-2 px-4 py-2 text-[11px] text-fg-muted">
        <span>showing 16 · auto-refreshing</span>
        <Link to="/app/logs" className="font-mono text-fg-dim hover:text-fg">open in logs →</Link>
      </div>
    </section>
  );
}

function DecisionRow({ d }: { d: Decision }) {
  const decCls =
    d.decision === "ALLOW" ? "text-green border-green/30 bg-green/[0.04]" :
    d.decision === "BLOCK" ? "text-red border-red/40 bg-red/[0.05]" :
    "text-amber border-amber/40 bg-amber/[0.05]";
  const rowCls =
    d.decision === "BLOCK" ? "ring-1 ring-red/20 bg-red/[0.02]" :
    d.decision === "CHALLENGE" ? "ring-1 ring-amber/20 bg-amber/[0.02]" :
    "hover:bg-surface-2";
  const av = d.user in AV ? AV[d.user as keyof typeof AV] : null;
  return (
    <div className={`grid grid-cols-[110px_140px_1fr_100px_1.2fr_70px_60px] items-center gap-3 border-t border-line px-4 py-1.5 font-mono text-[11px] ${rowCls}`}>
      <span className="mono-num text-fg-dim">{d.ts}</span>
      <span className="flex min-w-0 items-center gap-1.5">
        {av ? (
          <img src={av} alt={d.userName} />
        ) : (
          <span className="grid size-3.5 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">{d.userName === "anonymous" ? "?" : d.userName === "github-actions" ? "G" : "S"}</span>
        )}
        <span className="truncate text-fg">{d.userName}</span>
      </span>
      <span className="truncate text-fg-muted">{d.app}</span>
      <span className={`inline-flex items-center justify-center rounded border px-1.5 py-px text-[10px] uppercase tracking-wider ${decCls}`}>{d.decision}</span>
      <span className="truncate text-[10px] text-fg-muted">{d.reason}</span>
      <span className="mono-num text-right text-[10px] text-fg-dim">{d.latency}</span>
      <span className="text-right text-[10px] uppercase text-fg-dim">{d.region}</span>
    </div>
  );
}

/* =========================================================================
   IDENTITY PROVIDERS
   ========================================================================= */

function IdentityProviders() {
  const idps = [
    { name: "Okta SAML SSO", initial: "OK", state: "primary", users: 47, lastSync: "12s ago", maps: 8, color: "var(--color-blue)", to: "/app/settings/sso" as const },
    { name: "GitHub OAuth", initial: "GH", state: "developer-fallback", users: 18, lastSync: "1m ago", maps: 3, color: "var(--color-fg-muted)", to: "/app/settings/sso" as const },
    { name: "Service tokens", initial: "ST", state: "ci/cd · 8 active", users: 8, lastSync: "—", maps: 4, color: "var(--color-cyan)", to: "/app/secrets" as const },
  ];
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Identity providers</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 sources of truth · synced groups → policies</div>
        </div>
        <Link to="/app/settings/sso" className="font-mono text-[10px] text-fg-muted hover:text-fg">manage →</Link>
      </div>
      <div className="divide-y divide-line">
        {idps.map((p) => (
          <div key={p.name} className="px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-md font-mono text-[11px] font-semibold" style={{ background: `${p.color}1f`, color: p.color }}>{p.initial}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[12.5px] font-medium text-fg">{p.name}</span>
                  <span className="font-mono text-[10px] text-fg-muted">{p.state}</span>
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-fg-dim">
                  <span className="mono-num text-fg-muted">{p.users}</span> users · <span className="mono-num text-fg-muted">{p.maps}</span> group mappings · last sync {p.lastSync}
                </div>
              </div>
              <Link to={p.to} className="rounded border border-line-strong bg-surface px-1.5 py-0.5 font-mono text-[10px] text-fg-muted hover:text-fg">edit</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-5 py-2.5 font-mono text-[10px] text-fg-muted">
        <div className="flex items-center justify-between">
          <span>group → policy mappings</span>
          <span className="text-fg">8</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span>just-in-time provisioning</span>
          <span className="text-green">enabled</span>
        </div>
      </div>
    </aside>
  );
}

/* =========================================================================
   DEVICES TABLE
   ========================================================================= */

type Device = {
  os: string;
  posture: "Healthy" | "Warning" | "Compromised";
  lastSeen: string;
  owner: keyof typeof AV;
  ownerName: string;
  hostname: string;
};

const DEVICES: Device[] = [
  { os: "macOS 14.6", posture: "Healthy", lastSeen: "now", owner: "chronark", ownerName: "chronark", hostname: "MBP-chronark" },
  { os: "macOS 14.6", posture: "Healthy", lastSeen: "12s ago", owner: "perkinsjr", ownerName: "perkinsjr", hostname: "MBP-perkinsjr" },
  { os: "macOS 14.6", posture: "Healthy", lastSeen: "47s ago", owner: "ogzhan", ownerName: "ogzhanolguncu", hostname: "MBP-ogzhan" },
  { os: "macOS 14.5", posture: "Warning", lastSeen: "1m ago", owner: "flo", ownerName: "Flo4604", hostname: "MBP-flo" },
  { os: "Windows 11", posture: "Healthy", lastSeen: "4m ago", owner: "flo", ownerName: "Flo4604", hostname: "WIN-flo-desktop" },
  { os: "Linux Ubuntu 24.04", posture: "Healthy", lastSeen: "12m ago", owner: "perkinsjr", ownerName: "perkinsjr", hostname: "linux-perk-srv" },
  { os: "iOS 17.6", posture: "Healthy", lastSeen: "32m ago", owner: "chronark", ownerName: "chronark", hostname: "iPhone-15-chronark" },
];

function DevicesTable() {
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Devices</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">47 enrolled · posture provider <span className="text-fg">Crowdstrike + Okta Verify</span></div>
        </div>
        <span className="font-mono text-[10px] text-amber">1 warning</span>
      </div>
      <div className="grid grid-cols-[1.4fr_120px_90px_70px_1fr] gap-3 border-b border-line bg-surface-2 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-muted">
        <span>hostname · os</span>
        <span>posture</span>
        <span className="text-right">last seen</span>
        <span />
        <span>owner</span>
      </div>
      {DEVICES.map((d, i) => {
        const postureCls =
          d.posture === "Healthy" ? "text-green" :
          d.posture === "Warning" ? "text-amber" :
          "text-red";
        const dotCls =
          d.posture === "Healthy" ? "bg-green" :
          d.posture === "Warning" ? "bg-amber" :
          "bg-red";
        return (
          <div key={i} className={`grid grid-cols-[1.4fr_120px_90px_70px_1fr] items-center gap-3 border-t border-line px-4 py-2.5 text-xs hover:bg-surface-2 ${d.posture === "Warning" ? "bg-amber/[0.02]" : ""}`}>
            <span className="min-w-0">
              <div className="truncate font-mono text-[11px] text-fg">{d.hostname}</div>
              <div className="mt-0.5 truncate font-mono text-[10px] text-fg-dim">{d.os}</div>
            </span>
            <span className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${postureCls}`}>
              <span className={`size-1 rounded-full ${dotCls}`} />
              {d.posture}
            </span>
            <span className="mono-num text-right font-mono text-[10px] text-fg-dim">{d.lastSeen}</span>
            <span />
            <Link to="/app/identity" className="flex min-w-0 items-center gap-1.5">
              <img src={AV[d.owner]} alt={d.ownerName} />
              <span className="truncate font-mono text-[10.5px] text-fg-muted hover:text-fg">{d.ownerName}</span>
            </Link>
          </div>
        );
      })}
    </section>
  );
}

/* =========================================================================
   JUST-IN-TIME ACCESS REQUESTS
   ========================================================================= */

function JitRequests() {
  const requests = [
    { user: "Flo4604", av: AV.flo, target: "prod-postgres", duration: "2h", reason: "investigate stuck job in queue", ts: "4m ago" },
    { user: "perkinsjr", av: AV.perkinsjr, target: "legacy-rdp-windows", duration: "30min", reason: "customer FrostByte ticket TICK-2398", ts: "12m ago" },
    { user: "ogzhanolguncu", av: AV.ogzhan, target: "billing-admin", duration: "1h", reason: "reconcile Stripe invoice anomaly", ts: "32m ago" },
  ];
  return (
    <aside className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Just-in-time access</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">3 pending · approval-gated · auto-revoke at TTL</div>
        </div>
        <span className="rounded-full border border-purple/30 bg-purple/[0.05] px-2 py-px font-mono text-[10px] text-purple">3 pending</span>
      </div>
      <div className="divide-y divide-line">
        {requests.map((r, i) => (
          <div key={i} className="bg-purple/[0.02] p-4">
            <div className="flex items-start gap-2.5">
              <img src={r.av} alt={r.user} className="!size-7" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-[12.5px] font-medium text-fg">{r.user}</span>
                  <span className="text-fg-dim">→</span>
                  <span className="truncate font-mono text-[11px] text-fg">{r.target}</span>
                  <span className="ml-auto rounded border border-purple/30 bg-purple/[0.05] px-1.5 py-px font-mono text-[10px] text-purple">{r.duration}</span>
                </div>
                <div className="mt-1 truncate text-[11px] text-fg-muted">"{r.reason}"</div>
                <div className="mt-1 flex items-center justify-between font-mono text-[10px]">
                  <span className="text-fg-dim">{r.ts}</span>
                  <span className="uppercase tracking-wider text-purple">pending approval</span>
                </div>
                <div className="mt-2 flex gap-1.5">
                  <button className="flex-1 rounded-md border border-green/40 bg-green/[0.06] px-2 py-1.5 text-[11px] font-medium text-green hover:bg-green/15">Approve</button>
                  <button className="rounded-md border border-line-strong bg-surface px-2 py-1.5 text-[11px] text-fg-muted hover:text-fg">Modify</button>
                  <button className="flex-1 rounded-md border border-red/30 bg-red/[0.04] px-2 py-1.5 text-[11px] font-medium text-red hover:bg-red/15">Deny</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-line bg-surface-2 px-4 py-2.5 font-mono text-[10px] text-fg-muted">
        <div className="flex justify-between"><span>require reason</span><span className="text-green">required</span></div>
        <div className="mt-0.5 flex justify-between"><span>max ttl</span><span className="text-fg">4h</span></div>
        <div className="mt-0.5 flex justify-between"><span>auto-recorded</span><span className="text-green">all sessions</span></div>
      </div>
    </aside>
  );
}

/* =========================================================================
   RISK SCORING
   ========================================================================= */

function RiskScoring() {
  const signals = [
    { name: "geo-impossible-travel", weight: 0.30, current: 0.04, color: "red" },
    { name: "device-trust", weight: 0.25, current: 0.02, color: "green" },
    { name: "MFA-recency", weight: 0.15, current: 0.18, color: "amber" },
    { name: "request-anomaly", weight: 0.12, current: 0.08, color: "muted" },
    { name: "time-of-day-anomaly", weight: 0.10, current: 0.04, color: "muted" },
    { name: "peer-behavior", weight: 0.08, current: 0.02, color: "muted" },
  ];
  const users = [
    { name: "chronark", av: AV.chronark, score: 0.18, spark: "M0,15 L20,16 L40,14 L60,15 L80,14" },
    { name: "perkinsjr", av: AV.perkinsjr, score: 0.71, spark: "M0,17 L20,15 L40,12 L60,8 L80,4", warn: true },
    { name: "ogzhanolguncu", av: AV.ogzhan, score: 0.22, spark: "M0,16 L20,16 L40,15 L60,15 L80,14" },
    { name: "Flo4604", av: AV.flo, score: 0.34, spark: "M0,16 L20,15 L40,14 L60,13 L80,12" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Risk scoring</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">6 signals · weighted real-time model · re-scored every request</div>
        </div>
        <span className="font-mono text-[10px] text-fg-muted">model v3.2</span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
        <div className="border-b border-line p-5 lg:border-b-0 lg:border-r">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">signals · weights</div>
          <div className="space-y-1.5">
            {signals.map((s) => (
              <div key={s.name} className="grid grid-cols-[1fr_50px_60px_50px] items-center gap-3 text-[11px]">
                <span className="truncate font-mono text-[10.5px] text-fg">{s.name}</span>
                <span className="mono-num text-right font-mono text-[10px] text-fg-muted">w {(s.weight * 100).toFixed(0)}%</span>
                <span className="h-1 overflow-hidden rounded bg-surface-2">
                  <span className={`block h-full ${s.color === "red" ? "bg-red" : s.color === "amber" ? "bg-amber" : s.color === "green" ? "bg-green" : "bg-fg-muted"}`} style={{ width: `${(s.current / s.weight) * 100}%` }} />
                </span>
                <span className={`mono-num text-right font-mono text-[10px] ${s.color === "red" ? "text-red" : s.color === "amber" ? "text-amber" : s.color === "green" ? "text-green" : "text-fg-muted"}`}>{s.current.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-md border border-line bg-surface-2 px-3 py-2 font-mono text-[10px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>workspace mean</span>
              <span className="mono-num text-fg">0.21</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>challenge threshold</span>
              <span className="mono-num text-amber">≥ 0.40</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>block threshold</span>
              <span className="mono-num text-red">≥ 0.80</span>
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">per-user score · 24h</div>
          <div className="space-y-1.5">
            {users.map((u) => (
              <div key={u.name} className={`flex items-center gap-2 rounded border px-2.5 py-1.5 ${u.warn ? "border-red/30 bg-red/[0.04]" : "border-line bg-surface-2/40"}`}>
                <img src={u.av} alt={u.name} />
                <span className="flex-1 truncate font-mono text-[10.5px] text-fg">{u.name}</span>
                <svg className="h-4 w-12" viewBox="0 0 80 22"><path d={u.spark} fill="none" stroke={u.warn ? "var(--color-red)" : "var(--color-fg-dim)"} strokeWidth="1.4" /></svg>
                <span className={`mono-num font-mono text-[11px] ${u.warn ? "text-red" : u.score > 0.3 ? "text-amber" : "text-fg-muted"}`}>{u.score.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   AUDIT TRAIL
   ========================================================================= */

function AuditTrail() {
  const events = [
    { ts: "10:42", actor: "chronark", av: AV.chronark, body: <>edited policy <span className="font-mono text-fg">engineering</span> · added <span className="text-amber">device-trust</span> condition</>, tone: "amber" },
    { ts: "10:21", actor: "perkinsjr", av: AV.perkinsjr, body: <>protected new app <span className="font-mono text-fg">metabase</span> with policy <span className="text-cyan">data-analytics</span></>, tone: "green" },
    { ts: "09:58", actor: "system", body: <>auto-revoked JIT grant <span className="font-mono text-fg">flo4604 → prod-postgres</span> · TTL 2h reached</>, tone: "muted" },
    { ts: "09:41", actor: "chronark", av: AV.chronark, body: <>granted JIT access <span className="font-mono text-fg">flo4604 → prod-postgres</span> · 2h</>, tone: "muted" },
    { ts: "08:42", actor: "system", body: <><span className="text-amber">posture warning</span> on <span className="font-mono text-fg">MBP-flo</span> · OS update pending</>, tone: "amber" },
    { ts: "08:14", actor: "perkinsjr", av: AV.perkinsjr, body: <>added group mapping <span className="font-mono text-fg">okta:engineers</span> → policy <span className="text-purple">engineering</span></>, tone: "muted" },
    { ts: "07:42", actor: "system", body: <>blocked <span className="text-red">412 requests</span> · geo=PK from <span className="font-mono text-fg">perkinsjr</span></>, tone: "red" },
    { ts: "06:58", actor: "ogzhanolguncu", av: AV.ogzhan, body: <>enrolled device <span className="font-mono text-fg">MBP-ogzhan</span> · Crowdstrike posture verified</>, tone: "green" },
    { ts: "06:14", actor: "chronark", av: AV.chronark, body: <>changed default failure-mode to <span className="text-red">fail-closed</span></>, tone: "amber" },
    { ts: "05:42", actor: "system", body: <>okta sync · <span className="font-mono text-fg">+2 users</span> · <span className="font-mono text-fg">-1 user</span></>, tone: "muted" },
    { ts: "yesterday", actor: "chronark", av: AV.chronark, body: <>created policy <span className="font-mono text-fg">finance + 1Password</span> · applied to billing-admin</>, tone: "green" },
    { ts: "yesterday", actor: "perkinsjr", av: AV.perkinsjr, body: <>denied JIT request <span className="font-mono text-fg">max → legacy-mainframe</span> · stale</>, tone: "muted" },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <h3 className="text-[13px] font-medium">Audit trail</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Policy changes · app additions · JIT grants · posture events</div>
        </div>
        <Link to="/app/audit" className="font-mono text-[10px] text-fg-muted hover:text-fg">full audit →</Link>
      </div>
      <div className="divide-y divide-line">
        {events.map((e, i) => {
          const dot =
            e.tone === "red" ? "bg-red" :
            e.tone === "amber" ? "bg-amber" :
            e.tone === "green" ? "bg-green" :
            "bg-fg-muted";
          return (
            <div key={i} className="grid grid-cols-[60px_20px_24px_1fr] items-start gap-3 px-4 py-2.5 text-xs hover:bg-surface-2">
              <span className="mono-num font-mono text-[10px] text-fg-dim">{e.ts}</span>
              <span className={`mt-1 size-1.5 rounded-full ${dot}`} />
              {e.av ? (
                <img src={e.av} alt={e.actor} className="!size-4 mt-0.5" />
              ) : (
                <span className="mt-0.5 grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 font-mono text-[8px] text-fg-dim">S</span>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="truncate font-mono text-[10.5px] text-fg-muted">{e.actor}</span>
                </div>
                <div className="mt-0.5 truncate text-[11px] text-fg-muted">{e.body}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   FAILURE MODE
   ========================================================================= */

function FailureMode() {
  const apps = [
    { name: "internal-grafana", mode: "fail-closed" as const },
    { name: "ssh-bastion", mode: "fail-closed" as const },
    { name: "prod-postgres", mode: "fail-closed" as const },
    { name: "k8s-prod", mode: "fail-closed" as const },
    { name: "billing-admin", mode: "fail-closed" as const },
    { name: "vault-ui", mode: "fail-closed" as const },
    { name: "internal-jira", mode: "fail-open" as const },
    { name: "wiki-confluence", mode: "fail-open" as const },
    { name: "metabase", mode: "fail-open" as const },
  ];
  return (
    <section className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-red ring-3 ring-red/15" />
          <div>
            <h3 className="text-[13px] font-medium">Failure mode</h3>
            <div className="mt-0.5 text-[11px] text-fg-muted">
              If the access plane fails, default action is <span className="text-red">BLOCK (fail-closed)</span> · last upgrade test <span className="text-fg">14d ago</span> · success
            </div>
          </div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] hover:bg-surface-2">▶ Run failover test</button>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1fr_1.4fr]">
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 font-mono text-[10px] uppercase tracking-wider text-fg-muted">workspace default</div>
          <div className="space-y-1.5">
            <button className="flex w-full items-center justify-between rounded-md border border-red/30 bg-red/[0.05] px-3 py-2 text-[11px] ring-1 ring-red/30">
              <span className="font-mono uppercase tracking-wider text-red">fail-closed</span>
              <span className="font-mono text-[10px] text-red">selected · safe default</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-md border border-line bg-surface-2 px-3 py-2 text-[11px] hover:bg-surface-2">
              <span className="font-mono uppercase tracking-wider text-fg-muted">fail-open</span>
              <span className="font-mono text-[10px] text-fg-dim">availability over security</span>
            </button>
          </div>
          <div className="mt-4 rounded-md border border-line bg-surface-2 px-3 py-2.5 font-mono text-[10px] text-fg-muted">
            <div className="flex items-center justify-between">
              <span>last upgrade drill</span>
              <span className="text-green">14d ago · pass</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>last simulated outage</span>
              <span className="text-fg">42d ago</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>average failover latency</span>
              <span className="mono-num text-fg">218ms</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span>links</span>
              <span className="flex gap-1.5">
                <Link to="/app/topology" className="text-fg-muted hover:text-fg">topology</Link>
                <span className="text-fg-dim">·</span>
                <Link to="/app/oncall" className="text-fg-muted hover:text-fg">on-call</Link>
              </span>
            </div>
          </div>
        </div>
        <div className="bg-surface px-5 py-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">per-app overrides</span>
            <span className="font-mono text-[10px] text-fg-dim">9 of 47 shown</span>
          </div>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {apps.map((a) => (
              <div key={a.name} className="flex items-center justify-between rounded border border-line bg-surface-2/60 px-2.5 py-1.5 text-[11px]">
                <span className="truncate font-mono text-[10.5px] text-fg">{a.name}</span>
                <span className={`font-mono text-[10px] uppercase tracking-wider ${a.mode === "fail-closed" ? "text-red" : "text-amber"}`}>
                  <span className={`mr-1 inline-block size-1 rounded-full align-middle ${a.mode === "fail-closed" ? "bg-red" : "bg-amber"}`} />
                  {a.mode}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
