import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/marketplace")({
  component: MarketplacePage,
});

function MarketplacePage() {
  return (
    <div className="flex flex-col gap-16 pb-20">
      <Header />
      <Hero />
      <BrowseSection />
      <SpotlightSection />
      <InstalledSection />
      <PluginsSection />
      <TemplatesSection />
      <BuildSection />
    </div>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-[12px] text-fg-muted">
        <Link to="/v2" className="hover:text-fg">Workspace</Link>
        <span className="text-fg-dim">/</span>
        <span className="text-fg">Marketplace</span>
      </div>
      <h1 className="text-[36px] font-semibold leading-[1.05] tracking-tight text-fg">
        Marketplace
      </h1>
      <p className="max-w-[640px] text-[16px] leading-relaxed text-fg-muted">
        Extend Unkey with official integrations, community plugins, and starter templates.
      </p>
    </header>
  );
}

/* =========================================================================
   HERO — Lead insight: 47 installed across the workspace
   ========================================================================= */

function Hero() {
  return (
    <section className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div className="flex flex-col gap-6">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">
          Your workspace
        </div>
        <div className="flex items-baseline gap-4">
          <span className="mono-num text-[64px] font-semibold leading-none tracking-tight text-fg">
            47
          </span>
          <span className="text-[16px] text-fg-muted">integrations installed</span>
        </div>
        <p className="max-w-[560px] text-[14px] leading-relaxed text-fg-muted">
          Spanning observability, billing, identity, and DevOps. Twelve are official partners
          maintained by their vendors; the rest are community plugins from the open registry.
        </p>
        <div className="flex items-center gap-3 pt-2">
          <Link
            to="/v2/settings/integrations"
            className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2"
          >
            Manage installs
          </Link>
          <button className="rounded-md border border-fg bg-fg px-4 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
            Submit your integration
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
        <HeroStat label="Integrations" value="112" sub="+4 this month" />
        <HeroStat label="Plugins" value="428" sub="+18 this week" />
        <HeroStat label="Installs · 30d" value="84.2k" sub="across all workspaces" />
      </div>
    </section>
  );
}

function HeroStat({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div className="flex flex-col gap-2 bg-surface px-4 py-5">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">{label}</div>
      <div className="mono-num text-[24px] font-semibold tracking-tight text-fg">{value}</div>
      <div className="text-[12px] text-fg-muted">{sub}</div>
    </div>
  );
}

/* =========================================================================
   BROWSE — search + categories + integrations grid
   ========================================================================= */

type Integration = {
  id: string;
  name: string;
  initial: string;
  bg: string;
  cat: "Observability" | "Billing" | "Communication" | "Identity" | "DevOps" | "AI" | "Security" | "Analytics" | "Flags" | "Vectors" | "Docs" | "CRM";
  desc: string;
  price: "Free" | "Premium" | "Enterprise";
  priceDetail?: string;
  installs: string;
  rating: string;
  ratingCount: string;
  updated: string;
  status: "INSTALLED" | "AVAILABLE" | "DEPRECATED";
  verified: boolean;
  hot?: boolean;
};

