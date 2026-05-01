import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/compliance")({
  component: CompliancePage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function CompliancePage() {
  return (
    <>
      <Header />
      <PostureBanner />
      <KpiStrip />
      <FrameworkTabs />
      <ControlsTable />
      <ContinuousEvidence />
      <ActionItems />
      <AuditHistory />
      <VendorManagement />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_1fr]">
        <Subprocessors />
        <TrustCenter />
      </div>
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
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Compliance</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span><span className="text-fg">SOC 2 Type II</span></span>
          <span className="text-fg-dim">·</span>
          <span>ISO 27001 in progress</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-fg">142</span>/<span className="mono-num text-fg">147</span> controls passing</span>
          <span className="text-fg-dim">·</span>
          <span><span className="mono-num text-red">1</span> critical gap</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2">
          ⤓ Evidence package
        </button>
        <Link
          to="/security"
          className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs hover:bg-surface-2"
        >
          Security ↗
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-1.5 text-xs font-semibold text-canvas hover:bg-fg/90">
          Run audit prep
        </button>
      </div>
    </section>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="relative mb-4 overflow-hidden rounded-xl border border-green/30 bg-gradient-to-b from-green/[0.05] to-surface px-5 py-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_50%,rgba(52,211,153,0.08),transparent_50%)]" />
      <div className="relative flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2.5 rounded-md border border-green/30 bg-green/[0.08] px-3 py-1.5">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-green" />
          </span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-green">Compliant</span>
        </span>
        <div className="flex-1 min-w-0">
          <div className="text-[14px] font-semibold text-fg">
            All required controls in place for <span className="text-green">SOC 2 Type II</span>
          </div>
          <div className="mt-0.5 text-[11.5px] text-fg-muted">
            Continuous evidence collection running · last verified <span className="text-fg">2 minutes ago</span> · audit window opens <span className="text-fg">Jul 14, 2026</span>
          </div>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            View certificate
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium hover:bg-surface-2">
            Share with auditor
          </button>
          <button className="rounded-md border border-green/40 bg-green/[0.08] px-3 py-1.5 text-xs font-semibold text-green hover:bg-green/15">
            Schedule audit prep
          </button>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   KPI STRIP
   ========================================================================= */

function KpiStrip() {
  const k: Array<{ lbl: string; v: string; unit?: string; delta: string; color?: "amber" | "red" | "green" }> = [
    { lbl: "Frameworks", v: "3", delta: "active · 2 in progress" },
    { lbl: "Controls passing", v: "142", delta: "of 147 total", color: "green" },
    { lbl: "Failing", v: "5", delta: "↓ 2 since last week", color: "amber" },
    { lbl: "Critical gaps", v: "1", delta: "annual risk assessment overdue", color: "red" },
    { lbl: "Last audit", v: "4", unit: " mo ago", delta: "SOC 2 Type II · clean opinion" },
  ];
  return (
    <section className="mb-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
      {k.map((x) => (
        <div key={x.lbl} className="bg-surface px-4 py-4">
          <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-fg-muted">
            {x.lbl}
          </div>
          <div
            className={`mono-num mt-1.5 text-[24px] font-semibold leading-none tracking-tighter ${
              x.color === "amber" ? "text-amber" : x.color === "red" ? "text-red" : x.color === "green" ? "text-green" : "text-fg"
            }`}
          >
            {x.v}
            {x.unit && (
              <span className="ml-px text-[12px] font-normal text-fg-muted tracking-tight">
                {x.unit}
              </span>
            )}
          </div>
          <div className="mono-num mt-1 text-[10px] text-fg-muted">{x.delta}</div>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   FRAMEWORK TABS
   ========================================================================= */

function FrameworkTabs() {
  const fws: Array<[string, string, string, "ok" | "progress" | "na", boolean]> = [
    ["SOC 2 Type II", "47/47", "compliant", "ok", true],
    ["SOC 2 Type I", "47/47", "compliant", "ok", false],
    ["ISO 27001", "62/93", "in progress", "progress", false],
    ["GDPR", "14/14", "compliant", "ok", false],
    ["HIPAA", "—", "not in scope", "na", false],
    ["FedRAMP", "—", "not started", "na", false],
    ["PCI DSS", "—", "not in scope", "na", false],
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex flex-wrap gap-px overflow-hidden border-b border-line bg-line">
        {fws.map(([name, count, status, tone, on]) => (
          <button
            key={name}
            className={`flex min-w-[150px] flex-col items-start gap-0.5 px-4 py-3 text-left ${
              on
                ? "bg-surface ring-2 ring-inset ring-fg/30"
                : "bg-surface hover:bg-surface-2"
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span
                className={`size-1.5 rounded-full ${
                  tone === "ok" ? "bg-green" : tone === "progress" ? "bg-amber" : "bg-fg-dim"
                }`}
              />
              <span className={`text-[12px] font-medium ${on ? "text-fg" : "text-fg-muted"}`}>{name}</span>
            </div>
            <div className="font-mono text-[10px] text-fg-dim">
              {count} <span className="ml-1 uppercase tracking-wider">{status}</span>
            </div>
          </button>
        ))}
      </div>
      <div className="flex items-center justify-between bg-surface-2 px-5 py-2.5 text-[11px] text-fg-muted">
        <span>
          Showing controls for <strong className="text-fg">SOC 2 Type II</strong> ·{" "}
          <span className="text-fg">47</span> controls across 5 trust services criteria
        </span>
        <span className="font-mono text-[10px] text-fg-dim">period: Jul 1 2025 → Jun 30 2026</span>
      </div>
    </section>
  );
}

/* =========================================================================
   CONTROLS TABLE
   ========================================================================= */

type Control = {
  id: string;
  name: string;
  category: "security" | "availability" | "confidentiality" | "integrity" | "privacy";
  evidenceCount: string;
  evidenceType: "auto-detected" | "uploaded" | "manual attest";
  lastVerified: string;
  ownerAvatar?: string;
  ownerName?: string;
  status: "passing" | "failing" | "warn";
  linksTo?: "/app" | "/app/audit" | "/app/alerts" | "/app/incidents" | "/app/deploy" | "/app/key";
  linkLabel?: string;
};

const CONTROLS: Control[] = [
  { id: "CC1.1", name: "Code of conduct exists and is reviewed", category: "security", evidenceCount: "3/3", evidenceType: "uploaded", lastVerified: "14d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC1.2", name: "Organizational structure documented", category: "security", evidenceCount: "2/2", evidenceType: "uploaded", lastVerified: "30d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC2.1", name: "Background checks for new hires", category: "security", evidenceCount: "11/11", evidenceType: "manual attest", lastVerified: "7d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "CC3.1", name: "Risk assessment performed annually", category: "security", evidenceCount: "0/1", evidenceType: "uploaded", lastVerified: "14mo ago", ownerAvatar: AV.chronark, ownerName: "chronark", status: "failing" },
  { id: "CC4.1", name: "Internal audit performed quarterly", category: "security", evidenceCount: "4/4", evidenceType: "uploaded", lastVerified: "60d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "CC5.1", name: "Logical access controls", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "passing", linksTo: "/app", linkLabel: "settings/security" },
  { id: "CC5.2", name: "Multi-factor authentication enforced", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "passing", linksTo: "/app", linkLabel: "settings/security" },
  { id: "CC5.3", name: "Privileged access reviewed quarterly", category: "security", evidenceCount: "4/4", evidenceType: "uploaded", lastVerified: "30d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing", linksTo: "/app/audit" },
  { id: "CC6.1", name: "Production access requires MFA", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "warn", linksTo: "/app/audit" },
  { id: "CC6.2", name: "Encryption at rest", category: "confidentiality", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC6.3", name: "Encryption in transit (TLS 1.2+)", category: "confidentiality", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC7.1", name: "System monitoring and alerting", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "5m", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/app/alerts", linkLabel: "alerts + slos" },
  { id: "CC7.2", name: "Incident response process", category: "availability", evidenceCount: "8/8", evidenceType: "uploaded", lastVerified: "3d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/app/incidents", linkLabel: "incidents + runbooks" },
  { id: "CC7.3", name: "Vulnerability scanning weekly", category: "availability", evidenceCount: "12/12", evidenceType: "auto-detected", lastVerified: "2d", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC7.4", name: "Penetration test annually", category: "availability", evidenceCount: "0/1", evidenceType: "uploaded", lastVerified: "11mo ago", ownerAvatar: AV.chronark, ownerName: "chronark", status: "warn" },
  { id: "CC8.1", name: "Change management process documented", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing", linksTo: "/app/deploy", linkLabel: "deploy timeline" },
  { id: "CC8.2", name: "Code review required before merge", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "12m", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC8.3", name: "Production deploys require approval", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/app/deploy" },
  { id: "CC9.1", name: "Vendor risk assessments", category: "security", evidenceCount: "11/14", evidenceType: "uploaded", lastVerified: "21d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "warn" },
  { id: "A1.1", name: "Capacity planning", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "A1.2", name: "Backup verification monthly", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2d", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "A1.3", name: "Disaster recovery drill annually", category: "availability", evidenceCount: "1/1", evidenceType: "uploaded", lastVerified: "8mo", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "C1.1", name: "Data retention policy", category: "confidentiality", evidenceCount: "1/1", evidenceType: "uploaded", lastVerified: "60d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "P1.1", name: "Privacy notice published and current", category: "privacy", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
];

function ControlsTable() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Controls</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            <span className="mono-num text-fg">{CONTROLS.length}</span> shown · 47 total · click a row for evidence detail
          </div>
        </div>
        <div className="flex gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            Filter
          </button>
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
            CSV ↓
          </button>
        </div>
      </div>
      <div className="grid grid-cols-[68px_1.6fr_110px_80px_120px_70px_100px_60px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>id</span>
        <span>control</span>
        <span>category</span>
        <span className="text-right">evidence</span>
        <span>type</span>
        <span className="text-right">last</span>
        <span>owner</span>
        <span className="text-right">status</span>
      </div>
      {CONTROLS.map((c) => (
        <ControlRow key={c.id} c={c} />
      ))}
    </section>
  );
}

function ControlRow({ c }: { c: Control }) {
  const statusCls =
    c.status === "passing"
      ? "border-green/30 bg-green/[0.05] text-green"
      : c.status === "failing"
      ? "border-red/40 bg-red/10 text-red"
      : "border-amber/30 bg-amber/[0.06] text-amber";
  const lastCls = c.lastVerified.includes("mo ago") ? "text-amber" : "text-fg-dim";
  return (
    <div className="grid grid-cols-[68px_1.6fr_110px_80px_120px_70px_100px_60px] items-center gap-3 border-t border-line px-5 py-2.5 text-[11.5px] hover:bg-surface-2">
      <span className="font-mono text-[11px] text-fg">{c.id}</span>
      <div className="min-w-0">
        <span className="truncate text-fg">{c.name}</span>
        {c.linksTo && c.linkLabel && (
          <Link to={c.linksTo} className="ml-1.5 font-mono text-[10px] text-fg-dim hover:text-cyan">
            ↗ {c.linkLabel}
          </Link>
        )}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{c.category}</span>
      <span className={`mono-num text-right text-[11px] ${c.status === "failing" ? "text-red" : "text-fg-muted"}`}>
        {c.evidenceCount}
      </span>
      <span className="font-mono text-[10px] text-fg-dim">{c.evidenceType}</span>
      <span className={`mono-num text-right font-mono text-[10px] ${lastCls}`}>{c.lastVerified}</span>
      <span className="flex items-center gap-1.5 truncate">
        {c.ownerAvatar && <img src={c.ownerAvatar} alt={c.ownerName} />}
        <span className="truncate text-[10px] text-fg-muted">{c.ownerName}</span>
      </span>
      <span className={`rounded border px-1.5 py-px text-right font-mono text-[9px] uppercase tracking-wider ${statusCls}`}>
        {c.status === "passing" ? "pass" : c.status === "failing" ? "fail" : "warn"}
      </span>
    </div>
  );
}

/* =========================================================================
   CONTINUOUS EVIDENCE
   ========================================================================= */

function ContinuousEvidence() {
  const items = [
    { name: "MFA-enabled snapshots", count: "90 / 90", cadence: "daily · last 90 days", lastTs: "2m ago" },
    { name: "Backup verification logs", count: "30 / 30", cadence: "daily · last 30 days", lastTs: "6h ago" },
    { name: "Access reviews", count: "4 / 4", cadence: "quarterly", lastTs: "21d ago" },
    { name: "Vulnerability scan results", count: "12 / 12", cadence: "weekly", lastTs: "2d ago" },
    { name: "TLS certificate inventory", count: "auto", cadence: "continuous", lastTs: "5m ago" },
    { name: "Production deploy approvals", count: "412 / 412", cadence: "per-deploy", lastTs: "14m ago" },
    { name: "Incident response timelines", count: "23 / 23", cadence: "per-incident", lastTs: "1d ago" },
    { name: "Code review on protected branches", count: "auto", cadence: "per-merge", lastTs: "12m ago" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Continuous evidence collection</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">
            8 evidence streams running · all current · auto-attached to relevant controls
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
          <span className="size-1.5 rounded-full bg-green" />
          live
        </span>
      </div>
      <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-4">
        {items.map((it) => (
          <div key={it.name} className="bg-surface px-4 py-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-fg">{it.name}</span>
              <span className="font-mono text-[10px] text-green">{it.count}</span>
            </div>
            <div className="mt-1 font-mono text-[10px] text-fg-muted">{it.cadence}</div>
            <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-1.5 py-px font-mono text-[9px] text-fg-dim">
              <span className="size-1 rounded-full bg-green" />
              last collected {it.lastTs}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   ACTION ITEMS
   ========================================================================= */

function ActionItems() {
  const items: Array<{
    title: string;
    sub: string;
    severity: "red" | "amber";
    due: string;
    owner: string;
    avatar: string;
  }> = [
    {
      title: "Complete annual risk assessment",
      sub: "CC3.1 · last completed 14 months ago · auditor will flag if not closed before window opens",
      severity: "red",
      due: "May 14, 2026",
      owner: "chronark",
      avatar: AV.chronark,
    },
    {
      title: "Review vendor list",
      sub: "CC9.1 · 3 new vendors added since last review (OpenAI, Anthropic, Resend) · DPAs needed",
      severity: "amber",
      due: "May 21, 2026",
      owner: "chronark",
      avatar: AV.chronark,
    },
    {
      title: "Revoke access for 2 offboarded contractors",
      sub: "CC5.3 · contractors marked terminated 8 days ago in HR system · still have GitHub access",
      severity: "amber",
      due: "May 3, 2026",
      owner: "perkinsjr",
      avatar: AV.perkinsjr,
    },
    {
      title: "Update privacy policy for AI gateway",
      sub: "P1.1 · new processing categories (LLM inputs/outputs) need to be documented",
      severity: "amber",
      due: "May 10, 2026",
      owner: "chronark",
      avatar: AV.chronark,
    },
    {
      title: "Schedule penetration test",
      sub: "CC7.4 · last test 11 months ago · 30-day notice typical for trusted firms",
      severity: "amber",
      due: "May 28, 2026",
      owner: "ogzhanolguncu",
      avatar: AV.ogzhan,
    },
  ];
  return (
    <section className="mb-4">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Action items</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">5 items · 1 critical · 4 due in next 30 days</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Configure reminders →</a>
      </div>
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {items.map((it) => (
          <div
            key={it.title}
            className={`rounded-xl border px-4 py-3.5 ${
              it.severity === "red"
                ? "border-red/35 bg-red/[0.025]"
                : "border-amber/30 bg-amber/[0.02]"
            }`}
          >
            <div className="flex items-start gap-3">
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-md border font-mono text-[12px] ${
                  it.severity === "red"
                    ? "border-red/40 bg-red/10 text-red"
                    : "border-amber/40 bg-amber/10 text-amber"
                }`}
              >
                {it.severity === "red" ? "!" : "⚠"}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[13px] font-semibold text-fg">{it.title}</span>
                  <span
                    className={`shrink-0 rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
                      it.severity === "red"
                        ? "border-red/40 bg-red/10 text-red"
                        : "border-amber/30 bg-amber/[0.06] text-amber"
                    }`}
                  >
                    due {it.due}
                  </span>
                </div>
                <div className="mt-1 text-[11.5px] leading-snug text-fg-muted">{it.sub}</div>
                <div className="mt-2.5 flex items-center justify-between border-t border-line pt-2.5">
                  <div className="flex items-center gap-2 text-[11px]">
                    <img src={it.avatar} alt={it.owner} />
                    <span className="text-fg-muted">{it.owner}</span>
                  </div>
                  <div className="flex gap-1.5 font-mono text-[10px]">
                    <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-fg-muted hover:text-fg">
                      Reassign
                    </button>
                    <button
                      className={`rounded border px-2 py-0.5 ${
                        it.severity === "red"
                          ? "border-red/40 bg-red/[0.08] text-red"
                          : "border-fg/30 bg-fg/[0.05] text-fg"
                      }`}
                    >
                      Start
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   AUDIT HISTORY
   ========================================================================= */

function AuditHistory() {
  const audits = [
    { auditor: "Prescient Assurance", framework: "SOC 2 Type II", dates: "Jul 2025 → Dec 2025", opinion: "Unqualified · clean", report: "soc2-type2-2025.pdf" },
    { auditor: "Prescient Assurance", framework: "SOC 2 Type I", dates: "Mar 2025", opinion: "Unqualified · clean", report: "soc2-type1-2025.pdf" },
    { auditor: "TÜV Rheinland", framework: "ISO 27001 · Stage 1", dates: "Feb 2026", opinion: "Recommendations", report: "iso27001-stage1-2026.pdf" },
    { auditor: "Internal", framework: "GDPR · DPIA", dates: "Jan 2026", opinion: "Acceptable risk", report: "gdpr-dpia-2026.pdf" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Audit history</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">4 past audits · all reports available for trusted parties</div>
        </div>
        <a href="#" className="text-[11px] text-fg-muted hover:text-fg">Auditor portal →</a>
      </div>
      <div className="grid grid-cols-[1.4fr_1.4fr_1.2fr_1.2fr_140px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>auditor</span>
        <span>framework</span>
        <span>dates</span>
        <span>opinion</span>
        <span className="text-right">report</span>
      </div>
      {audits.map((a) => (
        <div key={a.report} className="grid grid-cols-[1.4fr_1.4fr_1.2fr_1.2fr_140px] items-center gap-3 border-t border-line px-5 py-2.5 text-[12px] hover:bg-surface-2">
          <span className="text-fg">{a.auditor}</span>
          <span className="text-fg-muted">{a.framework}</span>
          <span className="font-mono text-[10px] text-fg-dim">{a.dates}</span>
          <span className="font-mono text-[10px] text-green">{a.opinion}</span>
          <a href="#" className="text-right font-mono text-[10px] text-fg-muted hover:text-cyan">
            {a.report} ↓
          </a>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   VENDOR MANAGEMENT
   ========================================================================= */

function VendorManagement() {
  const vendors: Array<{ name: string; cert: string; data: string; review: string; tone: "ok" | "amber" | "new" }> = [
    { name: "AWS", cert: "SOC 2 · ISO 27001", data: "compute · storage · iam", review: "60d", tone: "ok" },
    { name: "Datadog", cert: "SOC 2 · HIPAA", data: "logs · metrics", review: "90d", tone: "ok" },
    { name: "Resend", cert: "GDPR · SOC 2", data: "transactional email · pii", review: "14d", tone: "new" },
    { name: "Stripe", cert: "PCI DSS · SOC 2", data: "billing · payment data", review: "30d", tone: "ok" },
    { name: "Cloudflare", cert: "SOC 2 · ISO 27001", data: "edge · waf · dns", review: "45d", tone: "ok" },
    { name: "GitHub", cert: "SOC 2 · ISO 27001", data: "source code · ci/cd", review: "30d", tone: "ok" },
    { name: "Linear", cert: "SOC 2", data: "project tracking · pii minimal", review: "75d", tone: "ok" },
    { name: "Slack", cert: "SOC 2 · HIPAA", data: "internal comms", review: "21d", tone: "ok" },
    { name: "Vercel", cert: "SOC 2 · ISO 27001", data: "hosting · edge functions", review: "60d", tone: "ok" },
    { name: "OpenAI", cert: "SOC 2 Type II", data: "LLM inputs · outputs", review: "—", tone: "new" },
    { name: "Anthropic", cert: "SOC 2 Type II", data: "LLM inputs · outputs", review: "—", tone: "new" },
    { name: "Notion", cert: "SOC 2 · ISO 27001", data: "internal docs", review: "60d", tone: "ok" },
    { name: "1Password", cert: "SOC 2 Type II", data: "secrets management", review: "120d", tone: "amber" },
    { name: "PagerDuty", cert: "SOC 2 · ISO 27001", data: "incident routing · contact info", review: "90d", tone: "ok" },
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Vendor management</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">14 vendors · 3 new since last review · 1 review overdue</div>
        </div>
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-fg-muted hover:text-fg">
          + Add vendor
        </button>
      </div>
      <div className="grid grid-cols-[1fr_1.4fr_1.6fr_90px_70px] gap-3 border-b border-line bg-surface-2 px-5 py-2 font-mono text-[10px] uppercase tracking-wider text-fg-dim">
        <span>vendor</span>
        <span>certifications</span>
        <span>data categories</span>
        <span className="text-right">last review</span>
        <span className="text-right">status</span>
      </div>
      {vendors.map((v) => (
        <div key={v.name} className="grid grid-cols-[1fr_1.4fr_1.6fr_90px_70px] items-center gap-3 border-t border-line px-5 py-2 text-[12px] hover:bg-surface-2">
          <span className="text-fg">{v.name}</span>
          <span className="font-mono text-[10px] text-fg-muted">{v.cert}</span>
          <span className="truncate font-mono text-[10px] text-fg-dim">{v.data}</span>
          <span
            className={`mono-num text-right font-mono text-[10px] ${
              v.tone === "amber" ? "text-amber" : "text-fg-dim"
            }`}
          >
            {v.review}
          </span>
          <span
            className={`rounded text-right border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${
              v.tone === "ok"
                ? "border-green/30 bg-green/[0.05] text-green"
                : v.tone === "new"
                ? "border-cyan/30 bg-cyan/[0.06] text-cyan"
                : "border-amber/30 bg-amber/[0.06] text-amber"
            }`}
          >
            {v.tone === "ok" ? "ok" : v.tone === "new" ? "new" : "review"}
          </span>
        </div>
      ))}
    </section>
  );
}

/* =========================================================================
   SUBPROCESSORS
   ========================================================================= */

function Subprocessors() {
  const sps: Array<[string, string, string, string]> = [
    ["AWS · us-east-1", "🇺🇸 USA", "compute · storage", "tier-1"],
    ["AWS · eu-west-1", "🇮🇪 Ireland", "compute · storage", "tier-1"],
    ["AWS · ap-south-1", "🇮🇳 India", "compute · storage", "tier-1"],
    ["AWS · sa-east-1", "🇧🇷 Brazil", "compute · storage", "tier-1"],
    ["Cloudflare", "🌐 global edge", "edge · waf · dns", "tier-1"],
    ["Datadog", "🇺🇸 USA", "logs · metrics", "tier-2"],
    ["Stripe", "🇺🇸 USA", "billing data", "tier-1"],
    ["Resend", "🇺🇸 USA", "transactional email", "tier-2"],
    ["Vercel", "🇺🇸 USA", "hosting · functions", "tier-1"],
    ["GitHub", "🇺🇸 USA", "source · pii minimal", "tier-2"],
    ["Linear", "🇺🇸 USA", "project tracking", "tier-3"],
    ["Slack", "🇺🇸 USA", "internal comms", "tier-3"],
    ["Notion", "🇺🇸 USA", "internal docs", "tier-3"],
    ["1Password", "🇨🇦 Canada", "secrets · employee", "tier-2"],
    ["PagerDuty", "🇺🇸 USA", "incident routing", "tier-3"],
    ["Snowflake", "🇺🇸 USA", "data warehouse · analytics", "tier-2"],
    ["Mixpanel", "🇺🇸 USA", "product analytics · pii minimal", "tier-3"],
    ["Sentry", "🇺🇸 USA", "error tracking", "tier-3"],
    ["Segment", "🇺🇸 USA", "event routing", "tier-3"],
    ["OpenAI", "🇺🇸 USA", "LLM · inputs/outputs", "tier-2"],
    ["Anthropic", "🇺🇸 USA", "LLM · inputs/outputs", "tier-2"],
    ["Algolia", "🇫🇷 France", "search · pii minimal", "tier-3"],
    ["Plausible", "🇪🇪 Estonia", "analytics · no pii", "tier-3"],
  ];
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-surface">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Subprocessors</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">23 subprocessors · 14 countries · public list at trust.unkey.com</div>
        </div>
        <label className="flex items-center gap-2 text-[11px] text-fg-muted">
          <span>Notify customers of changes</span>
          <span className="inline-flex h-3.5 w-7 justify-end rounded-full bg-green/30 p-px">
            <span className="size-[12px] rounded-full bg-green" />
          </span>
        </label>
      </div>
      <div className="max-h-[420px] overflow-y-auto">
        {sps.map(([name, country, data, tier]) => (
          <div key={name} className="grid grid-cols-[1fr_120px_1.4fr_60px] items-center gap-3 border-t border-line px-5 py-2 text-[11.5px] first:border-t-0 hover:bg-surface-2">
            <span className="truncate text-fg">{name}</span>
            <span className="font-mono text-[10px] text-fg-muted">{country}</span>
            <span className="truncate font-mono text-[10px] text-fg-dim">{data}</span>
            <span className="rounded text-right border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
              {tier}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   TRUST CENTER
   ========================================================================= */

function TrustCenter() {
  return (
    <section className="mb-4 overflow-hidden rounded-xl border border-line bg-gradient-to-b from-cyan/[0.04] to-surface px-5 py-5">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-md border border-cyan/40 bg-cyan/10 font-mono text-[12px] text-cyan">★</span>
        <div>
          <h3 className="text-[14px] font-semibold tracking-tight">Trust center</h3>
          <div className="mt-0.5 text-[11px] text-fg-muted">Public-facing portal for prospects and customers</div>
        </div>
      </div>
      <div className="rounded-lg border border-cyan/20 bg-surface-2/60 px-4 py-3">
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className="font-mono text-[11px] text-fg">trust.unkey.com</span>
          <a href="#" className="font-mono text-[10px] text-cyan hover:text-fg">View public page ↗</a>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-2 border-t border-line pt-2.5 text-[11px]">
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">Visits</div>
            <div className="mono-num text-[14px] font-semibold">1,284</div>
            <div className="font-mono text-[9px] text-fg-dim">last 30d</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">Reports requested</div>
            <div className="mono-num text-[14px] font-semibold">42</div>
            <div className="font-mono text-[9px] text-fg-dim">all auto-NDA'd</div>
          </div>
          <div>
            <div className="font-mono text-[9px] uppercase tracking-wider text-fg-muted">Last update</div>
            <div className="mono-num text-[14px] font-semibold">2d</div>
            <div className="font-mono text-[9px] text-fg-dim">ago</div>
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
        <button className="rounded-md border border-line-strong bg-surface px-2.5 py-2 text-fg-muted hover:text-fg">
          Edit public page
        </button>
        <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-2.5 py-2 text-cyan hover:bg-cyan/15">
          Generate evidence package
        </button>
      </div>
      <div className="mt-3 border-t border-line pt-3 text-[11px] text-fg-muted">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-fg-muted">Recent prospect requests</div>
        <div className="space-y-1.5">
          {[
            ["fireworks-ai requested SOC 2 + DPA", "2d ago"],
            ["midday requested ISO 27001 progress", "5d ago"],
            ["cal.com requested subprocessor list", "8d ago"],
          ].map(([txt, ts]) => (
            <div key={txt} className="flex items-center justify-between border-b border-line py-1 last:border-b-0">
              <span className="truncate text-fg-muted">{txt}</span>
              <span className="font-mono text-[10px] text-fg-dim">{ts}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
