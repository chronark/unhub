import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/access")({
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
    <div className="flex min-w-0 flex-col gap-12 pb-16">
      <Header />
      <Hero />
      <Applications />
      <PolicyEditor />
      <LiveDecisionsFeed />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <IdentityProviders />
        <JitRequests />
      </div>
      <DevicesTable />
      <RiskScoring />
      <AuditTrail />
      <FailureMode />
    </div>
  );
}

/* =========================================================================
   HEADER — confident, single-sentence context, primary actions only
   ========================================================================= */

function Header() {
  return (
    <section className="flex flex-col gap-6">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Access</span>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tighter">Access</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
            Zero-trust identity-aware proxy in front of every internal app. Policy is evaluated at the edge on every request.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Link to="/v2/settings/sso" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">SSO settings</Link>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">New policy</button>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">Protect app</button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   HERO — single dominant insight: enforcing + the few stats that matter
   ========================================================================= */

function Hero() {
  return (
    <section className="rounded-2xl border border-line bg-surface p-8 lg:p-10">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col justify-center">
          <Eyebrow>workspace state</Eyebrow>
          <div className="mt-3 flex items-center gap-3">
            <span className="size-2.5 rounded-full bg-green ring-4 ring-green/15" />
            <span className="font-mono text-[12px] uppercase tracking-wider text-green">Enforcing</span>
            <span className="text-fg-dim">·</span>
            <span className="font-mono text-[12px] uppercase tracking-wider text-fg-muted">Fail-closed</span>
          </div>
          <h2 className="mt-3 text-[32px] font-semibold leading-tight tracking-tighter text-fg">
            All 47 apps protected.{" "}
            <span className="text-fg-muted">Policy is being enforced for every session.</span>
          </h2>
          <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-fg-muted">
            412 evaluations per second across the edge — p99 0.8ms. If the access plane fails, the default action is BLOCK.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <HeroStat label="Apps protected" value="47" sub="14 HTTP · 8 SSH · 4 DB" />
          <HeroStat label="Auth sessions" value="4.2k" sub="up 8% vs yesterday" />
          <HeroStat label="Block events · 24h" value="412" sub="geo · device · MFA" tone="amber" />
          <HeroStat label="Policy evals/sec" value="412" sub="p99 0.8ms" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: "amber" }) {
  return (
    <div className="bg-surface px-5 py-5">
      <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{label}</div>
      <div className={`mono-num mt-2 text-[28px] font-semibold tracking-tighter ${tone === "amber" ? "text-amber" : "text-fg"}`}>{value}</div>
      <div className="mt-1 text-[11px] text-fg-dim">{sub}</div>
    </div>
  );
}

/* =========================================================================
   SHARED — eyebrow + section header
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] uppercase tracking-wider text-fg-dim">{children}</div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  right,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-2 text-[22px] font-semibold tracking-tight text-fg">{title}</h2>
        {description && <p className="mt-1 max-w-2xl text-[13.5px] text-fg-muted">{description}</p>}
      </div>
      {right && <div className="flex shrink-0 items-center gap-2">{right}</div>}
    </div>
  );
}

/* =========================================================================
   APPLICATIONS — fewer columns, looser cards
   ========================================================================= */

type Proto = "HTTP" | "SSH" | "RDP" | "VNC" | "DB-bastion" | "K8s" | "Custom-TCP";

type App = {
  name: string;
  hostname: string;
  proto: Proto;
  backend: { label: string; to: "/v2/tunnels" | "/v2/network" };
  policy: string;
  policyTone: "muted" | "purple" | "amber" | "cyan" | "green";
  users: number;
  status: "active" | "idle" | "warn";
  pulse?: boolean;
  notes?: string;
};

const APPS: App[] = [
  { name: "internal-grafana", hostname: "grafana.internal", proto: "HTTP", backend: { label: "tun_4mKfJa", to: "/v2/tunnels" }, policy: "engineering", policyTone: "purple", users: 47, status: "active", pulse: true, notes: "1 active session" },
  { name: "k8s-prod", hostname: "kube.internal", proto: "K8s", backend: { label: "tun_8nR2Tq", to: "/v2/tunnels" }, policy: "sr-engineers", policyTone: "amber", users: 8, status: "active" },
  { name: "prod-postgres", hostname: "db.internal", proto: "DB-bastion", backend: { label: "tun_zk4Kx7", to: "/v2/tunnels" }, policy: "on-call · JIT", policyTone: "cyan", users: 4, status: "active" },
  { name: "internal-jira", hostname: "jira.internal", proto: "HTTP", backend: { label: "tun_5xVnPl", to: "/v2/tunnels" }, policy: "allhands", policyTone: "muted", users: 84, status: "active" },
  { name: "wiki-confluence", hostname: "wiki.internal", proto: "HTTP", backend: { label: "tun_9wQrKn", to: "/v2/tunnels" }, policy: "allhands", policyTone: "muted", users: 84, status: "active" },
  { name: "ssh-bastion", hostname: "bastion.internal", proto: "SSH", backend: { label: "10.0.99.0/24", to: "/v2/network" }, policy: "engineering + device-trust", policyTone: "purple", users: 18, status: "active" },
  { name: "billing-admin", hostname: "billing-admin.internal", proto: "HTTP", backend: { label: "tun_billing", to: "/v2/tunnels" }, policy: "finance + 1Password", policyTone: "amber", users: 4, status: "active" },
  { name: "support-readonly", hostname: "support.internal", proto: "HTTP", backend: { label: "tun_support", to: "/v2/tunnels" }, policy: "support + 2FA", policyTone: "muted", users: 12, status: "active" },
  { name: "legacy-rdp-windows", hostname: "rdp.internal", proto: "RDP", backend: { label: "tun_rdp", to: "/v2/tunnels" }, policy: "sr-engineers + auditor", policyTone: "amber", users: 3, status: "idle" },
  { name: "vault-ui", hostname: "vault.internal", proto: "HTTP", backend: { label: "tun_1aBcDe", to: "/v2/tunnels" }, policy: "sr-engineers", policyTone: "amber", users: 8, status: "active" },
  { name: "ci-runner-vnc", hostname: "ci-vnc.internal", proto: "VNC", backend: { label: "tun_2pLwSm", to: "/v2/tunnels" }, policy: "engineering", policyTone: "purple", users: 11, status: "idle" },
  { name: "metabase", hostname: "metabase.internal", proto: "HTTP", backend: { label: "tun_metabase", to: "/v2/tunnels" }, policy: "data + analytics", policyTone: "cyan", users: 22, status: "active" },
  { name: "kafka-control", hostname: "kafka.internal", proto: "Custom-TCP", backend: { label: "10.0.5.0/24", to: "/v2/network" }, policy: "sr-engineers · scoped", policyTone: "amber", users: 6, status: "active" },
  { name: "redis-bastion", hostname: "redis-bastion.internal", proto: "DB-bastion", backend: { label: "tun_3xQv9L", to: "/v2/tunnels" }, policy: "on-call · JIT only", policyTone: "cyan", users: 4, status: "warn", notes: "JIT only" },
];

function Applications() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="protected"
        title="Applications"
        description="14 of 47 shown. Click any app to edit its policy or view live sessions."
        right={
          <>
            <div className="flex gap-1 rounded-md border border-line-strong bg-surface p-[3px]">
              {[["all", "47", true], ["HTTP", "23"], ["SSH", "8"], ["DB", "4"], ["RDP", "3"]].map(([l, n, a]) => (
                <button key={l as string} className={`inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-[12px] font-medium ${a ? "bg-surface-2 text-fg" : "text-fg-muted hover:text-fg"}`}>
                  {l as string}<span className="font-mono text-[10px] text-fg-dim">{n as string}</span>
                </button>
              ))}
            </div>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Add app</button>
          </>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {APPS.map((a) => <AppCard key={a.name} a={a} />)}
      </div>
    </section>
  );
}

function AppCard({ a }: { a: App }) {
  const protoCls: Record<Proto, string> = {
    HTTP: "text-cyan",
    SSH: "text-green",
    RDP: "text-amber",
    VNC: "text-amber",
    "DB-bastion": "text-purple",
    K8s: "text-blue",
    "Custom-TCP": "text-fg-muted",
  };
  const policyCls = {
    purple: "text-purple",
    amber: "text-amber",
    cyan: "text-cyan",
    green: "text-green",
    muted: "text-fg-muted",
  } as const;
  return (
    <div className="bg-surface px-5 py-5 hover:bg-surface-2">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-[14px] font-medium text-fg">{a.name}</div>
          <div className="mt-1 truncate font-mono text-[11px] text-fg-muted">{a.hostname}</div>
        </div>
        <span className={`shrink-0 font-mono text-[10px] uppercase tracking-wider ${protoCls[a.proto]}`}>{a.proto}</span>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3 text-[11.5px]">
        <span className={`truncate font-mono ${policyCls[a.policyTone]}`}>{a.policy}</span>
        <span className="mono-num shrink-0 font-mono text-fg-dim">{a.users} users</span>
      </div>
      {a.pulse && (
        <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-cyan">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
          </span>
          <span className="truncate">chronark — live now</span>
        </div>
      )}
      {a.notes && !a.pulse && (
        <div className="mt-4 truncate font-mono text-[11px] text-fg-dim">{a.notes}</div>
      )}
    </div>
  );
}

/* =========================================================================
   POLICY EDITOR
   ========================================================================= */

function PolicyEditor() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="policy"
        title="Engineering policy"
        description="Applied to 12 apps. Last edited 26 minutes ago by chronark — revision r_847."
        right={
          <>
            <label className="flex items-center gap-2 text-[12px] text-fg-muted">
              <span className="relative inline-flex h-4 w-7 items-center rounded-full bg-cyan/30">
                <span className="inline-block size-3 translate-x-3.5 rounded-full bg-cyan transition-transform" />
              </span>
              <span className="font-mono text-cyan">shadow mode</span>
            </label>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Roll back</button>
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Save draft</button>
            <button className="rounded-md border border-fg bg-fg px-3 py-1.5 text-[12px] font-semibold text-canvas">Promote</button>
          </>
        }
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.4fr_1fr]">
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
    <div className="bg-surface p-8">
      <div className="mb-4 flex items-center justify-between">
        <Eyebrow>conditions · all of</Eyebrow>
        <button className="font-mono text-[11px] text-fg-muted hover:text-fg">+ Add condition</button>
      </div>
      <div className="space-y-2">
        {CONDS.map((c, i) => <CondCard key={i} c={c} />)}
      </div>

      <div className="mt-8 mb-4"><Eyebrow>action</Eyebrow></div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <ActionPill label="ALLOW" tone="green" selected />
        <ActionPill label="BLOCK" tone="red" />
        <ActionPill label="CHALLENGE-MFA" tone="amber" />
        <ActionPill label="REQUIRE-1PASSWORD-VERIFY" tone="cyan" />
        <ActionPill label="JIT-PROVISION-W-APPROVAL" tone="purple" />
        <ActionPill label="LOG-ONLY (shadow)" tone="muted" />
      </div>

      <div className="mt-8 mb-4"><Eyebrow>applies to apps</Eyebrow></div>
      <div className="flex flex-wrap gap-1.5">
        {["internal-grafana", "ssh-bastion", "vault-ui", "k8s-prod", "ci-runner-vnc", "kafka-control", "metabase", "+ 5 more"].map((app) => (
          <span key={app} className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg-muted">{app}</span>
        ))}
      </div>
    </div>
  );
}

