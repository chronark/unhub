import { Link, type LinkProps } from "@tanstack/react-router";
import { UnkeyLogo } from "./UnkeyLogo";
import { ThemeToggle } from "./ThemeToggle";

export type NavId =
  | "overview"
  | "inbox"
  | "apis"
  | "gateway"
  | "deploys"
  | "storage"
  | "events"
  | "comms"
  | "media"
  | "observability"
  | "alerts"
  | "webhooks"
  | "ai"
  | "network"
  | "audit"
  | "customers"
  | "settings"
  | "more";

type Pill =
  | { kind: "count"; value: string }
  | { kind: "live" }
  | { kind: "badge-cyan"; value: string }
  | { kind: "badge-red"; value: string };

type DropdownItem = {
  label: string;
  to: string;
  desc: string;
  pill?: Pill;
};

type SimpleEntry = {
  id: NavId;
  label: string;
  to: string;
  pill?: Pill;
};

type GroupEntry = {
  id: NavId;
  label: string;
  pill?: Pill;
  columns: 1 | 2;
  eyebrow: string;
  items: ReadonlyArray<DropdownItem>;
};

type NavEntry = (SimpleEntry & { kind: "link" }) | (GroupEntry & { kind: "group" });

const NAV: ReadonlyArray<NavEntry> = [
  { kind: "link", id: "overview", label: "Overview", to: "/app" },
  {
    kind: "link",
    id: "inbox",
    label: "Inbox",
    to: "/app/inbox",
    pill: { kind: "badge-cyan", value: "47" },
  },
  {
    kind: "group",
    id: "apis",
    label: "APIs",
    eyebrow: "API surface",
    pill: { kind: "count", value: "4" },
    columns: 2,
    items: [
      { label: "APIs", to: "/app/api", desc: "Issued, verifiable API namespaces", pill: { kind: "count", value: "4" } },
      { label: "Keys", to: "/app/key", desc: "Issued keys with metadata, ratelimit, expiry" },
      { label: "Identities", to: "/app/identity", desc: "Customers and machines holding keys", pill: { kind: "count", value: "8.2k" } },
      { label: "Endpoints", to: "/app/endpoint", desc: "Routes protected by these APIs" },
      { label: "Playground", to: "/app/playground", desc: "Try a verify call against your APIs" },
      { label: "SDKs", to: "/app/sdks", desc: "Track customer SDK adoption and version drift" },
      { label: "Contracts", to: "/app/contracts", desc: "OpenAPI diff per deployment" },
      { label: "Schemas", to: "/app/schemas", desc: "Schema registry for events and APIs" },
    ],
  },
  {
    kind: "group",
    id: "gateway",
    label: "Gateway",
    eyebrow: "Gateway",
    pill: { kind: "live" },
    items: [
      { label: "Gateways", to: "/app/gateway", desc: "Managed edge gateways across regions", pill: { kind: "live" } },
      { label: "Replay", to: "/app/replay", desc: "Replay traffic against a new revision" },
      { label: "Bot management", to: "/app/bots", desc: "Real-time bot classification" },
      { label: "Captcha", to: "/app/captcha", desc: "Turnstile challenges" },
      { label: "Waiting rooms", to: "/app/waiting-rooms", desc: "Virtual queues for traffic surges" },
      { label: "Shadow traffic", to: "/app/shadow", desc: "Mirror live traffic to candidate" },
    ],
  },
  {
    kind: "group",
    id: "deploys",
    label: "Deploys",
    eyebrow: "Deploys & runtime",
    columns: 2,
    items: [
      { label: "Deploys", to: "/app/deploys", desc: "All deployments across environments" },
      { label: "Deploy detail", to: "/app/deploy", desc: "Drill into a single deployment" },
      { label: "Builds", to: "/app/builds", desc: "Build runs and durations" },
      { label: "Build detail", to: "/app/build", desc: "Logs for a single build" },
      { label: "Pipelines", to: "/app/pipelines", desc: "Promotion and release pipelines" },
      { label: "Environments", to: "/app/environments", desc: "Production, staging, preview" },
      { label: "Previews", to: "/app/previews", desc: "Per-PR preview deployments" },
      { label: "Rollouts", to: "/app/rollouts", desc: "Staged rollouts and canaries" },
      { label: "Artifacts", to: "/app/artifacts", desc: "Build outputs and bundles" },
      { label: "Registry", to: "/app/registry", desc: "Container and image registry" },
      { label: "Functions", to: "/app/functions", desc: "Serverless functions" },
      { label: "Workers", to: "/app/workers", desc: "Long-running workers" },
      { label: "Cron", to: "/app/cron", desc: "Scheduled jobs" },
      { label: "Queues", to: "/app/queues", desc: "Background queues" },
      { label: "Workflows", to: "/app/workflows", desc: "Durable multi-step workflows" },
      { label: "Instances", to: "/app/instances", desc: "Live fleet view with traffic flow" },
      { label: "Clusters", to: "/app/clusters", desc: "Kubernetes / ECS clusters" },
      { label: "Service mesh", to: "/app/mesh", desc: "mTLS, traffic shaping, sidecars" },
      { label: "Sites", to: "/app/sites", desc: "Static and Jamstack hosting" },
      { label: "Infrastructure-as-Code", to: "/app/iac", desc: "Terraform/Pulumi plans and drift" },
    ],
  },
  {
    kind: "group",
    id: "storage",
    label: "Storage",
    eyebrow: "Data",
    columns: 2,
    items: [
      { label: "Databases", to: "/app/databases", desc: "Postgres, MySQL, and managed DBs" },
      { label: "Database detail", to: "/app/database", desc: "Drill into a single database" },
      { label: "KV", to: "/app/kv", desc: "Low-latency key-value namespaces" },
      { label: "Edge Config", to: "/app/edge-config", desc: "Read-optimized edge config" },
      { label: "Vectors", to: "/app/vectors", desc: "Vector indexes and embeddings" },
      { label: "Datasets", to: "/app/datasets", desc: "Analytical datasets and tables" },
      { label: "SQL", to: "/app/sql", desc: "Run queries against your data" },
      { label: "Object storage", to: "/app/buckets", desc: "S3/R2-style buckets" },
      { label: "Backups", to: "/app/backups", desc: "Snapshots, PITR, retention" },
      { label: "Search", to: "/app/search-index", desc: "Managed full-text search" },
    ],
  },
  {
    kind: "group",
    id: "events",
    label: "Events",
    eyebrow: "Event-driven",
    columns: 1,
    items: [
      { label: "Event bus", to: "/app/events", desc: "Pub/sub topics with fanout routing" },
      { label: "Streams", to: "/app/streams", desc: "Ordered, partitioned, replayable streams" },
      { label: "Realtime", to: "/app/realtime", desc: "WebSocket channels for live UIs" },
      { label: "Schemas", to: "/app/schemas", desc: "Schema registry and compatibility checks" },
    ],
  },
  {
    kind: "group",
    id: "comms",
    label: "Comms",
    eyebrow: "Communications",
    columns: 1,
    items: [
      { label: "Email", to: "/app/email", desc: "Transactional email" },
      { label: "SMS & voice", to: "/app/sms", desc: "Phone delivery and OTP" },
      { label: "Push", to: "/app/push", desc: "APNs, FCM, Web Push" },
    ],
  },
  {
    kind: "group",
    id: "media",
    label: "Media",
    eyebrow: "Media services",
    columns: 1,
    items: [
      { label: "Images", to: "/app/images", desc: "Image optimization and transforms" },
      { label: "Video", to: "/app/video", desc: "Video streaming and live ingest" },
      { label: "Browser rendering", to: "/app/browser", desc: "Headless Chrome at the edge" },
    ],
  },
  {
    kind: "group",
    id: "observability",
    label: "Observability",
    eyebrow: "Telemetry",
    pill: { kind: "live" },
    columns: 2,
    items: [
      { label: "Logs", to: "/app/logs", desc: "Live log tail across services", pill: { kind: "live" } },
      { label: "Pulse", to: "/app/pulse", desc: "Live workspace firehose", pill: { kind: "live" } },
      { label: "Metrics", to: "/app/metrics", desc: "Time-series metrics and panels" },
      { label: "Dashboards", to: "/app/dashboards", desc: "Saved dashboard library" },
      { label: "Dashboard detail", to: "/app/dashboard", desc: "Open a single dashboard" },
      { label: "Notebooks", to: "/app/notebooks", desc: "Investigation notebooks" },
      { label: "Traces", to: "/app/traces", desc: "Distributed traces and spans" },
      { label: "Profiler", to: "/app/profiler", desc: "Continuous profiling" },
      { label: "Errors", to: "/app/errors", desc: "Error groups and stack traces" },
      { label: "Drains", to: "/app/drains", desc: "Forward logs to S3, Datadog, etc." },
      { label: "SLOs", to: "/app/slos", desc: "Service-level objectives and burn" },
      { label: "Synthetics", to: "/app/synthetics", desc: "Synthetic checks from edge" },
      { label: "Topology", to: "/app/topology", desc: "Live service dependency graph" },
      { label: "Timeline", to: "/app/timeline", desc: "Unified incident timeline" },
      { label: "Web Vitals", to: "/app/web-vitals", desc: "Real-User Monitoring and Core Web Vitals" },
      { label: "Resource explorer", to: "/app/explorer", desc: "Search every resource workspace-wide" },
      { label: "Tags", to: "/app/tags", desc: "Resource tagging and cost-attribution" },
    ],
  },
  {
    kind: "group",
    id: "alerts",
    label: "Alerts",
    eyebrow: "Alerts & incidents",
    pill: { kind: "badge-red", value: "3" },
    columns: 2,
    items: [
      { label: "Alerts", to: "/app/alerts", desc: "All alert state and history", pill: { kind: "badge-red", value: "3" } },
      { label: "Alert detail", to: "/app/alert", desc: "Investigate a single alert" },
      { label: "Alert rules", to: "/app/alert-rules", desc: "Threshold and anomaly rules" },
      { label: "Incidents", to: "/app/incidents", desc: "Active and past incidents" },
      { label: "Incident detail", to: "/app/incident", desc: "Drill into a single incident" },
      { label: "On-call", to: "/app/oncall", desc: "Schedules and escalation policies" },
      { label: "Runbooks", to: "/app/runbooks", desc: "Step-by-step response playbooks" },
      { label: "Postmortems", to: "/app/postmortem", desc: "Postmortem write-ups" },
      { label: "Status pages", to: "/app/statuspages", desc: "Public and private status pages" },
      { label: "Chaos", to: "/app/chaos", desc: "Failure injection experiments" },
      { label: "Maintenance windows", to: "/app/maintenance", desc: "Scheduled maintenance" },
    ],
  },
  {
    kind: "group",
    id: "webhooks",
    label: "Webhooks",
    eyebrow: "Webhooks",
    columns: 1,
    items: [
      { label: "Webhooks", to: "/app/webhooks", desc: "Outbound webhook endpoints" },
      { label: "Webhook detail", to: "/app/webhook", desc: "Webhook delivery health" },
    ],
  },
  {
    kind: "group",
    id: "ai",
    label: "AI",
    eyebrow: "AI",
    columns: 2,
    items: [
      { label: "AI", to: "/app/ai", desc: "AI gateway and model routing" },
      { label: "Prompts", to: "/app/prompts", desc: "Versioned prompt library" },
      { label: "Assistant", to: "/app/assistant", desc: "Workspace AI assistant" },
      { label: "Advisor", to: "/app/advisor", desc: "Cost and reliability advisor" },
      { label: "Agents", to: "/app/agents", desc: "Autonomous AI working in your workspace" },
    ],
  },
  {
    kind: "group",
    id: "network",
    label: "Network",
    eyebrow: "Network & secrets",
    columns: 2,
    items: [
      { label: "Network", to: "/app/network", desc: "Private networks and peering" },
      { label: "DNS", to: "/app/dns", desc: "Managed DNS records" },
      { label: "CDN", to: "/app/cdn", desc: "CDN configuration and purge" },
      { label: "Secrets", to: "/app/secrets", desc: "Secret store and rotation" },
      { label: "SSH", to: "/app/ssh", desc: "SSH keys and bastion access" },
      { label: "Flags", to: "/app/flags", desc: "Feature flags" },
      { label: "Experiments", to: "/app/experiments", desc: "A/B tests and rollouts" },
      { label: "Load balancers", to: "/app/load-balancers", desc: "Health-checked geo-routing" },
      { label: "Health checks", to: "/app/healthchecks", desc: "Deep health monitoring" },
      { label: "Tunnels", to: "/app/tunnels", desc: "Zero-trust ingress for private resources" },
      { label: "Access", to: "/app/access", desc: "Identity-aware proxy and JIT access" },
      { label: "Regions", to: "/app/regions", desc: "Multi-region replication topology" },
      { label: "KMS", to: "/app/kms", desc: "Key management and HSM" },
    ],
  },
  {
    kind: "group",
    id: "audit",
    label: "Audit",
    eyebrow: "Audit & compliance",
    columns: 1,
    items: [
      { label: "Audit log", to: "/app/audit", desc: "Every action across the workspace" },
      { label: "Compliance", to: "/app/compliance", desc: "SOC 2, HIPAA, ISO controls" },
      { label: "Sessions", to: "/app/sessions", desc: "Active member sessions" },
      { label: "Threats", to: "/app/threats", desc: "Global attack atlas and CVEs" },
    ],
  },
  {
    kind: "group",
    id: "customers",
    label: "Customers",
    eyebrow: "Customers",
    columns: 2,
    items: [
      { label: "Customers", to: "/app/customer", desc: "Customer accounts and contacts" },
      { label: "Tickets", to: "/app/tickets", desc: "Support tickets and SLAs" },
      { label: "Cost", to: "/app/cost", desc: "Per-customer cost attribution" },
      { label: "Capacity", to: "/app/capacity", desc: "Capacity and forecast" },
      { label: "Monetize", to: "/app/monetize", desc: "Plans, paywall, metering, MRR" },
      { label: "Cost calculator", to: "/app/calculator", desc: "Estimate cost before deploying" },
      { label: "Carbon footprint", to: "/app/carbon", desc: "Emissions and net-zero progress" },
    ],
  },
  {
    kind: "group",
    id: "settings",
    label: "Settings",
    eyebrow: "Workspace settings",
    columns: 2,
    items: [
      { label: "General", to: "/app/settings", desc: "Workspace name, plan, identity" },
      { label: "Members", to: "/app/settings/members", desc: "Invite and manage teammates" },
      { label: "Roles", to: "/app/settings/roles", desc: "Custom roles and permissions" },
      { label: "SSO & SAML", to: "/app/settings/sso", desc: "Enterprise single sign-on" },
      { label: "Security", to: "/app/settings/security", desc: "IP allowlists and 2FA" },
      { label: "API tokens", to: "/app/settings/tokens", desc: "Personal and machine tokens" },
      { label: "Env vars", to: "/app/settings/env-vars", desc: "Workspace-wide variables" },
      { label: "Domains", to: "/app/settings/domains", desc: "Custom domains and TLS" },
      { label: "Notifications", to: "/app/settings/notifications", desc: "Email and Slack routing" },
      { label: "Integrations", to: "/app/settings/integrations", desc: "Third-party integrations" },
      { label: "Billing", to: "/app/settings/billing", desc: "Plan and usage" },
      { label: "Invoices", to: "/app/settings/invoices", desc: "Past invoices and receipts" },
      { label: "Usage", to: "/app/settings/usage", desc: "Current period usage" },
      { label: "Budgets", to: "/app/settings/budgets", desc: "Spend caps and alerts" },
      { label: "Quotas", to: "/app/settings/quotas", desc: "Per-resource quotas" },
      { label: "Platform quotas", to: "/app/quotas-org", desc: "Org-wide platform limits" },
      { label: "Danger zone", to: "/app/settings/danger", desc: "Destructive workspace actions" },
    ],
  },
  {
    kind: "group",
    id: "more",
    label: "More",
    eyebrow: "Utilities & explorations",
    columns: 2,
    items: [
      { label: "Marketplace", to: "/app/marketplace", desc: "Integrations and plugins" },
      { label: "Mobile", to: "/app/mobile", desc: "iOS/Android companion" },
      { label: "Timewarp", to: "/app/timewarp", desc: "Scrub the workspace through time" },
      { label: "Globe", to: "/app/globe", desc: "Live request globe" },
      { label: "Command", to: "/app/command", desc: "Workspace command surface" },
      { label: "Search", to: "/app/search", desc: "Search every resource" },
      { label: "Changelog", to: "/app/changelog", desc: "What shipped this week" },
      { label: "Onboarding", to: "/app/onboarding", desc: "Re-run setup checklist" },
      { label: "Member", to: "/app/member", desc: "Personal member profile" },
      { label: "Public status page", to: "/status", desc: "Customer-facing status.unkey.com" },
      { label: "Public trust center", to: "/trust", desc: "trust.unkey.com — SOC2, ISO, GDPR" },
      { label: "Customer portal preview", to: "/customer", desc: "What end-customers see in their portal" },
    ],
  },
];

