import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/marketplace")({
  component: MarketplacePage,
});

const AV = {
  chronark: "https://avatars.githubusercontent.com/u/18246773?v=4",
  perkinsjr: "https://avatars.githubusercontent.com/u/45409975?v=4",
  ogzhan: "https://avatars.githubusercontent.com/u/21091016?v=4",
  flo: "https://avatars.githubusercontent.com/u/53355483?v=4",
};

function MarketplacePage() {
  return (
    <>
      <Header />
      <FeaturedStrip />
      <Tabs />
      <FilterBar />
      <IntegrationsGrid />
      <SelectedIntegrationDetail />
      <MyInstalls />
      <PluginsSection />
      <TemplatesSection />
      <BuildYourOwn />
      <MarketplaceStats />
    </>
  );
}

/* =========================================================================
   HEADER
   ========================================================================= */

function Header() {
  return (
    <section className="mb-5 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Marketplace</span>
        </div>
        <h1 className="flex items-center gap-2.5 text-[28px] font-semibold leading-[1.1] tracking-tighter">
          <span className="relative inline-flex size-6 items-center justify-center rounded-md border border-cyan/40 bg-cyan/[0.06] [box-shadow:0_0_18px_rgba(34,211,238,0.18)]">
            <span className="font-mono text-[11px] font-bold text-cyan">M</span>
          </span>
          Marketplace
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-fg-muted">
          <span>Extend Unkey with integrations and community plugins</span>
          <span className="text-fg-dim">·</span>
          <span><strong className="mono-num text-fg">47</strong> installed</span>
          <span className="text-fg-dim">·</span>
          <span><strong className="mono-num text-fg">12</strong> official partners</span>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          to="/app/settings/integrations"
          className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2"
        >
          ⚙ My integrations
        </Link>
        <button className="rounded-md border border-fg bg-fg px-3.5 py-2 text-[13px] font-semibold text-canvas hover:bg-fg/90">
          Submit your integration
        </button>
      </div>
    </section>
  );
}

function SearchBar() {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-line-strong bg-surface px-4 py-3 text-sm text-fg-muted">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-fg-dim">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <span>Search 240+ integrations and plugins · try "stripe", "auth", "alerting"</span>
      <span className="ml-auto inline-flex items-center gap-2 text-[11px] text-fg-dim">
        <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono">/</kbd>
        to focus
      </span>
    </div>
  );
}

/* =========================================================================
   FEATURED STRIP
   ========================================================================= */

type Featured = {
  id: string;
  name: string;
  initial: string;
  bg: string;
  tagline: string;
  desc: string;
  cta: "Install" | "Configure";
  installed?: boolean;
};

const FEATURED: Featured[] = [
  {
    id: "stripe",
    name: "Stripe",
    initial: "S",
    bg: "linear-gradient(135deg, #635BFF 0%, #4F46E5 100%)",
    tagline: "Sync billing events automatically",
    desc: "Mirror plan changes, customer creation, and invoice events into Unkey identities. Two-way sync for usage-based pricing.",
    cta: "Configure",
    installed: true,
  },
  {
    id: "datadog",
    name: "Datadog",
    initial: "D",
    bg: "linear-gradient(135deg, #632CA6 0%, #9333EA 100%)",
    tagline: "Forward logs and metrics in real-time",
    desc: "Stream gateway logs and ratelimit metrics to your Datadog APM. Pre-built dashboards for Unkey-specific signals.",
    cta: "Configure",
    installed: true,
  },
  {
    id: "linear",
    name: "Linear",
    initial: "L",
    bg: "linear-gradient(135deg, #5E6AD2 0%, #818CF8 100%)",
    tagline: "Auto-create tickets from incidents",
    desc: "When an alert fires or a postmortem is filed, open a Linear issue with timeline, owners, and impact attached.",
    cta: "Install",
  },
];

