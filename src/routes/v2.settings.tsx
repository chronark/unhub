import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";

export const Route = createFileRoute("/v2/settings")({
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
      { id: "general", label: "General", to: "/v2/settings" },
      { id: "members", label: "Members & roles", to: "/v2/settings/members", sub: "5" },
      { id: "roles", label: "Roles", to: "/v2/settings/roles", sub: "6" },
      { id: "tokens", label: "API tokens", to: "/v2/settings/tokens", sub: "4" },
      { id: "integrations", label: "Integrations", to: "/v2/settings/integrations", sub: "8" },
    ],
  },
  {
    id: "platform",
    label: "Platform",
    items: [
      { id: "domains", label: "Custom domains", to: "/v2/settings/domains", sub: "4", placeholder: true },
      { id: "env-vars", label: "Environment variables", to: "/v2/settings/env-vars", placeholder: true },
      { id: "quotas", label: "Quotas", to: "/v2/settings/quotas", placeholder: true },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    items: [
      { id: "billing", label: "Plan & usage", to: "/v2/settings/billing" },
      { id: "invoices", label: "Invoices", to: "/v2/settings/invoices", placeholder: true },
      { id: "budgets", label: "Budgets", to: "/v2/settings/budgets", placeholder: true },
    ],
  },
  {
    id: "security",
    label: "Security",
    items: [
      { id: "sso", label: "SSO & SAML", to: "/v2/settings/sso", placeholder: true },
      { id: "ip", label: "IP allowlists & 2FA", to: "/v2/settings/security", placeholder: true },
      { id: "audit", label: "Audit log", to: "/v2/audit", external: true },
    ],
  },
  {
    id: "events",
    label: "Events & logs",
    items: [
      { id: "webhooks", label: "Webhooks", to: "/v2/webhooks", external: true },
      { id: "drains", label: "Log drains", to: "/v2/drains", external: true },
    ],
  },
];

const DANGER: NavItem = {
  id: "danger",
  label: "Danger zone",
  to: "/v2/settings/danger",
  danger: true,
  placeholder: true,
};

function WorkspaceSettingsLayout() {
  return (
    <>
      <Header />
      <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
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
    <section className="mb-12">
      <div className="mb-3 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
        <Link to="/v2" className="hover:text-fg-muted">
          Workspace
        </Link>
        <span>/</span>
        <span className="text-fg-muted">Settings</span>
      </div>
      <h1 className="text-[32px] font-semibold leading-[1.05] tracking-tight text-fg">Settings</h1>
      <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-fg-muted">
        Manage your workspace, team access, billing, and platform configuration.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-fg-muted">
        <span className="text-fg">chronark's-workspace</span>
        <code className="font-mono text-[12px] text-fg-dim">ws_8nR2TqWfPa9d</code>
        <span className="inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-green" />
          <span>Pro plan</span>
        </span>
        <span className="text-fg-dim">
          <span className="mono-num">22</span> days into period
        </span>
      </div>
    </section>
  );
}

function Sidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (item: NavItem) => {
    if (item.external) return false;
    if (item.to === "/v2/settings") return path === "/v2/settings" || path === "/v2/settings/";
    return path === item.to || path.startsWith(item.to + "/");
  };

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-[120px] lg:w-[228px] lg:self-start">
      <nav className="flex flex-col gap-9 text-[14px]">
        {NAV.map((group) => (
          <div key={group.id}>
            <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
              {group.label}
            </div>
            <div className="flex flex-col gap-px">
              {group.items.map((item) => (
                <SidebarLink key={item.id} item={item} active={isActive(item)} />
              ))}
            </div>
          </div>
        ))}

        <div className="border-t border-line pt-7">
          <div className="mb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
            Destructive
          </div>
          <SidebarLink item={DANGER} active={isActive(DANGER)} />
        </div>

        <div className="text-[13px] leading-relaxed text-fg-muted">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-dim">
            Need help
          </div>
          <p className="mt-3">
            Email{" "}
            <a href="#" className="text-fg hover:text-cyan">
              support@unkey.com
            </a>{" "}
            or join our{" "}
            <a href="#" className="text-fg hover:text-cyan">
              Discord
            </a>
            .
          </p>
        </div>
      </nav>
    </aside>
  );
}

function SidebarLink({ item, active }: { item: NavItem; active: boolean }) {
  const base = "group relative flex items-center justify-between gap-2 py-2 pr-2 pl-3 -ml-3 text-[14px]";
  const dangerClass = active
    ? "text-red"
    : "text-red/75 hover:text-red";
  const normalClass = active
    ? "text-fg"
    : "text-fg-muted hover:text-fg";

  const cls = `${base} ${item.danger ? dangerClass : normalClass}`;

  // Use type-assertion for `to` since some sub-routes are created in parallel.
  const to = item.to as "/v2/settings" | "/v2/settings/members" | "/v2/settings/roles";

  return (
    <Link to={to} className={cls}>
      {active && (
        <span
          className={`absolute left-0 top-1/2 h-4 w-px -translate-y-1/2 ${
            item.danger ? "bg-red" : "bg-fg"
          }`}
        />
      )}
      <span className="flex min-w-0 items-center gap-2 truncate">
        <span className="truncate">{item.label}</span>
        {item.placeholder && (
          <span className="text-[11px] uppercase tracking-[0.14em] text-fg-dim">soon</span>
        )}
      </span>
      <span className="flex items-center gap-2">
        {item.sub && <span className="mono-num text-[12px] text-fg-dim">{item.sub}</span>}
        {item.external && (
          <span className="font-mono text-[11px] text-fg-dim group-hover:text-fg-muted">↗</span>
        )}
      </span>
    </Link>
  );
}