export function AppNav({ active }: { active: NavId }) {
  return (
    <>
      <nav className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-canvas/75 px-7 backdrop-blur-md">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/app" className="flex h-[22px] items-center text-fg shrink-0">
            <UnkeyLogo />
          </Link>
          <span className="select-none text-sm text-fg-dim">/</span>
          <button className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-[13px] hover:bg-surface-2">
            <span className="size-5 rounded-md bg-gradient-to-br from-cyan to-blue" />
            <span className="font-medium text-fg">chronark</span>
            <span className="rounded-full border border-line-strong px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-fg-muted">free</span>
            <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
              <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
            </svg>
          </button>
        </div>
        <div className="flex items-center gap-2.5">
          <a href="#" className="rounded-md px-2.5 py-1 text-xs text-fg-muted hover:bg-surface hover:text-fg">Docs</a>
          <a href="#" className="rounded-md px-2.5 py-1 text-xs text-fg-muted hover:bg-surface hover:text-fg">Support</a>
          <a href="#" className="rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs hover:bg-surface-2">⌘K</a>
          <ThemeToggle />
          <a href="#" className="relative grid h-8 w-8 place-items-center rounded-md border border-line text-fg-muted hover:border-line-strong hover:text-fg" aria-label="Notifications">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
              <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
            </svg>
            <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-cyan [box-shadow:0_0_6px_rgba(34,211,238,0.7)]" />
          </a>
          <img className="size-7 rounded-full border border-white/10 object-cover" src="https://avatars.githubusercontent.com/u/18246773?v=4" alt="chronark" />
        </div>
      </nav>
      <nav className="relative z-20 border-b border-line bg-canvas/75 px-7 backdrop-blur-md">
        <div className="flex max-w-[1320px] mx-auto gap-1 overflow-x-visible">
          {NAV.map((entry) =>
            entry.kind === "link" ? (
              <SimpleTab key={entry.id} entry={entry} active={entry.id === active} />
            ) : (
              <GroupTab key={entry.id} entry={entry} active={entry.id === active} />
            ),
          )}
        </div>
      </nav>
    </>
  );
}

