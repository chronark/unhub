import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, type PublicNavItem } from "~/components/PublicHeader";
import { UnkeyLogo } from "~/components/UnkeyLogo";

export const Route = createFileRoute("/trust")({
  component: TrustPage,
});

const NAV: PublicNavItem[] = [
  { label: "Trust", to: "/trust" },
  { label: "Subprocessors", to: "/trust/subprocessors" },
  { label: "Status", to: "/status" },
  { label: "Customer portal", to: "/customer" },
];

function TrustPage() {
  return (
    <div className="min-h-screen">
      <PublicHeader
        eyebrow="trust"
        active="/trust"
        nav={NAV}
        cta={{ label: "Request security package", href: "#request" }}
      />
      <main className="mx-auto max-w-[1120px] px-6 pb-32">
        <Hero />
        <PostureBanner />
        <MonitoringStrip />
        <Frameworks />
        <Practices />
        <SubprocessorsPreview />
        <Residency />
        <Privacy />
        <VulnDisclosure />
        <UptimePreview />
        <Documents />
        <Faq />
      </main>
      <TrustFooter />
    </div>
  );
}

/* =========================================================================
   HERO
   ========================================================================= */

function Hero() {
  return (
    <section className="mt-10 overflow-hidden rounded-2xl border border-line bg-gradient-to-b from-surface to-canvas">
      <div className="relative px-8 py-10 sm:px-12 sm:py-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(34,211,238,0.08),transparent_55%),radial-gradient(circle_at_15%_85%,rgba(192,132,252,0.05),transparent_55%)]" />
        <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/[0.06] px-3 py-1">
              <span className="size-1.5 rounded-full bg-cyan" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-cyan">
                trust center
              </span>
            </div>
            <h1 className="mt-5 max-w-2xl text-[44px] font-semibold leading-[1.02] tracking-tighter sm:text-[58px]">
              Trust at Unkey
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-fg-muted">
              Security and privacy are the foundation of every API key issued through Unkey.
              We continuously monitor our controls, publish our subprocessors, and make our
              audit reports available to customers and prospects.
            </p>
          </div>
          <div className="flex flex-col items-stretch justify-center gap-3">
            <a
              href="#request"
              className="inline-flex items-center justify-center rounded-md border border-fg bg-fg px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-fg/90"
            >
              Request access to security package
            </a>
            <a
              href="mailto:security@unkey.com"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line-strong bg-surface px-4 py-2.5 text-[13px] font-medium text-fg hover:bg-surface-2"
            >
              <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
                <path d="M1.75 3a.75.75 0 0 0-.75.75v8.5c0 .414.336.75.75.75h12.5a.75.75 0 0 0 .75-.75v-8.5A.75.75 0 0 0 14.25 3H1.75ZM2.5 4.5h11v.41l-5.5 3.4-5.5-3.4V4.5Zm0 1.96 5.05 3.12a.75.75 0 0 0 .9 0l5.05-3.12V11.5h-11V6.46Z" />
              </svg>
              Email security@unkey.com
            </a>
          </div>
        </div>
        <div className="relative mt-10 flex flex-wrap items-center gap-2.5">
          <FrameworkPill name="SOC 2 Type II" tone="green" />
          <FrameworkPill name="ISO 27001" tone="green" />
          <FrameworkPill name="GDPR" tone="purple" />
          <FrameworkPill name="HIPAA" tone="green" />
          <FrameworkPill name="PCI DSS L1" tone="green" />
          <FrameworkPill name="FedRAMP" tone="amber" subtitle="In progress" />
        </div>
      </div>
    </section>
  );
}