const INTEGRATIONS: Integration[] = [
  { id: "stripe", name: "Stripe", initial: "S", bg: "linear-gradient(135deg, #635BFF, #4F46E5)", cat: "Billing", desc: "Sync subscriptions and usage events", price: "Free", installs: "8.2k", rating: "4.9", ratingCount: "412", updated: "2d ago", status: "INSTALLED", verified: true },
  { id: "datadog", name: "Datadog", initial: "D", bg: "linear-gradient(135deg, #632CA6, #9333EA)", cat: "Observability", desc: "Logs, metrics, APM", price: "Premium", priceDetail: "$0.20/k events", installs: "6.4k", rating: "4.7", ratingCount: "284", updated: "5d ago", status: "INSTALLED", verified: true, hot: true },
  { id: "pagerduty", name: "PagerDuty", initial: "P", bg: "linear-gradient(135deg, #06AC38, #14B8A6)", cat: "Communication", desc: "Page on-call from incidents", price: "Free", installs: "4.1k", rating: "4.8", ratingCount: "187", updated: "1w ago", status: "INSTALLED", verified: true },
  { id: "slack", name: "Slack", initial: "S", bg: "linear-gradient(135deg, #4A154B, #ECB22E)", cat: "Communication", desc: "Post alerts and audit events", price: "Free", installs: "12.4k", rating: "4.9", ratingCount: "642", updated: "3d ago", status: "INSTALLED", verified: true, hot: true },
  { id: "github", name: "GitHub", initial: "G", bg: "linear-gradient(135deg, #0D1117, #30363D)", cat: "DevOps", desc: "PR comments, deploy hooks, issues", price: "Free", installs: "9.7k", rating: "4.8", ratingCount: "521", updated: "4d ago", status: "INSTALLED", verified: true },
  { id: "linear", name: "Linear", initial: "L", bg: "linear-gradient(135deg, #5E6AD2, #818CF8)", cat: "DevOps", desc: "Auto-file follow-ups and incidents", price: "Free", installs: "5.2k", rating: "4.9", ratingCount: "289", updated: "1d ago", status: "INSTALLED", verified: true },
  { id: "vercel", name: "Vercel", initial: "▲", bg: "linear-gradient(135deg, #000000, #18181B)", cat: "DevOps", desc: "Sync env vars, redeploy on flag flip", price: "Free", installs: "3.8k", rating: "4.7", ratingCount: "162", updated: "6d ago", status: "INSTALLED", verified: true },
  { id: "sentry", name: "Sentry", initial: "S", bg: "linear-gradient(135deg, #362D59, #6F4FFF)", cat: "Observability", desc: "Capture exceptions from gateway", price: "Free", installs: "4.4k", rating: "4.6", ratingCount: "201", updated: "2d ago", status: "INSTALLED", verified: true },
  { id: "resend", name: "Resend", initial: "R", bg: "linear-gradient(135deg, #000000, #404040)", cat: "Communication", desc: "Transactional email for alerts", price: "Free", installs: "2.1k", rating: "4.8", ratingCount: "94", updated: "1w ago", status: "INSTALLED", verified: true },
  { id: "cloudflare", name: "Cloudflare", initial: "C", bg: "linear-gradient(135deg, #F38020, #F6821F)", cat: "DevOps", desc: "WAF rules and Workers binding", price: "Free", installs: "7.8k", rating: "4.7", ratingCount: "412", updated: "3d ago", status: "AVAILABLE", verified: true },
  { id: "auth0", name: "Auth0", initial: "A", bg: "linear-gradient(135deg, #EB5424, #DC2626)", cat: "Identity", desc: "Sync users and tenants", price: "Premium", priceDetail: "$49/mo", installs: "3.2k", rating: "4.5", ratingCount: "147", updated: "8d ago", status: "AVAILABLE", verified: true },
  { id: "okta", name: "Okta", initial: "O", bg: "linear-gradient(135deg, #007DC1, #0EA5E9)", cat: "Identity", desc: "SSO and user provisioning", price: "Enterprise", priceDetail: "Enterprise only", installs: "1.4k", rating: "4.6", ratingCount: "88", updated: "2w ago", status: "AVAILABLE", verified: true },
  { id: "workos", name: "WorkOS", initial: "W", bg: "linear-gradient(135deg, #6363F1, #4338CA)", cat: "Identity", desc: "SSO, SCIM, audit logs", price: "Premium", priceDetail: "$125/mo", installs: "2.4k", rating: "4.9", ratingCount: "118", updated: "1d ago", status: "AVAILABLE", verified: true, hot: true },
  { id: "cal", name: "Cal.com", initial: "C", bg: "linear-gradient(135deg, #111827, #1F2937)", cat: "Communication", desc: "Schedule onboarding calls", price: "Free", installs: "1.8k", rating: "4.7", ratingCount: "76", updated: "5d ago", status: "AVAILABLE", verified: true },
  { id: "twilio", name: "Twilio", initial: "T", bg: "linear-gradient(135deg, #F22F46, #DC2626)", cat: "Communication", desc: "SMS for 2FA and on-call paging", price: "Free", installs: "3.6k", rating: "4.4", ratingCount: "204", updated: "1w ago", status: "AVAILABLE", verified: true },
  { id: "salesforce", name: "Salesforce", initial: "SF", bg: "linear-gradient(135deg, #00A1E0, #0EA5E9)", cat: "CRM", desc: "Two-way sync of customer accounts", price: "Enterprise", priceDetail: "Enterprise only", installs: "412", rating: "4.3", ratingCount: "32", updated: "3w ago", status: "AVAILABLE", verified: true },
  { id: "notion", name: "Notion", initial: "N", bg: "linear-gradient(135deg, #000000, #18181B)", cat: "Docs", desc: "Mirror runbooks and postmortems", price: "Free", installs: "5.1k", rating: "4.8", ratingCount: "267", updated: "2d ago", status: "AVAILABLE", verified: true },
  { id: "grafana", name: "Grafana Cloud", initial: "G", bg: "linear-gradient(135deg, #F46800, #FA8C16)", cat: "Observability", desc: "Push metrics to Grafana stacks", price: "Free", installs: "2.9k", rating: "4.6", ratingCount: "134", updated: "4d ago", status: "AVAILABLE", verified: true },
  { id: "snowflake", name: "Snowflake", initial: "❄", bg: "linear-gradient(135deg, #29B5E8, #0EA5E9)", cat: "Analytics", desc: "Reverse ETL into Snowflake warehouse", price: "Premium", priceDetail: "$0.50/M rows", installs: "1.7k", rating: "4.7", ratingCount: "82", updated: "1w ago", status: "AVAILABLE", verified: true },
  { id: "posthog", name: "PostHog", initial: "P", bg: "linear-gradient(135deg, #1D4AFF, #6366F1)", cat: "Analytics", desc: "Product analytics and session replay", price: "Free", installs: "3.4k", rating: "4.8", ratingCount: "189", updated: "2d ago", status: "AVAILABLE", verified: true, hot: true },
  { id: "mixpanel", name: "Mixpanel", initial: "M", bg: "linear-gradient(135deg, #7856FF, #6D28D9)", cat: "Analytics", desc: "Event tracking — replaced by PostHog", price: "Free", installs: "412", rating: "3.8", ratingCount: "47", updated: "8mo ago", status: "DEPRECATED", verified: false },
  { id: "launchdarkly", name: "LaunchDarkly", initial: "L", bg: "linear-gradient(135deg, #405BFF, #6366F1)", cat: "Flags", desc: "Use LD instead of Unkey flags", price: "Premium", priceDetail: "$99/mo", installs: "1.1k", rating: "4.5", ratingCount: "63", updated: "3w ago", status: "AVAILABLE", verified: true },
  { id: "honeycomb", name: "Honeycomb", initial: "H", bg: "linear-gradient(135deg, #F5C342, #FBBF24)", cat: "Observability", desc: "High-cardinality observability", price: "Free", installs: "1.4k", rating: "4.9", ratingCount: "94", updated: "1d ago", status: "AVAILABLE", verified: true, hot: true },
  { id: "openai", name: "OpenAI", initial: "O", bg: "linear-gradient(135deg, #10A37F, #059669)", cat: "AI", desc: "AI gateway upstream provider", price: "Free", installs: "8.4k", rating: "4.7", ratingCount: "421", updated: "2d ago", status: "AVAILABLE", verified: true, hot: true },
];

