import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/compliance")({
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
    <div className="space-y-16">
      <Header />
      <Hero />
      <PostureSummary />
      <Frameworks />
      <Controls />
      <Evidence />
      <Actions />
      <Audits />
      <Vendors />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Subprocessors />
        <TrustCenter />
      </div>
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="border-b border-line pb-8">
      <div className="flex items-end justify-between gap-8">
        <div className="max-w-2xl">
          <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight">
            Compliance
          </h1>
          <p className="mt-3 text-[16px] leading-snug text-fg-muted">
            All required controls in place for SOC 2 Type II. ISO 27001 in
            progress, audit window opens July 14.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2">
            Evidence package
          </button>
          <Link
            to="/security"
            className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] hover:bg-surface-2"
          >
            Security
          </Link>
          <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Run audit prep
          </button>
        </div>
      </div>
    </header>
  );
}

/* =========================================================================
   HERO — single most important insight
   ========================================================================= */

function Hero() {
  return (
    <section>
      <Eyebrow>Posture</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-green">
              Compliant
            </span>
          </div>
          <h2 className="mt-4 text-[32px] font-semibold leading-[1.1] tracking-tight">
            <span className="mono-num text-green">142</span>
            <span className="text-fg-muted"> / </span>
            <span className="mono-num">147</span>
            <span className="ml-3 text-fg-muted">controls passing</span>
          </h2>
          <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-fg-muted">
            Continuous evidence collection running across 8 streams. Last
            verified 2 minutes ago. One critical gap remains:{" "}
            <span className="text-fg">annual risk assessment</span> is overdue.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 self-end border-l border-line pl-8">
          <HeroStat value="3" label="Active frameworks" sub="2 in progress" />
          <HeroStat
            value="1"
            label="Critical gap"
            sub="risk assessment overdue"
            tone="red"
          />
        </div>
      </div>
    </section>
  );
}