function FrameworkPill({
  name,
  tone,
  subtitle,
}: {
  name: string;
  tone: "green" | "amber" | "purple";
  subtitle?: string;
}) {
  const toneCls =
    tone === "green"
      ? "border-green/30 bg-green/[0.05] text-green"
      : tone === "amber"
        ? "border-amber/30 bg-amber/[0.05] text-amber"
        : "border-purple/30 bg-purple/[0.05] text-purple";
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-3 py-1.5 ${toneCls}`}
    >
      <BadgeGlyph tone={tone} />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em]">{name}</span>
      {subtitle && (
        <span className="font-mono text-[10px] uppercase tracking-wider opacity-70">
          · {subtitle}
        </span>
      )}
    </span>
  );
}

function BadgeGlyph({ tone }: { tone: "green" | "amber" | "purple" }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="opacity-90"
    >
      <path d="M8 1.5l5.5 1.8v4.4c0 3.4-2.4 5.6-5.5 6.7-3.1-1.1-5.5-3.3-5.5-6.7V3.3L8 1.5Z" />
      {tone === "amber" ? (
        <path d="M8 5.5v3M8 10.7v.3" strokeLinecap="round" />
      ) : (
        <path d="M5.5 8.2L7 9.7l3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/* =========================================================================
   POSTURE BANNER
   ========================================================================= */

function PostureBanner() {
  return (
    <section className="mt-8">
      <div className="relative overflow-hidden rounded-xl border border-green/30 bg-green/[0.04] px-5 py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-green" />
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pl-2">
          <span className="inline-flex items-center gap-2">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-70" />
              <span className="relative inline-flex size-2.5 rounded-full bg-green" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-green">
              all controls operational
            </span>
          </span>
          <span className="text-[13px] text-fg">
            Last continuous-monitoring scan{" "}
            <span className="mono-num text-fg-muted">14m ago</span>
          </span>
          <span className="text-fg-dim">·</span>
          <span className="text-[13px] text-fg-muted">
            <span className="mono-num font-semibold text-green">0</span> data breaches to date
          </span>
          <span className="ml-auto font-mono text-[11px] text-fg-muted">
            verified by <span className="text-fg">Vanta</span>
          </span>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   MONITORING STRIP
   ========================================================================= */

function MonitoringStrip() {
  const tiles = [
    {
      label: "SOC 2 controls passing",
      value: "142 / 147",
      foot: "5 advisory · all critical pass",
      tone: "green" as const,
    },
    {
      label: "Vendors monitored",
      value: "23",
      foot: "all DPA on file",
      tone: "green" as const,
    },
    {
      label: "Last pentest",
      value: "4 mo ago",
      foot: "Cure53 · next Jul 2026",
      tone: "cyan" as const,
    },
    {
      label: "Bug bounty disclosures",
      value: "12 · 0 open",
      foot: "via HackerOne",
      tone: "green" as const,
    },
    {
      label: "DPA-signed customers",
      value: "412",
      foot: "+18 in last 30d",
      tone: "cyan" as const,
    },
    {
      label: "MFA enforced",
      value: "100%",
      foot: "all employees · WebAuthn",
      tone: "green" as const,
    },
  ];
  return (
    <section className="mt-6">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
        {tiles.map((t) => (
          <div key={t.label} className="bg-surface px-4 py-4">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              {t.label}
            </div>
            <div
              className={`mono-num mt-2 text-[20px] font-semibold leading-none tracking-tight ${
                t.tone === "green" ? "text-green" : "text-cyan"
              }`}
            >
              {t.value}
            </div>
            <div className="mt-1.5 text-[11px] text-fg-muted">{t.foot}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FRAMEWORKS & CERTIFICATIONS
   ========================================================================= */

type Framework = {
  name: string;
  status: "certified" | "available" | "in-progress";
  issued: string;
  validThrough: string;
  scope: string;
  download: { label: string; gated: boolean };
  auditor?: string;
  blurb: string;
};

const FRAMEWORKS: Framework[] = [
  {
    name: "SOC 2 Type II",
    status: "certified",
    issued: "Apr 2026",
    validThrough: "Apr 2027",
    scope: "API platform + dashboard",
    auditor: "Prescient Assurance LLC",
    blurb:
      "Annual independent attestation of our security, availability and confidentiality controls.",
    download: { label: "Download report", gated: true },
  },
  {
    name: "ISO 27001:2022",
    status: "certified",
    issued: "Mar 2026",
    validThrough: "Mar 2029",
    scope: "Information Security Management System",
    auditor: "BSI Group",
    blurb: "ISMS scope covers all production systems, employees and contractors.",
    download: { label: "Download certificate", gated: false },
  },
  {
    name: "GDPR",
    status: "available",
    issued: "Apr 2024",
    validThrough: "Continuous",
    scope: "EU/EEA · UK personal data",
    blurb:
      "Standard DPA, EU representative listed, lawful-basis-of-processing matrix and SCCs available.",
    download: { label: "Download DPA", gated: false },
  },
  {
    name: "HIPAA",
    status: "available",
    issued: "Jan 2025",
    validThrough: "Continuous",
    scope: "BAA available for healthcare customers",
    blurb:
      "Business Associate Agreement available on Enterprise plans. Encryption, audit logging and access reviews aligned with HIPAA Security Rule.",
    download: { label: "Request BAA", gated: true },
  },
  {
    name: "PCI DSS Level 1",
    status: "certified",
    issued: "Feb 2026",
    validThrough: "Feb 2027",
    scope: "Self-attested via SAQ-D · payment card data not stored",
    blurb:
      "Card data is tokenized at the edge and forwarded directly to Stripe. Unkey systems do not store full PAN.",
    download: { label: "Download AOC", gated: true },
  },
  {
    name: "FedRAMP Moderate",
    status: "in-progress",
    issued: "—",
    validThrough: "Expected Q4 2026",
    scope: "US government workloads",
    blurb:
      "We are working with a 3PAO toward FedRAMP Moderate authorization. Subscribe to be notified when the authorization completes.",
    download: { label: "Notify me", gated: false },
  },
];

function Frameworks() {
  return (
    <section className="mt-12">
      <Eyebrow text="Frameworks & certifications" right="6 frameworks" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {FRAMEWORKS.map((f) => (
          <FrameworkCard key={f.name} f={f} />
        ))}
      </div>
    </section>
  );
}

function FrameworkCard({ f }: { f: Framework }) {
  const tone =
    f.status === "in-progress"
      ? "border-amber/30 bg-amber/[0.03]"
      : "border-line bg-surface";
  const statusPill =
    f.status === "in-progress"
      ? "border-amber/30 bg-amber/[0.06] text-amber"
      : f.status === "certified"
        ? "border-green/30 bg-green/[0.06] text-green"
        : "border-cyan/30 bg-cyan/[0.06] text-cyan";
  const statusLabel =
    f.status === "in-progress"
      ? "In progress"
      : f.status === "certified"
        ? "Certified"
        : "Available";
  return (
    <div className={`flex flex-col rounded-xl border p-5 ${tone}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[15px] font-semibold tracking-tight">{f.name}</div>
          {f.auditor && (
            <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">
              by {f.auditor}
            </div>
          )}
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-px font-mono text-[10px] uppercase tracking-wider ${statusPill}`}
        >
          <span
            className={`size-1.5 rounded-full ${
              f.status === "in-progress"
                ? "bg-amber"
                : f.status === "certified"
                  ? "bg-green"
                  : "bg-cyan"
            }`}
          />
          {statusLabel}
        </span>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-fg-muted">{f.blurb}</p>
      <dl className="mt-4 grid grid-cols-2 gap-y-2 text-[11.5px]">
        <dt className="text-fg-dim">Issued</dt>
        <dd className="text-right font-mono text-fg-muted">{f.issued}</dd>
        <dt className="text-fg-dim">Valid through</dt>
        <dd className="text-right font-mono text-fg-muted">{f.validThrough}</dd>
        <dt className="text-fg-dim">Scope</dt>
        <dd className="text-right text-fg-muted">{f.scope}</dd>
      </dl>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg hover:underline"
        >
          {f.download.label}
          <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 11.78a.75.75 0 0 1-.53-.22l-3.25-3.25a.75.75 0 0 1 1.06-1.06L7.25 9.22V2.75a.75.75 0 0 1 1.5 0v6.47l1.97-1.97a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-.53.22ZM2 13.25a.75.75 0 0 1 .75-.75h10.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z" />
          </svg>
        </button>
        {f.download.gated && (
          <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
            NDA-gated
          </span>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   SECURITY PRACTICES
   ========================================================================= */

const PRACTICES: { title: string; desc: string; tone: "green" | "cyan" }[] = [
  {
    title: "Encryption at rest",
    desc: "AES-256 across object storage, databases and backups.",
    tone: "green",
  },
  {
    title: "Encryption in transit",
    desc: "TLS 1.3 enforced. HSTS preloaded. Strict cipher suite list.",
    tone: "green",
  },
  {
    title: "Penetration testing",
    desc: "Annual external pentest plus targeted scope on each major release.",
    tone: "green",
  },
  {
    title: "Vulnerability scanning",
    desc: "Continuous SCA + container scanning via Snyk on every commit.",
    tone: "green",
  },
  {
    title: "Security training",
    desc: "Quarterly mandatory training for all employees and contractors.",
    tone: "green",
  },
  {
    title: "Background checks",
    desc: "Pre-employment screening for every engineer with production access.",
    tone: "green",
  },
  {
    title: "Secrets management",
    desc: "HashiCorp Vault backed by HSM. Short-lived credentials only.",
    tone: "green",
  },
  {
    title: "Incident response",
    desc: "Documented IR plan, tested through quarterly tabletop exercises.",
    tone: "green",
  },
  {
    title: "Disaster recovery",
    desc: "RTO 4h · RPO 15m. Restoration tested every quarter.",
    tone: "green",
  },
  {
    title: "Bug bounty",
    desc: "Public program on HackerOne since 2023. 12 valid disclosures resolved.",
    tone: "cyan",
  },
  {
    title: "Supply chain",
    desc: "SLSA Level 3 builds, cosign-signed images, dependency provenance.",
    tone: "green",
  },
  {
    title: "MFA enforcement",
    desc: "WebAuthn or TOTP required workspace-wide. SSO available on Enterprise.",
    tone: "green",
  },
];

function Practices() {
  return (
    <section className="mt-12">
      <Eyebrow text="Security practices" right="12 controls" />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        {PRACTICES.map((p) => (
          <div key={p.title} className="bg-surface px-4 py-4">
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${
                  p.tone === "green"
                    ? "border-green/40 bg-green/10 text-green"
                    : "border-cyan/40 bg-cyan/10 text-cyan"
                }`}
              >
                <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.78 4.97a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0L2.22 9.53a.75.75 0 1 1 1.06-1.06l3 3 6.47-6.5a.75.75 0 0 1 1.03 0Z" />
                </svg>
              </span>
              <div>
                <div className="text-[13.5px] font-medium">{p.title}</div>
                <p className="mt-1 text-[12px] leading-relaxed text-fg-muted">
                  {p.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   SUBPROCESSORS PREVIEW
   ========================================================================= */

const PREVIEW_SUBPROCESSORS = [
  { name: "AWS", letter: "A", tone: "amber" as const },
  { name: "Cloudflare", letter: "C", tone: "amber" as const },
  { name: "Stripe", letter: "S", tone: "purple" as const },
  { name: "Datadog", letter: "D", tone: "purple" as const },
  { name: "Sentry", letter: "S", tone: "amber" as const },
  { name: "Anthropic", letter: "A", tone: "cyan" as const },
];

function SubprocessorsPreview() {
  return (
    <section className="mt-12">
      <Eyebrow text="Subprocessors" right="23 vendors" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-line px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <div className="text-[14px] font-medium">
              We use{" "}
              <span className="text-fg">23 subprocessors</span> to deliver Unkey
            </div>
            <div className="mt-1 font-mono text-[11px] text-fg-muted">
              Last updated <span className="text-fg">14 days ago</span> ·{" "}
              <span className="text-green">+2 added</span> · 0 removed
            </div>
          </div>
          <Link
            to="/trust/subprocessors"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-fg hover:underline"
          >
            Full list
            <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor">
              <path d="M7.22 4.22a.75.75 0 0 1 1.06 0l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.75.75 0 1 1-1.06-1.06L9.69 8.5H3.75a.75.75 0 0 1 0-1.5h5.94L7.22 5.28a.75.75 0 0 1 0-1.06Z" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3 lg:grid-cols-6">
          {PREVIEW_SUBPROCESSORS.map((s) => (
            <div key={s.name} className="flex items-center gap-2.5 bg-surface px-4 py-3">
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-md font-mono text-[11px] font-semibold uppercase ${
                  s.tone === "amber"
                    ? "bg-amber/15 text-amber"
                    : s.tone === "purple"
                      ? "bg-purple/15 text-purple"
                      : "bg-cyan/15 text-cyan"
                }`}
              >
                {s.letter}
              </span>
              <span className="text-[13px] font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   DATA RESIDENCY
   ========================================================================= */

const REGIONS = [
  {
    code: "us-east",
    label: "United States · iad1",
    providers: "AWS · Cloudflare R2",
    data: "Keys, audit logs, telemetry",
    guarantee: "Stays in US. No EU replication.",
    replicas: "3 AZs in us-east-1",
    encryption: "AES-256 + customer-managed KMS opt-in",
    pos: { x: 6, y: 3 },
  },
  {
    code: "eu-west",
    label: "European Union · lhr1",
    providers: "AWS Frankfurt · Cloudflare R2",
    data: "Keys, audit logs, telemetry",
    guarantee: "Stays in EEA. SCCs in place for cross-border.",
    replicas: "3 AZs in eu-central-1",
    encryption: "AES-256 + customer-managed KMS opt-in",
    pos: { x: 9, y: 2 },
  },
  {
    code: "ap-southeast",
    label: "Asia-Pacific · syd1",
    providers: "AWS Sydney · Cloudflare R2",
    data: "Keys, audit logs, telemetry",
    guarantee: "Stays in APAC. Latency under 50ms within region.",
    replicas: "3 AZs in ap-southeast-2",
    encryption: "AES-256 + customer-managed KMS opt-in",
    pos: { x: 16, y: 6 },
  },
  {
    code: "sa-east",
    label: "South America · gru1",
    providers: "AWS São Paulo",
    data: "Keys, audit logs, telemetry",
    guarantee: "Stays in Brazil. LGPD-aligned.",
    replicas: "2 AZs in sa-east-1",
    encryption: "AES-256",
    pos: { x: 5, y: 5 },
  },
];

function Residency() {
  return (
    <section className="mt-12">
      <Eyebrow text="Data residency" right="4 regions · choose at signup" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line bg-surface-2 px-5 py-4">
          <ResidencyMap />
        </div>
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2 xl:grid-cols-4">
          {REGIONS.map((r) => (
            <div key={r.code} className="bg-surface px-4 py-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                {r.code}
              </div>
              <div className="mt-1.5 text-[14px] font-medium">{r.label}</div>
              <dl className="mt-3 grid grid-cols-[88px_1fr] gap-y-1.5 text-[11.5px]">
                <dt className="text-fg-dim">Providers</dt>
                <dd className="text-fg-muted">{r.providers}</dd>
                <dt className="text-fg-dim">Data</dt>
                <dd className="text-fg-muted">{r.data}</dd>
                <dt className="text-fg-dim">Residency</dt>
                <dd className="text-fg-muted">{r.guarantee}</dd>
                <dt className="text-fg-dim">Replicas</dt>
                <dd className="text-fg-muted">{r.replicas}</dd>
                <dt className="text-fg-dim">Encryption</dt>
                <dd className="text-fg-muted">{r.encryption}</dd>
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResidencyMap() {
  // 18×9 dot grid with land approximation, similar to /security ThreatOrigins
  const cells: { x: number; y: number; level: number }[] = [];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 18; x++) {
      const inLand =
        (y >= 1 && y <= 3 && x >= 2 && x <= 7) ||
        (y >= 4 && y <= 5 && x >= 4 && x <= 5) ||
        (y >= 1 && y <= 3 && x >= 8 && x <= 10) ||
        (y >= 2 && y <= 5 && x >= 9 && x <= 12) ||
        (y >= 1 && y <= 4 && x >= 11 && x <= 16) ||
        (y === 6 && x >= 14 && x <= 15);
      if (!inLand) continue;
      const r = Math.abs(Math.sin(x * 12.9 + y * 78.2) * 43758.5) % 1;
      cells.push({ x, y, level: r > 0.85 ? 4 : r > 0.65 ? 3 : r > 0.4 ? 2 : 1 });
    }
  }
  return (
    <svg viewBox="0 0 360 180" className="w-full">
      {cells.map((c, i) => {
        const cls =
          c.level >= 4
            ? "fill-fg-muted"
            : c.level === 3
              ? "fill-fg-dim"
              : "fill-fg-dim/60";
        return (
          <circle key={i} cx={c.x * 20 + 8} cy={c.y * 20 + 8} r="1.6" className={cls} />
        );
      })}
      {REGIONS.map((r) => (
        <g key={r.code}>
          <circle
            cx={r.pos.x * 20 + 8}
            cy={r.pos.y * 20 + 8}
            r="9"
            fill="var(--color-cyan)"
            opacity="0.18"
          />
          <circle
            cx={r.pos.x * 20 + 8}
            cy={r.pos.y * 20 + 8}
            r="4"
            fill="var(--color-cyan)"
            opacity="0.45"
          />
          <circle
            cx={r.pos.x * 20 + 8}
            cy={r.pos.y * 20 + 8}
            r="1.8"
            fill="var(--color-cyan)"
          />
          <text
            x={r.pos.x * 20 + 14}
            y={r.pos.y * 20 + 11}
            className="font-mono fill-fg-muted"
            fontSize="7"
          >
            {r.code}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* =========================================================================
   PRIVACY
   ========================================================================= */

function Privacy() {
  return (
    <section className="mt-12">
      <Eyebrow text="Privacy" right="GDPR · CCPA · LGPD" />
      <div className="overflow-hidden rounded-xl border border-purple/30 bg-purple/[0.03]">
        <div className="border-b border-purple/20 px-6 py-5">
          <div className="flex items-start gap-4">
            <span className="grid size-10 place-items-center rounded-md bg-purple/15 text-purple">
              <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 1 2 3.5v4.2c0 3.5 2.5 6 6 7.3 3.5-1.3 6-3.8 6-7.3V3.5L8 1Z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-semibold tracking-tight">
                We process your data in line with GDPR, CCPA and LGPD
              </h3>
              <p className="mt-1.5 max-w-2xl text-[13px] text-fg-muted">
                You own your data. We process it only to deliver the Unkey service,
                and on documented instructions in your DPA. Sub-processors are listed
                publicly and customers receive 30 days notice of any change.
              </p>
            </div>
            <a
              href="#"
              className="hidden shrink-0 items-center gap-1.5 rounded-md border border-purple/30 bg-purple/[0.06] px-3 py-1.5 text-[12.5px] font-medium text-purple hover:bg-purple/[0.1] sm:inline-flex"
            >
              Download DPA
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-px bg-purple/15 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              t: "Data we collect",
              d: "Account email, hashed key material, request metadata, and audit events.",
            },
            {
              t: "Retention periods",
              d: "Audit logs 13 mo · request metadata 90d · billing 7y (regulatory).",
            },
            {
              t: "Data subject rights",
              d: "Access, deletion, portability and rectification — exercised via DSAR portal.",
            },
            {
              t: "Data Protection Officer",
              d: "dpo@unkey.com · EU representative listed in DPA · 72h breach notice.",
            },
          ].map((b) => (
            <div key={b.t} className="bg-canvas px-5 py-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-purple">
                {b.t}
              </div>
              <p className="mt-2 text-[12.5px] leading-relaxed text-fg-muted">{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   VULNERABILITY DISCLOSURE
   ========================================================================= */

function VulnDisclosure() {
  const researchers = [
    "@orange.tw",
    "@brutelogic",
    "@samwcyo",
    "@nahamsec",
    "@ngalongc",
    "@spaceraccoon",
    "@d0nutptr",
    "@stk1995",
  ];
  return (
    <section className="mt-12">
      <Eyebrow text="Vulnerability disclosure" right="security@unkey.com" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
          <div className="bg-surface p-5">
            <h3 className="text-[15px] font-semibold tracking-tight">
              Found a vulnerability?
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-fg-muted">
              Please report it privately to our security team. We acknowledge reports within
              24 hours, triage within 72 hours, and credit researchers in our hall of fame
              when a fix ships.
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-md border border-line-strong bg-surface-2 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  Email
                </div>
                <div className="mt-1 font-mono text-[12px] text-fg">security@unkey.com</div>
              </div>
              <div className="rounded-md border border-line-strong bg-surface-2 px-3 py-2.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                  HackerOne
                </div>
                <div className="mt-1 font-mono text-[12px] text-cyan">
                  hackerone.com/unkey
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2.5">
              <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
                PGP fingerprint
              </div>
              <div className="mt-1 font-mono text-[11.5px] text-fg break-all">
                4F2A 8C19 D1B7 6A03 9F11 2E8D 5A4B C078 12E9 33B4
              </div>
            </div>
            <p className="mt-3 text-[11.5px] text-fg-dim">
              Disclosure policy: 90 days from report, extendable by mutual agreement when a
              fix requires longer.
            </p>
          </div>
          <div className="bg-surface p-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Hall of fame
            </div>
            <p className="mt-2 text-[12.5px] text-fg-muted">
              Thank you to the researchers who responsibly disclosed in 2025–2026.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {researchers.map((r) => (
                <li
                  key={r}
                  className="flex items-center gap-2.5 rounded-md border border-line-strong bg-surface-2 px-2.5 py-2"
                >
                  <span className="grid size-6 place-items-center rounded-full bg-fg/10 font-mono text-[10px] font-semibold text-fg">
                    {r.slice(1, 3).toUpperCase()}
                  </span>
                  <span className="font-mono text-[11px] text-fg-muted">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   STATUS / UPTIME PREVIEW
   ========================================================================= */

function UptimePreview() {
  return (
    <section className="mt-12">
      <Eyebrow text="Status & uptime" right="last 90 days" />
      <Link
        to="/status"
        className="block overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-line-strong"
      >
        <div className="flex flex-col items-stretch gap-4 px-5 py-5 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-green" />
              <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-green">
                operational
              </span>
            </div>
            <div className="mono-num text-[26px] font-semibold leading-none tracking-tight">
              99.97%
            </div>
            <div className="text-[11.5px] text-fg-muted">uptime over 90 days</div>
          </div>
          <div className="min-w-0 flex-1">
            <Sparkline />
          </div>
          <div className="text-right text-[12.5px] text-fg-muted">
            View live status
            <span className="ml-1.5 text-fg">→</span>
          </div>
        </div>
      </Link>
    </section>
  );
}

function Sparkline() {
  // 90 daily uptime points
  const points: number[] = [];
  for (let i = 0; i < 90; i++) {
    const r = Math.abs(Math.sin(i * 12.91) * 5) % 1;
    points.push(99.7 + r * 0.3);
  }
  const min = 99.5;
  const max = 100;
  const path = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * 600;
      const y = 50 - ((p - min) / (max - min)) * 50;
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox="0 0 600 50" className="h-12 w-full">
      <path
        d={`${path} L600,50 L0,50 Z`}
        fill="var(--color-green)"
        opacity="0.08"
      />
      <path d={path} stroke="var(--color-green)" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

/* =========================================================================
   COMPLIANCE DOCUMENTS
   ========================================================================= */

const DOCUMENTS = [
  { t: "SOC 2 Type II report", d: "Apr 2026 · 84 pages", gated: true, tone: "green" },
  {
    t: "ISO 27001 certificate",
    d: "Mar 2026 · public download",
    gated: false,
    tone: "green",
  },
  {
    t: "Penetration test summary",
    d: "Jan 2026 · Cure53",
    gated: true,
    tone: "cyan",
  },
  {
    t: "Architecture overview",
    d: "Public whitepaper · 18 pages",
    gated: false,
    tone: "cyan",
  },
  { t: "Standard DPA", d: "GDPR-aligned · v3.2", gated: false, tone: "purple" },
  {
    t: "Subprocessor list",
    d: "Updated bi-weekly",
    gated: false,
    tone: "purple",
  },
] as const;

function Documents() {
  return (
    <section className="mt-12">
      <Eyebrow text="Compliance documents" right="6 documents" />
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
        {DOCUMENTS.map((d) => (
          <button
            key={d.t}
            type="button"
            className="group flex items-center justify-between gap-3 bg-surface px-4 py-4 text-left hover:bg-surface-2"
          >
            <div className="flex items-start gap-3">
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-md ${
                  d.tone === "green"
                    ? "bg-green/10 text-green"
                    : d.tone === "cyan"
                      ? "bg-cyan/10 text-cyan"
                      : "bg-purple/10 text-purple"
                }`}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3.75 1.5A1.75 1.75 0 0 0 2 3.25v9.5C2 13.716 2.784 14.5 3.75 14.5h8.5A1.75 1.75 0 0 0 14 12.75V6.5L9.5 1.5h-5.75Zm0 1.5h5v3.25c0 .414.336.75.75.75h2.5v6.25a.25.25 0 0 1-.25.25h-8.5a.25.25 0 0 1-.25-.25v-9.5A.25.25 0 0 1 3.75 3Z" />
                </svg>
              </span>
              <div>
                <div className="text-[13.5px] font-medium">{d.t}</div>
                <div className="mt-0.5 font-mono text-[10.5px] text-fg-muted">{d.d}</div>
              </div>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim group-hover:text-fg-muted">
              {d.gated ? "NDA" : "Public"}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FAQ FOR PROCUREMENT
   ========================================================================= */

const FAQ = [
  {
    q: "Where is my data stored?",
    a: "You pick a region at signup — US, EU, APAC, or South America. Data does not leave that region.",
  },
  {
    q: "Do you sign BAAs?",
    a: "Yes, on Enterprise plans. Email security@unkey.com to request a BAA template and start the review.",
  },
  {
    q: "What is your incident response SLA?",
    a: "Sev 1 acknowledged within 15 minutes 24/7. Customer comms within 30 minutes. Public post-mortem within 5 business days.",
  },
  {
    q: "How do you handle subprocessor changes?",
    a: "Customers receive 30 days written notice before any new subprocessor begins processing customer data, with a right to object.",
  },
  {
    q: "Can I see your latest pentest report?",
    a: "Yes, under NDA. The summary report from our most recent Cure53 engagement is in the security package.",
  },
  {
    q: "Do you support customer-managed encryption keys?",
    a: "Yes. CMK via AWS KMS or GCP KMS is available on Enterprise. We never see the key material.",
  },
  {
    q: "What is your uptime SLA?",
    a: "Enterprise: 99.99% per region monthly with service credits. Pro: 99.9%. See your MSA for details.",
  },
  {
    q: "How do you handle data deletion requests?",
    a: "Self-serve in the dashboard or via DSAR portal. Hard deletion completes within 30 days; backups age out within 90.",
  },
];

function Faq() {
  return (
    <section className="mt-12">
      <Eyebrow text="Procurement FAQ" right="8 questions" />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        {FAQ.map((f, i) => (
          <details
            key={f.q}
            className={`group px-5 py-3.5 ${i === 0 ? "" : "border-t border-line"}`}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13.5px] font-medium">
              <span>{f.q}</span>
              <span className="grid size-5 place-items-center rounded-full border border-line-strong text-fg-muted transition-transform group-open:rotate-45">
                <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 2.75a.75.75 0 0 1 .75.75v3.75h3.75a.75.75 0 0 1 0 1.5H8.75v3.75a.75.75 0 0 1-1.5 0V8.75H3.5a.75.75 0 0 1 0-1.5h3.75V3.5A.75.75 0 0 1 8 2.75Z" />
                </svg>
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-[12.5px] leading-relaxed text-fg-muted">
              {f.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   FOOTER
   ========================================================================= */

function TrustFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1120px] px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              aria-label="unkey"
              className="flex h-[18px] items-center text-fg-muted"
            >
              <UnkeyLogo />
            </Link>
            <span className="font-mono text-[11px] text-fg-dim">
              © 2026 Unkey, Inc. · Trust Center
            </span>
          </div>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-fg-muted">
            <Link to="/status" className="hover:text-fg">
              Status
            </Link>
            <Link to="/trust/subprocessors" className="hover:text-fg">
              Subprocessors
            </Link>
            <Link to="/customer" className="hover:text-fg">
              Customer portal
            </Link>
            <a href="mailto:security@unkey.com" className="hover:text-fg">
              security@unkey.com
            </a>
            <a href="#" className="hover:text-fg">
              PGP key
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* =========================================================================
   SHARED
   ========================================================================= */

function Eyebrow({ text, right }: { text: string; right?: string }) {
  return (
    <div className="mb-3 flex items-end justify-between">
      <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
        {text}
      </h2>
      {right && <span className="font-mono text-[10px] text-fg-dim">{right}</span>}
    </div>
  );
}
