import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";

export const Route = createFileRoute("/app/settings")({
  component: WorkspaceSettingsLayout,
});

type NavItem = {
  id: string;
  label: string;
  to: string;
  sub?: string;
  external?: boolean;
  danger?: boolean;
  placeholder?: boolean;
};

type NavGroup = { id: string; label: string; items: NavItem[] };

const NAV: NavGroup[] = [
  {
    id: "workspace",
    label: "Workspace",
    items: [
      { id: "general", label: "General", to: "/app/settings" },
      { id: "members", label: "Members & roles", to: "/app/settings/members", sub: "5" },
      { id: "roles", label: "Roles", to: "/app/settings/roles", sub: "6" },
      { id: "tokens", label: "API tokens", to: "/app/settings/tokens", sub: "4" },
      { id: "integrations", label: "Integrations", to: "/app/settings/integrations", sub: "8" },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    items: [
      { id: "domains", label: "Custom domains", to: "/app/settings/domains", sub: "4", placeholder: true },
      { id: "env-vars", label: "Environment variables", to: "/app/settings/env-vars", placeholder: true },
      { id: "quotas", label: "Quotas", to: "/app/settings/quotas", placeholder: true },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    items: [
      { id: "billing", label: "Plan & usage", to: "/app/settings/billing" },
      { id: "invoices", label: "Invoices", to: "/app/settings/invoices", placeholder: true },
      { id: "budgets", label: "Budgets", to: "/app/settings/budgets", placeholder: true },
    ],
  },
  {
    id: "security",
    label: "Security",
    items: [
      { id: "sso", label: "SSO & SAML", to: "/app/settings/sso", placeholder: true },
      { id: "ip", label: "IP allowlists & 2FA", to: "/app/settings/security", placeholder: true },
      { id: "audit", label: "Audit log", to: "/app/audit", external: true },
    ],
  },
  {
    id: "events",
    label: "Events & logs",
    items: [
      { id: "webhooks", label: "Webhooks", to: "/app/webhooks", external: true },
      { id: "drains", label: "Log drains", to: "/app/drains", external: true },
    ],
  },
];

const DANGER: NavItem = {
  id: "danger",
  label: "Danger zone",
  to: "/app/settings/danger",
  danger: true,
  placeholder: true,
};

function WorkspaceSettingsLayout() {
  return (
    <>
      <Header />
      <div className="flex flex-col gap-8 lg:flex-row">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Outlet />
        </div>
      </div>
    </>
  );
}

function Header() {
  return (
    <section className="mb-6 flex items-end justify-between border-b border-line pb-5">
      <div>
        <div className="mb-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <Link to="/app">Workspace</Link>
          <span className="text-fg-dim">/</span>
          <span className="text-fg">Settings</span>
        </div>
        <h1 className="text-[28px] font-semibold leading-[1.1] tracking-tighter">Workspace settings</h1>
        <div className="mt-1.5 flex items-center gap-2 text-xs text-fg-muted">
          <span>chronark's-workspace</span>
          <span className="text-fg-dim">·</span>
          <code className="rounded border border-line-strong bg-surface-2 px-1.5 py-px font-mono text-[10px] text-fg">ws_8nR2TqWfPa9d</code>
          <span className="text-fg-dim">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-green ring-3 ring-green/15" />
            Pro plan
          </span>
          <span className="text-fg-dim">·</span>
          <span>22 days into period</span>
        </div>
      </div>
      <div className="flex shrink-0 gap-2">
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">Docs</a>
        <a href="#" className="rounded-md border border-line-strong bg-surface px-3 py-2 text-[13px] font-medium hover:bg-surface-2">⌘K</a>
      </div>
    </section>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (item: NavItem) => {
    if (item.external) return false;
    if (item.to === "/app/settings") return path === "/app/settings" || path === "/app/settings/";
    return path === item.to || path.startsWith(item.to + "/");
  };

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-[120px] lg:w-[220px] lg:self-start">
      <nav className="flex flex-col gap-5 text-[13px]">
        {NAV.map((group) => (
          <div key={group.id}>
            <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">
              {group.label}
            </div>
            <div className="flex flex-col">
              {group.items.map((item) => (
                <SidebarLink key={item.id} item={item} active={isActive(item)} />
              ))}
            </div>
          </div>
        ))}
        <div>
          <div className="mb-1.5 px-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-fg-dim">
            Destructive
          </div>
          <SidebarLink item={DANGER} active={isActive(DANGER)} />
        </div>
        <div className="mt-2 rounded-md border border-line bg-surface px-3 py-3 text-[11px] text-fg-muted">
          <div className="mb-1 font-medium text-fg">Need help?</div>
          <div className="leading-snug">
            Contact <a href="#" className="border-b border-fg-dim pb-px text-fg">support@unkey.com</a> or
            join the <a href="#" className="border-b border-fg-dim pb-px text-fg">Discord</a>.
          </div>
        </div>
      </nav>
    </aside>
  );
}

function SidebarLink({ item, active }: { item: NavItem; active: boolean }) {
  const base = "group flex items-center justify-between gap-2 rounded-md px-2 py-1.5";
  const dangerClass = active
    ? "bg-red/[0.08] text-red"
    : "text-red/80 hover:bg-red/[0.06] hover:text-red";
  const normalClass = active
    ? "bg-surface-2 text-fg"
    : "text-fg-muted hover:bg-surface-2 hover:text-fg";

  const cls = `${base} ${item.danger ? dangerClass : normalClass}`;

  // Use type-assertion for `to` since some sub-routes are created in parallel.
  const to = item.to as "/app/settings" | "/app/settings/members" | "/app/settings/roles";

  return (
    <Link
      to={to}
      className={cls}
    >
      <span className="flex min-w-0 items-center gap-1.5 truncate">
        {active && !item.danger && <span className="size-1 shrink-0 rounded-full bg-fg" />}
        <span className="truncate">{item.label}</span>
        {item.placeholder && (
          <span className="font-mono text-[9px] uppercase tracking-wider text-fg-dim">soon</span>
        )}
      </span>
      <span className="flex items-center gap-1.5">
        {item.sub && <span className="font-mono text-[10px] text-fg-dim">{item.sub}</span>}
        {item.external && (
          <span className="font-mono text-[10px] text-fg-dim group-hover:text-fg-muted">↗</span>
        )}
      </span>
    </Link>
  );
}