function CondCard({ c }: { c: Cond }) {
  return (
    <div className="rounded-md border border-line bg-surface px-3 py-2.5 hover:bg-surface-2">
      <div className="flex flex-wrap items-center gap-2 text-[12px]">
        {c.join && <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">{c.join}</span>}
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">{c.type}</span>
        <span className="font-mono text-[11px] text-fg-muted">{c.op}</span>
        <span className="font-mono text-[12px] text-fg">{c.value}</span>
        <span className="ml-auto flex items-center gap-2 font-mono text-[10px] text-fg-dim">
          <button className="hover:text-fg">edit</button>
          <button className="hover:text-red">remove</button>
        </span>
      </div>
      {c.detail && <div className="mt-1.5 truncate font-mono text-[10.5px] text-fg-dim">{c.detail}</div>}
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
    <button className={`flex items-center justify-between gap-2 rounded-md border px-3 py-2 font-mono text-[11px] uppercase tracking-wider ${cls} ${selected ? "ring-1 ring-fg/15" : "opacity-70 hover:opacity-100"}`}>
      <span>{label}</span>
      {selected && <span className="font-sans text-[10px] normal-case tracking-tight text-fg-muted">selected</span>}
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
    { lbl: "MFA · within 1h", outcome: "fail", detail: "last MFA 2h 18m ago — step up" },
    { lbl: "time · business hours OR on-call", outcome: "pass", detail: "Tue 14:42 CEST" },
    { lbl: "risk-score < 0.6", outcome: "pass", detail: "current 0.18" },
  ];
  return (
    <div className="bg-surface p-8">
      <div className="flex items-center justify-between">
        <Eyebrow>simulator</Eyebrow>
        <span className="font-mono text-[11px] text-fg-muted">test before promote</span>
      </div>

      <div className="mt-4 space-y-2 rounded-md border border-line bg-surface-2/40 p-4">
        <SimRow label="identity" value="Flo4604" mono right={<img src={AV.flo} alt="Flo" className="!size-4" />} />
        <SimRow label="application" value="internal-grafana" mono />
        <SimRow label="time" value="2026-05-01 14:42 UTC" mono />
        <SimRow label="ip / geo" value="82.18.114.9 · Berlin · DE" mono />
        <SimRow label="device" value="MacBook · macOS 14.6" />
        <button className="mt-2 w-full rounded-md border border-fg bg-fg px-2 py-2 text-[12px] font-semibold text-canvas">Simulate</button>
      </div>

      <div className="mt-6 rounded-lg border border-amber/30 bg-amber/[0.04] px-4 py-4">
        <div className="font-mono text-[11px] uppercase tracking-wider text-amber">CHALLENGE — step-up MFA required</div>
        <div className="mt-1.5 font-mono text-[11px] text-fg-muted">5 of 6 conditions pass · MFA stale → step-up to webauthn before allow.</div>
      </div>

      <div className="mt-6">
        <Eyebrow>evaluation</Eyebrow>
        <div className="mt-3 space-y-2">
          {checks.map((c, i) => (
            <div key={i} className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-b-0">
              <div className="min-w-0">
                <div className="font-mono text-[11.5px] text-fg">{c.lbl}</div>
                <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-dim">{c.detail}</div>
              </div>
              <span className={`shrink-0 font-mono text-[10.5px] uppercase tracking-wider ${c.outcome === "pass" ? "text-green" : "text-amber"}`}>{c.outcome}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        <SimVerdict label="ALLOW" value="3,847" tone="green" sub="/h would allow" />
        <SimVerdict label="CHALLENGE" value="412" tone="amber" sub="/h would challenge" />
        <SimVerdict label="BLOCK" value="87" tone="red" sub="/h would block" />
      </div>
    </div>
  );
}

function SimVerdict({ label, value, tone, sub }: { label: string; value: string; tone: "green" | "amber" | "red"; sub: string }) {
  const cls = tone === "green" ? "text-green" : tone === "amber" ? "text-amber" : "text-red";
  return (
    <div>
      <div className={`font-mono text-[10px] uppercase tracking-wider ${cls}`}>{label}</div>
      <div className={`mono-num mt-1 text-[20px] font-semibold tracking-tight ${cls}`}>{value}</div>
      <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{sub}</div>
    </div>
  );
}

function SimRow({ label, value, mono, right }: { label: string; value: string; mono?: boolean; right?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 text-[12px]">
      <span className="font-mono text-[10.5px] uppercase tracking-wider text-fg-muted">{label}</span>
      <span className={`flex items-center gap-2 ${mono ? "font-mono text-[11.5px] text-fg" : "text-fg"}`}>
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
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="live"
        title="Decisions"
        description="412 evaluations per second across the edge. Allow, challenge, and block events stream here in real time."
        right={
          <Link to="/v2/audit" className="font-mono text-[12px] text-fg-muted hover:text-fg">Open audit log</Link>
        }
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[110px_140px_1fr_90px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>time</span>
          <span>identity</span>
          <span>application · reason</span>
          <span>decision</span>
          <span className="text-right">latency</span>
        </div>
        <div className="max-h-[480px] overflow-y-auto">
          {DECISIONS.map((d, i) => <DecisionRow key={i} d={d} />)}
        </div>
        <div className="flex items-center justify-between border-t border-line px-6 py-3 text-[12px] text-fg-muted">
          <span>Showing 16 · auto-refreshing</span>
          <Link to="/v2/logs" className="font-mono text-fg-dim hover:text-fg">Open in logs</Link>
        </div>
      </div>
    </section>
  );
}

function DecisionRow({ d }: { d: Decision }) {
  const decCls =
    d.decision === "ALLOW" ? "text-green" :
    d.decision === "BLOCK" ? "text-red" :
    "text-amber";
  const av = d.user in AV ? AV[d.user as keyof typeof AV] : null;
  return (
    <div className="grid grid-cols-[110px_140px_1fr_90px_70px] items-center gap-4 border-t border-line px-6 py-3 font-mono text-[12px]">
      <span className="mono-num text-fg-dim">{d.ts}</span>
      <span className="flex min-w-0 items-center gap-2">
        {av ? (
          <img src={av} alt={d.userName} className="!size-4" />
        ) : (
          <span className="grid size-4 place-items-center rounded-full border border-line-strong bg-surface-2 text-[8px] text-fg-dim">{d.userName === "anonymous" ? "?" : d.userName === "github-actions" ? "G" : "S"}</span>
        )}
        <span className="truncate text-fg">{d.userName}</span>
      </span>
      <span className="min-w-0 truncate">
        <span className="text-fg">{d.app}</span>
        <span className="text-fg-dim"> — </span>
        <span className="text-[11px] text-fg-muted">{d.reason}</span>
      </span>
      <span className={`font-mono text-[11px] uppercase tracking-wider ${decCls}`}>{d.decision}</span>
      <span className="mono-num text-right text-[11px] text-fg-dim">{d.latency}</span>
    </div>
  );
}

/* =========================================================================
   IDENTITY PROVIDERS
   ========================================================================= */

function IdentityProviders() {
  const idps = [
    { name: "Okta SAML SSO", initial: "OK", state: "primary", users: 47, lastSync: "12s ago", maps: 8, color: "var(--color-blue)", to: "/v2/settings/sso" as const },
    { name: "GitHub OAuth", initial: "GH", state: "developer fallback", users: 18, lastSync: "1m ago", maps: 3, color: "var(--color-fg-muted)", to: "/v2/settings/sso" as const },
    { name: "Service tokens", initial: "ST", state: "ci/cd · 8 active", users: 8, lastSync: "—", maps: 4, color: "var(--color-cyan)", to: "/v2/secrets" as const },
  ];
  return (
    <section className="flex flex-col gap-5">
      <SectionHeader
        eyebrow="identity"
        title="Providers"
        description="Sources of truth synced into policy. Group memberships drive access."
        right={<Link to="/v2/settings/sso" className="font-mono text-[12px] text-fg-muted hover:text-fg">Manage</Link>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {idps.map((p) => (
            <div key={p.name} className="flex items-center gap-4 px-6 py-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-md font-mono text-[12px] font-semibold" style={{ background: `${p.color}1f`, color: p.color }}>{p.initial}</span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="truncate text-[14px] font-medium text-fg">{p.name}</span>
                  <span className="font-mono text-[11px] text-fg-muted">{p.state}</span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-fg-dim">
                  <span className="mono-num text-fg-muted">{p.users}</span> users · <span className="mono-num text-fg-muted">{p.maps}</span> mappings · last sync {p.lastSync}
                </div>
              </div>
              <Link to={p.to} className="font-mono text-[11px] text-fg-muted hover:text-fg">edit</Link>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-2 px-6 py-3 font-mono text-[11px] text-fg-muted">
          <span>Group → policy mappings</span>
          <span className="text-fg">8 · JIT enabled</span>
        </div>
      </div>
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
    <section className="flex flex-col gap-5">
      <SectionHeader
        eyebrow="just-in-time"
        title="Pending access"
        description="Approval-gated. Auto-revokes at TTL. Reason and recording required."
        right={<span className="rounded-full border border-purple/30 bg-purple/[0.05] px-3 py-1 font-mono text-[11px] text-purple">3 pending</span>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {requests.map((r, i) => (
            <div key={i} className="px-6 py-5">
              <div className="flex items-start gap-3">
                <img src={r.av} alt={r.user} className="!size-8 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[14px] font-medium text-fg">{r.user}</span>
                    <span className="text-fg-dim">→</span>
                    <span className="truncate font-mono text-[12px] text-fg">{r.target}</span>
                    <span className="ml-auto font-mono text-[11px] text-purple">{r.duration}</span>
                  </div>
                  <p className="mt-1.5 truncate text-[12.5px] italic text-fg-muted">"{r.reason}"</p>
                  <div className="mt-1 font-mono text-[11px] text-fg-dim">{r.ts}</div>
                  <div className="mt-3 flex gap-2">
                    <button className="flex-1 rounded-md border border-green/40 bg-green/[0.06] px-3 py-1.5 text-[12px] font-medium text-green hover:bg-green/15">Approve</button>
                    <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] text-fg-muted hover:text-fg">Modify</button>
                    <button className="flex-1 rounded-md border border-red/30 bg-red/[0.04] px-3 py-1.5 text-[12px] font-medium text-red hover:bg-red/15">Deny</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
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
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="devices"
        title="Enrolled fleet"
        description="47 devices enrolled. Posture verified by Crowdstrike + Okta Verify."
        right={<span className="font-mono text-[11px] text-amber">1 warning</span>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1.6fr_140px_120px_1fr] gap-4 border-b border-line px-6 py-3 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
          <span>hostname</span>
          <span>posture</span>
          <span className="text-right">last seen</span>
          <span>owner</span>
        </div>
        {DEVICES.map((d, i) => {
          const postureCls =
            d.posture === "Healthy" ? "text-green" :
            d.posture === "Warning" ? "text-amber" :
            "text-red";
          return (
            <div key={i} className={`grid grid-cols-[1.6fr_140px_120px_1fr] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2 ${d.posture === "Warning" ? "bg-amber/[0.02]" : ""}`}>
              <span className="min-w-0">
                <div className="truncate font-mono text-[12px] text-fg">{d.hostname}</div>
                <div className="mt-0.5 truncate font-mono text-[10.5px] text-fg-dim">{d.os}</div>
              </span>
              <span className={`font-mono text-[11px] uppercase tracking-wider ${postureCls}`}>{d.posture}</span>
              <span className="mono-num text-right font-mono text-[11px] text-fg-dim">{d.lastSeen}</span>
              <Link to="/v2/identity" className="flex min-w-0 items-center gap-2">
                <img src={AV[d.owner]} alt={d.ownerName} className="!size-5" />
                <span className="truncate font-mono text-[11.5px] text-fg-muted hover:text-fg">{d.ownerName}</span>
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   RISK SCORING
   ========================================================================= */

function RiskScoring() {
  const signals = [
    { name: "geo-impossible-travel", weight: 0.30, current: 0.04, color: "red" as const },
    { name: "device-trust", weight: 0.25, current: 0.02, color: "green" as const },
    { name: "MFA-recency", weight: 0.15, current: 0.18, color: "amber" as const },
    { name: "request-anomaly", weight: 0.12, current: 0.08, color: "muted" as const },
    { name: "time-of-day-anomaly", weight: 0.10, current: 0.04, color: "muted" as const },
    { name: "peer-behavior", weight: 0.08, current: 0.02, color: "muted" as const },
  ];
  const users = [
    { name: "chronark", av: AV.chronark, score: 0.18 },
    { name: "perkinsjr", av: AV.perkinsjr, score: 0.71, warn: true },
    { name: "ogzhanolguncu", av: AV.ogzhan, score: 0.22 },
    { name: "Flo4604", av: AV.flo, score: 0.34 },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="risk"
        title="Scoring model"
        description="6 signals · weighted real-time model · re-scored every request. Workspace mean 0.21."
        right={<span className="font-mono text-[11px] text-fg-muted">model v3.2</span>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1.3fr_1fr]">
        <div className="bg-surface p-8">
          <Eyebrow>signals · weights</Eyebrow>
          <div className="mt-5 space-y-3">
            {signals.map((s) => {
              const text =
                s.color === "red" ? "text-red" :
                s.color === "amber" ? "text-amber" :
                s.color === "green" ? "text-green" :
                "text-fg-muted";
              const bg =
                s.color === "red" ? "bg-red" :
                s.color === "amber" ? "bg-amber" :
                s.color === "green" ? "bg-green" :
                "bg-fg-muted";
              return (
                <div key={s.name} className="grid grid-cols-[1fr_60px_1fr_50px] items-center gap-4">
                  <span className="truncate font-mono text-[12px] text-fg">{s.name}</span>
                  <span className="mono-num text-right font-mono text-[11px] text-fg-muted">w {(s.weight * 100).toFixed(0)}%</span>
                  <span className="h-1 overflow-hidden rounded-full bg-surface-2">
                    <span className={`block h-full ${bg}`} style={{ width: `${(s.current / s.weight) * 100}%` }} />
                  </span>
                  <span className={`mono-num text-right font-mono text-[11px] ${text}`}>{s.current.toFixed(2)}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-line">
            <div className="bg-surface px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-amber">challenge</div>
              <div className="mono-num mt-1 text-[16px] text-amber">≥ 0.40</div>
            </div>
            <div className="bg-surface px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-red">block</div>
              <div className="mono-num mt-1 text-[16px] text-red">≥ 0.80</div>
            </div>
          </div>
        </div>
        <div className="bg-surface p-8">
          <Eyebrow>per-user score · 24h</Eyebrow>
          <div className="mt-5 space-y-3">
            {users.map((u) => (
              <div key={u.name} className="flex items-center gap-3">
                <img src={u.av} alt={u.name} className="!size-6 shrink-0" />
                <span className="flex-1 truncate font-mono text-[12px] text-fg">{u.name}</span>
                <span className={`mono-num font-mono text-[14px] font-semibold ${u.warn ? "text-red" : u.score > 0.3 ? "text-amber" : "text-fg-muted"}`}>{u.score.toFixed(2)}</span>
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
    { ts: "10:42", actor: "chronark", av: AV.chronark, body: <>edited policy <span className="font-mono text-fg">engineering</span> · added <span className="text-amber">device-trust</span> condition</> },
    { ts: "10:21", actor: "perkinsjr", av: AV.perkinsjr, body: <>protected new app <span className="font-mono text-fg">metabase</span> with policy <span className="text-cyan">data-analytics</span></> },
    { ts: "09:58", actor: "system", body: <>auto-revoked JIT grant <span className="font-mono text-fg">flo4604 → prod-postgres</span> · TTL 2h reached</> },
    { ts: "09:41", actor: "chronark", av: AV.chronark, body: <>granted JIT access <span className="font-mono text-fg">flo4604 → prod-postgres</span> · 2h</> },
    { ts: "08:42", actor: "system", body: <><span className="text-amber">posture warning</span> on <span className="font-mono text-fg">MBP-flo</span> · OS update pending</> },
    { ts: "08:14", actor: "perkinsjr", av: AV.perkinsjr, body: <>added group mapping <span className="font-mono text-fg">okta:engineers</span> → policy <span className="text-purple">engineering</span></> },
    { ts: "07:42", actor: "system", body: <>blocked <span className="text-red">412 requests</span> · geo=PK from <span className="font-mono text-fg">perkinsjr</span></> },
    { ts: "06:58", actor: "ogzhanolguncu", av: AV.ogzhan, body: <>enrolled device <span className="font-mono text-fg">MBP-ogzhan</span> · Crowdstrike posture verified</> },
    { ts: "06:14", actor: "chronark", av: AV.chronark, body: <>changed default failure-mode to <span className="text-red">fail-closed</span></> },
    { ts: "05:42", actor: "system", body: <>okta sync · <span className="font-mono text-fg">+2 users</span> · <span className="font-mono text-fg">-1 user</span></> },
  ];
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="audit"
        title="Trail"
        description="Policy changes, app additions, JIT grants, and posture events."
        right={<Link to="/v2/audit" className="font-mono text-[12px] text-fg-muted hover:text-fg">Full audit</Link>}
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="divide-y divide-line">
          {events.map((e, i) => (
            <div key={i} className="grid grid-cols-[80px_28px_1fr] items-start gap-4 px-6 py-4">
              <span className="mono-num font-mono text-[11px] text-fg-dim">{e.ts}</span>
              {e.av ? (
                <img src={e.av} alt={e.actor} className="!size-5" />
              ) : (
                <span className="grid size-5 place-items-center rounded-full border border-line bg-surface-2 font-mono text-[9px] text-fg-dim">S</span>
              )}
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-fg-muted">{e.actor}</div>
                <div className="mt-0.5 text-[12.5px] text-fg-muted">{e.body}</div>
              </div>
            </div>
          ))}
        </div>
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
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="reliability"
        title="Failure mode"
        description="If the access plane fails, the workspace default is BLOCK. Last failover drill 14 days ago — passed."
        right={<button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">Run failover test</button>}
      />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-[1fr_1.4fr]">
        <div className="bg-surface p-8">
          <Eyebrow>workspace default</Eyebrow>
          <div className="mt-4 space-y-2">
            <button className="flex w-full items-center justify-between rounded-md border border-red/40 bg-red/[0.05] px-4 py-3 text-[12px] ring-1 ring-red/30">
              <span className="font-mono uppercase tracking-wider text-red">fail-closed</span>
              <span className="font-mono text-[11px] text-red">selected</span>
            </button>
            <button className="flex w-full items-center justify-between rounded-md border border-line bg-surface-2 px-4 py-3 text-[12px]">
              <span className="font-mono uppercase tracking-wider text-fg-muted">fail-open</span>
              <span className="font-mono text-[11px] text-fg-dim">availability over security</span>
            </button>
          </div>
          <div className="mt-6 space-y-2 font-mono text-[11px] text-fg-muted">
            <div className="flex justify-between"><span>Last upgrade drill</span><span className="text-green">14d ago · pass</span></div>
            <div className="flex justify-between"><span>Last simulated outage</span><span className="text-fg">42d ago</span></div>
            <div className="flex justify-between"><span>Avg failover latency</span><span className="mono-num text-fg">218ms</span></div>
          </div>
          <div className="mt-6 flex gap-3 font-mono text-[11px]">
            <Link to="/v2/topology" className="text-fg-muted hover:text-fg">Topology</Link>
            <span className="text-fg-dim">·</span>
            <Link to="/v2/oncall" className="text-fg-muted hover:text-fg">On-call</Link>
          </div>
        </div>
        <div className="bg-surface p-8">
          <div className="flex items-center justify-between">
            <Eyebrow>per-app overrides</Eyebrow>
            <span className="font-mono text-[11px] text-fg-dim">9 of 47 shown</span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {apps.map((a) => (
              <div key={a.name} className="flex items-center justify-between rounded border border-line bg-surface-2/40 px-3 py-2.5 text-[12px]">
                <span className="truncate font-mono text-[11.5px] text-fg">{a.name}</span>
                <span className={`font-mono text-[10.5px] uppercase tracking-wider ${a.mode === "fail-closed" ? "text-red" : "text-amber"}`}>{a.mode}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