function SimpleTab({ entry, active }: { entry: SimpleEntry; active: boolean }) {
  const inboxAccent = entry.id === "inbox";
  return (
    <Link
      to={entry.to as LinkProps["to"]}
      className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] transition-colors ${
        active ? "border-fg text-fg" : "border-transparent text-fg-muted hover:text-fg"
      } ${inboxAccent ? "ring-cyan" : ""}`}
    >
      {entry.label}
      {entry.pill && <PillView pill={entry.pill} />}
    </Link>
  );
}

function GroupTab({ entry, active }: { entry: GroupEntry; active: boolean }) {
  const panelWidth = entry.columns === 2 ? "w-[420px]" : "w-[300px]";
  return (
    <div className="relative group">
      <button
        type="button"
        aria-haspopup="menu"
        className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-2 px-3.5 py-2.5 text-[13px] transition-colors ${
          active
            ? "border-fg text-fg"
            : "border-transparent text-fg-muted hover:text-fg group-hover:text-fg group-focus-within:text-fg"
        }`}
      >
        {entry.label}
        {entry.pill && <PillView pill={entry.pill} />}
        <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" className="text-fg-dim">
          <path d="M4.427 7.427l3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
        </svg>
      </button>
      {/* invisible bridge so cursor can travel from trigger into panel without losing hover */}
      <div className="pointer-events-none absolute left-0 right-0 top-full hidden h-2 group-hover:block group-focus-within:block" />
      <div
        className={`absolute left-0 top-[calc(100%+8px)] z-40 hidden ${panelWidth} group-hover:block group-focus-within:block`}
      >
        <Panel entry={entry} />
      </div>
    </div>
  );
}