function FeaturedStrip() {
  return (
    <section className="mb-5 flex flex-col gap-4">
      <SearchBar />
      <div>
        <div className="section-eyebrow">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-cyan ring-3 ring-cyan/20" />
            Featured this week
          </span>
          <span className="num">3</span>
          <span className="rule" />
          <span className="text-fg-dim normal-case tracking-normal">rotating spotlight · curated by Unkey staff</span>
        </div>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          {FEATURED.map((f) => (
            <FeaturedCard key={f.id} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedCard({ f }: { f: Featured }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.03] to-surface p-5 [box-shadow:0_0_28px_-12px_rgba(34,211,238,0.25)]">
      <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
        featured
      </div>
      <div className="flex items-start gap-3">
        <span
          className="grid size-12 shrink-0 place-items-center rounded-lg font-mono text-[20px] font-semibold text-white [box-shadow:0_4px_14px_-4px_rgba(0,0,0,0.6)]"
          style={{ background: f.bg }}
        >
          {f.initial}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-[15px] font-semibold text-fg">{f.name}</h3>
          <div className="mt-0.5 text-[12px] font-medium text-cyan">{f.tagline}</div>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-[12px] leading-relaxed text-fg-muted">{f.desc}</p>
      <div className="mt-4 flex items-center gap-2">
        {f.installed ? (
          <button className="rounded-md border border-line-strong bg-surface-2 px-3 py-1.5 text-[12px] font-medium hover:bg-line-strong">
            {f.cta}
          </button>
        ) : (
          <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[12px] font-semibold text-cyan hover:bg-cyan/20">
            {f.cta}
          </button>
        )}
        <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
          Read more
        </button>
        {f.installed && (
          <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-green">
            <span className="size-1 rounded-full bg-green" />
            installed
          </span>
        )}
      </div>
    </div>
  );
}

/* =========================================================================
   TABS
   ========================================================================= */

function Tabs() {
  const tabs: Array<{ label: string; count?: string; active?: boolean; accent?: "cyan" | "purple" }> = [
    { label: "Integrations", count: "112", active: true },
    { label: "Plugins", count: "428" },
    { label: "Templates", count: "24" },
    { label: "My installs", count: "47", accent: "cyan" },
    { label: "Build your own", accent: "purple" },
  ];
  return (
    <div className="mb-4 flex items-end justify-between border-b border-line">
      <div className="flex gap-1">
        {tabs.map((t) => (
          <button
            key={t.label}
            className={`-mb-px inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-[13px] transition-colors ${
              t.active ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"
            }`}
          >
            {t.label}
            {t.count && (
              <span
                className={`rounded-full border px-1.5 py-px font-mono text-[10px] ${
                  t.accent === "cyan"
                    ? "border-cyan/30 bg-cyan/10 text-cyan"
                    : "border-line-strong bg-surface text-fg-muted"
                }`}
              >
                {t.count}
              </span>
            )}
            {t.accent === "purple" && (
              <span className="rounded-full border border-purple/30 bg-purple/10 px-1.5 py-px font-mono text-[10px] text-purple">
                new
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="hidden gap-2 pb-2 md:flex">
        <span className="font-mono text-[10px] uppercase tracking-wider text-fg-dim">2 new this week</span>
      </div>
    </div>
  );
}

/* =========================================================================
   FILTER BAR
   ========================================================================= */

function FilterBar() {
  const cats = [
    "All",
    "Observability",
    "Billing",
    "Communication",
    "Identity",
    "DevOps",
    "AI",
    "Security",
    "Analytics",
  ];
  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      <div className="flex flex-wrap gap-1.5">
        {cats.map((c, i) => (
          <button
            key={c}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
              i === 0
                ? "border-fg bg-fg text-canvas"
                : "border-line-strong bg-surface text-fg-muted hover:bg-surface-2 hover:text-fg"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <span className="ml-auto inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted">
        Plan
        <span className="font-mono text-[10px] text-fg-dim">·</span>
        <span className="text-fg">Free + Pro</span>
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted">
          <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
        </svg>
      </span>
      <span className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted">
        Sort
        <span className="font-mono text-[10px] text-fg-dim">·</span>
        <span className="text-fg">Most popular</span>
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-muted">
          <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
        </svg>
      </span>
    </div>
  );
}

/* =========================================================================
   INTEGRATIONS GRID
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

function IntegrationsGrid() {
  return (
    <section className="mb-6">
      <div className="section-eyebrow">
        <span>Official integrations</span>
        <span className="num">{INTEGRATIONS.length}</span>
        <span className="rule" />
        <span className="text-fg-dim normal-case tracking-normal">verified by Unkey · maintained by partners</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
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
  const statusPill =
    installed
      ? "border-green/30 bg-green/[0.05] text-green"
      : deprecated
      ? "border-amber/30 bg-amber/[0.05] text-amber"
      : "border-line-strong bg-surface-2 text-fg-muted";
  const pricePill =
    i.price === "Free"
      ? "border-line-strong bg-surface-2 text-fg-muted"
      : i.price === "Enterprise"
      ? "border-purple/30 bg-purple/10 text-purple"
      : "border-cyan/30 bg-cyan/10 text-cyan";

  return (
    <div className={`relative flex flex-col rounded-xl border bg-surface p-4 hover:border-line-strong ${i.hot ? "border-cyan/20 [box-shadow:0_0_24px_-12px_rgba(34,211,238,0.18)]" : "border-line"} ${deprecated ? "opacity-75" : ""}`}>
      {i.hot && (
        <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
          hot
        </div>
      )}
      <div className="flex items-start gap-3">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-lg font-mono text-[16px] font-semibold text-white [box-shadow:0_2px_10px_-4px_rgba(0,0,0,0.5)]"
          style={{ background: i.bg }}
        >
          {i.initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4 className="text-[14px] font-medium text-fg">{i.name}</h4>
            {i.verified && (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-cyan">
                <path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z" fill="currentColor" stroke="none" />
                <path d="m9 12 2 2 4-4" stroke="#0a0a0a" strokeWidth="2" />
              </svg>
            )}
          </div>
          <div className="mt-0.5 line-clamp-1 text-[11px] text-fg-muted">{i.desc}</div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">
              {i.cat}
            </span>
            <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${pricePill}`}>
              {i.priceDetail || i.price}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-2.5 font-mono text-[10px] text-fg-muted">
        <span className="flex flex-col">
          <span className="text-fg-dim uppercase tracking-wider">installs</span>
          <span className="mono-num text-fg">{i.installs}</span>
        </span>
        <span className="flex flex-col">
          <span className="text-fg-dim uppercase tracking-wider">rating</span>
          <span className="mono-num text-fg">★ {i.rating} <span className="text-fg-dim">({i.ratingCount})</span></span>
        </span>
        <span className="flex flex-col">
          <span className="text-fg-dim uppercase tracking-wider">updated</span>
          <span className="mono-num text-fg">{i.updated}</span>
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-px font-mono text-[9px] uppercase tracking-wider ${statusPill}`}>
          <span className={`size-1 rounded-full ${installed ? "bg-green" : deprecated ? "bg-amber" : "bg-fg-dim"}`} />
          {i.status}
        </span>
        <div className="flex gap-1.5">
          {installed && (
            <>
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] hover:bg-surface-2">
                Configure
              </button>
              <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] text-fg-muted hover:text-red">
                Open
              </button>
            </>
          )}
          {!installed && !deprecated && (
            <button className="rounded border border-cyan/40 bg-cyan/[0.06] px-2 py-0.5 text-[11px] font-medium text-cyan hover:bg-cyan/15">
              Install
            </button>
          )}
          {deprecated && (
            <button className="rounded border border-amber/40 bg-amber/[0.06] px-2 py-0.5 text-[11px] text-amber hover:bg-amber/15">
              Migrate
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SELECTED INTEGRATION DETAIL (Datadog)
   ========================================================================= */

function SelectedIntegrationDetail() {
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-line bg-surface">
      <DetailHero />
      <DetailTabs />
      <DetailContent />
    </section>
  );
}

function DetailHero() {
  return (
    <div className="border-b border-line bg-gradient-to-br from-surface-2 to-surface px-6 py-5">
      <div className="flex items-start gap-4">
        <span
          className="grid size-16 shrink-0 place-items-center rounded-xl font-mono text-[26px] font-semibold text-white [box-shadow:0_8px_24px_-8px_rgba(99,44,166,0.6)]"
          style={{ background: "linear-gradient(135deg, #632CA6, #9333EA)" }}
        >
          D
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[20px] font-semibold tracking-tight text-fg">Datadog</h3>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" className="text-cyan">
              <path d="M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5z" />
              <path d="m9 12 2 2 4-4" stroke="#0a0a0a" strokeWidth="2" fill="none" />
            </svg>
            <span className="rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[10px] uppercase tracking-wider text-cyan">
              official partner
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green/30 bg-green/[0.06] px-2 py-px font-mono text-[10px] uppercase tracking-wider text-green">
              <span className="size-1 rounded-full bg-green" />
              installed · 14d ago
            </span>
          </div>
          <p className="mt-1 text-[13px] text-fg-muted">
            Forward Unkey gateway logs, metrics, and traces to your Datadog observability platform.
            Pre-built dashboards for ratelimit health, identity behavior, and verify p99.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[10px] text-fg-dim">
            <span>version <span className="text-fg">v2.4.1</span></span>
            <span>·</span>
            <span>last release <span className="text-fg">3d ago</span></span>
            <span>·</span>
            <span>maintained by <span className="text-fg">datadoghq</span></span>
            <span>·</span>
            <span>3,284 installs</span>
            <span>·</span>
            <span>★ 4.7 (284 reviews)</span>
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <div className="flex gap-1.5">
            <button className="rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[12px] hover:bg-surface-2">
              Open in Datadog →
            </button>
            <button className="rounded-md border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[12px] font-medium text-cyan hover:bg-cyan/20">
              Configure
            </button>
          </div>
          <button className="text-[10px] text-fg-dim hover:text-red">Uninstall</button>
        </div>
      </div>
    </div>
  );
}

function DetailTabs() {
  const tabs = [
    { label: "Overview", active: true },
    { label: "Configure" },
    { label: "Permissions" },
    { label: "Activity", count: "412" },
    { label: "Reviews", count: "284" },
  ];
  return (
    <div className="flex border-b border-line bg-surface-2/40 px-6">
      {tabs.map((t) => (
        <button
          key={t.label}
          className={`-mb-px inline-flex items-center gap-1.5 border-b-2 px-3 py-2 text-[12px] ${
            t.active ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"
          }`}
        >
          {t.label}
          {t.count && (
            <span className="rounded-full border border-line-strong bg-surface px-1 py-px font-mono text-[9px] text-fg-dim">
              {t.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

function DetailContent() {
  return (
    <div className="grid grid-cols-1 gap-px bg-line lg:grid-cols-[1.4fr_1fr]">
      <DetailLeft />
      <DetailRight />
    </div>
  );
}

function DetailLeft() {
  return (
    <div className="bg-surface px-6 py-5">
      <h4 className="text-[14px] font-semibold text-fg">What this integration does</h4>
      <p className="mt-2 text-[12px] leading-relaxed text-fg-muted">
        The Datadog integration ships a pre-configured agent that forwards every gateway decision,
        every key verify call, and every ratelimit hit straight into your Datadog account. You get
        Unkey-shaped tags out of the box: <span className="font-mono text-fg">api_id</span>,
        <span className="font-mono text-fg"> identity_id</span>, <span className="font-mono text-fg">region</span>,
        and <span className="font-mono text-fg">cohort</span>.
      </p>
      <p className="mt-2 text-[12px] leading-relaxed text-fg-muted">
        Three pre-built dashboards land in your Datadog account on install: <span className="text-fg">Gateway health</span>,
        <span className="text-fg"> Identity behavior</span>, <span className="text-fg">Ratelimit signals</span>. They use
        the native widgets you already know.
      </p>

      <h5 className="mt-4 text-[12px] font-medium text-fg">What you get</h5>
      <ul className="mt-1.5 grid grid-cols-1 gap-1 text-[12px] text-fg-muted md:grid-cols-2">
        {[
          "Real-time log streaming (under 200ms)",
          "Metrics (counters, gauges, histograms)",
          "APM traces with verify span",
          "3 pre-built dashboards",
          "Audit log forwarding",
          "Custom tag injection per identity",
        ].map((b) => (
          <li key={b} className="flex items-center gap-2">
            <span className="size-1 shrink-0 rounded-full bg-cyan" />
            {b}
          </li>
        ))}
      </ul>

      <h5 className="mt-5 text-[12px] font-medium text-fg">Screenshots</h5>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {[
          "linear-gradient(135deg, #1f1147, #6320e8)",
          "linear-gradient(135deg, #0e7490, #6366f1)",
          "linear-gradient(135deg, #134e4a, #ec4899)",
        ].map((bg, i) => (
          <div
            key={i}
            className="relative h-24 overflow-hidden rounded-lg border border-line"
            style={{ background: bg }}
          >
            <div className="absolute inset-0 [background:radial-gradient(at_30%_30%,rgba(255,255,255,0.18),transparent_50%)]" />
            <div className="absolute bottom-2 left-2 font-mono text-[9px] uppercase tracking-wider text-white/70">
              dash {i + 1}
            </div>
            <svg className="absolute inset-x-2 bottom-5 h-10" viewBox="0 0 100 30" preserveAspectRatio="none">
              <path d="M0,24 L15,18 L30,22 L45,12 L60,16 L75,8 L100,4" stroke="rgba(255,255,255,0.7)" strokeWidth="1" fill="none" />
            </svg>
          </div>
        ))}
      </div>

      <h5 className="mt-5 text-[12px] font-medium text-fg">Data flow</h5>
      <div className="mt-2 rounded-lg border border-line bg-surface-2 p-4">
        <svg viewBox="0 0 360 90" className="w-full">
          <defs>
            <marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8" fill="var(--color-fg-dim)" />
            </marker>
          </defs>
          <rect x="6" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-cyan)" />
          <text x="46" y="40" textAnchor="middle" fontSize="10" fill="var(--color-cyan)" fontFamily="JetBrains Mono">Unkey</text>
          <text x="46" y="55" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">gateway</text>

          <rect x="140" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-fg-dim)" strokeDasharray="3 2" />
          <text x="180" y="40" textAnchor="middle" fontSize="10" fill="var(--color-fg)" fontFamily="JetBrains Mono">edge agent</text>
          <text x="180" y="55" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">v2.4.1</text>

          <rect x="274" y="20" width="80" height="50" rx="6" fill="var(--color-surface)" stroke="var(--color-purple)" />
          <text x="314" y="40" textAnchor="middle" fontSize="10" fill="var(--color-purple)" fontFamily="JetBrains Mono">Datadog</text>
          <text x="314" y="55" textAnchor="middle" fontSize="8" fill="var(--color-fg-dim)" fontFamily="JetBrains Mono">us5.datadoghq</text>

          <line x1="86" y1="45" x2="138" y2="45" stroke="var(--color-fg-dim)" markerEnd="url(#arrow)" />
          <line x1="220" y1="45" x2="272" y2="45" stroke="var(--color-fg-dim)" markerEnd="url(#arrow)" />
          <text x="112" y="38" textAnchor="middle" fontSize="8" fill="var(--color-fg-muted)" fontFamily="JetBrains Mono">logs · metrics</text>
          <text x="246" y="38" textAnchor="middle" fontSize="8" fill="var(--color-fg-muted)" fontFamily="JetBrains Mono">tls · 443</text>
        </svg>
      </div>

      <Link to="/app/drains" className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-cyan hover:underline">
        Show me how it&apos;s used in /app/drains →
      </Link>
    </div>
  );
}

function DetailRight() {
  return (
    <div className="bg-surface px-5 py-5">
      <div className="rounded-lg border border-line bg-surface-2/50 p-4">
        <h5 className="text-[12px] font-medium text-fg">Configure preview</h5>
        <div className="mt-3 space-y-2.5 text-[11px]">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">api key</span>
            <code className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg">
              dd_····_····_····_4ad9
            </code>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">endpoint</span>
            <code className="rounded border border-line bg-surface px-2 py-1 font-mono text-[11px] text-fg">
              https://us5.datadoghq.com
            </code>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">forwarding rules</span>
            <div className="space-y-1">
              {[
                ["logs", "service=gateway", "→ logs/gateway"],
                ["metrics", "ratelimit.*", "→ metrics/unkey.ratelimit"],
                ["traces", "verify_span", "→ apm/unkey"],
              ].map(([type, m, t]) => (
                <div key={t} className="flex items-center gap-1.5 rounded border border-line bg-surface px-2 py-1 font-mono text-[10px]">
                  <span className="rounded bg-cyan/10 px-1 py-px text-[9px] uppercase tracking-wider text-cyan">{type}</span>
                  <span className="text-fg">{m}</span>
                  <span className="ml-auto text-fg-dim">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-fg-muted">rate-limit · 1k req/s</span>
            <span className="mono-num text-[10px] text-green">healthy</span>
          </div>
          <div className="flex gap-2 pt-1">
            <button className="flex-1 rounded-md border border-cyan/40 bg-cyan/10 px-2 py-1 text-[11px] font-medium text-cyan hover:bg-cyan/20">
              Test connection
            </button>
            <button className="rounded-md border border-red/30 bg-red/[0.04] px-2 py-1 text-[11px] text-red hover:bg-red/15">
              Disconnect
            </button>
          </div>
        </div>
      </div>

      <h5 className="mt-5 text-[12px] font-medium text-fg">Permissions used</h5>
      <ul className="mt-2 space-y-1.5">
        {[
          { scope: "logs:write", desc: "Forward gateway logs", level: "ok" },
          { scope: "metrics:write", desc: "Push counters and gauges", level: "ok" },
          { scope: "auth:read", desc: "NOT requested · isolated", level: "no" },
          { scope: "pii:read", desc: "NOT requested · isolated", level: "no" },
        ].map((p) => (
          <li key={p.scope} className="flex items-start gap-2 rounded border border-line bg-surface-2/30 px-2.5 py-1.5">
            <span className={`mt-0.5 size-1 shrink-0 rounded-full ${p.level === "ok" ? "bg-cyan" : "bg-fg-dim"}`} />
            <div>
              <code className="font-mono text-[11px] text-fg">{p.scope}</code>
              <div className="text-[10px] text-fg-muted">{p.desc}</div>
            </div>
          </li>
        ))}
      </ul>

      <h5 className="mt-5 text-[12px] font-medium text-fg">Recent activity</h5>
      <div className="mt-2 space-y-1 font-mono text-[10px]">
        {[
          ["10:42:18", "412 metrics forwarded", "ok"],
          ["10:41:52", "1.2k logs streamed", "ok"],
          ["10:39:14", "trace span pushed · verify", "ok"],
          ["10:36:02", "rate-limit backoff · 800ms", "warn"],
          ["10:32:18", "412 metrics forwarded", "ok"],
          ["10:28:44", "API quota at 78%", "warn"],
          ["10:24:11", "1.4k logs streamed", "ok"],
          ["10:18:07", "412 metrics forwarded", "ok"],
          ["10:14:22", "trace exported · ratelimit", "ok"],
          ["10:09:18", "config sync ok", "info"],
          ["10:04:11", "412 metrics forwarded", "ok"],
          ["09:58:42", "1.1k logs streamed", "ok"],
        ].map(([ts, msg, lvl]) => (
          <div key={`${ts}-${msg}`} className="flex items-center gap-2 rounded border border-line/0 px-1 py-0.5 hover:bg-surface-2">
            <span className="text-fg-dim">{ts}</span>
            <span className={`size-1 rounded-full ${lvl === "ok" ? "bg-green" : lvl === "warn" ? "bg-amber" : "bg-fg-dim"}`} />
            <span className="truncate text-fg-muted">{msg}</span>
          </div>
        ))}
      </div>

      <h5 className="mt-5 text-[12px] font-medium text-fg">Reviews</h5>
      <div className="mt-2 space-y-2">
        {[
          { who: "vercel-ops", stars: 5, text: "Set up in 6 minutes. Pre-built dashboards saved a week." },
          { who: "fly-engineering", stars: 5, text: "Edge-region tags work out of the box. Highly recommend." },
          { who: "supabase-platform", stars: 4, text: "Solid. Wish the trace export was on by default." },
          { who: "neon-team", stars: 5, text: "Best Unkey integration we've shipped. Use it daily." },
        ].map((r) => (
          <div key={r.who} className="rounded border border-line bg-surface-2/30 px-2.5 py-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-fg">{r.who}</span>
              <span className="text-[10px] text-amber">{"★".repeat(r.stars)}<span className="text-fg-dim">{"★".repeat(5 - r.stars)}</span></span>
            </div>
            <div className="mt-0.5 text-[11px] text-fg-muted">{r.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   MY INSTALLS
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

function MyInstalls() {
  return (
    <section className="mb-6">
      <div className="section-eyebrow">
        <span>Recently used</span>
        <span className="num">{MY_INSTALLS.length}</span>
        <span className="rule" />
        <Link to="/app/settings/integrations" className="text-cyan normal-case tracking-normal hover:underline">
          Manage all 47 →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 xl:grid-cols-8">
        {MY_INSTALLS.map((m) => (
          <div key={m.id} className="flex items-center gap-2 rounded-lg border border-line bg-surface px-2.5 py-2 hover:border-line-strong">
            <span
              className="grid size-7 shrink-0 place-items-center rounded font-mono text-[12px] font-semibold text-white"
              style={{ background: m.bg }}
            >
              {m.initial}
            </span>
            <div className="min-w-0">
              <div className="truncate text-[12px] font-medium text-fg">{m.name}</div>
              <div className="truncate font-mono text-[9px] text-fg-dim">{m.last}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   PLUGINS SECTION
   ========================================================================= */

type Plugin = {
  id: string;
  name: string;
  type: "Gateway rule" | "Runbook" | "Dashboard" | "Prompt" | "Workflow";
  author: string;
  authorAvatar?: string;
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
  return (
    <section className="mb-6">
      <div className="section-eyebrow">
        <span>Community plugins</span>
        <span className="num">{PLUGINS.length}</span>
        <span className="rule" />
        <span className="text-fg-dim normal-case tracking-normal">built by Unkey workspaces · custom code · open registry</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {PLUGINS.map((p) => (
          <PluginCard key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}

function PluginCard({ p }: { p: Plugin }) {
  const typeColor: Record<Plugin["type"], string> = {
    "Gateway rule": "border-red/30 bg-red/[0.06] text-red",
    Runbook: "border-amber/30 bg-amber/[0.06] text-amber",
    Dashboard: "border-cyan/30 bg-cyan/10 text-cyan",
    Prompt: "border-purple/30 bg-purple/10 text-purple",
    Workflow: "border-green/30 bg-green/[0.06] text-green",
  };
  return (
    <div className="rounded-xl border border-line bg-surface p-4 hover:border-line-strong">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className={`rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-wider ${typeColor[p.type]}`}>
              {p.type}
            </span>
          </div>
          <h4 className="mt-2 line-clamp-2 text-[13px] font-medium leading-tight text-fg">{p.name}</h4>
          <div className="mt-1 line-clamp-2 text-[11px] text-fg-muted">{p.desc}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5 border-t border-line pt-2.5">
        <span className="font-mono text-[10px] text-fg-muted">{p.author}</span>
        {p.verified && (
          <span className="inline-flex items-center gap-1 rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-cyan">
            ✓ verified
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-mono text-[10px] text-fg-dim">
          <span className="mono-num text-fg">{p.installs}</span> installs · ★ {p.rating} <span className="text-fg-dim">({p.ratingCount})</span>
        </span>
        <button className="rounded border border-line-strong bg-surface px-2 py-0.5 text-[11px] font-medium hover:bg-surface-2">
          Install
        </button>
      </div>
    </div>
  );
}

/* =========================================================================
   TEMPLATES
   ========================================================================= */

const TEMPLATES = [
  { id: "saas-launch", name: "SaaS launch kit", desc: "Stripe + Auth0 + PostHog + Resend pre-wired", parts: 8, color: "cyan" as const },
  { id: "ent-onboard", name: "Enterprise customer onboarding", desc: "WorkOS + Salesforce + custom workflow", parts: 6, color: "purple" as const },
  { id: "pci", name: "PCI-compliant payment processor", desc: "Stripe + Vault + audit pipeline", parts: 7, color: "green" as const },
  { id: "ai-app", name: "AI app boilerplate", desc: "OpenAI + Anthropic + prompt cache + cost guards", parts: 9, color: "purple" as const },
  { id: "b2b", name: "Multi-tenant B2B", desc: "WorkOS + per-tenant identities + audit", parts: 7, color: "cyan" as const },
  { id: "devrel", name: "Dev relations stack", desc: "GitHub + Linear + Slack + Twitch alerts", parts: 5, color: "amber" as const },
  { id: "solo", name: "Bootstrap solo SaaS", desc: "Lean: Stripe + Vercel + Resend + Plausible", parts: 4, color: "green" as const },
  { id: "marketplace", name: "Marketplace platform", desc: "Stripe Connect + KYC + payout pipeline", parts: 8, color: "cyan" as const },
];

function TemplatesSection() {
  return (
    <section className="mb-6">
      <div className="section-eyebrow">
        <span>Templates</span>
        <span className="num">{TEMPLATES.length}</span>
        <span className="rule" />
        <span className="text-fg-dim normal-case tracking-normal">starter kits combining integrations + plugins</span>
      </div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {TEMPLATES.map((t) => {
          const accent =
            t.color === "cyan"
              ? "border-cyan/20"
              : t.color === "purple"
              ? "border-purple/20"
              : t.color === "green"
              ? "border-green/20"
              : "border-amber/20";
          const text =
            t.color === "cyan"
              ? "text-cyan"
              : t.color === "purple"
              ? "text-purple"
              : t.color === "green"
              ? "text-green"
              : "text-amber";
          return (
            <div key={t.id} className={`rounded-xl border bg-surface p-4 hover:border-line-strong ${accent}`}>
              <div className={`font-mono text-[9px] uppercase tracking-wider ${text}`}>{t.parts} components</div>
              <h4 className="mt-1.5 text-[14px] font-medium text-fg">{t.name}</h4>
              <p className="mt-1 line-clamp-2 text-[11px] text-fg-muted">{t.desc}</p>
              <button className="mt-3 w-full rounded-md border border-line-strong bg-surface-2 px-2 py-1 text-[11px] font-medium hover:bg-line-strong">
                Use template
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* =========================================================================
   BUILD YOUR OWN
   ========================================================================= */

function BuildYourOwn() {
  const scaffolds = [
    { name: "Integration adapter", desc: "Wire any SaaS into Unkey", to: "/app/secrets" },
    { name: "Gateway-rule plugin", desc: "Custom edge logic in TS", to: "/app/workflows" },
    { name: "Runbook template", desc: "Standardized response steps", to: "/app/runbooks" },
    { name: "Dashboard widget", desc: "Reusable chart for the gallery", to: "/app/dashboards" },
  ] as const;
  return (
    <section className="mb-6 overflow-hidden rounded-xl border border-purple/30 bg-gradient-to-br from-purple/[0.06] to-surface p-5 [box-shadow:0_0_32px_-12px_rgba(192,132,252,0.25)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-purple">Build your own</div>
          <h3 className="mt-1 text-[18px] font-semibold tracking-tight text-fg">Got an idea? Build a plugin in 15 minutes.</h3>
          <p className="mt-1.5 max-w-[600px] text-[12px] text-fg-muted">
            Plugins run in the same sandboxed runtime as Unkey&apos;s own gateway. TypeScript or WASM,
            scoped secrets, full observability. Ship to your workspace privately or submit for the public registry.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[12px] hover:bg-surface-2">
            Read the docs →
          </a>
          <button className="rounded-md border border-purple/40 bg-purple/10 px-3 py-2 text-[12px] font-medium text-purple hover:bg-purple/20">
            + Start a plugin
          </button>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2 xl:grid-cols-4">
        {scaffolds.map((s) => (
          <Link
            key={s.name}
            to={s.to}
            className="rounded-lg border border-purple/20 bg-surface px-3 py-2.5 hover:border-purple/40 hover:bg-purple/[0.04]"
          >
            <div className="text-[12px] font-medium text-fg">{s.name}</div>
            <div className="mt-0.5 text-[10px] text-fg-muted">{s.desc}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* =========================================================================
   MARKETPLACE STATS
   ========================================================================= */

function MarketplaceStats() {
  const stats = [
    { lbl: "Integrations", v: "112", sub: "+4 this month" },
    { lbl: "Plugins", v: "428", sub: "+18 this week" },
    { lbl: "Installs · 30d", v: "84.2k", sub: "across all workspaces" },
    { lbl: "Top rated", v: "★ 4.9", sub: "GitHub · Linear · Slack" },
    { lbl: "Newest", v: "WorkOS", sub: "shipped 1d ago" },
  ];
  return (
    <section className="mt-2">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.lbl} className="bg-surface px-4 py-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-fg-muted">{s.lbl}</div>
            <div className="mono-num mt-1 text-[20px] font-semibold tracking-tight text-fg">{s.v}</div>
            <div className="mt-0.5 font-mono text-[10px] text-fg-dim">{s.sub}</div>
          </div>
        ))}
      </div>
      <div className="mt-3 text-center text-[11px] text-fg-muted">
        Want to publish your integration?{" "}
        <Link to="/app/settings" className="text-cyan hover:underline">
          Get verified in /app/settings →
        </Link>
      </div>
    </section>
  );
}