function HeroStat({
  value,
  label,
  sub,
  tone,
}: {
  value: string;
  label: string;
  sub: string;
  tone?: "red" | "amber" | "green";
}) {
  const color =
    tone === "red"
      ? "text-red"
      : tone === "amber"
        ? "text-amber"
        : tone === "green"
          ? "text-green"
          : "text-fg";
  return (
    <div>
      <div className={`mono-num text-[28px] font-semibold leading-none tracking-tight ${color}`}>
        {value}
      </div>
      <div className="mt-2 text-[13px] text-fg">{label}</div>
      <div className="mt-1 text-[11px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   POSTURE SUMMARY — supporting context
   ========================================================================= */

function PostureSummary() {
  return (
    <section>
      <Eyebrow>At a glance</Eyebrow>
      <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
        <SummaryCell
          label="Failing controls"
          value="5"
          sub="down 2 since last week"
          tone="amber"
        />
        <SummaryCell
          label="Last audit"
          value="4 mo"
          sub="SOC 2 Type II · clean opinion"
        />
        <SummaryCell
          label="Audit window"
          value="Jul 14"
          sub="opens in 71 days"
        />
      </div>
    </section>
  );
}

function SummaryCell({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone?: "amber" | "red" | "green";
}) {
  const color =
    tone === "red"
      ? "text-red"
      : tone === "amber"
        ? "text-amber"
        : tone === "green"
          ? "text-green"
          : "text-fg";
  return (
    <div className="bg-surface px-6 py-6">
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className={`mono-num mt-3 text-[28px] font-semibold leading-none tracking-tight ${color}`}>
        {value}
      </div>
      <div className="mt-2 text-[13px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   FRAMEWORKS
   ========================================================================= */

function Frameworks() {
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
    <section>
      <SectionHeader
        eyebrow="Frameworks"
        title="3 active, 4 not in scope"
        meta="period: Jul 1 2025 → Jun 30 2026"
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {fws.map(([name, count, status, tone, on]) => (
          <button
            key={name}
            className={`flex flex-col items-start gap-2 px-5 py-5 text-left ${
              on ? "bg-surface-2" : "bg-surface hover:bg-surface-2"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  tone === "ok"
                    ? "bg-green"
                    : tone === "progress"
                      ? "bg-amber"
                      : "bg-fg-dim"
                }`}
              />
              <span className={`text-[14px] font-medium ${on ? "text-fg" : "text-fg"}`}>
                {name}
              </span>
            </div>
            <div className="mono-num text-[18px] font-semibold tracking-tight text-fg">
              {count}
            </div>
            <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              {status}
            </div>
          </button>
        ))}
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
  linksTo?: "/v2" | "/v2/audit" | "/v2/alerts" | "/v2/incidents" | "/v2/deploy" | "/v2/key";
  linkLabel?: string;
};

const CONTROLS: Control[] = [
  { id: "CC1.1", name: "Code of conduct exists and is reviewed", category: "security", evidenceCount: "3/3", evidenceType: "uploaded", lastVerified: "14d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC1.2", name: "Organizational structure documented", category: "security", evidenceCount: "2/2", evidenceType: "uploaded", lastVerified: "30d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC2.1", name: "Background checks for new hires", category: "security", evidenceCount: "11/11", evidenceType: "manual attest", lastVerified: "7d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "CC3.1", name: "Risk assessment performed annually", category: "security", evidenceCount: "0/1", evidenceType: "uploaded", lastVerified: "14mo ago", ownerAvatar: AV.chronark, ownerName: "chronark", status: "failing" },
  { id: "CC4.1", name: "Internal audit performed quarterly", category: "security", evidenceCount: "4/4", evidenceType: "uploaded", lastVerified: "60d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "CC5.1", name: "Logical access controls", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "passing", linksTo: "/v2", linkLabel: "settings/security" },
  { id: "CC5.2", name: "Multi-factor authentication enforced", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "passing", linksTo: "/v2", linkLabel: "settings/security" },
  { id: "CC5.3", name: "Privileged access reviewed quarterly", category: "security", evidenceCount: "4/4", evidenceType: "uploaded", lastVerified: "30d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing", linksTo: "/v2/audit" },
  { id: "CC6.1", name: "Production access requires MFA", category: "security", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.flo, ownerName: "Flo4604", status: "warn", linksTo: "/v2/audit" },
  { id: "CC6.2", name: "Encryption at rest", category: "confidentiality", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC6.3", name: "Encryption in transit (TLS 1.2+)", category: "confidentiality", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC7.1", name: "System monitoring and alerting", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "5m", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/v2/alerts", linkLabel: "alerts + slos" },
  { id: "CC7.2", name: "Incident response process", category: "availability", evidenceCount: "8/8", evidenceType: "uploaded", lastVerified: "3d", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/v2/incidents", linkLabel: "incidents + runbooks" },
  { id: "CC7.3", name: "Vulnerability scanning weekly", category: "availability", evidenceCount: "12/12", evidenceType: "auto-detected", lastVerified: "2d", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "CC7.4", name: "Penetration test annually", category: "availability", evidenceCount: "0/1", evidenceType: "uploaded", lastVerified: "11mo ago", ownerAvatar: AV.chronark, ownerName: "chronark", status: "warn" },
  { id: "CC8.1", name: "Change management process documented", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing", linksTo: "/v2/deploy", linkLabel: "deploy timeline" },
  { id: "CC8.2", name: "Code review required before merge", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "12m", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "CC8.3", name: "Production deploys require approval", category: "integrity", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2m", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing", linksTo: "/v2/deploy" },
  { id: "CC9.1", name: "Vendor risk assessments", category: "security", evidenceCount: "11/14", evidenceType: "uploaded", lastVerified: "21d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "warn" },
  { id: "A1.1", name: "Capacity planning", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1h", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "A1.2", name: "Backup verification monthly", category: "availability", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "2d", ownerAvatar: AV.ogzhan, ownerName: "ogzhanolguncu", status: "passing" },
  { id: "A1.3", name: "Disaster recovery drill annually", category: "availability", evidenceCount: "1/1", evidenceType: "uploaded", lastVerified: "8mo", ownerAvatar: AV.perkinsjr, ownerName: "perkinsjr", status: "passing" },
  { id: "C1.1", name: "Data retention policy", category: "confidentiality", evidenceCount: "1/1", evidenceType: "uploaded", lastVerified: "60d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
  { id: "P1.1", name: "Privacy notice published and current", category: "privacy", evidenceCount: "auto", evidenceType: "auto-detected", lastVerified: "1d", ownerAvatar: AV.chronark, ownerName: "chronark", status: "passing" },
];

function Controls() {
  return (
    <section>
      <SectionHeader
        eyebrow="Controls"
        title="SOC 2 Type II · 47 controls"
        meta={`${CONTROLS.length} shown`}
        actions={
          <>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
              Filter
            </button>
            <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
              Export CSV
            </button>
          </>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[80px_1fr_120px_90px_120px_60px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>id</span>
          <span>control</span>
          <span>owner</span>
          <span className="text-right">last</span>
          <span>evidence</span>
          <span className="text-right">status</span>
        </div>
        {CONTROLS.map((c) => (
          <ControlRow key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}

function ControlRow({ c }: { c: Control }) {
  const statusColor =
    c.status === "passing"
      ? "text-green"
      : c.status === "failing"
        ? "text-red"
        : "text-amber";
  const statusDot =
    c.status === "passing"
      ? "bg-green"
      : c.status === "failing"
        ? "bg-red"
        : "bg-amber";
  const lastCls = c.lastVerified.includes("mo ago") ? "text-amber" : "text-fg-muted";
  return (
    <div className="grid grid-cols-[80px_1fr_120px_90px_120px_60px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2">
      <span className="font-mono text-[12px] text-fg">{c.id}</span>
      <div className="min-w-0">
        <div className="truncate text-fg">{c.name}</div>
        <div className="mt-1 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>{c.category}</span>
          {c.linksTo && c.linkLabel && (
            <>
              <span className="text-fg-dim">·</span>
              <Link to={c.linksTo} className="text-fg-muted hover:text-cyan">
                {c.linkLabel}
              </Link>
            </>
          )}
        </div>
      </div>
      <span className="flex items-center gap-2 truncate">
        {c.ownerAvatar && (
          <img src={c.ownerAvatar} alt={c.ownerName} className="size-5 rounded-full" />
        )}
        <span className="truncate text-[12px] text-fg-muted">{c.ownerName}</span>
      </span>
      <span className={`mono-num text-right font-mono text-[12px] ${lastCls}`}>
        {c.lastVerified}
      </span>
      <span className="font-mono text-[11px] text-fg-muted">
        <span className={c.status === "failing" ? "text-red" : "text-fg"}>
          {c.evidenceCount}
        </span>
        <span className="ml-1.5 text-fg-dim">{c.evidenceType}</span>
      </span>
      <span className={`flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${statusColor}`}>
        <span className={`size-1.5 rounded-full ${statusDot}`} />
        {c.status === "passing" ? "pass" : c.status === "failing" ? "fail" : "warn"}
      </span>
    </div>
  );
}

/* =========================================================================
   CONTINUOUS EVIDENCE
   ========================================================================= */

function Evidence() {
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
    <section>
      <SectionHeader
        eyebrow="Evidence"
        title="8 streams running, all current"
        meta="auto-attached to relevant controls"
        badge={
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
            <span className="size-1.5 rounded-full bg-cyan" />
            live
          </span>
        }
      />
      <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {items.map((it) => (
          <div key={it.name} className="bg-surface px-5 py-5">
            <div className="flex items-start justify-between gap-3">
              <span className="text-[14px] font-medium text-fg">{it.name}</span>
              <span className="mono-num shrink-0 font-mono text-[12px] text-green">
                {it.count}
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2 font-mono text-[11px] text-fg-muted">
              <span>{it.cadence}</span>
              <span className="text-fg-dim">·</span>
              <span className="text-fg-dim">last {it.lastTs}</span>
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

function Actions() {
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
    <section>
      <SectionHeader
        eyebrow="Action items"
        title="5 open, 1 critical"
        meta="4 due in next 30 days"
        actions={
          <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
            Configure reminders
          </a>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        {items.map((it, i) => (
          <div
            key={it.title}
            className={`flex items-start gap-5 px-6 py-5 hover:bg-surface-2 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span
              className={`mt-1 size-2 shrink-0 rounded-full ${
                it.severity === "red" ? "bg-red" : "bg-amber"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-[15px] font-medium text-fg">{it.title}</span>
                <span
                  className={`shrink-0 font-mono text-[11px] uppercase tracking-wider ${
                    it.severity === "red" ? "text-red" : "text-amber"
                  }`}
                >
                  due {it.due}
                </span>
              </div>
              <div className="mt-1.5 text-[13px] leading-relaxed text-fg-muted">
                {it.sub}
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[12px]">
                  <img
                    src={it.avatar}
                    alt={it.owner}
                    className="size-5 rounded-full"
                  />
                  <span className="text-fg-muted">{it.owner}</span>
                </div>
                <div className="flex gap-2 font-mono text-[11px]">
                  <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-fg-muted hover:text-fg">
                    Reassign
                  </button>
                  <button
                    className={`rounded-md border px-2.5 py-1 ${
                      it.severity === "red"
                        ? "border-red/40 text-red hover:bg-red/[0.05]"
                        : "border-fg/30 text-fg hover:bg-surface-2"
                    }`}
                  >
                    Start
                  </button>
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

function Audits() {
  const audits = [
    { auditor: "Prescient Assurance", framework: "SOC 2 Type II", dates: "Jul 2025 → Dec 2025", opinion: "Unqualified · clean", report: "soc2-type2-2025.pdf" },
    { auditor: "Prescient Assurance", framework: "SOC 2 Type I", dates: "Mar 2025", opinion: "Unqualified · clean", report: "soc2-type1-2025.pdf" },
    { auditor: "TÜV Rheinland", framework: "ISO 27001 · Stage 1", dates: "Feb 2026", opinion: "Recommendations", report: "iso27001-stage1-2026.pdf" },
    { auditor: "Internal", framework: "GDPR · DPIA", dates: "Jan 2026", opinion: "Acceptable risk", report: "gdpr-dpia-2026.pdf" },
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Audit history"
        title="4 past audits"
        meta="reports available for trusted parties"
        actions={
          <a href="#" className="text-[12px] text-fg-muted hover:text-fg">
            Auditor portal
          </a>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        {audits.map((a, i) => (
          <div
            key={a.report}
            className={`grid grid-cols-[1.4fr_1.4fr_1fr_140px] items-center gap-4 px-6 py-5 hover:bg-surface-2 ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div>
              <div className="text-[14px] font-medium text-fg">{a.auditor}</div>
              <div className="mt-1 text-[12px] text-fg-muted">{a.framework}</div>
            </div>
            <div className="font-mono text-[12px] text-fg-muted">{a.dates}</div>
            <div className="text-[13px] text-green">{a.opinion}</div>
            <a
              href="#"
              className="text-right font-mono text-[11px] text-fg-muted hover:text-cyan"
            >
              {a.report}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   VENDOR MANAGEMENT
   ========================================================================= */

function Vendors() {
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
    <section>
      <SectionHeader
        eyebrow="Vendor management"
        title="14 vendors"
        meta="3 new since last review · 1 review overdue"
        actions={
          <button className="rounded-md border border-line-strong bg-surface px-2.5 py-1.5 text-[12px] text-fg-muted hover:text-fg">
            Add vendor
          </button>
        }
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-[1fr_1.4fr_90px_70px] gap-4 border-b border-line px-6 py-3 font-mono text-[11px] uppercase tracking-wider text-fg-muted">
          <span>vendor</span>
          <span>data &amp; certifications</span>
          <span className="text-right">last review</span>
          <span className="text-right">status</span>
        </div>
        {vendors.map((v) => (
          <div
            key={v.name}
            className="grid grid-cols-[1fr_1.4fr_90px_70px] items-center gap-4 border-t border-line px-6 py-4 text-[13px] hover:bg-surface-2"
          >
            <span className="text-fg">{v.name}</span>
            <div className="min-w-0">
              <div className="truncate text-[12px] text-fg-muted">{v.data}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-fg-dim">
                {v.cert}
              </div>
            </div>
            <span
              className={`mono-num text-right font-mono text-[12px] ${
                v.tone === "amber" ? "text-amber" : "text-fg-muted"
              }`}
            >
              {v.review}
            </span>
            <span
              className={`flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider ${
                v.tone === "ok"
                  ? "text-green"
                  : v.tone === "new"
                    ? "text-cyan"
                    : "text-amber"
              }`}
            >
              <span
                className={`size-1.5 rounded-full ${
                  v.tone === "ok"
                    ? "bg-green"
                    : v.tone === "new"
                      ? "bg-cyan"
                      : "bg-amber"
                }`}
              />
              {v.tone === "ok" ? "ok" : v.tone === "new" ? "new" : "review"}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SUBPROCESSORS
   ========================================================================= */

function Subprocessors() {
  const sps: Array<[string, string, string, string]> = [
    ["AWS · us-east-1", "USA", "compute · storage", "tier-1"],
    ["AWS · eu-west-1", "Ireland", "compute · storage", "tier-1"],
    ["AWS · ap-south-1", "India", "compute · storage", "tier-1"],
    ["AWS · sa-east-1", "Brazil", "compute · storage", "tier-1"],
    ["Cloudflare", "global edge", "edge · waf · dns", "tier-1"],
    ["Datadog", "USA", "logs · metrics", "tier-2"],
    ["Stripe", "USA", "billing data", "tier-1"],
    ["Resend", "USA", "transactional email", "tier-2"],
    ["Vercel", "USA", "hosting · functions", "tier-1"],
    ["GitHub", "USA", "source · pii minimal", "tier-2"],
    ["Linear", "USA", "project tracking", "tier-3"],
    ["Slack", "USA", "internal comms", "tier-3"],
    ["Notion", "USA", "internal docs", "tier-3"],
    ["1Password", "Canada", "secrets · employee", "tier-2"],
    ["PagerDuty", "USA", "incident routing", "tier-3"],
    ["Snowflake", "USA", "data warehouse · analytics", "tier-2"],
    ["Mixpanel", "USA", "product analytics · pii minimal", "tier-3"],
    ["Sentry", "USA", "error tracking", "tier-3"],
    ["Segment", "USA", "event routing", "tier-3"],
    ["OpenAI", "USA", "LLM · inputs/outputs", "tier-2"],
    ["Anthropic", "USA", "LLM · inputs/outputs", "tier-2"],
    ["Algolia", "France", "search · pii minimal", "tier-3"],
    ["Plausible", "Estonia", "analytics · no pii", "tier-3"],
  ];
  return (
    <section>
      <SectionHeader
        eyebrow="Subprocessors"
        title="23 subprocessors"
        meta="14 countries · public list at trust.unkey.com"
      />
      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="max-h-[480px] overflow-y-auto">
          {sps.map(([name, country, data, tier], i) => (
            <div
              key={name}
              className={`grid grid-cols-[1fr_100px_60px] items-center gap-4 px-6 py-3.5 text-[13px] hover:bg-surface-2 ${
                i > 0 ? "border-t border-line" : ""
              }`}
            >
              <div className="min-w-0">
                <div className="truncate text-fg">{name}</div>
                <div className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">
                  {data}
                </div>
              </div>
              <span className="font-mono text-[11px] text-fg-muted">{country}</span>
              <span className="text-right font-mono text-[11px] uppercase tracking-wider text-fg-muted">
                {tier}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   TRUST CENTER
   ========================================================================= */

function TrustCenter() {
  return (
    <section>
      <SectionHeader
        eyebrow="Trust center"
        title="Public portal"
        meta="for prospects and customers"
      />
      <div className="mt-6 rounded-xl border border-line bg-surface px-6 py-6">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[13px] text-fg">trust.unkey.com</span>
          <a href="#" className="font-mono text-[11px] text-cyan hover:text-fg">
            View public page
          </a>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-6">
          <TrustStat value="1,284" label="Visits" sub="last 30d" />
          <TrustStat value="42" label="Reports requested" sub="all auto-NDA'd" />
          <TrustStat value="2d" label="Last update" sub="ago" />
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2 font-mono text-[12px]">
          <button className="rounded-md border border-line-strong bg-surface px-3 py-2 text-fg-muted hover:text-fg">
            Edit public page
          </button>
          <button className="rounded-md border border-cyan/40 bg-cyan/[0.08] px-3 py-2 text-cyan hover:bg-cyan/15">
            Generate evidence package
          </button>
        </div>
        <div className="mt-6 border-t border-line pt-6">
          <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            Recent prospect requests
          </div>
          <div className="mt-3 space-y-3">
            {[
              ["fireworks-ai requested SOC 2 + DPA", "2d ago"],
              ["midday requested ISO 27001 progress", "5d ago"],
              ["cal.com requested subprocessor list", "8d ago"],
            ].map(([txt, ts]) => (
              <div
                key={txt}
                className="flex items-center justify-between text-[13px]"
              >
                <span className="truncate text-fg">{txt}</span>
                <span className="font-mono text-[11px] text-fg-muted">{ts}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustStat({
  value,
  label,
  sub,
}: {
  value: string;
  label: string;
  sub: string;
}) {
  return (
    <div>
      <div className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
        {label}
      </div>
      <div className="mono-num mt-2 text-[24px] font-semibold leading-none tracking-tight text-fg">
        {value}
      </div>
      <div className="mt-1 font-mono text-[11px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   SHARED PRIMITIVES
   ========================================================================= */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-[11px] font-medium uppercase tracking-widest text-fg-muted">
      {children}
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  meta,
  badge,
  actions,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <div className="flex items-center gap-3">
          <Eyebrow>{eyebrow}</Eyebrow>
          {badge}
        </div>
        <h3 className="mt-3 text-[20px] font-semibold leading-tight tracking-tight text-fg">
          {title}
        </h3>
        {meta && <p className="mt-1.5 text-[13px] text-fg-muted">{meta}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
