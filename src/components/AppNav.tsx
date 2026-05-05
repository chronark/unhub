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

export const NAV: ReadonlyArray<NavEntry> = [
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

export function AppNav() {
  return (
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
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("cmdk:open"))}
          className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-surface px-2.5 py-1 text-xs text-fg-muted hover:bg-surface-2 hover:text-fg"
          aria-label="Open command menu"
        >
          <span className="font-mono">⌘K</span>
        </button>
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
  );
}

function rewrite(to: string, basePath: "/app" | "/v2"): string {
  if (basePath === "/app") return to;
  if (to === "/app") return "/v2";
  if (to.startsWith("/app/")) return "/v2/" + to.slice(5);
  return to;
}

export function AppSidebar({
  active,
  currentPath,
  basePath = "/app",
}: {
  active: NavId;
  currentPath: string;
  basePath?: "/app" | "/v2";
}) {
  return (
    <aside className="sticky top-14 z-20 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-line bg-canvas/60 backdrop-blur-sm md:block">
      <nav className="flex flex-col gap-px py-3">
        {basePath === "/v2" && (
          <div className="mx-3 mb-2 rounded-md border border-purple/30 bg-purple/10 px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-purple">
            v2 preview
          </div>
        )}
        {NAV.map((entry) =>
          entry.kind === "link" ? (
            <SidebarLink
              key={entry.id}
              entry={entry}
              active={entry.id === active}
              currentPath={currentPath}
              basePath={basePath}
            />
          ) : (
            <SidebarGroup
              key={entry.id}
              entry={entry}
              active={entry.id === active}
              currentPath={currentPath}
              basePath={basePath}
            />
          ),
        )}
      </nav>
    </aside>
  );
}

function SidebarLink({
  entry,
  active,
  currentPath,
  basePath,
}: {
  entry: SimpleEntry;
  active: boolean;
  currentPath: string;
  basePath: "/app" | "/v2";
}) {
  const to = rewrite(entry.to, basePath);
  const isCurrent = currentPath === to;
  return (
    <Link
      to={to as LinkProps["to"]}
      className={`mx-2 flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
        isCurrent
          ? "bg-surface text-fg"
          : active
            ? "text-fg hover:bg-surface"
            : "text-fg-muted hover:bg-surface hover:text-fg"
      }`}
    >
      <span className="flex items-center gap-2">
        <NavGlyph id={entry.id} />
        <span className="font-medium">{entry.label}</span>
      </span>
      {entry.pill && <PillView pill={entry.pill} />}
    </Link>
  );
}