function Panel({ entry }: { entry: GroupEntry }) {
  const grid = entry.columns === 2 ? "grid-cols-2" : "grid-cols-1";
  return (
    <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_24px_48px_-12px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">
          {entry.eyebrow}
        </span>
        {entry.pill && <PillView pill={entry.pill} />}
      </div>
      <div className={`grid gap-px bg-line ${grid}`}>
        {entry.items.map((item) => (
          <PanelLink key={item.to} item={item} />
        ))}
      </div>
    </div>
  );
}

function PanelLink({ item }: { item: DropdownItem }) {
  return (
    <Link
      to={item.to as LinkProps["to"]}
      className="group/link flex flex-col gap-0.5 bg-surface px-3.5 py-2.5 hover:bg-surface-2 focus:bg-surface-2 focus:outline-none"
    >
      <span className="flex items-center gap-2">
        <span className="text-[13px] font-medium text-fg">{item.label}</span>
        {item.pill && <PillView pill={item.pill} />}
      </span>
      <span className="text-[11px] leading-snug text-fg-muted">{item.desc}</span>
    </Link>
  );
}

function PillView({ pill }: { pill: Pill }) {
  if (pill.kind === "live") {
    return <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />;
  }
  if (pill.kind === "count") {
    return (
      <span className="rounded-full border border-line-strong bg-surface px-1.5 py-px font-mono text-[11px] text-fg-muted">
        {pill.value}
      </span>
    );
  }
  if (pill.kind === "badge-cyan") {
    return (
      <span className="rounded-full border border-cyan/30 bg-cyan/10 px-1.5 py-px font-mono text-[11px] font-medium text-cyan">
        {pill.value}
      </span>
    );
  }
  return (
    <span className="rounded-full border border-red/30 bg-red/10 px-1.5 py-px font-mono text-[11px] font-medium text-red">
      {pill.value}
    </span>
  );
}