function BrowseSection() {
  const cats = ["All", "Observability", "Billing", "Communication", "Identity", "DevOps", "AI", "Security", "Analytics"];
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader eyebrow="Browse" title="Official integrations" sub="Verified by Unkey, maintained by partners." />

      <div className="flex w-full items-center gap-3 rounded-xl border border-line-strong bg-surface px-4 py-3 text-[14px] text-fg-muted">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <span>Search 240+ integrations and plugins</span>
        <span className="ml-auto inline-flex items-center gap-2 text-[11px] text-fg-dim">
          <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono">/</kbd>
          to focus
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {cats.map((c, i) => (
          <button
            key={c}
            className={`rounded-md border px-3 py-1.5 text-[13px] font-medium ${
              i === 0
                ? "border-fg bg-fg text-canvas"
                : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
            }`}
          >
            {c}
          </button>
        ))}
        <span className="ml-auto inline-flex items-center gap-2 text-[12px] text-fg-muted">
          Sort
          <span className="text-fg-dim">·</span>
          <span className="text-fg">Most popular</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {INTEGRATIONS.map((i) => (
          <IntegrationCard key={i.id} i={i} />
        ))}
      </div>
    </section>
  );
}

function IntegrationCard({ i }: { i: Integration }) {
  const installed = i.status === "INSTALLED";
  const deprecated = i.status === "DEPRECATED";

  return (
    <div className={`flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 hover:border-line-strong ${deprecated ? "opacity-70" : ""}`}>
      <div className="flex items-start gap-3">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-lg font-mono text-[16px] font-semibold text-white"
          style={{ background: i.bg }}
        >
          {i.initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4 className="text-[15px] font-medium text-fg">{i.name}</h4>
            {i.verified && (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-cyan">
                <path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z" fill="currentColor" stroke="none" />
                <path d="m9 12 2 2 4-4" stroke="#0a0a0a" strokeWidth="2" />
              </svg>
            )}
          </div>
          <div className="mt-1 text-[13px] text-fg-muted">{i.desc}</div>
        </div>
      </div>

      <div className="flex items-center gap-3 text-[12px] text-fg-muted">
        <span className="text-fg-dim">{i.cat}</span>
        <span className="text-fg-dim">·</span>
        <span><span className="mono-num text-fg">{i.installs}</span> installs</span>
        <span className="text-fg-dim">·</span>
        <span className="mono-num text-fg">★ {i.rating}</span>
      </div>

      <div className="flex items-center justify-between border-t border-line pt-4">
        {installed && (
          <span className="inline-flex items-center gap-1.5 text-[12px] text-green">
            <span className="size-1.5 rounded-full bg-green" />
            Installed
          </span>
        )}
        {!installed && !deprecated && (
          <span className="text-[12px] text-fg-dim">{i.priceDetail || i.price}</span>
        )}
        {deprecated && (
          <span className="inline-flex items-center gap-1.5 text-[12px] text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
            Deprecated
          </span>
        )}
        <div className="flex gap-2">
          {installed && (
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
              Configure
            </button>
          )}
          {!installed && !deprecated && (
            <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/20">
              Install
            </button>
          )}
          {deprecated && (
            <button className="rounded-md border border-amber/40 bg-amber/10 px-3 py-1.5 text-[12px] font-medium text-amber hover:bg-amber/20">
              Migrate
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SPOTLIGHT — single highlighted integration in detail (Datadog)
   ========================================================================= */

function SpotlightSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader eyebrow="Spotlight" title="Datadog" sub="Forward gateway logs, metrics, and traces to your Datadog account." />

      <div className="rounded-xl border border-line bg-surface">
        <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-start lg:gap-8 lg:p-8">
          <div className="flex items-start gap-4">
            <span
              className="grid size-16 shrink-0 place-items-center rounded-xl font-mono text-[26px] font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #632CA6, #9333EA)" }}
            >
              D
            </span>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[20px] font-semibold tracking-tight text-fg">Datadog</h3>
                <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2 py-0.5 text-[11px] font-medium text-cyan">
                  Official partner
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-green">
                  <span className="size-1.5 rounded-full bg-green" />
                  Installed 14d ago
                </span>
              </div>
              <p className="max-w-[520px] text-[14px] leading-relaxed text-fg-muted">
                A pre-configured agent forwards every gateway decision, key verify, and ratelimit hit
                to Datadog with native Unkey tags out of the box.
              </p>
              <div className="flex flex-wrap items-center gap-3 text-[12px] text-fg-muted">
                <span>v2.4.1</span>
                <span className="text-fg-dim">·</span>
                <span><span className="mono-num text-fg">3,284</span> installs</span>
                <span className="text-fg-dim">·</span>
                <span className="mono-num text-fg">★ 4.7</span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 gap-2 lg:ml-auto">
            <button className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
              Open in Datadog
            </button>
            <button className="rounded-md border border-cyan/40 bg-cyan/10 px-4 py-2 text-[13px] font-semibold text-cyan hover:bg-cyan/20">
              Configure
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-2">
          <SpotlightWhat />
          <SpotlightConfig />
        </div>

        <div className="grid grid-cols-1 gap-px border-t border-line bg-line lg:grid-cols-2">
          <SpotlightActivity />
          <SpotlightReviews />
        </div>
      </div>

      <Link to="/v2/drains" className="inline-flex items-center gap-1.5 text-[13px] text-cyan hover:underline">
        See how it&apos;s used in /app/drains →
      </Link>
    </section>
  );
}

function SpotlightWhat() {
  return (
    <div className="flex flex-col gap-5 bg-surface p-6 lg:p-8">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">What you get</div>
      <ul className="flex flex-col gap-3 text-[14px] text-fg-muted">
        {[
          "Real-time log streaming under 200ms",
          "Counters, gauges, and histograms",
          "APM traces with verify span",
          "Three pre-built dashboards",
          "Audit log forwarding",
          "Custom tag injection per identity",
        ].map((b) => (
          <li key={b} className="flex items-start gap-3">
            <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cyan" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <div className="mt-2 rounded-lg border border-line bg-surface-2 p-4">
        <div className="mb-3 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Data flow</div>
        <svg viewBox="0 0 360 90" className="w-full">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8" fill="var(--color-fg-dim)" />
            </marker>
          </defs>
          <rect x="6" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-cyan)" />
          <text x="46" y="42" textAnchor="middle" fontSize="10" fill="var(--color-cyan)" fontFamily="JetBrains Mono">Unkey</text>
          <text x="46" y="56" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">gateway</text>

          <rect x="140" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-fg-dim)" strokeDasharray="3 2" />
          <text x="180" y="42" textAnchor="middle" fontSize="10" fill="var(--color-fg)" fontFamily="JetBrains Mono">edge agent</text>
          <text x="180" y="56" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">v2.4.1</text>

          <rect x="274" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-purple)" />
          <text x="314" y="42" textAnchor="middle" fontSize="10" fill="var(--color-purple)" fontFamily="JetBrains Mono">Datadog</text>
          <text x="314" y="56" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">us5</text>

          <line x1="86" y1="45" x2="138" y2="45" stroke="var(--color-fg-dim)" markerEnd="url(#arrow)" />
          <line x1="220" y1="45" x2="272" y2="45" stroke="var(--color-fg-dim)" markerEnd="url(#arrow)" />
        </svg>
      </div>
    </div>
  );
}

function SpotlightConfig() {
  return (
    <div className="flex flex-col gap-5 bg-surface p-6 lg:p-8">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Configuration</div>
      <div className="flex flex-col gap-3">
        <ConfigRow label="API key" value="dd_····_····_····_4ad9" />
        <ConfigRow label="Endpoint" value="https://us5.datadoghq.com" />
      </div>

      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Forwarding rules</div>
      <div className="flex flex-col gap-2">
        {[
          ["logs", "service=gateway", "logs/gateway"],
          ["metrics", "ratelimit.*", "metrics/unkey.ratelimit"],
          ["traces", "verify_span", "apm/unkey"],
        ].map(([type, m, t]) => (
          <div key={t} className="flex items-center gap-3 rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-[12px]">
            <span className="rounded bg-cyan/10 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-cyan">{type}</span>
            <span className="text-fg">{m}</span>
            <span className="ml-auto text-fg-dim">→ {t}</span>
          </div>
        ))}
      </div>

      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Permissions</div>
      <ul className="flex flex-col gap-2">
        {[
          { scope: "logs:write", desc: "Forward gateway logs", level: "ok" },
          { scope: "metrics:write", desc: "Push counters and gauges", level: "ok" },
          { scope: "auth:read", desc: "Not requested", level: "no" },
          { scope: "pii:read", desc: "Not requested", level: "no" },
        ].map((p) => (
          <li key={p.scope} className="flex items-center gap-3">
            <span className={`size-1.5 shrink-0 rounded-full ${p.level === "ok" ? "bg-cyan" : "bg-fg-dim"}`} />
            <code className="font-mono text-[12px] text-fg">{p.scope}</code>
            <span className="text-[12px] text-fg-muted">{p.desc}</span>
          </li>
        ))}
      </ul>

      <div className="flex gap-2 pt-2">
        <button className="flex-1 rounded-md border border-cyan/40 bg-cyan/10 px-3 py-2 text-[12px] font-medium text-cyan hover:bg-cyan/20">
          Test connection
        </button>
        <button className="rounded-md border border-red/30 bg-red/[0.04] px-3 py-2 text-[12px] font-medium text-red hover:bg-red/15">
          Disconnect
        </button>
      </div>
    </div>
  );
}

function ConfigRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[11px] uppercase tracking-[0.14em] text-fg-dim">{label}</span>
      <code className="rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-[13px] text-fg">{value}</code>
    </div>
  );
}

