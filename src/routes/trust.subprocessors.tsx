import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicHeader, type PublicNavItem } from "~/components/PublicHeader";
import { UnkeyLogo } from "~/components/UnkeyLogo";

export const Route = createFileRoute("/trust/subprocessors")({
  component: SubprocessorsPage,
});

const NAV: PublicNavItem[] = [
  { label: "Trust", to: "/trust" },
  { label: "Subprocessors", to: "/trust/subprocessors" },
  { label: "Status", to: "/status" },
  { label: "Customer portal", to: "/customer" },
];

type Subprocessor = {
  name: string;
  initial: string;
  tone: "amber" | "purple" | "cyan" | "green" | "red";
  purpose: string;
  category:
    | "Infrastructure"
    | "Analytics"
    | "Communication"
    | "Payments"
    | "Support"
    | "AI";
  data: string[];
  region: "US" | "EU" | "Asia" | "Global";
  flag: string;
  dpa: boolean;
  since: string;
  cert: string;
  privacy: string;
};

const SUBPROCESSORS: Subprocessor[] = [
  {
    name: "AWS",
    initial: "A",
    tone: "amber",
    purpose: "Compute, storage and networking infrastructure",
    category: "Infrastructure",
    data: ["Keys", "Audit logs", "Telemetry"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001 · HIPAA · PCI",
    privacy: "aws.amazon.com/privacy",
  },
  {
    name: "Cloudflare",
    initial: "C",
    tone: "amber",
    purpose: "Edge network, CDN, DDoS mitigation, WAF",
    category: "Infrastructure",
    data: ["Request metadata", "IP addresses"],
    region: "Global",
    flag: "🌐",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001 · PCI",
    privacy: "cloudflare.com/privacypolicy",
  },
  {
    name: "Stripe",
    initial: "S",
    tone: "purple",
    purpose: "Payments, subscriptions and tax",
    category: "Payments",
    data: ["Billing email", "Card data (tokenized)"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "PCI DSS Level 1 · SOC 2",
    privacy: "stripe.com/privacy",
  },
  {
    name: "Resend",
    initial: "R",
    tone: "cyan",
    purpose: "Transactional email delivery",
    category: "Communication",
    data: ["Email addresses", "Email content"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2024",
    cert: "SOC 2 Type II",
    privacy: "resend.com/legal/privacy",
  },
  {
    name: "Datadog",
    initial: "D",
    tone: "purple",
    purpose: "Observability, APM and infrastructure metrics",
    category: "Analytics",
    data: ["Telemetry", "Application logs"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001 · HIPAA",
    privacy: "datadoghq.com/legal/privacy",
  },
  {
    name: "PostHog",
    initial: "P",
    tone: "amber",
    purpose: "Product analytics for the dashboard",
    category: "Analytics",
    data: ["Anonymized usage", "Feature flags"],
    region: "EU",
    flag: "🇪🇺",
    dpa: true,
    since: "2024",
    cert: "SOC 2 Type II",
    privacy: "posthog.com/privacy",
  },
  {
    name: "Sentry",
    initial: "S",
    tone: "amber",
    purpose: "Error tracking and performance monitoring",
    category: "Analytics",
    data: ["Stack traces", "Error metadata"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "sentry.io/privacy",
  },
  {
    name: "Anthropic",
    initial: "A",
    tone: "cyan",
    purpose: "AI assistant inference (opt-in features)",
    category: "AI",
    data: ["Customer prompts (opt-in only)"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2025",
    cert: "SOC 2 Type II · zero-retention",
    privacy: "anthropic.com/legal/privacy",
  },
  {
    name: "OpenAI",
    initial: "O",
    tone: "green",
    purpose: "AI assistant inference (opt-in features)",
    category: "AI",
    data: ["Customer prompts (opt-in only)"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2025",
    cert: "SOC 2 Type II · zero-retention",
    privacy: "openai.com/policies/privacy-policy",
  },
  {
    name: "PagerDuty",
    initial: "P",
    tone: "green",
    purpose: "Incident notification and on-call",
    category: "Communication",
    data: ["On-call contact info", "Incident metadata"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001",
    privacy: "pagerduty.com/privacy",
  },
  {
    name: "Linear",
    initial: "L",
    tone: "purple",
    purpose: "Engineering issue tracking",
    category: "Support",
    data: ["Bug report metadata"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "linear.app/privacy",
  },
  {
    name: "Slack",
    initial: "S",
    tone: "purple",
    purpose: "Internal team communication",
    category: "Communication",
    data: ["Internal messages only"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001",
    privacy: "slack.com/trust/privacy",
  },
  {
    name: "Notion",
    initial: "N",
    tone: "cyan",
    purpose: "Internal documentation and runbooks",
    category: "Support",
    data: ["Internal documents"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "notion.so/privacy",
  },
  {
    name: "HackerOne",
    initial: "H",
    tone: "red",
    purpose: "Bug bounty program management",
    category: "Support",
    data: ["Researcher profiles"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "hackerone.com/privacy",
  },
  {
    name: "Vanta",
    initial: "V",
    tone: "green",
    purpose: "Continuous compliance monitoring",
    category: "Support",
    data: ["Configuration metadata"],
    region: "US",
    flag: "🇺🇸",
    dpa: true,
    since: "2024",
    cert: "SOC 2 Type II · ISO 27001",
    privacy: "vanta.com/privacy",
  },
  {
    name: "Vercel",
    initial: "V",
    tone: "purple",
    purpose: "Frontend hosting and edge functions",
    category: "Infrastructure",
    data: ["Request logs"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "vercel.com/legal/privacy-policy",
  },
  {
    name: "Hetzner",
    initial: "H",
    tone: "amber",
    purpose: "Backup hosting and cold storage",
    category: "Infrastructure",
    data: ["Encrypted backups"],
    region: "EU",
    flag: "🇩🇪",
    dpa: true,
    since: "2024",
    cert: "ISO 27001",
    privacy: "hetzner.com/legal/privacy-policy",
  },
  {
    name: "Twilio",
    initial: "T",
    tone: "red",
    purpose: "SMS and voice notifications",
    category: "Communication",
    data: ["Phone numbers"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2024",
    cert: "SOC 2 · ISO 27001 · HIPAA",
    privacy: "twilio.com/legal/privacy",
  },
  {
    name: "Zendesk",
    initial: "Z",
    tone: "green",
    purpose: "Customer support ticketing",
    category: "Support",
    data: ["Support emails", "Ticket content"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001 · HIPAA",
    privacy: "zendesk.com/company/agreements-and-terms/privacy-policy",
  },
  {
    name: "GitHub",
    initial: "G",
    tone: "cyan",
    purpose: "Source code hosting and CI/CD",
    category: "Infrastructure",
    data: ["No customer data"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2023",
    cert: "SOC 2 · ISO 27001",
    privacy: "github.com/privacy",
  },
  {
    name: "Snyk",
    initial: "S",
    tone: "purple",
    purpose: "Dependency vulnerability scanning",
    category: "Support",
    data: ["No customer data"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2024",
    cert: "SOC 2 · ISO 27001",
    privacy: "snyk.io/policies/privacy",
  },
  {
    name: "Tailscale",
    initial: "T",
    tone: "green",
    purpose: "Internal network access for engineers",
    category: "Infrastructure",
    data: ["No customer data"],
    region: "Global",
    flag: "🇺🇸",
    dpa: true,
    since: "2024",
    cert: "SOC 2 Type II",
    privacy: "tailscale.com/privacy-policy",
  },
  {
    name: "1Password",
    initial: "1",
    tone: "cyan",
    purpose: "Employee secrets and credential management",
    category: "Support",
    data: ["No customer data"],
    region: "Global",
    flag: "🇨🇦",
    dpa: true,
    since: "2023",
    cert: "SOC 2 Type II",
    privacy: "1password.com/legal/privacy",
  },
];

const CHANGES = [
  {
    date: "Apr 18, 2026",
    type: "added",
    body: "Added Anthropic and OpenAI as optional AI assistant providers. Disabled by default; opt-in per workspace.",
  },
  {
    date: "Mar 03, 2026",
    type: "added",
    body: "Added Tailscale for internal engineering network access (no customer data).",
  },
  {
    date: "Jan 22, 2026",
    type: "region",
    body: "Datadog now offered with EU residency for customers on EU plans.",
  },
  {
    date: "Nov 10, 2025",
    type: "removed",
    body: "Removed Mailchimp (replaced by Resend for transactional email).",
  },
  {
    date: "Sep 04, 2025",
    type: "added",
    body: "Added Hetzner for encrypted backup storage in EU.",
  },
  {
    date: "Jun 28, 2025",
    type: "added",
    body: "Added Vanta for continuous compliance monitoring (no customer data).",
  },
  {
    date: "Apr 17, 2025",
    type: "region",
    body: "PostHog migrated to EU region for analytics. Existing US data deleted on 30-day cycle.",
  },
  {
    date: "Feb 02, 2025",
    type: "added",
    body: "Added HackerOne to manage public bug bounty disclosures.",
  },
] as const;

function SubprocessorsPage() {
  return (
    <div className="min-h-screen">
      <PublicHeader
        eyebrow="trust"
        active="/trust/subprocessors"
        nav={NAV}
        cta={{ label: "Subscribe to changes", href: "#subscribe" }}
      />
      <main className="mx-auto max-w-[1200px] px-6 pb-32">
        <Hero />
        <Filters />
        <Table />
        <Changes />
        <Subscribe />
      </main>
      <TrustFooter />
    </div>
  );
}

function Hero() {
  return (
    <section className="mt-10 mb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-3 py-1">
            <span className="size-1.5 rounded-full bg-cyan" />
            <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-fg-muted">
              trust · subprocessors
            </span>
          </div>
          <h1 className="mt-5 text-[40px] font-semibold leading-[1.05] tracking-tighter">
            Subprocessors
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-fg-muted">
            We rely on a small set of subprocessors to deliver Unkey. We notify customers at
            least 30 days before any new subprocessor begins handling customer data, with a
            right to object.
          </p>
          <div className="mt-3 flex items-center gap-3 font-mono text-[11px] text-fg-muted">
            <span>
              <span className="text-fg">23</span> subprocessors
            </span>
            <span className="text-fg-dim">·</span>
            <span>
              Last updated <span className="text-fg">14 days ago</span>
            </span>
            <span className="text-fg-dim">·</span>
            <Link to="/trust" className="hover:text-fg">
              ← Back to Trust
            </Link>
          </div>
        </div>
        <a
          href="#subscribe"
          className="inline-flex items-center justify-center gap-2 self-start rounded-md border border-fg bg-fg px-4 py-2.5 text-[13px] font-semibold text-canvas hover:bg-fg/90"
        >
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor">
            <path d="M2 2.75A.75.75 0 0 1 2.75 2c6.213 0 11.25 5.037 11.25 11.25a.75.75 0 0 1-1.5 0c0-5.385-4.365-9.75-9.75-9.75A.75.75 0 0 1 2 2.75ZM2 6.75A.75.75 0 0 1 2.75 6c4.004 0 7.25 3.246 7.25 7.25a.75.75 0 0 1-1.5 0c0-3.176-2.574-5.75-5.75-5.75A.75.75 0 0 1 2 6.75ZM3.5 13a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
          </svg>
          Subscribe to changes
        </a>
      </div>
    </section>
  );
}

function Filters() {
  const categories = [
    "All",
    "Infrastructure",
    "Analytics",
    "Communication",
    "Payments",
    "Support",
    "AI",
  ];
  const regions = ["All regions", "US", "EU", "Asia", "Global"];
  return (
    <section className="mb-4">
      <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-3 lg:flex-row lg:items-center">
        <div className="flex flex-1 items-center gap-2">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="text-fg-dim"
          >
            <path d="M11.5 7a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Zm-.82 4.74a6 6 0 1 1 1.06-1.06l3.04 3.04a.75.75 0 1 1-1.06 1.06l-3.04-3.04Z" />
          </svg>
          <input
            type="search"
            placeholder="Search subprocessors…"
            className="flex-1 bg-transparent text-[13px] text-fg placeholder:text-fg-dim focus:outline-none"
          />
          <span className="font-mono text-[10px] text-fg-dim">⌘K</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c, i) => (
            <button
              key={c}
              type="button"
              className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider ${
                i === 0
                  ? "border-fg bg-fg text-canvas"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5 lg:ml-2 lg:border-l lg:border-line lg:pl-2">
          {regions.map((r, i) => (
            <button
              key={r}
              type="button"
              className={`rounded-md border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wider ${
                i === 0
                  ? "border-line-strong bg-surface-2 text-fg"
                  : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Table() {
  return (
    <section className="mb-12">
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] text-left">
            <thead>
              <tr className="border-b border-line bg-surface-2 text-fg-muted">
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Subprocessor
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Purpose
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Data
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Region
                </th>
                <th className="px-4 py-2.5 text-center font-mono text-[10px] font-medium uppercase tracking-wider">
                  DPA
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Since
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Certifications
                </th>
                <th className="px-4 py-2.5 font-mono text-[10px] font-medium uppercase tracking-wider">
                  Privacy
                </th>
              </tr>
            </thead>
            <tbody>
              {SUBPROCESSORS.map((s, i) => (
                <Row key={s.name + i} s={s} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Row({ s }: { s: Subprocessor }) {
  const tone =
    s.tone === "amber"
      ? "bg-amber/15 text-amber"
      : s.tone === "purple"
        ? "bg-purple/15 text-purple"
        : s.tone === "cyan"
          ? "bg-cyan/15 text-cyan"
          : s.tone === "green"
            ? "bg-green/15 text-green"
            : "bg-red/15 text-red";
  return (
    <tr className="border-t border-line text-[12.5px] hover:bg-surface-2">
      <td className="px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span
            className={`grid size-7 shrink-0 place-items-center rounded-md font-mono text-[11px] font-semibold ${tone}`}
          >
            {s.initial}
          </span>
          <div>
            <div className="font-medium text-fg">{s.name}</div>
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">
              {s.category}
            </div>
          </div>
        </div>
      </td>
      <td className="max-w-[240px] px-4 py-3 text-fg-muted">{s.purpose}</td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap gap-1">
          {s.data.map((d) => (
            <span
              key={d}
              className="rounded-md border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg-muted"
            >
              {d}
            </span>
          ))}
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-fg-muted">
          <span aria-hidden>{s.flag}</span>
          {s.region}
        </span>
      </td>
      <td className="px-4 py-3 text-center">
        {s.dpa ? (
          <span className="inline-flex size-5 items-center justify-center rounded-full bg-green/15 text-green">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M13.78 4.97a.75.75 0 0 1 0 1.06l-7 7a.75.75 0 0 1-1.06 0L2.22 9.53a.75.75 0 1 1 1.06-1.06l3 3 6.47-6.5a.75.75 0 0 1 1.03 0Z" />
            </svg>
          </span>
        ) : (
          <span className="text-fg-dim">—</span>
        )}
      </td>
      <td className="px-4 py-3 font-mono text-[11px] text-fg-muted">{s.since}</td>
      <td className="px-4 py-3">
        <span className="font-mono text-[10.5px] text-fg-muted">{s.cert}</span>
      </td>
      <td className="px-4 py-3">
        <a
          href={`https://${s.privacy}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] text-cyan hover:underline"
        >
          {s.privacy.replace(/\/.*$/, "")}↗
        </a>
      </td>
    </tr>
  );
}

function Changes() {
  return (
    <section className="mb-12">
      <div className="mb-3 flex items-end justify-between">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-fg-muted">
          Recent changes
        </h2>
        <span className="font-mono text-[10px] text-fg-dim">last 18 months</span>
      </div>
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <ul>
          {CHANGES.map((c, i) => {
            const tone =
              c.type === "added"
                ? "text-green"
                : c.type === "removed"
                  ? "text-red"
                  : "text-cyan";
            const dot =
              c.type === "added"
                ? "bg-green"
                : c.type === "removed"
                  ? "bg-red"
                  : "bg-cyan";
            return (
              <li
                key={c.date + i}
                className={`flex items-start gap-4 px-5 py-3.5 ${
                  i === 0 ? "" : "border-t border-line"
                }`}
              >
                <span className="mono-num w-[100px] shrink-0 font-mono text-[11px] text-fg-dim">
                  {c.date}
                </span>
                <span className={`mt-1.5 size-1.5 shrink-0 rounded-full ${dot}`} />
                <div className="min-w-0 flex-1">
                  <div className="text-[12.5px]">
                    <span className={`font-mono text-[10px] uppercase tracking-wider ${tone}`}>
                      {c.type}
                    </span>
                    <span className="ml-2 text-fg-muted">{c.body}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Subscribe() {
  return (
    <section id="subscribe" className="mb-12">
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-4">
          <h3 className="text-[15px] font-semibold tracking-tight">
            Get notified when we add or change a subprocessor
          </h3>
          <p className="mt-1 text-[12.5px] text-fg-muted">
            We give 30 days written notice before any new subprocessor handles customer
            data — required by the standard DPA. Subscribe to be notified ahead of time.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-2">
          <div className="bg-surface px-5 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Email notification
            </div>
            <form className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="you@company.com"
                className="flex-1 rounded-md border border-line-strong bg-surface-2 px-3 py-2 text-[13px] text-fg placeholder:text-fg-dim focus:border-fg-muted focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-[11px] text-fg-dim">
              Used only to notify you of subprocessor changes. Unsubscribe anytime.
            </p>
          </div>
          <div className="bg-surface px-5 py-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">
              Other channels
            </div>
            <ul className="mt-3 space-y-1.5 text-[12px]">
              <li className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2">
                <span className="flex items-center gap-2.5">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="text-amber"
                  >
                    <path d="M2 2.75A.75.75 0 0 1 2.75 2c6.213 0 11.25 5.037 11.25 11.25a.75.75 0 0 1-1.5 0c0-5.385-4.365-9.75-9.75-9.75A.75.75 0 0 1 2 2.75Z" />
                  </svg>
                  RSS feed
                </span>
                <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
                  unkey.com/trust/subprocessors.rss
                </a>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-md border border-line-strong bg-surface-2 px-3 py-2">
                <span className="flex items-center gap-2.5">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    className="text-cyan"
                  >
                    <circle cx="8" cy="8" r="2" />
                  </svg>
                  Webhook on change
                </span>
                <a href="#" className="font-mono text-[10px] text-fg-muted hover:text-fg">
                  Configure URL →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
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
            <Link to="/trust" className="hover:text-fg">
              Trust
            </Link>
            <Link to="/status" className="hover:text-fg">
              Status
            </Link>
            <Link to="/customer" className="hover:text-fg">
              Customer portal
            </Link>
            <a href="mailto:security@unkey.com" className="hover:text-fg">
              security@unkey.com
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