function SidebarGroup({
  entry,
  active,
  currentPath,
  basePath,
}: {
  entry: GroupEntry;
  active: boolean;
  currentPath: string;
  basePath: "/app" | "/v2";
}) {
  return (
    <details className="group/det mx-2" open={active}>
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
          active ? "text-fg" : "text-fg-muted hover:bg-surface hover:text-fg"
        }`}
      >
        <span className="flex items-center gap-2">
          <NavGlyph id={entry.id} />
          <span className="font-medium">{entry.label}</span>
        </span>
        <span className="flex items-center gap-1.5">
          {entry.pill && <PillView pill={entry.pill} />}
          <svg
            width="9"
            height="9"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="text-fg-dim transition-transform group-open/det:rotate-90"
          >
            <path d="M6.427 4.427l3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" />
          </svg>
        </span>
      </summary>
      <ul className="mt-0.5 mb-1 ml-4 flex flex-col gap-px border-l border-line/70 pl-1">
        {entry.items.map((item) => {
          const to = rewrite(item.to, basePath);
          const isCurrent = currentPath === to;
          return (
            <li key={to}>
              <Link
                to={to as LinkProps["to"]}
                className={`flex items-center justify-between gap-2 rounded-md px-2.5 py-1 text-[12.5px] transition-colors ${
                  isCurrent
                    ? "bg-surface text-fg"
                    : "text-fg-muted hover:bg-surface hover:text-fg"
                }`}
                title={item.desc}
              >
                <span className="truncate">{item.label}</span>
                {item.pill && <PillView pill={item.pill} />}
              </Link>
            </li>
          );
        })}
      </ul>
    </details>
  );
}

function NavGlyph({ id }: { id: NavId }) {
  const path = GLYPHS[id];
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 text-fg-dim"
      aria-hidden
    >
      {path}
    </svg>
  );
}

const GLYPHS: Record<NavId, React.ReactNode> = {
  overview: <path d="M2 8l6-5 6 5M3.5 7.5V13h9V7.5" />,
  inbox: (
    <>
      <path d="M2 9h3l1 2h4l1-2h3" />
      <path d="M2 9l1.5-5h9L14 9v4H2z" />
    </>
  ),
  apis: (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1.5" />
      <path d="M2 6h12M5 9h2M5 11h4" />
    </>
  ),
  gateway: (
    <>
      <path d="M2 4h12M2 8h12M2 12h12" />
      <circle cx="5" cy="4" r="0.8" fill="currentColor" />
      <circle cx="10" cy="8" r="0.8" fill="currentColor" />
      <circle cx="6" cy="12" r="0.8" fill="currentColor" />
    </>
  ),
  deploys: (
    <>
      <path d="M3 13l5-9 5 9z" />
      <path d="M5.5 11h5" />
    </>
  ),
  storage: (
    <>
      <ellipse cx="8" cy="4" rx="5" ry="1.5" />
      <path d="M3 4v8c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5V4" />
      <path d="M3 8c0 .8 2.2 1.5 5 1.5s5-.7 5-1.5" />
    </>
  ),
  events: (
    <>
      <circle cx="4" cy="4" r="1.5" />
      <circle cx="12" cy="8" r="1.5" />
      <circle cx="4" cy="12" r="1.5" />
      <path d="M5.3 4.7l5.4 2.6M5.3 11.3l5.4-2.6" />
    </>
  ),
  comms: (
    <>
      <rect x="2" y="4" width="12" height="8" rx="1.5" />
      <path d="M2 5l6 4 6-4" />
    </>
  ),
  media: (
    <>
      <rect x="2" y="3" width="12" height="10" rx="1.5" />
      <path d="M6 6.5l4 1.5-4 1.5z" fill="currentColor" />
    </>
  ),
  observability: (
    <>
      <path d="M2 12l3-4 3 2 3-5 3 4" />
      <circle cx="5" cy="8" r="0.8" fill="currentColor" />
      <circle cx="11" cy="5" r="0.8" fill="currentColor" />
    </>
  ),
  alerts: (
    <>
      <path d="M3 11.5h10L11 4.5a3 3 0 0 0-6 0z" />
      <path d="M7 13.5h2" />
    </>
  ),
  webhooks: (
    <>
      <circle cx="4" cy="6" r="1.5" />
      <circle cx="12" cy="6" r="1.5" />
      <circle cx="8" cy="12" r="1.5" />
      <path d="M5.2 7l2.4 4M10.8 7l-2.4 4" />
    </>
  ),
  ai: (
    <>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 2v2M8 12v2M2 8h2M12 8h2M3.5 3.5l1.4 1.4M11.1 11.1l1.4 1.4M3.5 12.5l1.4-1.4M11.1 4.9l1.4-1.4" />
    </>
  ),
  network: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2c2 1.5 3 3.5 3 6s-1 4.5-3 6c-2-1.5-3-3.5-3-6s1-4.5 3-6z" />
    </>
  ),
  audit: (
    <>
      <path d="M3 2h7l3 3v9H3z" />
      <path d="M10 2v3h3M5 8h6M5 10h6M5 12h4" />
    </>
  ),
  customers: (
    <>
      <circle cx="6" cy="6" r="2.2" />
      <path d="M2 13c0-2.2 1.8-4 4-4s4 1.8 4 4" />
      <circle cx="11.5" cy="6.5" r="1.6" />
      <path d="M9.5 13c0-1.8 1.4-3 3-3s2.5 1 2.5 2.5" />
    </>
  ),
  settings: (
    <>
      <circle cx="8" cy="8" r="2" />
      <path d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
    </>
  ),
  more: (
    <>
      <circle cx="4" cy="8" r="1" fill="currentColor" />
      <circle cx="8" cy="8" r="1" fill="currentColor" />
      <circle cx="12" cy="8" r="1" fill="currentColor" />
    </>
  ),
};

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