function SpotlightActivity() {
  const activity: Array<[string, string, "ok" | "warn" | "info"]> = [
    ["10:42:18", "412 metrics forwarded", "ok"],
    ["10:41:52", "1.2k logs streamed", "ok"],
    ["10:39:14", "trace span pushed · verify", "ok"],
    ["10:36:02", "rate-limit backoff · 800ms", "warn"],
    ["10:32:18", "412 metrics forwarded", "ok"],
    ["10:28:44", "API quota at 78%", "warn"],
    ["10:24:11", "1.4k logs streamed", "ok"],
    ["10:18:07", "412 metrics forwarded", "ok"],
    ["10:09:18", "config sync ok", "info"],
  ];
  return (
    <div className="flex flex-col gap-4 bg-surface p-6 lg:p-8">
      <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Recent activity</div>
      <div className="flex flex-col">
        {activity.map(([ts, msg, lvl], idx) => (
          <div
            key={`${ts}-${msg}`}
            className={`flex items-center gap-3 py-2.5 ${idx > 0 ? "border-t border-line" : ""}`}
          >
            <span className={`size-1.5 shrink-0 rounded-full ${lvl === "ok" ? "bg-green" : lvl === "warn" ? "bg-amber" : "bg-fg-dim"}`} />
            <span className="font-mono text-[12px] text-fg-dim">{ts}</span>
            <span className="text-[13px] text-fg-muted">{msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpotlightReviews() {
  const reviews = [
    { who: "vercel-ops", stars: 5, text: "Set up in 6 minutes. Pre-built dashboards saved a week." },
    { who: "fly-engineering", stars: 5, text: "Edge-region tags work out of the box. Highly recommend." },
    { who: "supabase-platform", stars: 4, text: "Solid. Wish the trace export was on by default." },
    { who: "neon-team", stars: 5, text: "Best Unkey integration we've shipped. Use it daily." },
  ];
  return (
    <div className="flex flex-col gap-4 bg-surface p-6 lg:p-8">
      <div className="flex items-baseline justify-between">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Reviews</div>
        <div className="text-[12px] text-fg-muted">
          <span className="mono-num text-fg">★ 4.7</span> from <span className="mono-num text-fg">284</span>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {reviews.map((r) => (
          <div key={r.who} className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12px] text-fg">{r.who}</span>
              <span className="text-[12px] text-amber">
                {"★".repeat(r.stars)}
                <span className="text-fg-dim">{"★".repeat(5 - r.stars)}</span>
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-fg-muted">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   INSTALLED — recently used
   ========================================================================= */

const MY_INSTALLS = [
  { id: "stripe", name: "Stripe", initial: "S", bg: "linear-gradient(135deg, #635BFF, #4F46E5)", last: "configured 2h ago" },
  { id: "datadog", name: "Datadog", initial: "D", bg: "linear-gradient(135deg, #632CA6, #9333EA)", last: "synced 14m ago" },
  { id: "slack", name: "Slack", initial: "S", bg: "linear-gradient(135deg, #4A154B, #ECB22E)", last: "synced 38s ago" },
  { id: "github", name: "GitHub", initial: "G", bg: "linear-gradient(135deg, #0D1117, #30363D)", last: "synced 2m ago" },
  { id: "linear", name: "Linear", initial: "L", bg: "linear-gradient(135deg, #5E6AD2, #818CF8)", last: "synced 1m ago" },
  { id: "vercel", name: "Vercel", initial: "▲", bg: "linear-gradient(135deg, #000000, #18181B)", last: "synced 12m ago" },
  { id: "sentry", name: "Sentry", initial: "S", bg: "linear-gradient(135deg, #362D59, #6F4FFF)", last: "synced 4s ago" },
  { id: "pagerduty", name: "PagerDuty", initial: "P", bg: "linear-gradient(135deg, #06AC38, #14B8A6)", last: "synced 6m ago" },
];

function InstalledSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Recently used"
        title="Installed in this workspace"
        sub="Quick access to integrations syncing right now."
        action={
          <Link to="/v2/settings/integrations" className="text-[13px] text-cyan hover:underline">
            Manage all 47 →
          </Link>
        }
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MY_INSTALLS.map((m) => (
          <div key={m.id} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 hover:border-line-strong">
            <span
              className="grid size-9 shrink-0 place-items-center rounded-lg font-mono text-[14px] font-semibold text-white"
              style={{ background: m.bg }}
            >
              {m.initial}
            </span>
            <div className="min-w-0">
              <div className="truncate text-[14px] font-medium text-fg">{m.name}</div>
              <div className="truncate font-mono text-[11px] text-fg-dim">{m.last}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PLUGINS
   ========================================================================= */

type Plugin = {
  id: string;
  name: string;
  type: "Gateway rule" | "Runbook" | "Dashboard" | "Prompt" | "Workflow";
  author: string;
  verified: boolean;
  installs: string;
  rating: string;
  ratingCount: string;
  desc: string;
};

const PLUGINS: Plugin[] = [
  { id: "credstuff", name: "Auto-block credential-stuffing patterns", type: "Gateway rule", author: "@vlad-supabase", verified: true, installs: "1.4k", rating: "4.8", ratingCount: "82", desc: "Detects rapid token rotation and IP fanout in real-time" },
  { id: "pgfailover", name: "Postgres failover runbook", type: "Runbook", author: "@theo-tw", verified: true, installs: "892", rating: "4.7", ratingCount: "47", desc: "12-step runbook for promoting replica to primary" },
  { id: "finops-weekly", name: "FinOps weekly review", type: "Dashboard", author: "@rauchg", verified: true, installs: "2.1k", rating: "4.9", ratingCount: "104", desc: "Per-customer cost roll-up, top 20 drains, anomalies" },
  { id: "churn-pred", name: "Customer churn predictor", type: "Workflow", author: "@sarah-from-stripe", verified: false, installs: "412", rating: "4.4", ratingCount: "28", desc: "Scores identities weekly using usage decay signal" },
  { id: "ai-summarize", name: "AI-summarize-this-incident", type: "Prompt", author: "@trevorblades", verified: true, installs: "3.2k", rating: "4.9", ratingCount: "187", desc: "Generates incident summaries from timeline + chat" },
  { id: "stripe-resig", name: "Stripe webhook signature reverify", type: "Gateway rule", author: "@leerob", verified: true, installs: "1.8k", rating: "4.8", ratingCount: "94", desc: "Reverifies signed webhooks before identity lookup" },
  { id: "bot-detect", name: "Aggressive bot detection", type: "Gateway rule", author: "@chronark", verified: true, installs: "4.4k", rating: "4.9", ratingCount: "267", desc: "ML-scored bot heuristics with workspace allowlist" },
  { id: "exec-digest", name: "Daily exec digest email", type: "Workflow", author: "@perkinsjr", verified: true, installs: "284", rating: "4.6", ratingCount: "21", desc: "Sends KPIs + incidents to a leadership distribution list" },
  { id: "openapi-lint", name: "OpenAPI breaking-change linter", type: "Workflow", author: "@ogzhanolguncu", verified: true, installs: "1.1k", rating: "4.7", ratingCount: "63", desc: "Blocks deploys that break previously-published OpenAPI" },
  { id: "nps-collect", name: "Customer NPS auto-collector", type: "Workflow", author: "@flo4604", verified: false, installs: "412", rating: "4.5", ratingCount: "32", desc: "Triggers NPS survey at lifecycle milestones" },
  { id: "gdpr-del", name: "GDPR deletion request handler", type: "Workflow", author: "@unkey-staff", verified: true, installs: "892", rating: "4.9", ratingCount: "47", desc: "30-day-clock workflow with audit trail and proof" },
  { id: "free-abuse", name: "Free-tier abuse detector", type: "Gateway rule", author: "@chronark", verified: true, installs: "2.4k", rating: "4.8", ratingCount: "139", desc: "Flags identities suspected of multi-accounting" },
];

function PluginsSection() {
  const typeColor: Record<Plugin["type"], string> = {
    "Gateway rule": "text-red",
    Runbook: "text-amber",
    Dashboard: "text-cyan",
    Prompt: "text-purple",
    Workflow: "text-green",
  };
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Community"
        title="Community plugins"
        sub="Custom code built by Unkey workspaces, distributed through the open registry."
      />
      <div className="overflow-hidden rounded-xl border border-line bg-surface">
        <table className="w-full">
          <thead>
            <tr className="border-b border-line">
              <th className="px-5 py-3 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Plugin</th>
              <th className="hidden px-5 py-3 text-left text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim md:table-cell">Author</th>
              <th className="hidden px-5 py-3 text-right text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim sm:table-cell">Installs</th>
              <th className="px-5 py-3 text-right text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">Action</th>
            </tr>
          </thead>
          <tbody>
            {PLUGINS.map((p, idx) => (
              <tr key={p.id} className={idx > 0 ? "border-t border-line" : ""}>
                <td className="px-5 py-5">
                  <div className="flex items-baseline gap-3">
                    <span className={`font-mono text-[10px] uppercase tracking-[0.14em] ${typeColor[p.type]}`}>
                      {p.type}
                    </span>
                  </div>
                  <div className="mt-1.5 text-[14px] font-medium text-fg">{p.name}</div>
                  <div className="mt-1 text-[13px] text-fg-muted">{p.desc}</div>
                </td>
                <td className="hidden px-5 py-5 align-top md:table-cell">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] text-fg-muted">{p.author}</span>
                    {p.verified && (
                      <span className="text-[11px] text-cyan">✓ verified</span>
                    )}
                  </div>
                </td>
                <td className="hidden px-5 py-5 text-right align-top sm:table-cell">
                  <div className="mono-num text-[14px] text-fg">{p.installs}</div>
                  <div className="mono-num text-[12px] text-fg-dim">★ {p.rating}</div>
                </td>
                <td className="px-5 py-5 text-right align-top">
                  <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] font-medium hover:bg-surface-2">
                    Install
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

const TEMPLATES = [
  { id: "saas-launch", name: "SaaS launch kit", desc: "Stripe + Auth0 + PostHog + Resend pre-wired", parts: 8 },
  { id: "ent-onboard", name: "Enterprise customer onboarding", desc: "WorkOS + Salesforce + custom workflow", parts: 6 },
  { id: "pci", name: "PCI-compliant payment processor", desc: "Stripe + Vault + audit pipeline", parts: 7 },
  { id: "ai-app", name: "AI app boilerplate", desc: "OpenAI + Anthropic + prompt cache + cost guards", parts: 9 },
  { id: "b2b", name: "Multi-tenant B2B", desc: "WorkOS + per-tenant identities + audit", parts: 7 },
  { id: "devrel", name: "Dev relations stack", desc: "GitHub + Linear + Slack + Twitch alerts", parts: 5 },
  { id: "solo", name: "Bootstrap solo SaaS", desc: "Lean: Stripe + Vercel + Resend + Plausible", parts: 4 },
  { id: "marketplace", name: "Marketplace platform", desc: "Stripe Connect + KYC + payout pipeline", parts: 8 },
];

function TemplatesSection() {
  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Templates"
        title="Starter kits"
        sub="Pre-wired bundles combining integrations and plugins for a single use case."
      />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {TEMPLATES.map((t) => (
          <div key={t.id} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-5 hover:border-line-strong">
            <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">
              <span className="mono-num">{t.parts}</span> components
            </div>
            <h4 className="text-[16px] font-medium text-fg">{t.name}</h4>
            <p className="text-[13px] leading-relaxed text-fg-muted">{t.desc}</p>
            <button className="mt-2 self-start rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] font-medium hover:bg-line-strong">
              Use template
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   BUILD YOUR OWN
   ========================================================================= */

function BuildSection() {
  const scaffolds = [
    { name: "Integration adapter", desc: "Wire any SaaS into Unkey", to: "/v2/secrets" },
    { name: "Gateway-rule plugin", desc: "Custom edge logic in TypeScript", to: "/v2/workflows" },
    { name: "Runbook template", desc: "Standardized response steps", to: "/v2/runbooks" },
    { name: "Dashboard widget", desc: "Reusable chart for the gallery", to: "/v2/dashboards" },
  ] as const;

  return (
    <section className="flex flex-col gap-6">
      <SectionHeader
        eyebrow="Build"
        title="Ship a plugin in 15 minutes"
        sub="Plugins run in the same sandboxed runtime as Unkey's gateway. TypeScript or WASM, scoped secrets, full observability."
      />

      <div className="flex flex-col gap-4 rounded-xl border border-purple/30 bg-purple/[0.04] p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
        <div className="flex flex-col gap-2">
          <h3 className="text-[18px] font-semibold text-fg">Got an idea?</h3>
          <p className="max-w-[520px] text-[13px] leading-relaxed text-fg-muted">
            Ship to your workspace privately, or submit for the public registry once it&apos;s ready.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium hover:bg-surface-2">
            Read the docs
          </a>
          <button className="rounded-md border border-purple/40 bg-purple/10 px-4 py-2 text-[13px] font-semibold text-purple hover:bg-purple/20">
            Start a plugin
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {scaffolds.map((s) => (
          <Link
            key={s.name}
            to={s.to}
            className="flex flex-col gap-1.5 rounded-xl border border-line bg-surface px-4 py-4 hover:border-purple/40"
          >
            <div className="text-[14px] font-medium text-fg">{s.name}</div>
            <div className="text-[12px] text-fg-muted">{s.desc}</div>
          </Link>
        ))}
      </div>

      <div className="pt-2 text-[13px] text-fg-muted">
        Want to publish your integration?{" "}
        <Link to="/v2/settings" className="text-cyan hover:underline">
          Get verified in /app/settings →
        </Link>
      </div>
    </section>
  );
}

/* =========================================================================
   SECTION HEADER
   ========================================================================= */

function SectionHeader({
  eyebrow,
  title,
  sub,
  action,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-dim">{eyebrow}</div>
        <h2 className="text-[24px] font-semibold tracking-tight text-fg">{title}</h2>
        {sub && <p className="max-w-[560px] text-[14px] text-fg-muted">{sub}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
